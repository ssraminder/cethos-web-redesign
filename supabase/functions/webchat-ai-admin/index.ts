// ============================================================================
// webchat-ai-admin v1.0 — Lexi admin for Cethos Chat (portal.cethos.com/chat/lexi)
//
// Auth: the caller's Supabase JWT (supabase.functions.invoke from the portal).
// Agents = staff with website-chat access (admin, super_admin or
// permissions.webchat). "Admin" actions need role admin / super_admin.
// Deploy with --no-verify-jwt; the JWT is checked here.
//
// Reads (settings, knowledge list, replies, unanswered queue) go straight to the
// tables through RLS; this function does the writes and anything that embeds.
//
// JSON { action, ... }:
//   settings_save {…settings}                 admin  → { ok }
//   kb_save   { id?, source_type: faq|text, title, content, url? }  admin → { doc_id, result }
//   kb_toggle { id, enabled }                 admin  → { ok }
//   kb_delete { id }                          admin  → { ok }
//   kb_index  { id }                          agent  → { result: indexed|partial|skipped }
//   crawl_list                                admin  → { urls: [{ url, suggested, doc_id, indexed_at }] }
//   crawl_url { url }                         admin  → { doc_id, title, result }
//   save_faq  { question, answer, chat_id?, message_id?, reply_id? }  agent → { doc_id, result }
//   feedback  { reply_id? | message_id?, rating: up|down|null, note? }  agent → { ok }
//   review    { reply_id, status: open|dismissed }  agent → { ok }
//   test      { question, history?: [{role,text}] }  agent → Lexi's answer (nothing saved)
// multipart/form-data:
//   action=upload, file (PDF, DOCX, TXT, MD), title?   admin → { doc_id, result }
//   action=avatar, file (image)                       admin → { avatar_url }
//
// Indexing embeds a few chunks per call (edge CPU limit); the caller repeats
// kb_index until result is not "partial".
// ============================================================================

import Anthropic from "npm:@anthropic-ai/sdk@0.137.0";
import JSZip from "npm:jszip@3.10.1";
import { admin, clean, CORS, HttpError, json, SUPABASE_URL } from "../_shared/webchat-common.ts";
import { answer, handoffText, indexDoc, LEXI_MODEL, loadAiSettings, type Turn } from "../_shared/lexi.ts";

const SITE = "https://www.cethos.com";
const BUDGET = 3;
const MAX_DOC_CHARS = 200_000;
const MAX_UPLOAD = 15 * 1024 * 1024;

interface Agent { id: string; isAdmin: boolean }

async function requireAgent(req: Request): Promise<Agent> {
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) throw new HttpError(401, "unauthorized");
  const { data: u, error } = await admin().auth.getUser(token);
  if (error || !u?.user) throw new HttpError(401, "unauthorized");
  const { data: s } = await admin()
    .from("staff_users")
    .select("id, role, permissions, is_active")
    .eq("auth_user_id", u.user.id)
    .maybeSingle();
  if (!s || !s.is_active) throw new HttpError(403, "not_staff");
  const isAdmin = s.role === "admin" || s.role === "super_admin";
  if (!isAdmin && s.permissions?.webchat !== true) throw new HttpError(403, "webchat_access_required");
  return { id: s.id, isAdmin };
}

function requireAdmin(a: Agent) {
  if (!a.isAdmin) throw new HttpError(403, "admins_only");
}

// ── settings ─────────────────────────────────────────────────────────────────

async function settingsSave(a: Agent, b: Record<string, unknown>) {
  requireAdmin(a);
  const text = (k: string, max: number, min = 1) => {
    const v = clean(b[k], max);
    if (v.length < min) throw new HttpError(400, `invalid_${k}`);
    return v;
  };
  const mode = b.mode === "offline" || b.mode === "always" ? b.mode : "off";
  const minScore = Number(b.min_score);
  const maxReplies = Math.round(Number(b.max_replies));
  const patch = {
    mode,
    name: text("name", 40, 2),
    title_en: text("title_en", 60, 2),
    title_fr: text("title_fr", 60, 2),
    greeting_en: text("greeting_en", 500),
    greeting_fr: text("greeting_fr", 500),
    instructions: clean(b.instructions, 6000),
    handoff_online_en: text("handoff_online_en", 500),
    handoff_online_fr: text("handoff_online_fr", 500),
    handoff_offline_en: text("handoff_offline_en", 500),
    handoff_offline_fr: text("handoff_offline_fr", 500),
    min_score: Number.isFinite(minScore) ? Math.min(0.95, Math.max(0.7, minScore)) : 0.83,
    max_replies: Number.isFinite(maxReplies) ? Math.min(50, Math.max(1, maxReplies)) : 10,
    updated_at: new Date().toISOString(),
    updated_by: a.id,
  };
  const { error } = await admin().from("webchat_ai_settings").update(patch).eq("id", 1);
  if (error) throw error;
  return { ok: true };
}

async function avatarUpload(a: Agent, file: File | null) {
  requireAdmin(a);
  if (!file || !file.type.startsWith("image/")) throw new HttpError(400, "image_required");
  if (file.size > 2 * 1024 * 1024) throw new HttpError(413, "file_too_large");
  const ext = (file.type.split("/")[1] || "png").replace(/[^a-z]/g, "") || "png";
  const path = `lexi/${crypto.randomUUID()}.${ext}`;
  const { error } = await admin().storage.from("staff-avatars").upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  const url = `${SUPABASE_URL}/storage/v1/object/public/staff-avatars/${path}`;
  await admin().from("webchat_ai_settings").update({ avatar_url: url, updated_at: new Date().toISOString(), updated_by: a.id }).eq("id", 1);
  return { avatar_url: url };
}

// ── knowledge ─────────────────────────────────────────────────────────────────

async function upsertDoc(a: Agent, row: Record<string, unknown>, id?: string): Promise<string> {
  const now = new Date().toISOString();
  if (id) {
    const { error } = await admin().from("webchat_kb_docs").update({ ...row, updated_by: a.id, updated_at: now }).eq("id", id);
    if (error) throw error;
    return id;
  }
  const { data, error } = await admin().from("webchat_kb_docs")
    .insert({ ...row, created_by: a.id, updated_by: a.id }).select("id").single();
  if (error) throw error;
  return data.id;
}

async function kbSave(a: Agent, b: Record<string, unknown>) {
  requireAdmin(a);
  const type = b.source_type === "text" ? "text" : "faq";
  const title = clean(b.title, 300);
  const content = clean(b.content, MAX_DOC_CHARS);
  if (title.length < 3) throw new HttpError(400, "title_required");
  if (content.length < 3) throw new HttpError(400, "content_required");
  const url = clean(b.url, 500);
  const id = typeof b.id === "string" ? b.id : undefined;
  const docId = await upsertDoc(a, { source_type: type, title, content, url: /^https?:\/\//.test(url) ? url : null }, id);
  return { doc_id: docId, result: await indexDoc(docId, { left: BUDGET }) };
}

async function saveFaq(a: Agent, b: Record<string, unknown>) {
  const question = clean(b.question, 300);
  const answerText = clean(b.answer, 4000);
  if (question.length < 3) throw new HttpError(400, "question_required");
  if (answerText.length < 3) throw new HttpError(400, "answer_required");
  const docId = await upsertDoc(a, {
    source_type: "faq",
    title: question,
    content: answerText,
    origin_chat_id: typeof b.chat_id === "string" ? b.chat_id : null,
    origin_message_id: typeof b.message_id === "string" ? b.message_id : null,
  });
  if (typeof b.reply_id === "string") {
    await admin().from("webchat_ai_replies").update({
      review_status: "resolved", resolved_doc_id: docId, reviewed_by: a.id, reviewed_at: new Date().toISOString(),
    }).eq("id", b.reply_id);
  }
  return { doc_id: docId, result: await indexDoc(docId, { left: BUDGET }) };
}

// ── website ───────────────────────────────────────────────────────────────────

const SKIP_PATH = /^\/(fr|es|de|it|pt|zh|ar|pa|hi|nl|sk|kn|ta|te)(\/|$)|^\/(careers|apply|join|research|privacy|terms|cookies|site-map|contact-submitted|quote-submitted|admin)(\/|$)/i;

async function fetchText(url: string): Promise<string> {
  const r = await fetch(url, { headers: { "User-Agent": "CethosLexiIndexer/1.0", Accept: "text/html,application/xml" } });
  if (!r.ok) throw new HttpError(502, `fetch_failed_${r.status}`);
  return await r.text();
}

async function crawlList(a: Agent) {
  requireAdmin(a);
  const seen = new Set<string>();
  const queue = [`${SITE}/sitemap.xml`];
  const pages: string[] = [];
  for (let i = 0; i < queue.length && i < 10; i++) {
    const xml = await fetchText(queue[i]);
    const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
    for (const loc of locs) {
      if (seen.has(loc)) continue;
      seen.add(loc);
      if (/\.xml($|\?)/.test(loc)) queue.push(loc);
      else pages.push(loc);
    }
  }
  const { data: docs } = await admin().from("webchat_kb_docs").select("id, url, indexed_at, enabled").eq("source_type", "page");
  const byUrl = new Map(((docs ?? []) as any[]).map((d) => [d.url, d]));
  return {
    urls: pages.map((u) => {
      let path = "/";
      try { path = new URL(u).pathname; } catch { /* keep "/" */ }
      const d = byUrl.get(u);
      return { url: u, suggested: !SKIP_PATH.test(path), doc_id: d?.id ?? null, indexed_at: d?.indexed_at ?? null };
    }),
  };
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…", eacute: "é", egrave: "è", agrave: "à", ccedil: "ç" };
function decode(s: string): string {
  return s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

/** Readable markdown-ish text of a cethos.com page (main content, headings kept). */
export function htmlToText(html: string): { title: string; text: string } {
  const title = decode((html.match(/<meta[^>]+property="og:title"[^>]+content="([^"]*)"/i)?.[1]
    ?? html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim()).replace(/\s*[|–-]\s*Cethos.*$/i, "").trim();
  let body = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html.match(/<body[\s\S]*<\/body>/i)?.[0] ?? html;
  body = body
    .replace(/<(script|style|noscript|svg|template|iframe|form|header|footer|nav|cethos-header|cethos-footer)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, n, t) => `\n\n${"#".repeat(Number(n))} ${t.replace(/<[^>]+>/g, " ")}\n\n`)
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<(br|hr)\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|section|article|li|ul|ol|tr|table|blockquote|dd|dt|summary|details)>/gi, "\n\n")
    .replace(/<\/(td|th)>/gi, " | ")
    .replace(/<[^>]+>/g, " ");
  const text = decode(body)
    .split("\n")
    .map((l) => l.replace(/[ \t ]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^(- )?\s*$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return { title: title || "cethos.com", text };
}

async function crawlUrl(a: Agent, b: Record<string, unknown>) {
  requireAdmin(a);
  const url = clean(b.url, 500);
  let parsed: URL;
  try { parsed = new URL(url); } catch { throw new HttpError(400, "invalid_url"); }
  if (!/(^|\.)cethos\.com$/i.test(parsed.hostname)) throw new HttpError(400, "cethos_com_only");
  const { title, text } = htmlToText(await fetchText(parsed.toString()));
  if (text.length < 80) throw new HttpError(422, "no_text_found");
  const { data: existing } = await admin().from("webchat_kb_docs").select("id").eq("source_type", "page").eq("url", parsed.toString()).maybeSingle();
  const docId = await upsertDoc(a, { source_type: "page", title, url: parsed.toString(), content: text.slice(0, MAX_DOC_CHARS) }, existing?.id);
  return { doc_id: docId, title, result: await indexDoc(docId, { left: BUDGET }) };
}

// ── files ─────────────────────────────────────────────────────────────────────

async function docxText(buf: ArrayBuffer): Promise<string> {
  const zip = await JSZip.loadAsync(buf);
  const xml = await zip.file("word/document.xml")?.async("string");
  if (!xml) throw new HttpError(422, "not_a_docx");
  const paras = [...xml.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((m) => {
    const p = m[0];
    const t = [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>|<w:tab\/>|<w:br\/>/g)]
      .map((x) => (x[1] !== undefined ? decode(x[1]) : x[0] === "<w:tab/>" ? " " : "\n")).join("");
    const style = p.match(/<w:pStyle w:val="([^"]+)"/)?.[1] ?? "";
    const h = style.match(/^(?:Heading|Titre)(\d)/i)?.[1] ?? (/^Title$/i.test(style) ? "1" : null);
    const list = /<w:numPr>/.test(p);
    if (!t.trim()) return "";
    return h ? `${"#".repeat(Math.min(4, Number(h)))} ${t.trim()}` : list ? `- ${t.trim()}` : t.trim();
  });
  return paras.filter(Boolean).join("\n\n");
}

async function pdfText(buf: ArrayBuffer): Promise<string> {
  // PDFs (often scanned) are transcribed by Claude into plain markdown.
  const client = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY") ?? undefined });
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  const msg = await client.messages.stream({
    model: LEXI_MODEL,
    max_tokens: 64000,
    output_config: { effort: "low" },
    messages: [{
      role: "user",
      content: [
        { type: "document", source: { type: "base64", media_type: "application/pdf", data: btoa(bin) } },
        { type: "text", text: "Transcribe this document's text as plain Markdown for a knowledge base: keep headings (#), lists, tables (as simple Markdown tables) and every price, number and condition exactly. Leave out page numbers, running headers and footers. Output only the transcription." },
      ],
    }],
  }).finalMessage();
  if (msg.stop_reason === "refusal") throw new HttpError(422, "pdf_declined");
  return msg.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("").trim();
}

async function upload(a: Agent, form: FormData) {
  requireAdmin(a);
  const file = form.get("file");
  if (!(file instanceof File)) throw new HttpError(400, "file_required");
  if (file.size > MAX_UPLOAD) throw new HttpError(413, "file_too_large");
  const name = file.name.slice(0, 200);
  const buf = await file.arrayBuffer();
  let text: string;
  if (file.type === "application/pdf" || /\.pdf$/i.test(name)) text = await pdfText(buf);
  else if (/wordprocessingml/.test(file.type) || /\.docx$/i.test(name)) text = await docxText(buf);
  else if (/^text\//.test(file.type) || /\.(txt|md|markdown)$/i.test(name)) text = new TextDecoder().decode(buf);
  else throw new HttpError(415, "use_pdf_docx_txt");
  text = text.trim();
  if (text.length < 20) throw new HttpError(422, "no_text_found");
  const title = clean(form.get("title"), 300) || name.replace(/\.[a-z0-9]+$/i, "");
  const docId = await upsertDoc(a, { source_type: "file", title, file_name: name, content: text.slice(0, MAX_DOC_CHARS) });
  return { doc_id: docId, result: await indexDoc(docId, { left: BUDGET }), chars: text.length };
}

// ── feedback / review / test ──────────────────────────────────────────────────

async function feedback(a: Agent, b: Record<string, unknown>) {
  const rating = b.rating === "up" || b.rating === "down" ? b.rating : null;
  const patch = {
    feedback: rating,
    feedback_note: clean(b.note, 1000) || null,
    feedback_by: rating ? a.id : null,
    feedback_at: rating ? new Date().toISOString() : null,
  };
  let q = admin().from("webchat_ai_replies").update(patch);
  if (typeof b.reply_id === "string") q = q.eq("id", b.reply_id);
  else if (typeof b.message_id === "string") q = q.eq("message_id", b.message_id);
  else throw new HttpError(400, "reply_required");
  const { error } = await q;
  if (error) throw error;
  return { ok: true };
}

async function review(a: Agent, b: Record<string, unknown>) {
  if (typeof b.reply_id !== "string") throw new HttpError(400, "reply_required");
  const status = b.status === "dismissed" ? "dismissed" : "open";
  const { error } = await admin().from("webchat_ai_replies").update({
    review_status: status, reviewed_by: a.id, reviewed_at: new Date().toISOString(),
  }).eq("id", b.reply_id).neq("review_status", "none");
  if (error) throw error;
  return { ok: true };
}

async function test(b: Record<string, unknown>) {
  const s = await loadAiSettings();
  if (!s) throw new HttpError(500, "lexi_not_installed");
  const question = clean(b.question, 1000);
  if (!question) throw new HttpError(400, "question_required");
  const history: Turn[] = (Array.isArray(b.history) ? b.history : []).slice(-8)
    .filter((t: any) => t && typeof t.text === "string")
    .map((t: any) => ({ role: t.role === "visitor" ? "visitor" : "assistant", text: String(t.text).slice(0, 800) }));
  const started = Date.now();
  const r = await answer(s, question, history);
  const shown = r.outcome === "greeting"
    ? s.greeting_en
    : r.outcome === "answered"
    ? r.reply
    : [r.reply, handoffText(s, true, false)].filter(Boolean).join("\n\n");
  return {
    ...r,
    shown,
    latency_ms: Date.now() - started,
    passages: r.passages.map((p) => ({ title: p.title, url: p.url, heading: p.heading, score: Math.round(p.score * 1000) / 1000, excerpt: p.content.slice(0, 280) })),
  };
}

// ── entry ─────────────────────────────────────────────────────────────────────

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  try {
    const agent = await requireAgent(req);
    if ((req.headers.get("content-type") || "").includes("multipart/form-data")) {
      const form = await req.formData();
      const action = form.get("action");
      if (action === "upload") return json(await upload(agent, form));
      if (action === "avatar") {
        const f = form.get("file");
        return json(await avatarUpload(agent, f instanceof File ? f : null));
      }
      return json({ error: "unknown_action" }, 400);
    }
    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return json({ error: "invalid_json" }, 400);
    }
    switch (body.action) {
      case "settings_save":
        return json(await settingsSave(agent, body));
      case "avatar_remove":
        requireAdmin(agent);
        await admin().from("webchat_ai_settings").update({ avatar_url: null }).eq("id", 1);
        return json({ ok: true });
      case "kb_save":
        return json(await kbSave(agent, body));
      case "kb_toggle": {
        requireAdmin(agent);
        if (typeof body.id !== "string") throw new HttpError(400, "id_required");
        await admin().from("webchat_kb_docs").update({ enabled: body.enabled === true, updated_by: agent.id, updated_at: new Date().toISOString() }).eq("id", body.id);
        return json({ ok: true });
      }
      case "kb_delete": {
        requireAdmin(agent);
        if (typeof body.id !== "string") throw new HttpError(400, "id_required");
        await admin().from("webchat_kb_docs").delete().eq("id", body.id);
        return json({ ok: true });
      }
      case "kb_index": {
        if (typeof body.id !== "string") throw new HttpError(400, "id_required");
        return json({ result: await indexDoc(body.id, { left: BUDGET }) });
      }
      case "crawl_list":
        return json(await crawlList(agent));
      case "crawl_url":
        return json(await crawlUrl(agent, body));
      case "save_faq":
        return json(await saveFaq(agent, body));
      case "feedback":
        return json(await feedback(agent, body));
      case "review":
        return json(await review(agent, body));
      case "test":
        return json(await test(body));
      default:
        return json({ error: "unknown_action" }, 400);
    }
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.code }, e.status);
    console.error("webchat-ai-admin error", e);
    return json({ error: "server_error", detail: (e as Error)?.message?.slice(0, 200) }, 500);
  }
});

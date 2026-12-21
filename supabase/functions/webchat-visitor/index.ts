// ============================================================================
// webchat-visitor v1.2 — backend for the Tawk.to-style cethos.com chat bubble
// (replaces `webchat`, which served the v1 form-first widget).
//
// Model (migration 019): visitor → chats → messages. A visitor is created on
// first page load and identified by an opaque bearer token kept in the
// browser (stored here as sha256). Visitors chat first and may share
// name/email/phone after their first message (required before they can send
// more — details_required); a matching email links the visitor to a customers row
// for staff context only — the visitor only ever sees their own chats, so no
// email code is needed.
//
// POST JSON { action, token, ... } (upload: multipart/form-data):
//   hello      { url, title, referrer, locale, geo{country,region,city} }
//                → { token?, topic, visitor, team, settings, chat, messages }
//   ping       { url?, title?, chat_id? } → { team, chat_id, unread }
//   send       { body }                    → { chat_id, message }
//   upload     form: token, file, body?    → { chat_id, message }
//   offline    JSON, or form (contact page): token, name, email, phone, message,
//              source "support", category, order, file(s) → { chat_id, ticket }
//   history    { chat_id, since?, mark_read? } → { chat, messages }
//   identify   { name, email, phone? }     → { visitor }
//   end        { chat_id }                 → { ok }
//   rate       { chat_id, rating, comment? } → { ok }
//   transcript { chat_id, email? }         → { ok }
//   offline    { name, email, phone, message } → { chat_id }
//
// Lexi (v1.1, migration 020): when Lexi takes a chat (webchat_ai_settings.mode
// and agent presence decide, see lexiAvailable), the chat is created with
// ai_active = true and every visitor message runs a Lexi turn in the
// background (EdgeRuntime.waitUntil) after `send` returns. Lexi's reply is a
// webchat_messages row with sender_type 'ai' and reaches the bubble like a
// staff reply. A handoff turns ai_active off, pushes agents and, when nobody is
// online, emails the team.
//
// Details in Lexi chats (v1.3, migrations 022 + 029): while Lexi has the chat,
// the details form is skipped. Lexi answers first, then asks for the name,
// email and phone, one question at a time (webchat_chats.ai_collecting holds
// the field it is waiting for). A new question is always answered before any
// detail is asked for again, and each detail is asked for a limited number of
// times (MAX_ASKS, counted in ai_details_asked), so visitors can skip them.
// Once Lexi hands off to someone online, the form rule applies to a missing
// name or email; the phone is optional.
//
// Staff replies reach the bubble via Broadcast on `webchat:<topic>` (trigger
// webchat_v2_on_message). Typing indicators are client-to-client Broadcasts
// on the same topic.
// ============================================================================

import {
  admin,
  ALLOWED_MIME,
  type Attachment,
  clean,
  CORS,
  customerIdForEmail,
  decorateMessages,
  EMAIL_RE,
  HttpError,
  json,
  MAX_FILE_BYTES,
  MAX_MESSAGE_LEN,
  MESSAGE_COLUMNS,
  onlineAgents,
  PHONE_RE,
  PORTAL_URL,
  randomHex,
  randomToken,
  sendBrevo,
  sha256,
  storeAttachment,
} from "../_shared/webchat-common.ts";
import {
  answer,
  type AiSettings,
  handoffText,
  type HandoffReason,
  lexiAvailable,
  lexiPublic,
  loadAiSettings,
  type LexiResult,
  LEXI_PROMPT_VERSION,
  type Turn,
  UNANSWERED_REASONS,
} from "../_shared/lexi.ts";
import {
  ctaButton,
  detailsTable,
  emailShell,
  esc,
  lead,
  messageBlock,
  REPLY,
  statusBadge,
  title,
  type TemplateMeta,
} from "../_shared/email-shell.ts";

const MAX_MESSAGES_PER_MINUTE = 15;
const MAX_OFFLINE_PER_HOUR = 3;
const NEW_VISIT_AFTER_MS = 30 * 60_000;
const HISTORY_LIMIT = 100;

const STAFF_TEMPLATE: TemplateMeta = { name: "Admin — Website Chat (v2)", version: "2.0", updatedAt: "2026-11-24" };
const TRANSCRIPT_TEMPLATE: TemplateMeta = { name: "Customer — Website Chat Transcript", version: "1.0", updatedAt: "2026-11-24" };
const TICKET_TEMPLATE: TemplateMeta = { name: "Customer — Support Ticket Received", version: "1.0", updatedAt: "2026-12-14" };

interface Visitor {
  id: string;
  topic: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  customer_id: string | null;
  current_url: string | null;
  last_seen_at: string;
  visit_started_at: string;
  visits: number;
  banned_at: string | null;
  country: string | null;
  locale: string | null;
}

const VISITOR_COLUMNS =
  "id, topic, name, email, phone, customer_id, current_url, last_seen_at, visit_started_at, visits, banned_at, country, locale";

async function findVisitor(token: unknown): Promise<Visitor | null> {
  if (typeof token !== "string" || token.length < 20 || token.length > 200) return null;
  const { data, error } = await admin()
    .from("webchat_visitors")
    .select(VISITOR_COLUMNS)
    .eq("token_hash", await sha256(token))
    .maybeSingle();
  if (error) throw error;
  return (data as Visitor) ?? null;
}

async function requireVisitor(token: unknown): Promise<Visitor> {
  const v = await findVisitor(token);
  if (!v) throw new HttpError(401, "invalid_session");
  if (v.banned_at) throw new HttpError(403, "banned");
  return v;
}

function cleanUrl(u: unknown): string | null {
  const s = clean(u, 500);
  return /^https?:\/\//i.test(s) ? s : null;
}

/** Heartbeat + page tracking shared by hello and ping. */
async function touch(v: Visitor, url: string | null, pageTitle: string): Promise<void> {
  const now = Date.now();
  const newVisit = now - new Date(v.last_seen_at).getTime() > NEW_VISIT_AFTER_MS;
  const patch: Record<string, unknown> = { last_seen_at: new Date(now).toISOString() };
  if (newVisit) {
    patch.visit_started_at = patch.last_seen_at;
    patch.visits = v.visits + 1;
  }
  const pageChanged = !!url && (url !== v.current_url || newVisit);
  if (pageChanged) {
    patch.current_url = url;
    patch.current_title = pageTitle || null;
  }
  await admin().from("webchat_visitors").update(patch).eq("id", v.id);
  if (pageChanged) {
    await admin().from("webchat_page_views").insert({ visitor_id: v.id, url, title: pageTitle || null });
  }
}

interface ChatRow {
  id: string;
  status: "open" | "offline" | "closed";
  assigned_staff_id: string | null;
  rating: string | null;
  closed_at: string | null;
  unread_visitor: number;
  created_at: string;
  ai_active: boolean;
}

const CHAT_COLUMNS = "id, status, assigned_staff_id, rating, closed_at, unread_visitor, created_at, ai_active";

/** The chat the bubble should show: an open one, or one closed in the last 30 min. */
async function currentChat(visitorId: string): Promise<ChatRow | null> {
  const { data } = await admin()
    .from("webchat_chats")
    .select(CHAT_COLUMNS)
    .eq("visitor_id", visitorId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!data) return null;
  const c = data as ChatRow;
  if (c.status !== "closed") return c;
  return c.closed_at && Date.now() - new Date(c.closed_at).getTime() < 30 * 60_000 ? c : null;
}

async function chatForVisitor(visitorId: string, chatId: unknown): Promise<ChatRow> {
  if (typeof chatId !== "string") throw new HttpError(400, "chat_required");
  const { data } = await admin()
    .from("webchat_chats")
    .select(CHAT_COLUMNS)
    .eq("id", chatId)
    .eq("visitor_id", visitorId)
    .maybeSingle();
  if (!data) throw new HttpError(404, "chat_not_found");
  return data as ChatRow;
}

async function agentInfo(staffId: string | null) {
  if (!staffId) return null;
  const { data } = await admin().from("staff_users").select("full_name, avatar_url").eq("id", staffId).maybeSingle();
  if (!data) return null;
  return { name: (data.full_name || "").trim().split(/\s+/)[0] || null, avatar: data.avatar_url ?? null };
}

async function chatOut(c: ChatRow | null) {
  if (!c) return null;
  return {
    id: c.id,
    status: c.status,
    rating: c.rating,
    agent: await agentInfo(c.assigned_staff_id),
    ai_active: !!c.ai_active,
  };
}

async function loadMessages(chatId: string, since?: string) {
  const base = admin().from("webchat_messages").select(MESSAGE_COLUMNS).eq("chat_id", chatId);
  const { data, error } = since
    ? await base.gt("created_at", since).order("created_at", { ascending: true }).limit(HISTORY_LIMIT)
    : await base.order("created_at", { ascending: false }).limit(HISTORY_LIMIT);
  if (error) throw error;
  const rows = since ? data ?? [] : (data ?? []).reverse();
  return decorateMessages(rows as any);
}

async function team() {
  const agents = await onlineAgents();
  return { online: agents.length > 0, agents: agents.slice(0, 3) };
}

/**
 * Lexi comes back to a chat that an earlier handoff left without her, when
 * nobody is online and no staff member has replied yet. Before this, such a
 * chat went silent: the visitor's next "Hello" got no answer at all.
 */
async function reviveLexi(visitorId: string): Promise<void> {
  const { data: chat } = await admin().from("webchat_chats").select("id, ai_active")
    .eq("visitor_id", visitorId).neq("status", "closed")
    .order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (!chat || chat.ai_active) return;
  const online = (await team()).online;
  if (online || !lexiAvailable(await loadAiSettings(), online)) return;
  const { count } = await admin().from("webchat_messages").select("id", { count: "exact", head: true })
    .eq("chat_id", chat.id).eq("sender_type", "staff");
  if ((count ?? 0) > 0) return;
  await admin().from("webchat_chats").update({ ai_active: true }).eq("id", chat.id).eq("ai_active", false);
}

/** Open chat for the visitor, or a new one (status open; Lexi takes it when available). */
async function openOrCreateChat(v: Visitor): Promise<{ id: string; created: boolean; ai_active: boolean }> {
  const { data: existing } = await admin()
    .from("webchat_chats")
    .select("id, ai_active")
    .eq("visitor_id", v.id)
    .neq("status", "closed")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (existing) return { id: existing.id, created: false, ai_active: !!existing.ai_active };
  const ai = lexiAvailable(await loadAiSettings(), (await team()).online);
  const { data, error } = await admin()
    .from("webchat_chats")
    .insert({
      visitor_id: v.id,
      customer_id: v.customer_id,
      started_url: v.current_url,
      status: "open",
      ...(ai ? { ai_active: true } : {}),
    })
    .select("id")
    .single();
  if (error) throw error;
  return { id: data.id, created: true, ai_active: ai };
}

async function checkRate(v: Visitor): Promise<void> {
  const { data: chats } = await admin().from("webchat_chats").select("id").eq("visitor_id", v.id)
    .order("created_at", { ascending: false }).limit(5);
  const ids = (chats ?? []).map((c) => c.id);
  if (!ids.length) return;
  const { count } = await admin()
    .from("webchat_messages")
    .select("id", { count: "exact", head: true })
    .in("chat_id", ids)
    .eq("sender_type", "visitor")
    .gt("created_at", new Date(Date.now() - 60_000).toISOString());
  if ((count ?? 0) >= MAX_MESSAGES_PER_MINUTE) throw new HttpError(429, "slow_down");
}

/** Valid phone: allowed characters and at least 7 digits. */
function validPhone(p: string): boolean {
  return PHONE_RE.test(p) && p.replace(/\D/g, "").length >= 7;
}

/**
 * Name and email are required after the visitor's first message: the first
 * question goes through, anything more needs the details (2026-11-25). The
 * phone is optional (Raminder 2026-12-21).
 */
async function requireDetailsAfterFirst(v: Visitor): Promise<void> {
  if (v.name && v.email) return;
  const { data: chats } = await admin().from("webchat_chats").select("id").eq("visitor_id", v.id)
    .neq("status", "closed");
  const ids = (chats ?? []).map((c) => c.id);
  if (!ids.length) return;
  const { count } = await admin()
    .from("webchat_messages")
    .select("id", { count: "exact", head: true })
    .in("chat_id", ids)
    .eq("sender_type", "visitor");
  if ((count ?? 0) > 0) throw new HttpError(403, "details_required");
}

function visitorLabel(v: Visitor): string {
  return v.name || v.email || `Visitor #${v.id.replace(/-/g, "").slice(0, 4).toUpperCase()}`;
}

/** Email the team when a chat starts and nobody is online, or a message is left. */
async function notifyTeam(v: Visitor, chatId: string, text: string, kind: "new_chat" | "offline" | "handoff", ticket?: number | null,
  category?: string | null, why?: string | null) {
  const { data: settings } = await admin().from("webchat_settings").select("offline_email").eq("id", 1).maybeSingle();
  const to = settings?.offline_email || "support@cethos.com";
  const topic = category ? TICKET_CATEGORIES[category]?.en ?? null : null;
  const name = visitorLabel(v);
  const html = emailShell(
    [
      statusBadge("info", (ticket ? `Ticket #${ticket} · ` : "") + (topic ? `${topic} · ` : "") +
        (kind === "offline" ? "Message left · website chat" : kind === "handoff" ? "Lexi needs a team member · claim within 60 seconds"
          : "New website chat · nobody online")),
      title(kind === "offline" ? `${esc(name)} left a message on cethos.com`
        : kind === "handoff" ? `${esc(name)} is waiting for a team member` : `${esc(name)} started a chat on cethos.com`),
      lead(
        kind === "offline"
          ? "No agent was online. Reply from Cethos Chat — the reply is emailed to the visitor."
          : kind === "handoff"
          ? "Lexi couldn't answer confidently. Claim the chat in Cethos Chat within 60 seconds; after that Lexi opens a ticket and lets the visitor go."
          : "No agent was online when this chat started. Open Cethos Chat to answer — the visitor gets your reply live, or by email if they left an address.",
      ),
      detailsTable([
        ...(why ? [["Why Lexi passed this on", esc(why)] as [string, string]] : []),
        ...(topic ? [["Topic", esc(topic)] as [string, string]] : []),
        ["Name", esc(v.name || "—")],
        ["Email", esc(v.email || "—")],
        ["Phone", esc(v.phone || "—")],
        ["Page", esc(v.current_url || "—")],
        ["Location", esc(v.country || "—")],
      ]),
      messageBlock(esc(text).replace(/\n/g, "<br />")),
      ctaButton({ label: "Open in Cethos Chat", url: `${PORTAL_URL}/chat/c/${chatId}` }),
    ].join(""),
    { replyTo: REPLY.ops, template: STAFF_TEMPLATE, preheader: `Website chat from ${esc(name)}` },
  );
  await sendBrevo({
    sender: { name: "Cethos Website Chat", email: "donotreply@cethos.com" },
    to: [
      { email: to, name: "Cethos Support" },
      ...(category === "payment" && to.toLowerCase() !== PAYMENT_EMAIL ? [{ email: PAYMENT_EMAIL, name: "Cethos Accounting" }] : []),
    ],
    ...(v.email ? { replyTo: { email: v.email, name } } : {}),
    subject: (ticket ? `Ticket #${ticket} · ` : "") + (topic ? `${topic} · ` : "") +
      (kind === "offline" ? `Website chat message: ${name}` : kind === "handoff" ? `Claim within 60 s: website chat from ${name}`
        : `Website chat (nobody online): ${name}`),
    htmlContent: html,
    tags: ["webchat-staff-notify"],
  });
}

// ── tickets (migration 023, categories 025) ─────────────────────────────────

/** Contact-page topics (Raminder 2026-12-14). Keys are stored on webchat_tickets.category. */
const TICKET_CATEGORIES: Record<string, { en: string; fr: string }> = {
  new_quote: { en: "New quote or general question", fr: "Nouvelle soumission ou question générale" },
  order: { en: "Existing order or delivery", fr: "Commande en cours ou livraison" },
  payment: { en: "Payment or invoice", fr: "Paiement ou facture" },
  revision: { en: "Revision or correction", fr: "Révision ou correction" },
  complaint: { en: "Complaint", fr: "Plainte" },
  vendor: { en: "Translators and vendors", fr: "Traducteurs et fournisseurs" },
  other: { en: "Other", fr: "Autre" },
};
/** Payment tickets also go to accounting (Raminder 2026-12-14). */
const PAYMENT_EMAIL = "ap@cethos.com";
const MAX_TICKET_FILES = 5;

/** The chat's unsolved ticket, opened now if there isn't one. Null if tickets aren't available. */
async function openTicket(v: Visitor, chatId: string, reason: string, question: string, category: string | null = null,
  note: string | null = null):
  Promise<{ number: number; created: boolean } | null> {
  const existing = async () => {
    const { data } = await admin().from("webchat_tickets").select("number").eq("chat_id", chatId)
      .neq("status", "solved").maybeSingle();
    return data ? (data as { number: number }).number : null;
  };
  try {
    const found = await existing();
    if (found) {
      // Keep the latest reason Lexi gave, so staff see why it came back.
      if (note) await admin().from("webchat_tickets").update({ handoff_note: note }).eq("number", found);
      return { number: found, created: false };
    }
    const { data, error } = await admin().from("webchat_tickets")
      .insert({ chat_id: chatId, visitor_id: v.id, reason, question: question.slice(0, 2000), category, handoff_note: note })
      .select("number").single();
    if (error) {
      // Another request opened it first (one unsolved ticket per chat).
      const again = await existing();
      if (again) return { number: again, created: false };
      throw error;
    }
    return { number: (data as { number: number }).number, created: true };
  } catch (e) {
    console.error("openTicket", e);
    return null;
  }
}

function ticketText(n: number | null, created: boolean, hasEmail: boolean, fr: boolean): string {
  const ref = n ? (fr ? ` (billet n° ${n})` : ` (ticket #${n})`) : "";
  if (!created) {
    return fr ? `J’ai ajouté ceci à votre demande${ref} pour notre équipe.` : `I’ve added this to your request${ref} for our team.`;
  }
  if (fr) {
    return `J’ai transmis votre demande à notre équipe${ref}. Elle vous répondra ici dès son retour` +
      (hasEmail ? ", ou par courriel si vous avez quitté le site." : ".");
  }
  // Missing details are asked for in the next bubble (askNext), one at a time.
  return `I’ve passed this to our team${ref}. They’ll reply right here as soon as they’re back` +
    (hasEmail ? ", or by email if you’ve left the site." : ".");
}

/** Nobody claimed the chat within CLAIM_WAIT_MS: Lexi opens a ticket and lets the visitor go. */
function unclaimedText(n: number | null, hasEmail: boolean, fr: boolean): string {
  const ref = n ? (fr ? ` n° ${n}` : ` #${n}`) : "";
  if (fr) {
    return `Personne de l’équipe n’est libre pour le moment, alors j’ai créé le billet${ref} pour vous. ` +
      (hasEmail ? "Vous recevrez une confirmation et notre réponse par courriel : vous pouvez quitter la page." :
        "Laissez-moi votre courriel pour recevoir la confirmation et notre réponse.");
  }
  return `No one from our team is free right now, so I’ve created ticket${ref} for you. ` +
    (hasEmail ? "You’ll get a confirmation and our reply by email, so you’re free to go." :
      "Share your email and we’ll send the confirmation and our reply there.");
}

/** Tell the visitor we have their request (support form and left messages). */
async function confirmTicket(email: string, name: string, n: number | null, text: string, fr: boolean,
  category: string | null = null, files: Attachment[] = []) {
  const topic = category ? TICKET_CATEGORIES[category]?.[fr ? "fr" : "en"] ?? null : null;
  const extra = (topic ? `<strong>${esc(topic)}</strong><br />` : "") + esc(text).replace(/\n/g, "<br />") +
    (files.length ? `<br /><br />${files.map((f) => `📎 ${esc(f.name)}`).join("<br />")}` : "");
  const ref = n ? (fr ? `billet n° ${n}` : `ticket #${n}`) : "";
  const html = emailShell(
    [
      title(fr ? "Nous avons bien reçu votre demande" : "We've received your request"),
      lead(
        fr
          ? `Merci${name ? `, ${esc(name.split(/\s+/)[0])}` : ""}. Notre équipe vous répondra par courriel${ref ? ` (${ref})` : ""}. Vous pouvez répondre à ce courriel pour ajouter des détails.`
          : `Thanks${name ? `, ${esc(name.split(/\s+/)[0])}` : ""}. Our team will reply by email${ref ? ` (${ref})` : ""}. You can reply to this email to add details.`,
      ),
      messageBlock(extra),
    ].join(""),
    { replyTo: REPLY.customer, template: TICKET_TEMPLATE, preheader: ref || "Cethos" },
  );
  await sendBrevo({
    sender: { name: "Cethos Support", email: "donotreply@cethos.com" },
    to: [{ email, name: name || email }],
    replyTo: { email: REPLY.customer },
    subject: fr ? `Votre demande à Cethos${n ? ` (billet n° ${n})` : ""}` : `Your request to Cethos${n ? ` (ticket #${n})` : ""}`,
    htmlContent: html,
    tags: ["webchat-ticket-confirm"],
  });
}

// ── Lexi ────────────────────────────────────────────────────────────────────

// deno-lint-ignore no-explicit-any
declare const EdgeRuntime: any;

/** Keep the worker alive for work that finishes after the response. */
function background(p: Promise<unknown>) {
  const safe = p.catch((e) => console.error("webchat-visitor background", e));
  if (typeof EdgeRuntime !== "undefined" && EdgeRuntime?.waitUntil) EdgeRuntime.waitUntil(safe);
}

async function lexiTyping(topic: string, name: string, typing: boolean) {
  // sender 'staff' so bubbles already on visitors' screens show "Lexi is typing…" too.
  await admin().rpc("webchat_broadcast", {
    p_topic: topic,
    p_event: "typing",
    p_payload: { sender: "staff", ai: true, name, typing },
  });
}

async function insertAi(chatId: string, body: string): Promise<string | null> {
  const { data, error } = await admin()
    .from("webchat_messages")
    .insert({ chat_id: chatId, sender_type: "ai", body })
    .select("id")
    .single();
  if (error) {
    console.error("lexi insert", error);
    return null;
  }
  return data.id;
}

async function logTurn(chatId: string, visitorMessageId: string, question: string, r: LexiResult, messageId: string | null,
  reply: string | null, startedAt: number) {
  const unanswered = r.outcome === "handoff" && r.handoff_reason && UNANSWERED_REASONS.has(r.handoff_reason);
  const { error } = await admin().from("webchat_ai_replies").insert({
    chat_id: chatId,
    visitor_message_id: visitorMessageId,
    message_id: messageId,
    question: question.slice(0, 2000),
    reply,
    outcome: r.outcome,
    handoff_reason: r.handoff_reason,
    handoff_note: r.handoff_note ?? null,
    confidence: r.confidence,
    top_score: r.top_score,
    passages: r.passages.map((p) => ({ doc_id: p.doc_id, title: p.title, url: p.url, score: Math.round(p.score * 1000) / 1000 })),
    model: r.model,
    prompt_version: LEXI_PROMPT_VERSION,
    input_tokens: r.input_tokens,
    output_tokens: r.output_tokens,
    latency_ms: Date.now() - startedAt,
    review_status: unanswered ? "open" : "none",
  });
  if (error) console.error("lexi log", error);
}

const CLAIM_WAIT_MS = 60_000;

/**
 * After a handoff with agents online: wait CLAIM_WAIT_MS. If no agent claimed
 * the chat or replied, Lexi opens a ticket, gives the number, emails the
 * visitor a confirmation and stays on the chat (asking for an email if needed).
 */
async function watchClaim(v: Visitor, chatId: string, reason: HandoffReason, question: string, since: string,
  note: string | null) {
  await new Promise((r) => setTimeout(r, CLAIM_WAIT_MS));
  const [{ data: chat }, { count }] = await Promise.all([
    admin().from("webchat_chats").select("assigned_staff_id, status, ai_active").eq("id", chatId).maybeSingle(),
    admin().from("webchat_messages").select("id", { count: "exact", head: true })
      .eq("chat_id", chatId).eq("sender_type", "staff").gte("created_at", since),
  ]);
  if (!chat || chat.status === "closed" || chat.assigned_staff_id || chat.ai_active || (count ?? 0) > 0) return;
  const { data: cur } = await admin().from("webchat_visitors").select(VISITOR_COLUMNS).eq("id", v.id).maybeSingle();
  const cv = (cur ?? v) as Visitor;
  const fr = (cv.locale || "").startsWith("fr");
  const ticket = await openTicket(cv, chatId, reason, question, null, note);
  await insertAi(chatId, unclaimedText(ticket?.number ?? null, !!cv.email, fr));
  await admin().from("webchat_chats").update({ ai_active: true, status: "offline" }).eq("id", chatId).neq("status", "closed");
  if (ticket && cv.email) {
    await confirmTicket(cv.email, cv.name || "", ticket.number, question, fr).catch((e) => console.error("confirmTicket", e));
  }
  // unclaimedText already asks for the email; the reply is read as the email.
  if (!cv.email) await setAsked(chatId, "email");
}

/** Lexi steps back: handoff message, chat leaves Lexi, agents are told. */
async function handOff(s: AiSettings, v: Visitor, chatId: string, visitorMessageId: string, reason: HandoffReason,
  questionForEmail: string, answered = false, note: string | null = null): Promise<{ id: string | null; text: string }> {
  const online = (await team()).online;
  const fr = (v.locale || "").startsWith("fr");
  const { data: before } = await admin().from("webchat_chats").select("ai_handoff_at, ai_collecting").eq("id", chatId)
    .maybeSingle();
  // Nobody online: no away message (Raminder 2026-12-14). Lexi opens a ticket
  // for the team instead and says so; later handoffs add to the same ticket.
  const ticket = online ? null : await openTicket(v, chatId, reason, questionForEmail, null, note);
  const text = online
    ? handoffText(s, true, fr)
    : ticketText(ticket?.number ?? null, ticket ? ticket.created : !before?.ai_handoff_at, !!v.email, fr);
  // Lexi already answered and the ticket exists: no "added to your request"
  // bubble after every pricing answer (e2e 2026-12-14).
  const quiet = !online && answered && !!ticket && !ticket.created;
  const id = quiet ? null : await insertAi(chatId, text);
  if (online) {
    // Raminder 2026-12-14: staff get a push and an email; if nobody claims
    // the chat within 60 seconds, Lexi opens a ticket and lets the visitor go.
    await notifyTeam(v, chatId, questionForEmail, "handoff", null, null, note).catch((e) => console.error("notifyTeam", e));
    background(watchClaim(v, chatId, reason, questionForEmail, new Date().toISOString(), note));
  }
  // Nobody online: Lexi stays on the chat (24/7, Raminder 2026-12-14). The team
  // gets the question and the chat waits in their queue, but the visitor can
  // keep asking Lexi. With someone online, the team takes over as before.
  await admin().from("webchat_chats").update({
    ...(online ? { ai_active: false } : { status: "offline" }),
    ai_handoff_at: new Date().toISOString(),
    ai_handoff_reason: reason,
    ai_handoff_note: note,
  }).eq("id", chatId).neq("status", "closed");
  await admin().rpc("staff_push_dispatch", { p_kind: "webchat", p_id: visitorMessageId });
  if (!online) {
    if (ticket ? ticket.created : !before?.ai_handoff_at) {
      await notifyTeam(v, chatId, questionForEmail, "new_chat", ticket?.number, null, note).catch((e) => console.error("notifyTeam", e));
      if (ticket?.created && v.email) {
        await confirmTicket(v.email, v.name || "", ticket.number, questionForEmail, fr).catch((e) => console.error("confirmTicket", e));
      }
    }
    // So the team can reply, Lexi asks for any missing details in the chat.
    const { data: cur } = await admin().from("webchat_visitors").select(VISITOR_COLUMNS).eq("id", v.id).maybeSingle();
    const pending = before?.ai_collecting as DetailField | null;
    const cv = (cur ?? v) as Visitor;
    // Still waiting for a detail: don't ask again on every handoff.
    if (!pending || cv[pending] || !ticket || ticket.created) await askNext(cv, chatId, fr).catch((e) => console.error("lexi ask", e));
  }
  return { id, text };
}

async function chatHistory(chatId: string, excludeId: string): Promise<{ turns: Turn[]; aiReplies: number }> {
  const { data } = await admin()
    .from("webchat_messages")
    .select("id, sender_type, body")
    .eq("chat_id", chatId)
    .in("sender_type", ["visitor", "ai", "staff"])
    .order("created_at", { ascending: false })
    .limit(20);
  const rows = ((data ?? []) as { id: string; sender_type: string; body: string }[]).filter((m) => m.id !== excludeId).reverse();
  return {
    turns: rows.filter((m) => m.body).map((m) => ({ role: m.sender_type === "visitor" ? "visitor" : "assistant", text: m.body.slice(0, 800) })),
    aiReplies: rows.filter((m) => m.sender_type === "ai").length,
  };
}

/** Is this message still the one to answer (no newer visitor message, Lexi still on the chat)? */
async function stillCurrent(chatId: string, visitorMessageId: string): Promise<boolean> {
  const [{ data: chat }, { data: last }] = await Promise.all([
    admin().from("webchat_chats").select("ai_active, status").eq("id", chatId).maybeSingle(),
    admin().from("webchat_messages").select("id").eq("chat_id", chatId).eq("sender_type", "visitor")
      .order("created_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  return !!chat?.ai_active && chat.status !== "closed" && last?.id === visitorMessageId;
}

// ── details as questions (Lexi chats) ─────────────────────────────────────────

type DetailField = "name" | "email" | "phone";

/** How often Lexi may ask for each detail in one chat. The phone is optional. */
const MAX_ASKS: Record<DetailField, number> = { name: 2, email: 2, phone: 1 };

/** The next detail to ask for: name, then email, then phone, skipping any asked often enough. */
function nextField(v: Visitor, asked: string[]): DetailField | null {
  return (["name", "email", "phone"] as DetailField[])
    .find((f) => !v[f] && asked.filter((a) => a === f).length < MAX_ASKS[f]) ?? null;
}

function firstName(v: Visitor): string {
  return (v.name || "").trim().split(/\s+/)[0] || "";
}

function askText(field: DetailField, v: Visitor, fr: boolean, retry = false): string {
  const n = firstName(v);
  if (fr) {
    if (field === "name") return retry ? "Désolée, je n'ai pas bien saisi votre nom. Comment puis-je vous appeler ?" : "Au fait, avec qui ai-je le plaisir de clavarder ?";
    if (field === "phone") {
      return retry ? "Je n'ai pas bien saisi le numéro. Pouvez-vous l'écrire avec au moins 7 chiffres, ou répondre « passer » ?"
        : "Souhaitez-vous laisser un numéro de téléphone, au cas où nous devrions vous appeler ? C'est facultatif : répondez « passer » si vous préférez.";
    }
    return retry ? "Cette adresse courriel ne semble pas tout à fait juste. Pouvez-vous la vérifier ?"
      : `${n ? `Enchantée, ${n} ! ` : ""}À quelle adresse courriel notre équipe peut-elle vous écrire pour le suivi ?`;
  }
  if (field === "name") return retry ? "Sorry, I didn't catch your name. What should I call you?" : "By the way, who am I chatting with today?";
  if (field === "phone") {
    return retry ? "I didn't quite get that number. Could you type it with at least 7 digits, or reply \"skip\"?"
      : "Would you like to leave a phone number, in case we need to call? It's optional, so just reply \"skip\" if you'd rather not.";
  }
  return retry ? "That email doesn't look quite right. Could you check it?"
    : `${n ? `Nice to meet you, ${n}! ` : ""}What's the best email for our team to follow up with you?`;
}

function doneText(v: Visitor, fr: boolean): string {
  const n = firstName(v);
  return fr ? `Merci${n ? `, ${n}` : ""} ! Puis-je vous aider avec autre chose ?` : `Thank you${n ? `, ${n}` : ""}! What else can I help you with?`;
}

const NAME_PREFIX_RX = /^(my name is|my name's|name is|i am|i'm|im|it's|its|this is|je m'appelle|je suis|c'est|mon nom est)\s+/i;

const NOT_A_NAME_RX = /^(no|nope|nah|non|yes|yeah|yep|oui|ok|okay|sure|skip|later|pass|why|thanks|thank you|merci|hi|hello|hey|bonjour|rather not|i'd rather not|prefer not)\b/i;

/** "Skip", "no thanks", "aucun", "I don't have one": the visitor won't give this detail. */
const DECLINE_RX = /^(no|nope|nah|non|none|n\/?a|skip|pass|passer|later|plus tard|aucun(e)?|pas de|rather not|i'?d rather not|prefer not|i prefer not|i don'?t (have|want)|don'?t (have|want)|je n'ai pas|je pr[ée]f[èe]re)(?![a-zà-ÿ])/i;

/** "No, I need a translation" is about the request, not a refusal. */
const ABOUT_REQUEST_RX = /\b(i need|j'ai besoin|translat\w*|traduc\w*|tradui\w*|certif\w*|notar\w*|apostille|quote|price|cost|ircc|document|how|what|when|where|why)\b/i;

function declines(text: string): boolean {
  const t = text.trim().replace(/[’`]/g, "'");
  return DECLINE_RX.test(t) && !ABOUT_REQUEST_RX.test(t) && !/\?/.test(t) && t.split(/\s+/).length <= 8;
}

/** Pull the asked-for field out of the visitor's reply, or null if it isn't there. */
function parseField(field: DetailField, text: string): string | null {
  const t = text.trim();
  if (field === "email") {
    const m = t.match(/[^\s@<>(),;:"']+@[^\s@<>(),;:"']+\.[A-Za-z]{2,}/);
    const e = m ? m[0].replace(/[.]+$/, "").toLowerCase() : "";
    return e && EMAIL_RE.test(e) ? e.slice(0, 200) : null;
  }
  if (field === "phone") {
    const m = t.match(/\+?[\d()][\d()\-.\s]{5,23}\d/);
    const ph = m ? m[0].trim() : "";
    return ph && validPhone(ph) ? ph.slice(0, 40) : null;
  }
  const name = t.replace(NAME_PREFIX_RX, "").replace(/[.!]+$/, "").trim();
  if (name.length < 2 || name.length > 80) return null;
  if (/[?@\d]/.test(name) || name.split(/\s+/).length > 5) return null;
  if (NOT_A_NAME_RX.test(name)) return null;
  return name;
}

/**
 * Every detail in one reply, e.g. "Sam Lee, sam@x.com" or "Sam 403 555 0100".
 * Visitors often answer the name question with name and email together, and
 * Lexi used to reject that twice ("Sorry, I didn't catch that").
 */
function extractDetails(text: string): Partial<Record<DetailField, string>> {
  const out: Partial<Record<DetailField, string>> = {};
  let rest = text.trim();
  const email = parseField("email", rest);
  if (email) {
    out.email = email;
    rest = rest.replace(new RegExp(email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), " ");
  }
  const pm = rest.match(/\+?[\d()][\d()\-.\s]{5,23}\d/);
  if (pm && validPhone(pm[0].trim())) {
    out.phone = pm[0].trim().slice(0, 40);
    rest = rest.replace(pm[0], " ");
  }
  rest = rest
    .replace(/\b(and\s+)?(my\s+)?(e-?mail(\s+address)?|phone(\s+number)?|number|cell|mobile|tel)\b(\s+is)?/gi, " ")
    .replace(/[,;:/|]+/g, " ").replace(/\s+(and|et)\s*$/i, "").replace(/\s+/g, " ").trim();
  const name = rest ? parseField("name", rest) : null;
  if (name) out.name = name;
  return out;
}

/** Does the reply read like a new question rather than an answer to ours? */
function looksLikeQuestion(text: string): boolean {
  const t = text.trim();
  return /\?/.test(t) || t.split(/\s+/).length >= 4 ||
    /\b(translat\w*|certif\w*|notar\w*|apostille|quote|price|cost|how|what|when|where|why|need|want|can|could|do you|does|is it|ircc|document|birth|marriage|diploma|licen[cs]e)\b/i.test(t);
}

async function saveField(v: Visitor, field: DetailField, value: string): Promise<Visitor> {
  const patch: Record<string, unknown> = { [field]: value };
  if (field === "email") patch.customer_id = await customerIdForEmail(value);
  await admin().from("webchat_visitors").update(patch).eq("id", v.id);
  if (field === "email") {
    await admin().from("webchat_chats").update({ customer_id: patch.customer_id ?? null })
      .eq("visitor_id", v.id).neq("status", "closed");
    // A ticket opened before we had the email: send its confirmation now.
    if (!v.email) {
      const { data: t } = await admin().from("webchat_tickets").select("number, question")
        .eq("visitor_id", v.id).neq("status", "solved").order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (t) {
        await confirmTicket(value, v.name || "", t.number, t.question || "", (v.locale || "").startsWith("fr"))
          .catch((e) => console.error("confirmTicket", e));
      }
    }
  }
  return { ...v, [field]: value } as Visitor;
}

async function setCollecting(chatId: string, field: DetailField | null) {
  await admin().from("webchat_chats").update({ ai_collecting: field }).eq("id", chatId);
}

async function askedSoFar(chatId: string): Promise<string[]> {
  const { data } = await admin().from("webchat_chats").select("ai_details_asked").eq("id", chatId).maybeSingle();
  return (data?.ai_details_asked ?? []) as string[];
}

/** Lexi just asked for this detail: wait for it, and count the ask. */
async function setAsked(chatId: string, field: DetailField) {
  const asked = await askedSoFar(chatId);
  await admin().from("webchat_chats").update({ ai_collecting: field, ai_details_asked: [...asked, field] }).eq("id", chatId);
}

/** Ask for the next missing detail, if any. Returns whether Lexi asked. */
async function askNext(v: Visitor, chatId: string, fr: boolean, prefix = ""): Promise<boolean> {
  const field = nextField(v, await askedSoFar(chatId));
  if (!field) {
    await setCollecting(chatId, null);
    return false;
  }
  await insertAi(chatId, prefix + askText(field, v, fr));
  await setAsked(chatId, field);
  return true;
}

/**
 * Lexi was waiting for a detail. Returns true when this message was that detail,
 * a "no", or something unclear; false when it is a question to answer.
 */
async function collectTurn(v: Visitor, chatId: string, field: DetailField, text: string, fr: boolean): Promise<boolean> {
  // Take every missing detail the reply holds, not only the one asked for.
  const found = extractDetails(text);
  // A lone word answering the email or phone question is not a name.
  if (field !== "name" && !found.email && !found.phone) delete found.name;
  // "I need a translation" is a question, not a name.
  if (found.name && looksLikeQuestion(found.name)) delete found.name;
  let nv = v;
  for (const f of ["name", "email", "phone"] as DetailField[]) {
    const val = found[f];
    if (val && !nv[f]) nv = await saveField(nv, f, val);
  }
  if (nv !== v) {
    if (!(await askNext(nv, chatId, fr))) await insertAi(chatId, doneText(nv, fr));
    return true;
  }
  if (declines(text)) {
    // Never push: count this detail as asked often enough and move on.
    const asked = await askedSoFar(chatId);
    await admin().from("webchat_chats")
      .update({ ai_details_asked: [...asked, ...Array(MAX_ASKS[field]).fill(field)] }).eq("id", chatId);
    if (!(await askNext(v, chatId, fr, fr ? "Pas de souci. " : "No problem. "))) {
      await insertAi(chatId, fr ? "Pas de souci. Puis-je vous aider avec autre chose ?" : "No problem. Is there anything else I can help with?");
    }
    return true;
  }
  if (looksLikeQuestion(text)) {
    // Answer first (Raminder 2026-12-21); askNext may ask again afterwards.
    await setCollecting(chatId, null);
    return false;
  }
  // "Sure" or a mistyped email or phone: ask once more. Anything else goes to Lexi.
  const asked = await askedSoFar(chatId);
  const typo = field === "email" ? /@/.test(text) : field === "phone" ? /\d/.test(text) : false;
  const willing = /^(yes|yeah|yep|ok(ay)?|sure|of course|oui|d'accord|bien s[ûu]r)[\s.!]*$/i.test(text.trim());
  if ((typo || willing) && !asked.includes(`${field}_retry`)) {
    await insertAi(chatId, askText(field, v, fr, true));
    await admin().from("webchat_chats").update({ ai_details_asked: [...asked, `${field}_retry`] }).eq("id", chatId);
    return true;
  }
  await setCollecting(chatId, null);
  return false;
}

async function lexiTurn(v: Visitor, chatId: string, visitorMessageId: string, question: string) {
  const startedAt = Date.now();
  const s = await loadAiSettings();
  if (!s || s.mode === "off") {
    // Lexi was switched off mid-chat: the team takes over.
    await admin().from("webchat_chats").update({ ai_active: false }).eq("id", chatId);
    await admin().rpc("staff_push_dispatch", { p_kind: "webchat", p_id: visitorMessageId });
    return;
  }
  await lexiTyping(v.topic, s.name, true);
  const fr0 = (v.locale || "").startsWith("fr");
  const { data: cc } = await admin().from("webchat_chats").select("ai_collecting, ai_pending_question")
    .eq("id", chatId).maybeSingle();
  let collecting = (cc?.ai_collecting ?? null) as DetailField | null;
  if (cc?.ai_pending_question) {
    // A chat from before v1.3, where the question waited for the details: answer it now.
    question = `${cc.ai_pending_question}\n${question}`;
    collecting = null;
    await admin().from("webchat_chats").update({ ai_pending_question: null, ai_collecting: null }).eq("id", chatId);
  }
  if (collecting && !v[collecting]) {
    try {
      if (await collectTurn(v, chatId, collecting, question, fr0)) return;
    } catch (e) {
      console.error("lexi collect", e);
    } finally {
      await lexiTyping(v.topic, s.name, false);
    }
  }
  // Answer first (Raminder 2026-12-21). Details given along with the question
  // are kept; answerTurn asks for the rest after the answer. A bare first name
  // can't be told from any other short message, so names need an email or phone.
  const found = extractDetails(question);
  if (!found.email && !found.phone || (found.name && looksLikeQuestion(found.name))) delete found.name;
  for (const f of ["name", "email", "phone"] as DetailField[]) {
    const val = found[f];
    if (val && !v[f]) v = await saveField(v, f, val);
  }
  await answerTurn(s, v, chatId, visitorMessageId, question, startedAt);
}

/** Answer one question from the knowledge base, or hand off. */
async function answerTurn(s: AiSettings, v: Visitor, chatId: string, visitorMessageId: string, question: string,
  startedAt: number) {
  await lexiTyping(v.topic, s.name, true);
  let r: LexiResult;
  try {
    const { turns, aiReplies } = await chatHistory(chatId, visitorMessageId);
    const { count: clarifies } = await admin().from("webchat_ai_replies").select("id", { count: "exact", head: true })
      .eq("chat_id", chatId).eq("outcome", "clarify");
    r = await answer(s, question, turns, aiReplies, undefined, clarifies ?? 0);
  } catch (e) {
    console.error("lexi answer", e);
    r = {
      outcome: "handoff", reply: null, handoff_reason: "error", confidence: null, top_score: null,
      passages: [], model: null, input_tokens: null, output_tokens: null,
    };
  }
  try {
    // The visitor wrote again, or an agent joined, while Lexi was thinking.
    if (!(await stillCurrent(chatId, visitorMessageId))) return;

    const fr = (v.locale || "").startsWith("fr");
    if (r.outcome === "greeting") {
      const text = fr ? s.greeting_fr : s.greeting_en;
      const id = await insertAi(chatId, text);
      await logTurn(chatId, visitorMessageId, question, r, id, text, startedAt);
    } else if (r.outcome === "clarify" && r.reply) {
      // A follow-up question so Lexi can answer (Raminder 2026-12-14).
      const id = await insertAi(chatId, r.reply);
      await logTurn(chatId, visitorMessageId, question, r, id, r.reply, startedAt);
    } else if (r.outcome === "answered" && r.reply) {
      const id = await insertAi(chatId, r.reply);
      await logTurn(chatId, visitorMessageId, question, r, id, r.reply, startedAt);
      // Not after small talk ("How are you?"), which uses no knowledge-base passages.
      if (r.passages.length) await askNext(v, chatId, fr).catch((e) => console.error("lexi ask", e));
    } else {
      // Handoff; a partial answer (quote) goes first.
      let firstId: string | null = null;
      if (r.reply) firstId = await insertAi(chatId, r.reply);
      const h = await handOff(s, v, chatId, visitorMessageId, r.handoff_reason ?? "error", question, !!r.reply,
        r.handoff_note ?? null);
      await logTurn(chatId, visitorMessageId, question, r, firstId ?? h.id, r.reply && h.id ? `${r.reply}\n\n${h.text}` : (r.reply ?? h.text), startedAt);
    }
  } finally {
    await lexiTyping(v.topic, s.name, false);
  }
}

/** A turn that can only hand off (e.g. the visitor sent a file). */
async function lexiHandoffOnly(v: Visitor, chatId: string, visitorMessageId: string, question: string, reason: HandoffReason) {
  const s = await loadAiSettings();
  if (!s) return;
  const note = question.startsWith("📎") ? `The visitor sent a file (${question.slice(2).trim()}); Lexi doesn't read files.` : null;
  const h = await handOff(s, v, chatId, visitorMessageId, reason, question, false, note);
  await logTurn(chatId, visitorMessageId, question, {
    outcome: "handoff", reply: null, handoff_reason: reason, handoff_note: note, confidence: null, top_score: null,
    passages: [], model: null, input_tokens: null, output_tokens: null,
  }, h.id, h.text, Date.now());
}

// ── actions ─────────────────────────────────────────────────────────────────

async function actionHello(body: Record<string, unknown>, req: Request) {
  let v = await findVisitor(body.token);
  let newToken: string | undefined;
  const url = cleanUrl(body.url);
  const pageTitle = clean(body.title, 200);
  const geo = (body.geo && typeof body.geo === "object" ? body.geo : {}) as Record<string, unknown>;

  if (!v) {
    newToken = randomToken(32);
    const { data, error } = await admin()
      .from("webchat_visitors")
      .insert({
        token_hash: await sha256(newToken),
        topic: randomHex(16),
        current_url: url,
        current_title: pageTitle || null,
        referrer: cleanUrl(body.referrer),
        locale: clean(body.locale, 10) || null,
        user_agent: (req.headers.get("user-agent") || "").slice(0, 300) || null,
        country: clean(geo.country, 80) || null,
        region: clean(geo.region, 80) || null,
        city: clean(geo.city, 80) || null,
      })
      .select(VISITOR_COLUMNS)
      .single();
    if (error) throw error;
    v = data as Visitor;
    if (url) await admin().from("webchat_page_views").insert({ visitor_id: v.id, url, title: pageTitle || null });
  } else {
    await touch(v, url, pageTitle);
    const patch: Record<string, unknown> = {};
    if (clean(geo.country, 80)) {
      patch.country = clean(geo.country, 80);
      patch.region = clean(geo.region, 80) || null;
      patch.city = clean(geo.city, 80) || null;
    }
    if (clean(body.locale, 10)) patch.locale = clean(body.locale, 10);
    const ua = (req.headers.get("user-agent") || "").slice(0, 300);
    if (ua) patch.user_agent = ua;
    const ref = cleanUrl(body.referrer);
    if (ref && !ref.includes("cethos.com")) patch.referrer = ref;
    if (Object.keys(patch).length) await admin().from("webchat_visitors").update(patch).eq("id", v.id);
  }

  if (v.banned_at) return { banned: true };

  const { data: settings } = await admin()
    .from("webchat_settings")
    .select("greeting_enabled, greeting_delay_s, greeting_en, greeting_fr")
    .eq("id", 1)
    .maybeSingle();
  const fr = (clean(body.locale, 10) || v.locale || "").startsWith("fr");
  const chat = await currentChat(v.id);
  const teamNow = await team();

  return {
    ...(newToken ? { token: newToken } : {}),
    topic: v.topic,
    visitor: { name: v.name, email: v.email, phone: v.phone },
    team: teamNow,
    ai: lexiPublic(await loadAiSettings(), teamNow.online, fr),
    settings: {
      greeting_enabled: settings?.greeting_enabled ?? false,
      greeting_delay_s: settings?.greeting_delay_s ?? 20,
      greeting: (fr ? settings?.greeting_fr : settings?.greeting_en) ?? "",
    },
    chat: await chatOut(chat),
    messages: chat ? await loadMessages(chat.id) : [],
  };
}

async function actionPing(body: Record<string, unknown>) {
  const v = await requireVisitor(body.token);
  await touch(v, cleanUrl(body.url), clean(body.title, 200));
  const chat = await currentChat(v.id);
  const teamNow = await team();
  return {
    team: teamNow,
    ai_available: lexiAvailable(await loadAiSettings(), teamNow.online),
    chat_ai_active: chat?.ai_active ?? false,
    visitor: { name: v.name, email: v.email, phone: v.phone },
    chat_id: chat?.id ?? null,
    chat_status: chat?.status ?? null,
    unread: chat?.unread_visitor ?? 0,
  };
}

async function actionSend(body: Record<string, unknown>) {
  const v = await requireVisitor(body.token);
  const text = clean(body.body, MAX_MESSAGE_LEN);
  if (!text) throw new HttpError(400, "empty_message");
  await reviveLexi(v.id);
  // In a Lexi chat, Lexi asks for the details itself.
  if (!(await currentChat(v.id))?.ai_active) await requireDetailsAfterFirst(v);
  await checkRate(v);
  const chat = await openOrCreateChat(v);
  const { data, error } = await admin()
    .from("webchat_messages")
    .insert({ chat_id: chat.id, sender_type: "visitor", body: text })
    .select(MESSAGE_COLUMNS)
    .single();
  if (error) throw error;
  await admin().from("webchat_visitors").update({ last_seen_at: new Date().toISOString() }).eq("id", v.id);
  if (chat.ai_active) {
    // Lexi answers after this request returns; its reply arrives by Broadcast.
    background(lexiTurn(v, chat.id, data.id, text));
  } else if (!(await team()).online) {
    const ticket = await openTicket(v, chat.id, "nobody_online", text);
    if (ticket ? ticket.created : chat.created) {
      await notifyTeam(v, chat.id, text, "new_chat", ticket?.number).catch((e) => console.error("notifyTeam", e));
    }
  }
  const [message] = await decorateMessages([data as any]);
  return { chat_id: chat.id, message, ai_active: chat.ai_active };
}

async function actionUpload(req: Request) {
  const form = await req.formData();
  const v = await requireVisitor(form.get("token"));
  const file = form.get("file");
  if (!(file instanceof File)) throw new HttpError(400, "file_required");
  if (!(await currentChat(v.id))?.ai_active) await requireDetailsAfterFirst(v);
  await checkRate(v);
  const chat = await openOrCreateChat(v);
  const att = await storeAttachment(chat.id, file);
  const { data, error } = await admin()
    .from("webchat_messages")
    .insert({
      chat_id: chat.id,
      sender_type: "visitor",
      body: clean(form.get("body"), MAX_MESSAGE_LEN),
      attachments: [att],
    })
    .select(MESSAGE_COLUMNS)
    .single();
  if (error) throw error;
  if (chat.ai_active) {
    // Lexi doesn't read files: a document usually means a quote, so the team takes it.
    background(lexiHandoffOnly(v, chat.id, data.id, `📎 ${att.name}`, "quote"));
  } else if (chat.created && !(await team()).online) {
    await notifyTeam(v, chat.id, `📎 ${att.name}`, "new_chat").catch((e) => console.error("notifyTeam", e));
  }
  const [message] = await decorateMessages([data as any]);
  return { chat_id: chat.id, message };
}

async function actionHistory(body: Record<string, unknown>) {
  const v = await requireVisitor(body.token);
  const chat = await chatForVisitor(v.id, body.chat_id);
  const since = typeof body.since === "string" ? body.since : undefined;
  const messages = await loadMessages(chat.id, since);
  if (body.mark_read && chat.unread_visitor > 0) {
    await admin().from("webchat_chats").update({ unread_visitor: 0 }).eq("id", chat.id);
    await admin().from("webchat_messages").update({ read_at: new Date().toISOString() })
      .eq("chat_id", chat.id).eq("sender_type", "staff").is("read_at", null);
  }
  return { chat: await chatOut(chat), messages, visitor: { name: v.name, email: v.email, phone: v.phone } };
}

async function actionIdentify(body: Record<string, unknown>) {
  const v = await requireVisitor(body.token);
  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const phone = clean(body.phone, 40);
  // Name and email are required; the phone is optional but must be valid if given.
  if (name.length < 2) throw new HttpError(400, "invalid_name");
  if (!EMAIL_RE.test(email)) throw new HttpError(400, "invalid_email");
  if (phone && !validPhone(phone)) throw new HttpError(400, "invalid_phone");

  const patch: Record<string, unknown> = {};
  if (name) patch.name = name;
  if (phone) patch.phone = phone;
  if (email) {
    patch.email = email;
    patch.customer_id = await customerIdForEmail(email);
  }
  await admin().from("webchat_visitors").update(patch).eq("id", v.id);
  if (email) {
    await admin().from("webchat_chats").update({ customer_id: patch.customer_id ?? null })
      .eq("visitor_id", v.id).neq("status", "closed");
  }
  return { visitor: { name: name || v.name, email: email || v.email, phone: phone || v.phone } };
}

async function actionEnd(body: Record<string, unknown>) {
  const v = await requireVisitor(body.token);
  const chat = await chatForVisitor(v.id, body.chat_id);
  if (chat.status !== "closed") {
    await admin().from("webchat_chats")
      .update({ status: "closed", closed_at: new Date().toISOString() })
      .eq("id", chat.id);
    await admin().from("webchat_messages").insert({ chat_id: chat.id, sender_type: "system", body: "Visitor ended the chat" });
  }
  return { ok: true };
}

async function actionRate(body: Record<string, unknown>) {
  const v = await requireVisitor(body.token);
  const chat = await chatForVisitor(v.id, body.chat_id);
  const rating = body.rating === "up" || body.rating === "down" ? body.rating : null;
  if (!rating) throw new HttpError(400, "invalid_rating");
  await admin().from("webchat_chats")
    .update({ rating, rating_comment: clean(body.comment, 1000) || null })
    .eq("id", chat.id);
  return { ok: true };
}

async function actionTranscript(body: Record<string, unknown>) {
  const v = await requireVisitor(body.token);
  const chat = await chatForVisitor(v.id, body.chat_id);
  let email = clean(body.email, 200).toLowerCase() || v.email || "";
  if (!EMAIL_RE.test(email)) throw new HttpError(400, "invalid_email");
  if (email !== v.email) {
    const customerId = await customerIdForEmail(email);
    await admin().from("webchat_visitors").update({ email, customer_id: customerId }).eq("id", v.id);
  }

  // One transcript per chat every 2 minutes.
  const { count } = await admin()
    .from("webchat_messages")
    .select("id", { count: "exact", head: true })
    .eq("chat_id", chat.id)
    .eq("sender_type", "system")
    .like("body", "Transcript emailed%")
    .gt("created_at", new Date(Date.now() - 2 * 60_000).toISOString());
  if ((count ?? 0) > 0) throw new HttpError(429, "slow_down");

  const { data: rows } = await admin().from("webchat_messages").select(MESSAGE_COLUMNS)
    .eq("chat_id", chat.id).neq("sender_type", "system").order("created_at", { ascending: true }).limit(500);
  const msgs = await decorateMessages((rows ?? []) as any);
  const fr = (v.locale || "").startsWith("fr");
  const lines = msgs.map((m) => {
    const who = m.sender_type === "visitor" ? (fr ? "Vous" : "You") : m.sender_name || "Cethos";
    const when = new Date(m.created_at).toLocaleString(fr ? "fr-CA" : "en-CA", { timeZone: "America/Edmonton" });
    const files = m.attachments.map((a) => `📎 ${esc(a.name)}`).join("<br />");
    return `<p style="margin:0 0 12px"><strong>${esc(who)}</strong> <span style="color:#6b7280;font-size:12px">${esc(when)}</span><br />${esc(m.body).replace(/\n/g, "<br />")}${files ? "<br />" + files : ""}</p>`;
  });
  const html = emailShell(
    [
      title(fr ? "Transcription de votre clavardage" : "Your chat transcript"),
      lead(fr ? "Voici votre conversation avec l’équipe Cethos sur cethos.com." : "Here is your conversation with the Cethos team on cethos.com."),
      messageBlock(lines.join("") || "—"),
    ].join(""),
    { replyTo: REPLY.customer, template: TRANSCRIPT_TEMPLATE, preheader: fr ? "Votre clavardage Cethos" : "Your Cethos chat" },
  );
  await sendBrevo({
    sender: { name: "Cethos Translation Services", email: "donotreply@cethos.com" },
    to: [{ email, name: v.name || email }],
    replyTo: { email: REPLY.customer },
    subject: fr ? "Votre clavardage avec Cethos" : "Your chat with Cethos",
    htmlContent: html,
    tags: ["webchat-transcript"],
  });
  await admin().from("webchat_messages").insert({ chat_id: chat.id, sender_type: "system", body: `Transcript emailed to ${email}` });
  return { ok: true };
}

async function actionOffline(body: Record<string, unknown>, files: File[] = []) {
  const v = await requireVisitor(body.token);
  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const phone = clean(body.phone, 40);
  // From the support page's ticket form (cethos.com/contact#support), with an optional order number.
  const support = body.source === "support";
  const orderRef = clean(body.order, 60);
  const message = clean(body.message, MAX_MESSAGE_LEN);
  const text = support && orderRef && message ? `Order: ${orderRef}\n${message}` : message;
  const category = support && typeof body.category === "string" && TICKET_CATEGORIES[body.category] ? body.category : null;
  if (support && !category) throw new HttpError(400, "invalid_category");
  if (files.length > MAX_TICKET_FILES) throw new HttpError(400, "too_many_files");
  for (const f of files) {
    if (f.size > MAX_FILE_BYTES) throw new HttpError(413, "file_too_large");
    if (!ALLOWED_MIME.has(f.type || "application/octet-stream")) throw new HttpError(415, "file_type_not_allowed");
  }
  if (name.length < 2) throw new HttpError(400, "invalid_name");
  if (!EMAIL_RE.test(email)) throw new HttpError(400, "invalid_email");
  if (!validPhone(phone)) throw new HttpError(400, "invalid_phone");
  if (!text) throw new HttpError(400, "empty_message");

  const { count } = await admin()
    .from("webchat_chats")
    .select("id", { count: "exact", head: true })
    .eq("visitor_id", v.id)
    .eq("status", "offline")
    .gt("created_at", new Date(Date.now() - 3600_000).toISOString());
  if ((count ?? 0) >= MAX_OFFLINE_PER_HOUR) throw new HttpError(429, "too_many");

  const customerId = await customerIdForEmail(email);
  await admin().from("webchat_visitors")
    .update({ name, email, phone: phone || v.phone, customer_id: customerId })
    .eq("id", v.id);
  const { data: chat, error } = await admin()
    .from("webchat_chats")
    .insert({ visitor_id: v.id, customer_id: customerId, started_url: v.current_url, status: "offline" })
    .select("id")
    .single();
  if (error) throw error;
  const atts: Attachment[] = [];
  for (const f of files) atts.push(await storeAttachment(chat.id, f));
  await admin().from("webchat_messages").insert({ chat_id: chat.id, sender_type: "visitor", body: text, attachments: atts });
  const ticket = await openTicket(v, chat.id, support ? "support_form" : "left_message", text, category);
  const forEmail = text + (atts.length ? "\n\n" + atts.map((a) => `📎 ${a.name}`).join("\n") : "");
  await notifyTeam({ ...v, name, email, phone: phone || v.phone }, chat.id, forEmail, "offline", ticket?.number, category)
    .catch((e) => console.error("notifyTeam", e));
  await confirmTicket(email, name, ticket?.number ?? null, text, (v.locale || "").startsWith("fr"), category, atts)
    .catch((e) => console.error("confirmTicket", e));
  return { chat_id: chat.id, ticket: ticket?.number ?? null };
}

// ── entry ───────────────────────────────────────────────────────────────────

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  try {
    if ((req.headers.get("content-type") || "").includes("multipart/form-data")) {
      if (new URL(req.url).searchParams.get("action") === "offline") {
        // Contact-page ticket with attachments.
        const form = await req.formData();
        const fields: Record<string, unknown> = {};
        const files: File[] = [];
        for (const [k, val] of form.entries()) {
          if (val instanceof File) { if (k === "file" && val.size > 0) files.push(val); } else fields[k] = val;
        }
        return json(await actionOffline(fields, files));
      }
      return json(await actionUpload(req));
    }
    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return json({ error: "invalid_json" }, 400);
    }
    switch (body.action) {
      case "hello":
        return json(await actionHello(body, req));
      case "ping":
        return json(await actionPing(body));
      case "send":
        return json(await actionSend(body));
      case "history":
        return json(await actionHistory(body));
      case "identify":
        return json(await actionIdentify(body));
      case "end":
        return json(await actionEnd(body));
      case "rate":
        return json(await actionRate(body));
      case "transcript":
        return json(await actionTranscript(body));
      case "offline":
        return json(await actionOffline(body));
      default:
        return json({ error: "unknown_action" }, 400);
    }
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.code }, e.status);
    console.error("webchat-visitor error", e);
    return json({ error: "server_error" }, 500);
  }
});

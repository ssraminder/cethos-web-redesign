// i18n-machine-translate
// Fills a website locale in cethosweb_i18n_translations from the published
// English rows, using Claude. Rows are inserted as status 'published' with a
// "NOT REVIEWED" translator_note (confirmed_at NULL = not reviewed), the same
// marker used for the French machine translations of 14 Dec 2026.
//
// POST { token, locale, namespace_ids?: string[], max_rows?: number }
// token must match public.zz_i18n_mt_token (service-role only table), so the
// public anon key alone cannot spend API credits.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const LANG: Record<string, string> = {
  es: "Spanish (neutral Latin American Spanish, understood across Canada and the Americas; use 'usted')",
  fr: "Canadian French",
};
const MODEL = "claude-sonnet-4-6";
const BATCH = 40;

type Row = { namespace_id: string; key: string; segment_index: number; value: string; is_html: boolean; context_note: string | null };

async function translate(texts: string[], lang: string): Promise<string[]> {
  const prompt = `You translate website copy for Cethos (a Canadian translation company: certified translation, life sciences / linguistic validation, localization) from English into ${lang}.

Rules:
- Professional, natural marketing tone. Not word-for-word.
- Keep HTML tags, attributes and entities exactly as they are. Keep placeholders such as {city}, {count}, {name} unchanged.
- Keep brand and programme names: Cethos, Cethos Solutions, Cethos Linguistics, IRCC, IQAS, WES, ISO 17100, ISPOR, FDA, EMA, OQLF, PNP names, etc. Keep acronyms such as PRO, ClinRO, eCOA.
- Prices: write the amount in the target-language style but do not change numbers.
- If a text is only a URL, code, an email, a phone number or a proper name, return it unchanged.
- Return ONLY a JSON array of ${texts.length} strings, in the same order. No commentary.

Input JSON array:
${JSON.stringify(texts)}`;
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": Deno.env.get("ANTHROPIC_API_KEY")!,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({ model: MODEL, max_tokens: 16000, messages: [{ role: "user", content: prompt }] }),
    });
    if (res.status === 429 || res.status >= 500) { await new Promise((r) => setTimeout(r, 5000 * (attempt + 1))); continue; }
    if (!res.ok) throw new Error(`anthropic ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const data = await res.json();
    const text: string = data.content?.[0]?.text ?? "";
    const json = text.slice(text.indexOf("["), text.lastIndexOf("]") + 1);
    try {
      const arr = JSON.parse(json);
      if (Array.isArray(arr) && arr.length === texts.length && arr.every((s) => typeof s === "string")) return arr;
    } catch (_) { /* retry */ }
  }
  throw new Error("translation batch failed after retries");
}

Deno.serve(async (req) => {
  try {
    const body = await req.json().catch(() => ({}));
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: tok } = await sb.from("zz_i18n_mt_token").select("token").eq("id", 1).single();
    if (!tok?.token || body.token !== tok.token) return new Response(JSON.stringify({ error: "unauthorized" }), { status: 401 });

    const locale: string = body.locale;
    if (!LANG[locale]) return new Response(JSON.stringify({ error: "unsupported locale" }), { status: 400 });
    const maxRows = Math.min(Number(body.max_rows) || 200, 400);

    // English rows (paged) and existing target rows.
    const fetchAll = async (loc: string, onlyPublished: boolean) => {
      const out: Row[] = [];
      for (let from = 0; ; from += 1000) {
        let q = sb.from("cethosweb_i18n_translations")
          .select("namespace_id,key,segment_index,value,is_html,context_note")
          .eq("locale", loc).order("id").range(from, from + 999);
        if (onlyPublished) q = q.eq("status", "published");
        if (Array.isArray(body.namespace_ids) && body.namespace_ids.length) q = q.in("namespace_id", body.namespace_ids);
        const { data, error } = await q;
        if (error) throw error;
        out.push(...(data as Row[]));
        if (!data || data.length < 1000) break;
      }
      return out;
    };
    const en = await fetchAll("en", true);
    const have = new Set((await fetchAll(locale, false)).map((r) => `${r.namespace_id}|${r.key}|${r.segment_index}`));
    const todo = en.filter((r) => r.value && r.value.trim() && !have.has(`${r.namespace_id}|${r.key}|${r.segment_index}`)).slice(0, maxRows);

    const batches: Row[][] = [];
    for (let i = 0; i < todo.length; i += BATCH) batches.push(todo.slice(i, i + BATCH));
    let inserted = 0; const errors: string[] = [];
    // 3 batches in parallel to stay within the function time limit.
    for (let i = 0; i < batches.length; i += 3) {
      await Promise.all(batches.slice(i, i + 3).map(async (b) => {
        try {
          const out = await translate(b.map((r) => r.value), LANG[locale]);
          const rows = b.map((r, j) => ({
            namespace_id: r.namespace_id, key: r.key, segment_index: r.segment_index, locale,
            value: out[j], is_html: r.is_html, context_note: r.context_note, status: "published",
            translator_note: `MT (${MODEL}) published ${new Date().toISOString().slice(0, 10)}, NOT REVIEWED`,
            updated_by: `claude-${locale}-mt`,
          }));
          const { error } = await sb.from("cethosweb_i18n_translations")
            .upsert(rows, { onConflict: "namespace_id,key,segment_index,locale", ignoreDuplicates: true });
          if (error) throw error;
          inserted += rows.length;
        } catch (e) { errors.push(String(e).slice(0, 300)); }
      }));
    }
    const remaining = en.filter((r) => r.value && r.value.trim()).length - have.size - inserted;
    return new Response(JSON.stringify({ locale, attempted: todo.length, inserted, remaining_estimate: remaining, errors }), { headers: { "content-type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 });
  }
});

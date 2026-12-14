-- ============================================================================
-- 020_lexi_ai — "Lexi · Cethos AI Assistant" in the website chat
--
-- Lexi answers visitors from a knowledge base staff control (no fine-tuning):
--   * webchat_ai_settings   persona, mode, guardrail instructions, handoff text
--   * webchat_kb_docs       knowledge sources: cethos.com pages, FAQs, uploaded
--                           files, answers saved from past chats
--   * webchat_kb_chunks     gte-small (384-dim) passages of those sources
--   * webchat_ai_replies    append-only audit of every Lexi turn: question,
--                           passages used, scores, model, outcome, feedback
--
-- Messages from Lexi are webchat_messages with sender_type 'ai'.
-- A chat Lexi is handling has webchat_chats.ai_active = true. Lexi steps back
-- (ai_active = false) when it hands off, when an agent joins / sends, or when
-- the per-chat reply cap is hit. While Lexi handles a chat, visitor messages do
-- not push agents; the handoff does.
--
-- Written by edge functions (service role): webchat-visitor (Lexi turns),
-- webchat-ai-admin (settings, knowledge, feedback). Read by Cethos Chat through
-- RLS (staff_has_webchat_access()).
-- ============================================================================

create extension if not exists vector with schema extensions;

-- 1. Settings (singleton) ----------------------------------------------------
create table if not exists public.webchat_ai_settings (
  id                 int primary key default 1 check (id = 1),
  -- off | offline (only when no agent is online) | always (first responder)
  mode               text not null default 'off' check (mode in ('off', 'offline', 'always')),
  name               text not null default 'Lexi',
  title_en           text not null default 'Cethos AI Assistant',
  title_fr           text not null default 'Assistante IA de Cethos',
  avatar_url         text,
  greeting_en        text not null default 'Hi, I’m Lexi, Cethos’s AI assistant. I can answer questions about our translation services, pricing and how ordering works. What can I help you with?',
  greeting_fr        text not null default 'Bonjour, je suis Lexi, l’assistante IA de Cethos. Je peux répondre à vos questions sur nos services de traduction, nos prix et nos commandes. Comment puis-je vous aider ?',
  instructions       text not null default
'- Be warm, brief and professional. Two to four short sentences is usually enough.
- Never give a binding quote, a final price for a specific document, or a guaranteed turnaround. You may share published starting prices and typical turnaround times from the sources, and say a team member confirms the exact quote.
- For a quote, point visitors to the online quote form (https://cethos.com/get-quote) or offer to connect them with the team.
- Never promise that a translation will be accepted by a specific authority beyond what the sources say.
- Do not ask for or discuss payment card details.',
  handoff_online_en  text not null default 'I’ll bring in a member of our team to help with this. They’ll reply here in a moment.',
  handoff_online_fr  text not null default 'Je fais appel à un membre de notre équipe pour vous aider. Il vous répondra ici dans un instant.',
  handoff_offline_en text not null default 'Our team is away right now, so I’ve passed your question on. Please leave your name, email and phone below and we’ll get back to you by email as soon as we’re in.',
  handoff_offline_fr text not null default 'Notre équipe est absente pour le moment, j’ai donc transmis votre question. Laissez votre nom, courriel et téléphone ci-dessous et nous vous répondrons par courriel dès notre retour.',
  min_score          real not null default 0.83 check (min_score between 0.5 and 0.99),
  max_replies        integer not null default 10 check (max_replies between 1 and 50),
  updated_at         timestamptz not null default now(),
  updated_by         uuid references public.staff_users(id) on delete set null
);
insert into public.webchat_ai_settings (id) values (1) on conflict (id) do nothing;
comment on table public.webchat_ai_settings is 'Lexi (website chat AI assistant) settings. Edited in Cethos Chat → Lexi (admins).';

-- 2. Knowledge base ------------------------------------------------------------
create table if not exists public.webchat_kb_docs (
  id                 uuid primary key default gen_random_uuid(),
  source_type        text not null check (source_type in ('page', 'faq', 'file', 'text')),
  title              text not null,
  url                text,
  content            text not null default '',
  -- sha256 of title/url/content once indexed; 'pending:<hash>' while chunks are being embedded
  content_hash       text,
  chunk_count        integer not null default 0,
  enabled            boolean not null default true,
  origin_chat_id     uuid references public.webchat_chats(id) on delete set null,
  origin_message_id  uuid references public.webchat_messages(id) on delete set null,
  file_name          text,
  created_by         uuid references public.staff_users(id) on delete set null,
  updated_by         uuid references public.staff_users(id) on delete set null,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  indexed_at         timestamptz
);
create unique index if not exists webchat_kb_docs_page_url_idx on public.webchat_kb_docs (url) where source_type = 'page';
create index if not exists webchat_kb_docs_type_idx on public.webchat_kb_docs (source_type, updated_at desc);

create table if not exists public.webchat_kb_chunks (
  id         uuid primary key default gen_random_uuid(),
  doc_id     uuid not null references public.webchat_kb_docs(id) on delete cascade,
  ord        integer not null,
  heading    text,
  content    text not null,
  embedding  extensions.vector(384) not null
);
create index if not exists webchat_kb_chunks_doc_idx on public.webchat_kb_chunks (doc_id, ord);
create index if not exists webchat_kb_chunks_embedding_idx
  on public.webchat_kb_chunks using hnsw (embedding extensions.vector_cosine_ops);

-- 3. Lexi turns (audit, append-only except feedback / review columns) ----------
create table if not exists public.webchat_ai_replies (
  id                  uuid primary key default gen_random_uuid(),
  chat_id             uuid not null references public.webchat_chats(id) on delete cascade,
  visitor_message_id  uuid references public.webchat_messages(id) on delete set null,
  message_id          uuid references public.webchat_messages(id) on delete set null,  -- Lexi's message
  question            text not null,
  reply               text,
  -- answered: Lexi replied from the sources; handoff: passed to the team; greeting: small talk
  outcome             text not null check (outcome in ('answered', 'handoff', 'greeting', 'error')),
  handoff_reason      text check (handoff_reason in ('human_requested', 'low_confidence', 'no_answer', 'quote',
                                                     'complaint', 'sensitive', 'reply_cap', 'error')),
  confidence          text check (confidence in ('high', 'medium', 'low')),
  top_score           real,
  passages            jsonb not null default '[]'::jsonb,   -- [{doc_id,title,url,score}]
  model               text,
  prompt_version      text,
  input_tokens        integer,
  output_tokens       integer,
  latency_ms          integer,
  feedback            text check (feedback in ('up', 'down')),
  feedback_note       text,
  feedback_by         uuid references public.staff_users(id) on delete set null,
  feedback_at         timestamptz,
  -- unanswered-questions queue: open → resolved (answer added) / dismissed
  review_status       text not null default 'none' check (review_status in ('none', 'open', 'resolved', 'dismissed')),
  resolved_doc_id     uuid references public.webchat_kb_docs(id) on delete set null,
  reviewed_by         uuid references public.staff_users(id) on delete set null,
  reviewed_at         timestamptz,
  created_at          timestamptz not null default now()
);
create index if not exists webchat_ai_replies_chat_idx on public.webchat_ai_replies (chat_id, created_at);
create index if not exists webchat_ai_replies_message_idx on public.webchat_ai_replies (message_id) where message_id is not null;
create index if not exists webchat_ai_replies_review_idx on public.webchat_ai_replies (review_status, created_at desc) where review_status = 'open';
create index if not exists webchat_ai_replies_created_idx on public.webchat_ai_replies (created_at desc);

-- Question, reply, passages and model can't change once written.
create or replace function public.webchat_ai_replies_guard()
returns trigger language plpgsql set search_path = public, pg_temp as $$
begin
  if NEW.question is distinct from OLD.question or NEW.reply is distinct from OLD.reply
     or NEW.passages is distinct from OLD.passages or NEW.model is distinct from OLD.model
     or NEW.outcome is distinct from OLD.outcome or NEW.top_score is distinct from OLD.top_score
     or NEW.chat_id is distinct from OLD.chat_id or NEW.created_at is distinct from OLD.created_at then
    raise exception 'webchat_ai_replies: only feedback and review fields can change';
  end if;
  return NEW;
end $$;
drop trigger if exists trg_webchat_ai_replies_guard on public.webchat_ai_replies;
create trigger trg_webchat_ai_replies_guard before update on public.webchat_ai_replies
  for each row execute function public.webchat_ai_replies_guard();

-- 4. Messages + chats ----------------------------------------------------------
alter table public.webchat_messages drop constraint if exists webchat_messages_sender_type_check;
alter table public.webchat_messages add constraint webchat_messages_sender_type_check
  check (sender_type in ('visitor', 'staff', 'system', 'ai'));

alter table public.webchat_chats add column if not exists ai_active boolean not null default false;
alter table public.webchat_chats add column if not exists ai_handoff_at timestamptz;
alter table public.webchat_chats add column if not exists ai_handoff_reason text;

-- 5. RLS -----------------------------------------------------------------------
alter table public.webchat_ai_settings enable row level security;
alter table public.webchat_kb_docs     enable row level security;
alter table public.webchat_kb_chunks   enable row level security;
alter table public.webchat_ai_replies  enable row level security;

drop policy if exists webchat_ai_settings_staff_select on public.webchat_ai_settings;
create policy webchat_ai_settings_staff_select on public.webchat_ai_settings
  for select to authenticated using (public.staff_has_webchat_access());
drop policy if exists webchat_kb_docs_staff_select on public.webchat_kb_docs;
create policy webchat_kb_docs_staff_select on public.webchat_kb_docs
  for select to authenticated using (public.staff_has_webchat_access());
drop policy if exists webchat_ai_replies_staff_select on public.webchat_ai_replies;
create policy webchat_ai_replies_staff_select on public.webchat_ai_replies
  for select to authenticated using (public.staff_has_webchat_access());
-- webchat_kb_chunks: no client access (service role only).

-- 6. Matching (service role only) ---------------------------------------------
create or replace function public.webchat_kb_match(q extensions.vector(384), k int default 6)
returns table (chunk_id uuid, doc_id uuid, title text, source_type text, url text, heading text, content text, score real)
language sql stable security definer set search_path = public, extensions as $$
  select c.id, d.id, d.title, d.source_type, d.url, c.heading, c.content,
         (1 - (c.embedding <=> q))::real
    from webchat_kb_chunks c
    join webchat_kb_docs d on d.id = c.doc_id
   where d.enabled and d.content_hash is not null and d.content_hash not like 'pending:%'
   order by c.embedding <=> q
   limit greatest(1, least(k, 20));
$$;
revoke all on function public.webchat_kb_match(extensions.vector, int) from public, anon, authenticated;
grant execute on function public.webchat_kb_match(extensions.vector, int) to service_role;

-- Broadcast to a visitor's bubble from an edge function (Lexi typing).
create or replace function public.webchat_broadcast(p_topic text, p_event text, p_payload jsonb)
returns void language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform realtime.send(p_payload, p_event, 'webchat:' || p_topic, false);
exception when others then
  raise warning 'webchat_broadcast: %', sqlerrm;
end $$;
revoke all on function public.webchat_broadcast(text, text, jsonb) from public, anon, authenticated;
grant execute on function public.webchat_broadcast(text, text, jsonb) to service_role;

-- The handoff pushes agents itself (webchat-visitor, service role).
grant execute on function public.staff_push_dispatch(text, uuid) to service_role;

-- 7. Message trigger: Lexi messages count as unread for the visitor; while Lexi
--    handles a chat, visitor messages don't push agents. -----------------------
create or replace function public.webchat_v2_on_message()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_topic    text;
  v_name     text;
  v_avatar   text;
  v_summary  text;
  v_payload  jsonb;
  v_ai       boolean;
begin
  v_summary := nullif(left(NEW.body, 300), '');
  if v_summary is null and jsonb_array_length(NEW.attachments) > 0 then
    v_summary := '📎 ' || coalesce(NEW.attachments -> 0 ->> 'name', 'File');
  end if;

  update public.webchat_chats c
     set last_message_at     = NEW.created_at,
         last_message_text   = coalesce(v_summary, c.last_message_text),
         last_message_sender = NEW.sender_type,
         unread_staff   = case when NEW.sender_type = 'visitor' then c.unread_staff + 1 else c.unread_staff end,
         unread_visitor = case when NEW.sender_type in ('staff', 'ai') then c.unread_visitor + 1 else c.unread_visitor end,
         first_response_at = case when NEW.sender_type = 'staff' and c.first_response_at is null
                                  then NEW.created_at else c.first_response_at end,
         -- An agent's message means the team has taken over from Lexi.
         ai_active = case when NEW.sender_type = 'staff' then false else c.ai_active end
   where c.id = NEW.chat_id
   returning c.ai_active into v_ai;

  begin
    select v.topic into v_topic
      from public.webchat_chats c join public.webchat_visitors v on v.id = c.visitor_id
     where c.id = NEW.chat_id;

    if NEW.staff_id is not null then
      select split_part(coalesce(full_name, ''), ' ', 1), avatar_url
        into v_name, v_avatar
        from public.staff_users where id = NEW.staff_id;
    elsif NEW.sender_type = 'ai' then
      select name, avatar_url into v_name, v_avatar from public.webchat_ai_settings where id = 1;
    end if;

    v_payload := jsonb_build_object(
      'id',          NEW.id,
      'chat_id',     NEW.chat_id,
      'sender_type', NEW.sender_type,
      'sender_name', nullif(v_name, ''),
      'sender_avatar', v_avatar,
      'body',        NEW.body,
      'attachments', (select coalesce(jsonb_agg(jsonb_build_object(
                         'name', a ->> 'name', 'mime', a ->> 'mime', 'size', (a ->> 'size')::bigint)), '[]'::jsonb)
                        from jsonb_array_elements(NEW.attachments) a),
      'created_at',  NEW.created_at
    );
    if v_topic is not null then
      perform realtime.send(v_payload, 'message', 'webchat:' || v_topic, false);
    end if;
  exception when others then
    raise warning 'webchat_v2_on_message: broadcast failed: %', sqlerrm;
  end;

  if NEW.sender_type = 'visitor' and not coalesce(v_ai, false) then
    perform public.staff_push_dispatch('webchat', NEW.id);
  end if;

  return NEW;
end;
$$;
revoke execute on function public.webchat_v2_on_message() from public, anon, authenticated;

-- 8. Joining a chat takes it over from Lexi ------------------------------------
create or replace function public.chat_claim(p_chat_id uuid, p_force boolean default false)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_me uuid := public.webchat_current_staff_id();
  v_prev uuid;
  v_name text;
begin
  if v_me is null then
    raise exception 'webchat access required' using errcode = '42501';
  end if;
  select assigned_staff_id into v_prev from public.webchat_chats where id = p_chat_id for update;
  if not found then raise exception 'chat not found'; end if;
  if v_prev is not distinct from v_me then
    update public.webchat_chats set ai_active = false where id = p_chat_id and ai_active;
    return;
  end if;
  if v_prev is not null and not p_force then
    raise exception 'chat already assigned' using errcode = 'P0001';
  end if;
  update public.webchat_chats set assigned_staff_id = v_me, ai_active = false,
         status = case when status = 'closed' then 'open' else status end
   where id = p_chat_id;
  select split_part(full_name, ' ', 1) into v_name from public.staff_users where id = v_me;
  insert into public.webchat_messages (chat_id, sender_type, body)
  values (p_chat_id, 'system', coalesce(v_name, 'An agent') || ' joined the chat');
end;
$$;
revoke execute on function public.chat_claim(uuid, boolean) from public, anon;
grant execute on function public.chat_claim(uuid, boolean) to authenticated;

-- 9. Chat list carries the Lexi state (return type changes → drop first) --------
drop function if exists public.chat_list_chats(text, text, uuid, integer);
create or replace function public.chat_list_chats(
  p_tab text default 'open',
  p_search text default null,
  p_chat_id uuid default null,
  p_limit integer default 100
)
returns table (
  id uuid, visitor_id uuid, customer_id uuid, status text, started_by text,
  assigned_staff_id uuid, assigned_name text,
  display_name text, email text, phone text,
  created_at timestamptz, first_response_at timestamptz,
  last_message_at timestamptz, last_message_text text, last_message_sender text,
  unread_staff integer, rating text, rating_comment text, tags text[], notes text,
  closed_at timestamptz,
  visitor_last_seen_at timestamptz, visitor_current_url text, visitor_current_title text,
  country text, city text, topic text,
  ai_active boolean, ai_handoff_reason text
)
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_me uuid := public.webchat_current_staff_id();
  v_q  text := nullif(trim(coalesce(p_search, '')), '');
begin
  if v_me is null then
    raise exception 'webchat access required' using errcode = '42501';
  end if;

  return query
  select c.id, c.visitor_id, c.customer_id, c.status, c.started_by,
         c.assigned_staff_id, su.full_name::text,
         coalesce(nullif(v.name, ''), nullif(v.email, ''),
                  'Visitor #' || upper(left(replace(v.id::text, '-', ''), 4))),
         v.email, v.phone,
         c.created_at, c.first_response_at,
         c.last_message_at, c.last_message_text, c.last_message_sender,
         c.unread_staff, c.rating, c.rating_comment, c.tags, c.notes,
         c.closed_at,
         v.last_seen_at, v.current_url, v.current_title,
         v.country, v.city, v.topic,
         c.ai_active, c.ai_handoff_reason
    from public.webchat_chats c
    join public.webchat_visitors v on v.id = c.visitor_id
    left join public.staff_users su on su.id = c.assigned_staff_id
   where (p_chat_id is not null and c.id = p_chat_id)
      or (p_chat_id is null and (
            (p_tab = 'incoming' and c.status <> 'closed' and c.assigned_staff_id is null)
         or (p_tab = 'mine'     and c.status <> 'closed' and c.assigned_staff_id = v_me)
         or (p_tab = 'open'     and c.status <> 'closed')
         or (p_tab = 'closed'   and c.status = 'closed')
         or (p_tab = 'all')
        ) and (
            v_q is null
         or v.name ilike '%' || v_q || '%'
         or v.email ilike '%' || v_q || '%'
         or c.last_message_text ilike '%' || v_q || '%'
         or exists (select 1 from public.webchat_messages m
                     where m.chat_id = c.id and m.body ilike '%' || v_q || '%')
        ))
   -- Chats Lexi is handling sort below chats waiting on a person.
   order by (c.unread_staff > 0 and not c.ai_active) desc, c.last_message_at desc nulls last, c.created_at desc
   limit greatest(1, least(p_limit, 500));
end;
$$;
revoke execute on function public.chat_list_chats(text, text, uuid, integer) from public, anon;
grant execute on function public.chat_list_chats(text, text, uuid, integer) to authenticated;

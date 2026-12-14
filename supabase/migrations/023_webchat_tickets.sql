-- 023_webchat_tickets — tickets for website chats nobody could answer live.
--
-- Raminder (2026-12-14): "No away message for AI. If an agent is away, there
-- should be a ticket generation module that generates a ticket for the agent
-- when the agent is back." A ticket is opened when Lexi hands off (or a visitor
-- writes) while no agent is online, and when a visitor leaves a message.
-- The conversation itself stays in webchat_messages; the ticket tracks who owns
-- it and whether it is done. One unsolved ticket per chat.
--
-- Status: open (waiting on us) → pending (we replied, waiting on the visitor)
-- → solved. A visitor message on a pending ticket puts it back to open.

create sequence if not exists public.webchat_ticket_number_seq start 1001;

create table if not exists public.webchat_tickets (
  id                 uuid primary key default gen_random_uuid(),
  number             integer not null unique default nextval('public.webchat_ticket_number_seq'),
  chat_id            uuid not null references public.webchat_chats(id) on delete cascade,
  visitor_id         uuid not null references public.webchat_visitors(id) on delete cascade,
  status             text not null default 'open' check (status in ('open', 'pending', 'solved')),
  reason             text,            -- Lexi handoff reason, or nobody_online / left_message
  question           text,            -- what the visitor asked
  assigned_staff_id  uuid references public.staff_users(id) on delete set null,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  first_response_at  timestamptz,
  solved_at          timestamptz,
  solved_by_staff_id uuid references public.staff_users(id) on delete set null
);
alter sequence public.webchat_ticket_number_seq owned by public.webchat_tickets.number;

create unique index if not exists webchat_tickets_one_unsolved_per_chat
  on public.webchat_tickets (chat_id) where status <> 'solved';
create index if not exists webchat_tickets_status_idx on public.webchat_tickets (status, created_at desc);

alter table public.webchat_tickets enable row level security;
drop policy if exists webchat_tickets_staff_select on public.webchat_tickets;
create policy webchat_tickets_staff_select on public.webchat_tickets
  for select to authenticated using (public.staff_has_webchat_access());

do $$ begin
  alter publication supabase_realtime add table public.webchat_tickets;
exception when duplicate_object then null; end $$;

-- Replies move the ticket along: staff reply → pending, visitor reply → open.
create or replace function public.webchat_ticket_on_message()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if NEW.sender_type = 'staff' then
    update public.webchat_tickets t
       set status = case when t.status = 'open' then 'pending' else t.status end,
           first_response_at = coalesce(t.first_response_at, NEW.created_at),
           assigned_staff_id = coalesce(t.assigned_staff_id, NEW.staff_id),
           updated_at = now()
     where t.chat_id = NEW.chat_id and t.status <> 'solved';
  elsif NEW.sender_type = 'visitor' then
    update public.webchat_tickets t
       set status = 'open', updated_at = now()
     where t.chat_id = NEW.chat_id and t.status = 'pending';
  end if;
  return NEW;
end;
$$;

drop trigger if exists webchat_ticket_on_message on public.webchat_messages;
create trigger webchat_ticket_on_message
  after insert on public.webchat_messages
  for each row execute function public.webchat_ticket_on_message();

-- List tickets for Cethos Chat. p_view: open (open + pending), mine, solved, all.
create or replace function public.chat_list_tickets(p_view text default 'open', p_limit integer default 200)
returns table (
  id uuid, number integer, chat_id uuid, visitor_id uuid, status text, reason text, question text,
  assigned_staff_id uuid, assigned_name text,
  created_at timestamptz, updated_at timestamptz, first_response_at timestamptz, solved_at timestamptz,
  display_name text, email text, phone text,
  visitor_last_seen_at timestamptz, last_message_at timestamptz, last_message_text text,
  last_message_sender text, unread_staff integer
)
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_me uuid := public.webchat_current_staff_id();
begin
  if v_me is null then
    raise exception 'webchat access required' using errcode = '42501';
  end if;
  return query
  select t.id, t.number, t.chat_id, t.visitor_id, t.status, t.reason, t.question,
         t.assigned_staff_id, su.full_name::text,
         t.created_at, t.updated_at, t.first_response_at, t.solved_at,
         coalesce(nullif(v.name, ''), nullif(v.email, ''),
                  'Visitor #' || upper(left(replace(v.id::text, '-', ''), 4))),
         v.email, v.phone,
         v.last_seen_at, c.last_message_at, c.last_message_text, c.last_message_sender, c.unread_staff
    from public.webchat_tickets t
    join public.webchat_chats c on c.id = t.chat_id
    join public.webchat_visitors v on v.id = t.visitor_id
    left join public.staff_users su on su.id = t.assigned_staff_id
   where (p_view = 'open'   and t.status <> 'solved')
      or (p_view = 'mine'   and t.status <> 'solved' and t.assigned_staff_id = v_me)
      or (p_view = 'solved' and t.status = 'solved')
      or (p_view = 'all')
   order by (t.status = 'open') desc, t.created_at asc
   limit greatest(1, least(p_limit, 500));
end;
$$;
revoke execute on function public.chat_list_tickets(text, integer) from public, anon;
grant execute on function public.chat_list_tickets(text, integer) to authenticated;

-- Take a ticket: it and its chat are assigned to me.
create or replace function public.chat_ticket_claim(p_ticket_id uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_me uuid := public.webchat_current_staff_id();
  v_chat uuid;
begin
  if v_me is null then
    raise exception 'webchat access required' using errcode = '42501';
  end if;
  update public.webchat_tickets set assigned_staff_id = v_me, updated_at = now()
   where id = p_ticket_id
   returning chat_id into v_chat;
  if v_chat is null then raise exception 'ticket not found'; end if;
  perform public.chat_claim(v_chat, true);
end;
$$;
revoke execute on function public.chat_ticket_claim(uuid) from public, anon;
grant execute on function public.chat_ticket_claim(uuid) to authenticated;

-- Solve or reopen a ticket.
create or replace function public.chat_ticket_set_status(p_ticket_id uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_me uuid := public.webchat_current_staff_id();
begin
  if v_me is null then
    raise exception 'webchat access required' using errcode = '42501';
  end if;
  if p_status not in ('open', 'pending', 'solved') then
    raise exception 'invalid status';
  end if;
  update public.webchat_tickets
     set status = p_status,
         solved_at = case when p_status = 'solved' then now() else null end,
         solved_by_staff_id = case when p_status = 'solved' then v_me else null end,
         assigned_staff_id = coalesce(assigned_staff_id, v_me),
         updated_at = now()
   where id = p_ticket_id;
  if not found then raise exception 'ticket not found'; end if;
end;
$$;
revoke execute on function public.chat_ticket_set_status(uuid, text) from public, anon;
grant execute on function public.chat_ticket_set_status(uuid, text) to authenticated;

-- Count for the badge in Cethos Chat.
create or replace function public.chat_ticket_counts()
returns table (open_count integer, mine_count integer)
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_me uuid := public.webchat_current_staff_id();
begin
  if v_me is null then
    raise exception 'webchat access required' using errcode = '42501';
  end if;
  return query
  select count(*) filter (where t.status = 'open')::integer,
         count(*) filter (where t.status <> 'solved' and t.assigned_staff_id = v_me)::integer
    from public.webchat_tickets t
   where t.status <> 'solved';
end;
$$;
revoke execute on function public.chat_ticket_counts() from public, anon;
grant execute on function public.chat_ticket_counts() to authenticated;

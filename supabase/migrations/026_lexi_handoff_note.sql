-- 026_lexi_handoff_note — Lexi says in plain words why she passed a chat to the
-- team (Raminder 2026-12-14: "include a reason … so that we can make it learn").
-- Stored on the Lexi log, the chat and the ticket; shown in the portal and the
-- team email.

alter table public.webchat_ai_replies add column if not exists handoff_note text;
alter table public.webchat_chats add column if not exists ai_handoff_note text;
alter table public.webchat_tickets add column if not exists handoff_note text;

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
  ai_active boolean, ai_handoff_reason text, ai_handoff_note text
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
         c.ai_active, c.ai_handoff_reason, c.ai_handoff_note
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

drop function if exists public.chat_list_tickets(text, integer);
create or replace function public.chat_list_tickets(p_view text default 'open', p_limit integer default 200)
returns table (
  id uuid, number integer, chat_id uuid, visitor_id uuid, status text, reason text, question text, category text, handoff_note text,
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
  select t.id, t.number, t.chat_id, t.visitor_id, t.status, t.reason, t.question, t.category, t.handoff_note,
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

-- 025_webchat_ticket_category — the contact page is one ticket form with a topic
-- (Raminder 2026-12-14): new_quote, order, payment, revision, complaint, vendor, other.
-- Chat-made tickets have no category (null).

alter table public.webchat_tickets add column if not exists category text;
create index if not exists webchat_tickets_category_idx on public.webchat_tickets (category) where status <> 'solved';

drop function if exists public.chat_list_tickets(text, integer);
create or replace function public.chat_list_tickets(p_view text default 'open', p_limit integer default 200)
returns table (
  id uuid, number integer, chat_id uuid, visitor_id uuid, status text, reason text, question text, category text,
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
  select t.id, t.number, t.chat_id, t.visitor_id, t.status, t.reason, t.question, t.category,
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

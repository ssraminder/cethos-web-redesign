-- 024_webchat_ticket_transfer — staff can transfer a ticket to one another
-- (Raminder 2026-12-14). Moves the ticket and its chat to the other agent;
-- chat_transfer checks they have website chat access and posts the system line.

create or replace function public.chat_ticket_transfer(p_ticket_id uuid, p_staff_id uuid)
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
  select chat_id into v_chat from public.webchat_tickets where id = p_ticket_id;
  if v_chat is null then raise exception 'ticket not found'; end if;
  perform public.chat_transfer(v_chat, p_staff_id);
  update public.webchat_tickets set assigned_staff_id = p_staff_id, updated_at = now() where id = p_ticket_id;
end;
$$;
revoke execute on function public.chat_ticket_transfer(uuid, uuid) from public, anon;
grant execute on function public.chat_ticket_transfer(uuid, uuid) to authenticated;

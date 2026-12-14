-- 022: Lexi asks visitors for their name, email and phone as chat questions
-- instead of the details form (Raminder, 2026-12-14). ai_collecting is the
-- field Lexi last asked for in this chat; null when it isn't waiting.
alter table public.webchat_chats
  add column if not exists ai_collecting text
  check (ai_collecting in ('name', 'email', 'phone'));

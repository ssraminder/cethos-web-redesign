-- 027_lexi_pending_question — Lexi asks for name, phone and email before she
-- answers (Raminder 2026-12-14). The visitor's question waits here meanwhile.
alter table public.webchat_chats add column if not exists ai_pending_question text;

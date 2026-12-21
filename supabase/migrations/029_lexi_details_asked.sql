-- 029_lexi_details_asked — Lexi answers first and asks for contact details
-- afterwards; the phone number can be skipped (Raminder 2026-12-21). Each time
-- she asks for a detail it is added here, so a visitor who ignores or declines
-- a question isn't asked again and again.
alter table public.webchat_chats
  add column if not exists ai_details_asked text[] not null default '{}';

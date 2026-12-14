-- 028_lexi_clarify_outcome — Lexi may ask the visitor a follow-up question
-- (outcome 'clarify', at most two per chat) before she hands off (Raminder 2026-12-14).
alter table public.webchat_ai_replies drop constraint if exists webchat_ai_replies_outcome_check;
alter table public.webchat_ai_replies add constraint webchat_ai_replies_outcome_check
  check (outcome = any (array['answered', 'clarify', 'handoff', 'greeting', 'error']));

-- 021 — Lexi learns from team replies.
-- When Lexi hands a chat over because it couldn't answer (low confidence / no
-- answer), the team's reply in that chat is saved as an FAQ automatically.
-- auto_from_chat marks those FAQs so later replies in the same chat are
-- appended to the same FAQ (and staff can find and tidy them).
alter table public.webchat_kb_docs
  add column if not exists auto_from_chat boolean not null default false;

create index if not exists webchat_kb_docs_auto_chat_idx
  on public.webchat_kb_docs (origin_chat_id) where auto_from_chat;

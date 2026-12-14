-- 023 — Lexi 24/7 (Raminder 2026-12-14: "AI should be working 24/7")
--
-- When no agent is online, a handoff no longer switches Lexi off (code:
-- webchat-visitor v1.4). The offline handoff text used to ask the visitor to
-- "leave your name, email and phone below" (the form) and implied the chat was
-- over. New wording: the question went to the team, and Lexi keeps helping.
-- Only rows still on the old default are changed; edited texts are kept.

alter table public.webchat_ai_settings
  alter column handoff_offline_en set default 'I don’t have a confirmed answer to that, so I’ve passed it to our team and they’ll reply by email as soon as they’re in. I’m still here in the meantime: feel free to ask me anything else.',
  alter column handoff_offline_fr set default 'Je n’ai pas de réponse confirmée à cette question, je l’ai donc transmise à notre équipe, qui vous répondra par courriel dès son retour. Je reste disponible en attendant : n’hésitez pas à me poser d’autres questions.';

update public.webchat_ai_settings
   set handoff_offline_en = 'I don’t have a confirmed answer to that, so I’ve passed it to our team and they’ll reply by email as soon as they’re in. I’m still here in the meantime: feel free to ask me anything else.'
 where handoff_offline_en = 'Our team is away right now, so I’ve passed your question on. Please leave your name, email and phone below and we’ll get back to you by email as soon as we’re in.';

update public.webchat_ai_settings
   set handoff_offline_fr = 'Je n’ai pas de réponse confirmée à cette question, je l’ai donc transmise à notre équipe, qui vous répondra par courriel dès son retour. Je reste disponible en attendant : n’hésitez pas à me poser d’autres questions.'
 where handoff_offline_fr = 'Notre équipe est absente pour le moment, j’ai donc transmis votre question. Laissez votre nom, courriel et téléphone ci-dessous et nous vous répondrons par courriel dès notre retour.';

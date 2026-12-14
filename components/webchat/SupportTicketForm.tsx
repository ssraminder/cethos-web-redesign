'use client'

// "Open a support ticket" on the support / contact page (Raminder 2026-12-14).
// Uses the website chat's visitor (same token as the chat bubble) and its
// `offline` action, so the ticket lands in Cethos Chat → Tickets with the rest.

import { useState } from 'react'
import { useLocale } from 'next-intl'
import { CheckCircle, LifeBuoy } from 'lucide-react'
import { Card, Button, Input, Textarea } from '@/components/ui'
import { loadToken, saveToken, webchatApi, WebchatError } from './api'

const COPY = {
  en: {
    title: 'Need help with an order? Open a support ticket',
    intro:
      'For questions about an order, a delivery, a revision or an invoice. Our team replies by email, and you can also follow up in the chat on any page.',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone',
    order: 'Order or quote number (optional)',
    message: 'How can we help?',
    submit: 'Open ticket',
    sending: 'Sending…',
    done: (n: number | null) => (n ? `Ticket #${n} is open` : 'Your request is in'),
    doneText: 'We emailed you a copy. Our team will reply by email.',
    another: 'Open another ticket',
    errors: {
      invalid_name: 'Please enter your name.',
      invalid_email: 'Please enter a valid email address.',
      invalid_phone: 'Please enter a phone number with at least 7 digits.',
      empty_message: 'Please tell us how we can help.',
      too_many: 'You have opened several tickets in the last hour. Please try again later.',
      default: 'Something went wrong. Please try again, or email info@cethos.com.',
    } as Record<string, string>,
  },
  fr: {
    title: 'Besoin d’aide pour une commande ? Ouvrez un billet de soutien',
    intro:
      'Pour toute question sur une commande, une livraison, une révision ou une facture. Notre équipe répond par courriel, et vous pouvez aussi faire le suivi dans le clavardage.',
    name: 'Nom complet',
    email: 'Courriel',
    phone: 'Téléphone',
    order: 'Numéro de commande ou de soumission (facultatif)',
    message: 'Comment pouvons-nous vous aider ?',
    submit: 'Ouvrir le billet',
    sending: 'Envoi…',
    done: (n: number | null) => (n ? `Le billet n° ${n} est ouvert` : 'Votre demande est envoyée'),
    doneText: 'Nous vous avons envoyé une copie par courriel. Notre équipe vous répondra par courriel.',
    another: 'Ouvrir un autre billet',
    errors: {
      invalid_name: 'Veuillez indiquer votre nom.',
      invalid_email: 'Veuillez indiquer une adresse courriel valide.',
      invalid_phone: 'Veuillez indiquer un numéro de téléphone d’au moins 7 chiffres.',
      empty_message: 'Veuillez nous dire comment nous pouvons vous aider.',
      too_many: 'Vous avez ouvert plusieurs billets dans la dernière heure. Veuillez réessayer plus tard.',
      default: 'Une erreur est survenue. Veuillez réessayer ou écrire à info@cethos.com.',
    } as Record<string, string>,
  },
}

async function visitorToken(locale: string): Promise<string> {
  const existing = loadToken()
  if (existing) return existing
  const r = await webchatApi.hello({
    token: null,
    url: window.location.href,
    title: document.title,
    referrer: document.referrer,
    locale,
    geo: null,
  })
  if (!r.token) throw new WebchatError('server_error', 500)
  saveToken(r.token)
  return r.token
}

export default function SupportTicketForm() {
  const locale = useLocale()
  const t = locale.startsWith('fr') ? COPY.fr : COPY.en
  const [form, setForm] = useState({ name: '', email: '', phone: '', order: '', message: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [ticket, setTicket] = useState<number | null | undefined>(undefined)

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      let token = await visitorToken(locale)
      const send = (tk: string) =>
        webchatApi.offline(tk, { ...form, source: 'support' })
      let r
      try {
        r = await send(token)
      } catch (err) {
        // Stale token (visitor removed): start a fresh one once.
        if (err instanceof WebchatError && err.status === 401) {
          saveToken(null)
          token = await visitorToken(locale)
          r = await send(token)
        } else throw err
      }
      setTicket(r.ticket ?? null)
    } catch (err) {
      const code = err instanceof WebchatError ? err.code : 'default'
      setError(t.errors[code] || t.errors.default)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section id="support" className="py-20 bg-slate-50 scroll-mt-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <LifeBuoy className="w-10 h-10 mx-auto text-[#0891B2] mb-3" aria-hidden />
          <h2 className="text-3xl font-bold text-[#0C2340]">{t.title}</h2>
          <p className="mt-3 text-slate-600">{t.intro}</p>
        </div>
        {ticket !== undefined ? (
          <Card padding="lg" className="shadow-medium text-center">
            <CheckCircle className="w-12 h-12 mx-auto text-green-600 mb-3" aria-hidden />
            <h3 className="text-2xl font-semibold text-[#0C2340]">{t.done(ticket)}</h3>
            <p className="mt-2 text-slate-600">{t.doneText}</p>
            <Button
              className="mt-6"
              variant="secondary"
              onClick={() => {
                setTicket(undefined)
                setForm((f) => ({ ...f, order: '', message: '' }))
              }}
            >
              {t.another}
            </Button>
          </Card>
        ) : (
          <Card padding="lg" className="shadow-medium">
            <form onSubmit={submit} className="space-y-5" aria-label={t.title}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input label={t.name} name="name" value={form.name} onChange={set} required autoComplete="name" />
                <Input label={t.email} type="email" name="email" value={form.email} onChange={set} required autoComplete="email" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input label={t.phone} type="tel" name="phone" value={form.phone} onChange={set} required autoComplete="tel" />
                <Input label={t.order} name="order" value={form.order} onChange={set} />
              </div>
              <Textarea label={t.message} name="message" value={form.message} onChange={set} required rows={5} />
              {error && (
                <p className="text-sm text-red-600" role="alert">
                  {error}
                </p>
              )}
              <Button type="submit" disabled={busy} className="w-full sm:w-auto">
                {busy ? t.sending : t.submit}
              </Button>
            </form>
          </Card>
        )}
      </div>
    </section>
  )
}

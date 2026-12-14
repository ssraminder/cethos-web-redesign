'use client'

// The one contact form on cethos.com/contact (Raminder 2026-12-14): every
// request opens a ticket with a topic (quote, order, payment, …). It uses the
// website chat's visitor (same token as the chat bubble) and webchat-visitor's
// `offline` action, so the ticket lands in Cethos Chat → Tickets and the
// portal's Support section. Payment tickets are also emailed to accounts.

import { useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { CheckCircle, LifeBuoy, Paperclip, X } from 'lucide-react'
import { Card, Button, Input, Textarea, Select } from '@/components/ui'
import { trackGenerateLead } from '@/lib/tracking'
import { getAdTrackingPayload } from '@/lib/ad-tracking'
import { loadToken, saveToken, webchatApi, WebchatError } from './api'

const MAX_FILES = 5
const MAX_BYTES = 10 * 1024 * 1024
const ACCEPT = '.pdf,.jpg,.jpeg,.png,.webp,.gif,.heic,.heif,.doc,.docx,.xls,.xlsx,.txt'
const ORDER_TOPICS = new Set(['order', 'payment', 'revision', 'complaint'])

const COPY = {
  en: {
    title: 'How can we help?',
    intro:
      'Send us a message about a new quote, an order, a payment or anything else. You get a ticket number by email, and our team replies by email.',
    topic: 'Topic',
    topics: {
      new_quote: 'New quote or general question',
      order: 'An existing order',
      payment: 'Payment or invoice',
      revision: 'Revision or correction',
      complaint: 'Complaint',
      vendor: 'Translators and vendors',
      other: 'Something else',
    } as Record<string, string>,
    quoteHint: 'Want a price right away? Get an instant quote at',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone',
    order: 'Order or quote number (optional)',
    message: 'Your message',
    attach: 'Attach files',
    attachHint: 'Up to 5 files, 10 MB each (PDF, images, Word, Excel, text).',
    remove: 'Remove',
    submit: 'Send',
    sending: 'Sending…',
    done: (n: number | null) => (n ? `Thanks! Ticket #${n} is open` : 'Thanks! Your request is in'),
    doneText: 'We emailed you a copy. Our team will reply by email.',
    another: 'Send another request',
    errors: {
      invalid_category: 'Please choose a topic.',
      invalid_name: 'Please enter your name.',
      invalid_email: 'Please enter a valid email address.',
      invalid_phone: 'Please enter a phone number with at least 7 digits.',
      empty_message: 'Please tell us how we can help.',
      too_many: 'You have sent several requests in the last hour. Please try again later.',
      too_many_files: 'Please attach at most 5 files.',
      file_too_large: 'Each file must be 10 MB or smaller.',
      file_type_not_allowed: 'One of the files is a type we can’t accept. Please use PDF, images, Word, Excel or text.',
      default: 'Something went wrong. Please try again, or email info@cethos.com.',
    } as Record<string, string>,
  },
  fr: {
    title: 'Comment pouvons-nous vous aider ?',
    intro:
      'Écrivez-nous au sujet d’une soumission, d’une commande, d’un paiement ou de toute autre question. Vous recevez un numéro de billet par courriel, et notre équipe vous répond par courriel.',
    topic: 'Sujet',
    topics: {
      new_quote: 'Nouvelle soumission ou question générale',
      order: 'Une commande existante',
      payment: 'Paiement ou facture',
      revision: 'Révision ou correction',
      complaint: 'Plainte',
      vendor: 'Traducteurs et fournisseurs',
      other: 'Autre chose',
    } as Record<string, string>,
    quoteHint: 'Vous voulez un prix tout de suite ? Obtenez une soumission instantanée sur',
    name: 'Nom complet',
    email: 'Courriel',
    phone: 'Téléphone',
    order: 'Numéro de commande ou de soumission (facultatif)',
    message: 'Votre message',
    attach: 'Joindre des fichiers',
    attachHint: 'Jusqu’à 5 fichiers de 10 Mo chacun (PDF, images, Word, Excel, texte).',
    remove: 'Retirer',
    submit: 'Envoyer',
    sending: 'Envoi…',
    done: (n: number | null) => (n ? `Merci ! Le billet n° ${n} est ouvert` : 'Merci ! Votre demande est envoyée'),
    doneText: 'Nous vous avons envoyé une copie par courriel. Notre équipe vous répondra par courriel.',
    another: 'Envoyer une autre demande',
    errors: {
      invalid_category: 'Veuillez choisir un sujet.',
      invalid_name: 'Veuillez indiquer votre nom.',
      invalid_email: 'Veuillez indiquer une adresse courriel valide.',
      invalid_phone: 'Veuillez indiquer un numéro de téléphone d’au moins 7 chiffres.',
      empty_message: 'Veuillez nous dire comment nous pouvons vous aider.',
      too_many: 'Vous avez envoyé plusieurs demandes dans la dernière heure. Veuillez réessayer plus tard.',
      too_many_files: 'Veuillez joindre au plus 5 fichiers.',
      file_too_large: 'Chaque fichier doit faire 10 Mo ou moins.',
      file_type_not_allowed: 'Un des fichiers n’est pas accepté. Utilisez PDF, images, Word, Excel ou texte.',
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

/** New-quote requests still reach the sales lead pipeline, as the old contact form did. */
function sendLead(form: { name: string; email: string; phone: string; message: string }) {
  const d = new FormData()
  d.append('fullName', form.name)
  d.append('email', form.email)
  d.append('phone', form.phone)
  d.append('companyName', '')
  d.append('serviceType', 'general-inquiry')
  d.append('sourceLanguage', 'English')
  d.append('targetLanguages', JSON.stringify(['To be determined']))
  d.append('timeline', 'flexible')
  d.append('projectDescription', form.message)
  d.append('ad_tracking', JSON.stringify(getAdTrackingPayload()))
  fetch('/api/quote', { method: 'POST', body: d }).catch(() => {})
}

export default function SupportTicketForm() {
  const locale = useLocale()
  const t = locale.startsWith('fr') ? COPY.fr : COPY.en
  const empty = { category: '', name: '', email: '', phone: '', order: '', message: '' }
  const [form, setForm] = useState(empty)
  const [files, setFiles] = useState<File[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [ticket, setTicket] = useState<number | null | undefined>(undefined)
  const fileInput = useRef<HTMLInputElement>(null)

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const addFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? [])
    e.target.value = ''
    setError(null)
    if (picked.some((f) => f.size > MAX_BYTES)) setError(t.errors.file_too_large)
    const ok = picked.filter((f) => f.size <= MAX_BYTES)
    setFiles((cur) => {
      const next = [...cur, ...ok]
      if (next.length > MAX_FILES) setError(t.errors.too_many_files)
      return next.slice(0, MAX_FILES)
    })
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!form.category) {
      setError(t.errors.invalid_category)
      return
    }
    setBusy(true)
    setError(null)
    try {
      const fields: Record<string, string> = {
        source: 'support',
        category: form.category,
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      }
      if (ORDER_TOPICS.has(form.category) && form.order.trim()) fields.order = form.order.trim()
      let token = await visitorToken(locale)
      let r
      try {
        r = await webchatApi.ticket(token, fields, files)
      } catch (err) {
        // Stale token (visitor removed): start a fresh one once.
        if (err instanceof WebchatError && err.status === 401) {
          saveToken(null)
          token = await visitorToken(locale)
          r = await webchatApi.ticket(token, fields, files)
        } else throw err
      }
      if (form.category === 'new_quote') {
        sendLead(form)
        trackGenerateLead('contact', 'Contact Form Submitted')
      }
      setTicket(r.ticket ?? null)
    } catch (err) {
      const code = err instanceof WebchatError ? err.code : 'default'
      setError(t.errors[code] || t.errors.default)
    } finally {
      setBusy(false)
    }
  }

  const topicOptions = Object.entries(t.topics).map(([value, label]) => ({ value, label }))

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
                setFiles([])
                setForm((f) => ({ ...f, category: '', order: '', message: '' }))
              }}
            >
              {t.another}
            </Button>
          </Card>
        ) : (
          <Card padding="lg" className="shadow-medium">
            <form onSubmit={submit} className="space-y-5" aria-label={t.title}>
              <Select label={t.topic} name="category" value={form.category} onChange={set} options={topicOptions} required />
              {form.category === 'new_quote' && (
                <p className="text-sm text-slate-600 -mt-2">
                  {t.quoteHint}{' '}
                  <a href="https://cethos.com/get-quote" className="text-[#0891B2] underline">
                    cethos.com/get-quote
                  </a>
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input label={t.name} name="name" value={form.name} onChange={set} required autoComplete="name" />
                <Input label={t.email} type="email" name="email" value={form.email} onChange={set} required autoComplete="email" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input label={t.phone} type="tel" name="phone" value={form.phone} onChange={set} required autoComplete="tel" />
                {ORDER_TOPICS.has(form.category) && (
                  <Input label={t.order} name="order" value={form.order} onChange={set} />
                )}
              </div>
              <Textarea label={t.message} name="message" value={form.message} onChange={set} required rows={5} />
              <div>
                <input ref={fileInput} type="file" multiple accept={ACCEPT} onChange={addFiles} className="hidden" />
                <Button type="button" variant="secondary" onClick={() => fileInput.current?.click()} disabled={files.length >= MAX_FILES}>
                  <Paperclip className="w-4 h-4 mr-2" aria-hidden />
                  {t.attach}
                </Button>
                <p className="mt-2 text-xs text-slate-500">{t.attachHint}</p>
                {files.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {files.map((f, i) => (
                      <li key={`${f.name}-${i}`} className="flex items-center justify-between rounded border border-slate-200 bg-white px-3 py-2 text-sm">
                        <span className="truncate text-slate-700">{f.name}</span>
                        <button
                          type="button"
                          onClick={() => setFiles((cur) => cur.filter((_, j) => j !== i))}
                          className="ml-3 text-slate-500 hover:text-red-600"
                          aria-label={`${t.remove} ${f.name}`}
                        >
                          <X className="w-4 h-4" aria-hidden />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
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

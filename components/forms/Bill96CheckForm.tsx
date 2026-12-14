'use client'

import { useState } from 'react'
import { trackGenerateLead } from '@/lib/tracking'
import { getAdTrackingPayload } from '@/lib/ad-tracking'

type Locale = 'en' | 'fr'

const COPY = {
  en: {
    name: 'Full name',
    email: 'Work email',
    phone: 'Phone',
    company: 'Company',
    scope: 'What should we check?',
    scopes: [
      'Product packaging and labels',
      'Website or online store',
      'Signs and storefront',
      'Catalogues, brochures and ads',
      'Contracts, invoices and customer documents',
    ],
    url: 'Website or product page link',
    count: 'Roughly how many products or pages do you sell or publish in Quebec?',
    notes: 'Anything else we should know?',
    submit: 'Request my free check',
    sending: 'Sending...',
    required: 'Please fill in your name, email, phone and company, and choose at least one item to check.',
    fail: 'Something went wrong. Please try again or email info@cethos.com.',
    okTitle: 'Thank you',
    okText: 'We have your request. A French-Canadian specialist will review up to 5 products or 10 web pages and send you a list of gaps within 48 hours.',
    fine: 'Free check covers up to 5 products or 10 web pages. No obligation.',
  },
  fr: {
    name: 'Nom complet',
    email: 'Courriel professionnel',
    phone: 'Téléphone',
    company: 'Entreprise',
    scope: 'Que devons-nous vérifier ?',
    scopes: [
      'Emballages et étiquettes de produits',
      'Site web ou boutique en ligne',
      'Affichage et devanture',
      'Catalogues, brochures et publicités',
      'Contrats, factures et documents clients',
    ],
    url: 'Lien vers votre site ou une page produit',
    count: 'Environ combien de produits ou de pages vendez-vous ou publiez-vous au Québec ?',
    notes: 'Autre chose à nous signaler ?',
    submit: 'Demander ma vérification gratuite',
    sending: 'Envoi...',
    required: 'Veuillez indiquer votre nom, votre courriel, votre téléphone et votre entreprise, et choisir au moins un élément à vérifier.',
    fail: 'Une erreur est survenue. Veuillez réessayer ou écrire à info@cethos.com.',
    okTitle: 'Merci',
    okText: 'Nous avons bien reçu votre demande. Un spécialiste du français canadien examinera jusqu’à 5 produits ou 10 pages web et vous enverra la liste des écarts sous 48 heures.',
    fine: 'La vérification gratuite couvre jusqu’à 5 produits ou 10 pages web. Sans engagement.',
  },
} as const

const inputCls =
  'w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0891B2] focus:border-transparent'

export function Bill96CheckForm({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale] ?? COPY.en
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', company: '', url: '', count: '', notes: '' })
  const [scopes, setScopes] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [error, setError] = useState('')

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const toggle = (s: string) => setScopes((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.fullName || !form.email || !form.phone || !form.company || scopes.length === 0) {
      setError(t.required)
      setStatus('error')
      return
    }
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/general-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_type: 'bill-96-check',
          ad_tracking: getAdTrackingPayload(),
          source_language: 'English',
          target_languages: ['French (Canada)'],
          full_name: form.fullName,
          email: form.email,
          phone: form.phone,
          company: form.company,
          additional_info: {
            check_scope: scopes.join('; '),
            website_url: form.url,
            item_count: form.count,
            additional_notes: form.notes,
            page_locale: locale,
            turnaround: '48 hours (free check)',
          },
        }),
      })
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || t.fail)
      }
      setStatus('ok')
      trackGenerateLead('quote', 'Bill 96 Free Check Requested')
    } catch (err) {
      setError(err instanceof Error ? err.message : t.fail)
      setStatus('error')
    }
  }

  if (status === 'ok') {
    return (
      <div className="text-center py-10">
        <h3 className="text-2xl font-semibold text-[#0C2340]">{t.okTitle}</h3>
        <p className="text-gray-600 mt-3">{t.okText}</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      {status === 'error' && error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">{error}</div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-sm font-medium text-gray-700 mb-1">{t.name} *</span>
          <input name="fullName" value={form.fullName} onChange={set} required autoComplete="name" className={inputCls} />
        </label>
        <label className="block">
          <span className="block text-sm font-medium text-gray-700 mb-1">{t.email} *</span>
          <input type="email" name="email" value={form.email} onChange={set} required autoComplete="email" className={inputCls} />
        </label>
        <label className="block">
          <span className="block text-sm font-medium text-gray-700 mb-1">{t.phone} *</span>
          <input type="tel" name="phone" value={form.phone} onChange={set} required autoComplete="tel" className={inputCls} />
        </label>
        <label className="block">
          <span className="block text-sm font-medium text-gray-700 mb-1">{t.company} *</span>
          <input name="company" value={form.company} onChange={set} required autoComplete="organization" className={inputCls} />
        </label>
      </div>
      <fieldset>
        <legend className="block text-sm font-medium text-gray-700 mb-2">{t.scope} *</legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {t.scopes.map((s) => (
            <label key={s} className="flex items-center gap-2 text-gray-700">
              <input type="checkbox" checked={scopes.includes(s)} onChange={() => toggle(s)} className="h-4 w-4 accent-[#0891B2]" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block">
        <span className="block text-sm font-medium text-gray-700 mb-1">{t.url}</span>
        <input type="url" name="url" value={form.url} onChange={set} placeholder="https://" className={inputCls} />
      </label>
      <label className="block">
        <span className="block text-sm font-medium text-gray-700 mb-1">{t.count}</span>
        <input name="count" value={form.count} onChange={set} className={inputCls} />
      </label>
      <label className="block">
        <span className="block text-sm font-medium text-gray-700 mb-1">{t.notes}</span>
        <textarea name="notes" value={form.notes} onChange={set} rows={3} className={inputCls} />
      </label>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full md:w-auto px-8 py-4 bg-[#0891B2] text-white rounded-lg hover:bg-[#06B6D4] transition-colors font-semibold disabled:opacity-60"
      >
        {status === 'sending' ? t.sending : t.submit}
      </button>
      <p className="text-sm text-gray-500">{t.fine}</p>
    </form>
  )
}

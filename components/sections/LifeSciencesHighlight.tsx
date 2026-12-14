'use client'

import { ArrowRight, Check, Globe2, Users, ShieldCheck } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'

// Home page band that puts life sciences / linguistic validation up front:
// every LV step, rare languages, patients + clinicians, audit-ready. No prices.
const STEPS = ['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7', 'step8'] as const

export function LifeSciencesHighlight() {
  const t = useTranslations('homepage.lifesciences')

  const points = [
    { icon: Globe2, title: t('point1_title'), desc: t('point1_desc') },
    { icon: Users, title: t('point2_title'), desc: t('point2_desc') },
    { icon: ShieldCheck, title: t('point3_title'), desc: t('point3_desc') },
  ]

  return (
    <section className="bg-[#0C2340] text-white py-20" aria-labelledby="home-ls-heading">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-sm font-semibold text-[#22D3EE] uppercase tracking-widest mb-4">{t('eyebrow')}</p>
            <h2 id="home-ls-heading" className="text-3xl md:text-4xl font-bold leading-tight mb-5 !text-white">
              {t('heading')}
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">{t('intro')}</p>

            <div className="space-y-5 mb-8">
              {points.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-4">
                  <Icon className="w-6 h-6 text-[#22D3EE] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-slate-300 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/services/lifesciences/linguistic-validation"
                className="px-6 py-3.5 bg-[#0891B2] text-white rounded-lg font-semibold hover:bg-[#06B6D4] transition-colors inline-flex items-center gap-2"
              >
                {t('cta_primary')}
                <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
              </Link>
              <Link
                href="/get-quote"
                className="px-6 py-3.5 border-2 border-white/70 text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                {t('cta_secondary')}
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-300 mb-5">{t('steps_heading')}</p>
            <ol className="space-y-4">
              {STEPS.map((key, i) => (
                <li key={key} className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#0891B2] text-white text-sm font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-slate-100">{t(key)}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="/services/lifesciences/cognitive-debriefing" className="text-[#22D3EE] hover:underline inline-flex items-center gap-1">
                <Check className="w-4 h-4" /> {t('link_cd')}
              </Link>
              <Link href="/services/lifesciences/linguistic-validation/clinician-review" className="text-[#22D3EE] hover:underline inline-flex items-center gap-1">
                <Check className="w-4 h-4" /> {t('link_cr')}
              </Link>
              <Link href="/services/lifesciences" className="text-[#22D3EE] hover:underline inline-flex items-center gap-1">
                <Check className="w-4 h-4" /> {t('link_ls')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import {
  ArrowRight,
  FileText,
  Megaphone,
  Building2,
  BookOpen,
  Globe,
  MessageSquare,
  BadgeCheck,
  Languages,
  Award,
  CheckCircle,
} from 'lucide-react'
import ClientTestimonials from '@/components/ClientTestimonials'
import { ServiceJsonLd } from '@/components/JsonLd'
import { Breadcrumbs, BreadcrumbJsonLd } from '@/components/Breadcrumbs'

export default function BusinessPageContent() {
  const tHero = useTranslations('service.business.hero')
  const tServices = useTranslations('service.business.services')
  const tWhy = useTranslations('service.business.why')
  const tHow = useTranslations('service.business.how')
  const tFaq = useTranslations('service.business.faq')
  const tCta = useTranslations('service.business.cta')

  const services = [
    { icon: FileText, titleKey: 'annual_title', descKey: 'annual_desc' },
    { icon: Megaphone, titleKey: 'marketing_title', descKey: 'marketing_desc' },
    { icon: Building2, titleKey: 'corporate_title', descKey: 'corporate_desc' },
    { icon: BookOpen, titleKey: 'training_title', descKey: 'training_desc' },
    { icon: Globe, titleKey: 'website_title', descKey: 'website_desc' },
    { icon: MessageSquare, titleKey: 'internal_title', descKey: 'internal_desc' },
  ]

  const trustSignals = [
    { icon: Languages, labelKey: 'trust_1' },
    { icon: Award, labelKey: 'trust_2' },
    { icon: BadgeCheck, labelKey: 'trust_3' },
  ]

  const whyItems = [
    { titleKey: 'native_title', descKey: 'native_desc' },
    { titleKey: 'cultural_title', descKey: 'cultural_desc' },
    { titleKey: 'fast_title', descKey: 'fast_desc' },
  ]

  return (
    <>
      <ServiceJsonLd
        name="Business Translation Services"
        description="Professional business translation for corporate communications, marketing materials, annual reports, and training documents in 200+ languages."
        url="https://www.cethos.com/services/business"
      />
      <BreadcrumbJsonLd items={[
        { name: 'Services', url: 'https://www.cethos.com/services' },
        { name: 'Business Translation', url: 'https://www.cethos.com/services/business' },
      ]} />
      {/* HERO SECTION */}
      <section className="pt-20 bg-gradient-to-br from-[#0C2340] via-[#0C2340] to-[#164e63]">
        <div className="max-w-[1200px] mx-auto px-8 py-24">
          <Breadcrumbs
            items={[
              { name: 'Services', url: '/services' },
              { name: 'Business Translation', url: '/services/business' },
            ]}
            className="mb-6 text-white/60"
          />
          <div className="max-w-4xl">
            <div className="text-sm font-semibold text-[#0891B2] uppercase tracking-widest mb-4">
              {tHero('eyebrow')}
            </div>

            <h1 className="text-[40px] md:text-[52px] font-bold text-white leading-[1.1] mb-6">
              {tHero('heading')}
            </h1>

            <p className="text-xl text-white/80 leading-relaxed mb-8 max-w-3xl">
              {tHero('description')}
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="/get-quote"
                className="px-6 py-4 bg-[#0891B2] text-white rounded-lg font-semibold hover:bg-[#06B6D4] transition-colors flex items-center gap-2"
              >
                {tHero('cta_primary')} <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-white/70">
              {trustSignals.map((signal) => (
                <span key={signal.labelKey} className="flex items-center gap-2">
                  <signal.icon className="w-5 h-5 text-[#0891B2]" />
                  {tHero(signal.labelKey)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C2340] mb-4">
              {tServices('heading')}
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              {tServices('description')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.titleKey}
                className="p-6 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-[#0891B2]/10 flex items-center justify-center mb-5">
                  <service.icon className="w-7 h-7 text-[#0891B2]" />
                </div>
                <h3 className="text-xl font-semibold text-[#0C2340] mb-3">
                  {tServices(service.titleKey)}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {tServices(service.descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C2340] mb-4">
              {tWhy('heading')}
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              {tWhy('description')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyItems.map((item) => (
              <div key={item.titleKey} className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-[#0891B2] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-[#0C2340] mb-2">
                    {tWhy(item.titleKey)}
                  </h3>
                  <p className="text-slate-600">{tWhy(item.descKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C2340] mb-4">{tHow('heading')}</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">{tHow('description')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i}>
                <div className="w-12 h-12 rounded-full bg-[#0891B2] text-white font-bold flex items-center justify-center mb-4">{i}</div>
                <h3 className="text-lg font-semibold text-[#0C2340] mb-2">{tHow(`step${i}_title`)}</h3>
                <p className="text-slate-600">{tHow(`step${i}_desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[800px] mx-auto px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C2340] mb-4">{tFaq('heading')}</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">{tFaq('description')}</p>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <details key={i} className="group bg-white rounded-xl border border-slate-100 p-6">
                <summary className="flex justify-between items-center cursor-pointer list-none font-semibold text-[#0C2340]">
                  {tFaq(`q${i}`)}
                  <span className="ml-4 text-2xl leading-none text-[#0891B2] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-slate-600 leading-relaxed">{tFaq(`a${i}`)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS */}
      <ClientTestimonials />

      {/* CTA SECTION */}
      <section className="py-20 bg-gradient-to-br from-[#0C2340] via-[#0C2340] to-[#164e63]">
        <div className="max-w-[1200px] mx-auto px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {tCta('heading')}
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            {tCta('description')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/get-quote"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0891B2] text-white rounded-lg font-semibold text-lg hover:bg-[#06B6D4] transition-colors"
            >
              {tCta('cta_primary')} <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent text-white border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              {tCta('cta_secondary')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

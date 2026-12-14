import { fitTitle } from '@/lib/seo-title'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Globe, FileText, Stethoscope, Languages } from 'lucide-react'
import { Container } from '@/components/ui'
import { Breadcrumbs, BreadcrumbJsonLd } from '@/components/Breadcrumbs'
import { FAQJsonLd, ServiceJsonLd } from '@/components/JsonLd'
import { RARE_LANGUAGES, getRareLanguage } from '@/lib/rare-languages'

interface Props {
  params: { locale: string; slug: string }
}

const BASE_URL = 'https://www.cethos.com'

export const dynamicParams = false

export async function generateStaticParams() {
  return RARE_LANGUAGES.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = getRareLanguage(params.slug)
  if (!lang) return { title: 'Language Not Found' }

  // English-only content: the English URL is canonical for every locale, and
  // the /fr copy is kept out of the index so it is not a duplicate.
  const url = `${BASE_URL}/services/languages/${lang.slug}`
  return {
    title: fitTitle(lang.metaTitle),
    description: lang.metaDescription,
    alternates: { canonical: url },
    robots: params.locale === 'en' ? undefined : { index: false, follow: true },
    openGraph: {
      title: lang.metaTitle,
      description: lang.metaDescription,
      url,
      siteName: 'Cethos Solutions Inc.',
      type: 'website',
      locale: 'en_CA',
    },
  }
}

const SERVICES = [
  {
    icon: FileText,
    title: 'Certified document translation',
    desc: 'Birth, marriage and police certificates, degrees, transcripts and court records, with a signed translator statement for immigration, academic and legal use.',
    href: '/services/certified',
  },
  {
    icon: Globe,
    title: 'Business and legal translation',
    desc: 'Contracts, policies, websites, software and marketing content, reviewed by a second linguist under our ISO 17100:2015 certified process.',
    href: '/services/legal',
  },
  {
    icon: Stethoscope,
    title: 'Medical and life sciences translation',
    desc: 'Patient materials, informed consent forms, clinical outcome assessments and linguistic validation, including back translation, clinician review and cognitive debriefing.',
    href: '/services/lifesciences',
  },
]

export default function RareLanguagePage({ params }: Props) {
  const lang = getRareLanguage(params.slug)
  if (!lang) notFound()

  const path = `/services/languages/${lang.slug}`
  const breadcrumbItems = [
    { name: 'Services', url: '/services' },
    { name: 'Languages', url: '/services/languages' },
    { name: `${lang.name} Translation`, url: path },
  ]
  const faqs = lang.faqs.map((f) => ({ question: f.q, answer: f.a }))
  const others = RARE_LANGUAGES.filter((l) => l.slug !== lang.slug)

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <FAQJsonLd faqs={faqs} />
      <ServiceJsonLd name={`${lang.name} translation services`} description={lang.metaDescription} url={`${BASE_URL}${path}`} />

      {/* Hero */}
      <section className="pt-20 bg-gradient-to-br from-white via-[#F8FAFC] to-[#E0F2FE]">
        <div className="max-w-[1200px] mx-auto px-8 py-16 md:py-20">
          <Breadcrumbs items={breadcrumbItems} className="mb-6" />
          <h1 className="text-[36px] md:text-[48px] font-bold text-[#0C2340] leading-[1.1] mb-3">
            {lang.name} Translation Services
          </h1>
          <p className="text-2xl text-[#0891B2] mb-6" lang="und">{lang.nativeName}</p>
          <p className="text-xl text-[#4B5563] leading-relaxed max-w-3xl mb-8">{lang.intro}</p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/get-quote"
              className="px-6 py-4 bg-[#0891B2] text-white rounded-lg font-semibold hover:bg-[#06B6D4] transition-colors flex items-center gap-2"
            >
              Get a {lang.name.split(' ')[0]} quote <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="px-6 py-4 bg-white border border-slate-200 text-[#0C2340] rounded-lg font-semibold hover:bg-slate-50 transition-colors"
            >
              Talk to a project manager
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-slate-600">
            {['ISO 17100:2015 certified', 'Native-speaking linguists', '2,000+ vetted linguists in 118 countries', 'Open to client audit'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#0891B2]" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About the language */}
      <section className="py-16 bg-white">
        <Container size="md">
          <h2 className="text-3xl font-bold text-[#0C2340] mb-8">About {lang.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-[#0C2340] mb-3">Where it is spoken</h3>
              <ul className="space-y-2 text-slate-700">
                {lang.spokenIn.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Globe className="w-4 h-4 mt-1 shrink-0 text-[#0891B2]" /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#0C2340] mb-3">Script</h3>
              <p className="text-slate-700 mb-6">{lang.script}</p>
              <h3 className="text-lg font-semibold text-[#0C2340] mb-3">Variants to choose between</h3>
              <p className="text-slate-700">{lang.variants}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* What makes it different */}
      <section className="py-16 bg-slate-50">
        <Container size="md">
          <h2 className="text-3xl font-bold text-[#0C2340] mb-8">What to get right in a {lang.name} translation</h2>
          <ul className="space-y-4">
            {lang.pitfalls.map((p) => (
              <li key={p} className="flex gap-3 bg-white rounded-xl p-5 border border-slate-200">
                <Languages className="w-5 h-5 mt-0.5 shrink-0 text-[#0891B2]" />
                <span className="text-slate-700">{p}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <Container size="lg">
          <h2 className="text-3xl font-bold text-[#0C2340] mb-8 text-center">Our {lang.name} translation services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <Link key={s.title} href={s.href} className="block rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-shadow">
                <s.icon className="w-7 h-7 text-[#0891B2] mb-3" />
                <h3 className="text-lg font-semibold text-[#0C2340] mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600">{s.desc}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Life sciences */}
      <section className="py-16 bg-[#0C2340] text-white">
        <Container size="md">
          <h2 className="text-3xl font-bold mb-4">{lang.name} for clinical trials and linguistic validation</h2>
          <p className="text-lg text-slate-200 mb-6">{lang.lifeSciences}</p>
          <p className="text-slate-300 mb-8">
            Our online research panel has more than 5,000 registered members in over 120 countries, supported by more than
            100 in-country recruiters and moderators. We confirm respondent feasibility for each language and country before
            we quote.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/services/lifesciences/cognitive-debriefing" className="px-5 py-3 bg-white text-[#0C2340] rounded-lg font-semibold hover:bg-slate-100">
              Cognitive debriefing
            </Link>
            <Link href="/services/lifesciences/linguistic-validation" className="px-5 py-3 border border-white/40 rounded-lg font-semibold hover:bg-white/10">
              Linguistic validation
            </Link>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <Container size="md">
          <h2 className="text-3xl font-bold text-[#0C2340] mb-8">{lang.name} translation FAQs</h2>
          <div className="space-y-6">
            {lang.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-semibold text-[#0C2340] mb-2">{f.q}</h3>
                <p className="text-slate-700">{f.a}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Other languages */}
      <section className="py-16 bg-slate-50">
        <Container size="md">
          <h2 className="text-2xl font-bold text-[#0C2340] mb-6">Other less widely spoken languages</h2>
          <div className="flex flex-wrap gap-3">
            {others.map((l) => (
              <Link
                key={l.slug}
                href={`/services/languages/${l.slug}`}
                className="px-4 py-2 bg-white rounded-full border border-slate-200 text-sm text-[#0C2340] hover:border-[#0891B2]"
              >
                {l.name} translation
              </Link>
            ))}
            <Link href="/services/languages" className="px-4 py-2 text-sm text-[#0891B2] hover:underline">
              All 200+ languages
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}

import { Metadata } from 'next'
import { FAQJsonLd } from '@/components/JsonLd'
import LinguisticValidationContent from './LinguisticValidationContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Linguistic Validation Services | ISPOR-Compliant COA Translation',
  description: 'Linguistic validation of PRO, ClinRO, ObsRO and PerfO instruments following the ISPOR Principles of Good Practice: forward and back translation, clinician review, cognitive debriefing and harmonization. ISO 17100:2015 certified.',
  keywords: ['linguistic validation', 'ISPOR guidelines', 'PRO translation', 'ClinRO validation', 'COA translation', 'clinical outcome assessment', 'back translation'],
  openGraph: {
    title: 'Linguistic Validation Services',
    description: 'ISPOR-aligned linguistic validation in 200+ languages. ISO 17100:2015 certified and open to client audit.',
    url: 'https://www.cethos.com/services/lifesciences/linguistic-validation',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.cethos.com/services/lifesciences/linguistic-validation',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/lifesciences/linguistic-validation', params.locale)
}


const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Linguistic Validation Services",
  "provider": {
    "@type": "Organization",
    "name": "Cethos Solutions Inc.",
    "url": "https://www.cethos.com"
  },
  "description": "ISPOR-compliant linguistic validation services for clinical outcome assessments used in clinical trials and regulatory submissions.",
  "areaServed": "Worldwide",
  "serviceType": "Linguistic Validation"
}

const breadcrumbData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.cethos.com" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.cethos.com/services" },
    { "@type": "ListItem", "position": 3, "name": "Life Sciences", "item": "https://www.cethos.com/services/lifesciences" },
    { "@type": "ListItem", "position": 4, "name": "Linguistic Validation", "item": "https://www.cethos.com/services/lifesciences/linguistic-validation" }
  ]
}

const faqs = [
  { question: 'What is the difference between linguistic validation and standard translation?', answer: 'Linguistic validation follows the ISPOR Principles of Good Practice (Wild et al., 2005), a multi-step process that includes dual forward translation, reconciliation, back translation, cognitive debriefing with patients, and harmonization. Standard translation lacks these quality controls and patient input, making it unsuitable for clinical outcome assessments.' },
  { question: 'Which regulatory agencies require linguistic validation?', answer: 'FDA guidance on patient-reported outcomes, the EMA, PMDA, Health Canada and MHRA all expect documented evidence that translated instruments are conceptually equivalent to the original when they support trial endpoints or labeling claims. Linguistic validation is the accepted way to provide that evidence.' },
  { question: 'How long does a full linguistic validation project take?', answer: 'A typical linguistic validation project takes 6-12 weeks depending on the number of languages, instrument complexity, and cognitive debriefing requirements. We can accommodate accelerated timelines when needed.' },
  { question: 'Do you provide licensing support for validated instruments?', answer: 'Yes, we work with instrument developers and copyright holders to ensure proper licensing agreements are in place before beginning translation. We can also advise on public domain instruments and help navigate licensing requirements.' },
  { question: 'What documentation do you provide for regulatory submissions?', answer: 'We provide comprehensive linguistic validation reports including translation certificates, back translation certificates, cognitive debriefing reports, harmonization meeting minutes, and a complete audit trail suitable for regulatory submission.' },
]

export default function LinguisticValidationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <FAQJsonLd faqs={faqs} />
      <LinguisticValidationContent />
    </>
  )
}

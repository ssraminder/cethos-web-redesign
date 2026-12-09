import { Metadata } from 'next'
import { FAQJsonLd } from '@/components/JsonLd'
import CognitiveDebriefingContent from './CognitiveDebriefingContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Cognitive Debriefing Services | ISPOR-Compliant Patient Interviews',
  description: 'Cognitive debriefing interviews for PRO, ClinRO and ObsRO validation in 200+ languages, following ISPOR good practice. Participants from our own research panel of 5,000+ registered members. ISO 17100:2015 certified.',
  keywords: ['cognitive debriefing', 'linguistic validation', 'PRO validation', 'patient interviews', 'ISPOR guidelines', 'clinical outcome assessment'],
  openGraph: {
    title: 'Cognitive Debriefing Services',
    description: 'ISPOR-aligned cognitive debriefing in 200+ languages, with participants from our 5,000+ member research panel.',
    url: 'https://www.cethos.com/services/lifesciences/cognitive-debriefing',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.cethos.com/services/lifesciences/cognitive-debriefing',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/lifesciences/cognitive-debriefing', params.locale)
}


const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Cognitive Debriefing Services",
  "provider": {
    "@type": "Organization",
    "name": "Cethos Solutions Inc.",
    "url": "https://www.cethos.com"
  },
  "description": "ISPOR-compliant cognitive debriefing services for linguistic validation of clinical outcome assessments.",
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
    { "@type": "ListItem", "position": 4, "name": "Cognitive Debriefing", "item": "https://www.cethos.com/services/lifesciences/cognitive-debriefing" }
  ]
}

const faqs = [
  { question: 'How many cognitive debriefing participants are needed per language?', answer: 'ISPOR guidelines recommend 5-8 participants per language for cognitive debriefing interviews to ensure adequate assessment of patient comprehension and cultural appropriateness.' },
  { question: 'What interview formats are available for cognitive debriefing?', answer: 'We offer video call, telephone, and in-person cognitive debriefing interviews depending on your study requirements, participant population, and geographic locations.' },
  { question: 'How long does cognitive debriefing take?', answer: 'Cognitive debriefing typically takes 2-4 weeks depending on the number of languages, participant recruitment complexity, and interview scheduling requirements.' },
  { question: 'Can you recruit specialized patient populations?', answer: 'Yes, we have extensive experience recruiting pediatric patients (ages 5-17), geriatric populations, rare disease patients, and individuals with cognitive impairment.' },
  { question: 'Is cognitive debriefing required by FDA and EMA?', answer: 'Both agencies expect evidence that translated clinical outcome assessments are understood as intended. Cognitive debriefing is the standard way to provide that evidence under ISPOR good practice.' },
]

export default function CognitiveDebriefingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <FAQJsonLd faqs={faqs} />
      <CognitiveDebriefingContent />
    </>
  )
}

import { Metadata } from 'next'
import SpanishTranslationContent from './SpanishTranslationContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Spanish Translation Services Canada | IRCC Certified',
  description: 'Certified Spanish translation for IRCC across Canada. Latin American and Spanish documents, birth certificates, academic transcripts. Same-day service available. Call (587) 600-0786.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/spanish-translation',
  },
  openGraph: {
    title: 'Spanish Translation Services Canada | IRCC Certified',
    description: 'Certified Spanish translation for IRCC. Native Spanish translators. Same-day service. 100% acceptance guarantee.',
    url: 'https://www.cethos.com/services/certified/spanish-translation',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/spanish-translation', params.locale)
}


export default function SpanishTranslationPage() {
  return <SpanishTranslationContent />
}

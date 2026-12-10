import { Metadata } from 'next'
import FrenchTranslationContent from './FrenchTranslationContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'French Translation Services Canada | IRCC Certified',
  description: 'Certified French translation for IRCC across Canada. Quebec, France, and African French documents. Birth certificates, academic transcripts. Same-day service available. Call (587) 600-0786.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/french-translation',
  },
  openGraph: {
    title: 'French Translation Services Canada | IRCC Certified',
    description: 'Certified French translation for IRCC. Native French translators. Same-day service. 100% acceptance guarantee.',
    url: 'https://www.cethos.com/services/certified/french-translation',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/french-translation', params.locale)
}


export default function FrenchTranslationPage() {
  return <FrenchTranslationContent />
}

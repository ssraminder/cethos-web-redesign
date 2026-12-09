import { Metadata } from 'next'
import ArabicTranslationContent from './ArabicTranslationContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Arabic Translation Services Canada | IRCC Certified',
  description: 'Certified Arabic translation for IRCC across Canada. Arabic script expertise, birth certificates, marriage contracts, academic transcripts. Same-day service available. Call (587) 600-0786.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/arabic-translation',
  },
  openGraph: {
    title: 'Arabic Translation Services Canada | IRCC Certified',
    description: 'Certified Arabic translation for IRCC. Native Arabic translators. Same-day service. 100% acceptance guarantee.',
    url: 'https://www.cethos.com/services/certified/arabic-translation',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/arabic-translation', params.locale)
}


export default function ArabicTranslationPage() {
  return <ArabicTranslationContent />
}

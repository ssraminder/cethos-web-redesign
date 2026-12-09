import { Metadata } from 'next'
import LegalPageContent from './LegalPageContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Legal Translation Services | Cethos Solutions Inc.',
  description:
    'Certified legal translation services for contracts, court documents, patents, immigration documents, and regulatory filings. Precise, confidential, and certified.',
  alternates: {
    canonical: 'https://www.cethos.com/services/legal',
  },
  openGraph: {
    title: 'Legal Translation Services | Cethos Solutions Inc.',
    description:
      'Certified legal translation services for contracts, court documents, patents, immigration documents, and regulatory filings. Precise, confidential, and certified.',
    url: 'https://www.cethos.com/services/legal',
    siteName: 'Cethos Solutions Inc.',
    locale: 'en_CA',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/legal', params.locale)
}


export default function LegalTranslationPage() {
  return <LegalPageContent />
}

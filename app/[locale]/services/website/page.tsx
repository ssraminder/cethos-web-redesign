import { Metadata } from 'next'
import WebsitePageContent from './WebsitePageContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Website Localization Services | Cethos Solutions Inc.',
  description:
    'Full website adaptation including content translation, SEO localization, and cultural optimization for global markets. Professional website localization in 200+ languages.',
  alternates: {
    canonical: 'https://www.cethos.com/services/website',
  },
  openGraph: {
    title: 'Website Localization Services | Cethos Solutions Inc.',
    description:
      'Full website adaptation including content translation, SEO localization, and cultural optimization for global markets. Professional website localization in 200+ languages.',
    url: 'https://www.cethos.com/services/website',
    siteName: 'Cethos Solutions Inc.',
    locale: 'en_CA',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/website', params.locale)
}


export default function WebsiteLocalizationPage() {
  return <WebsitePageContent />
}

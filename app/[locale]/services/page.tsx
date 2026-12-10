import { Metadata } from 'next'
import ServicesPageContent from './ServicesPageContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Professional Translation Services | 200+ Languages',
  description: 'Life sciences, certified, website, software, and legal translation services in 200+ languages. Rigorous multi-step quality process. Same-day available.',
  keywords: ['translation services', 'localization services', 'life sciences translation', 'linguistic validation', 'certified translation', 'software localization', 'interpretation services', 'transcription services'],
  alternates: {
    canonical: 'https://www.cethos.com/services',
  },
  openGraph: {
    title: 'Professional Translation Services | Cethos Solutions',
    description: 'From life sciences to website localization, we deliver accurate translations in 200+ languages.',
    url: 'https://www.cethos.com/services',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services', params.locale)
}


export default function ServicesPage() {
  return <ServicesPageContent />
}

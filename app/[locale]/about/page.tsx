import { Metadata } from 'next'
import AboutPageContent from './AboutPageContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'About Us | Cethos Solutions Inc. - Global Translation Company',
  description: 'Cethos Solutions Inc. is a Canadian translation company headquartered in Calgary with offices in Dubai and India. 200+ languages, 2,000+ vetted linguists in 118 countries, ISO 17100:2015 certified, rigorous multi-step quality process. Specializing in life sciences, certified translations, and enterprise solutions.',
  keywords: ['translation company', 'about Cethos', 'translation services', 'certified translation company', 'life sciences translation', 'oil and gas translation', 'global translation company'],
  alternates: {
    canonical: 'https://www.cethos.com/about',
  },
  openGraph: {
    title: 'About Cethos Solutions Inc. | Global Translation Services',
    description: 'Canadian translation company with global operations. Headquartered in Calgary with offices in Dubai and India. 200+ languages. Rigorous multi-step quality process.',
    url: 'https://www.cethos.com/about',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/about', params.locale)
}


export default function AboutPage() {
  return <AboutPageContent />
}

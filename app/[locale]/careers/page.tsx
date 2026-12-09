import { Metadata } from 'next'
import CareersContent from './CareersContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Careers',
  description: 'Join our global team of language professionals. Explore career opportunities at Cethos Solutions Inc. in translation, project management, quality assurance, and more.',
  keywords: ['translation careers', 'language jobs', 'translator positions', 'localization careers', 'remote translation jobs'],
  alternates: {
    canonical: 'https://www.cethos.com/careers',
  },
  openGraph: {
    title: 'Careers',
    description: 'Join our global team of language professionals. Explore career opportunities at Cethos Solutions Inc.',
    url: 'https://www.cethos.com/careers',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/careers', params.locale)
}


export default function CareersPage() {
  return <CareersContent />
}

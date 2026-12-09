import { Metadata } from 'next'
import PRCitizenshipContent from './PRCitizenshipContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'PR & Citizenship Translation Canada | Complete Document Package',
  description: 'Complete translation packages for PR and citizenship applications. All documents translated: birth, marriage, diplomas, police clearance. Bundle pricing available.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/pr-citizenship-translation',
  },
  openGraph: {
    title: 'PR & Citizenship Translation Packages',
    description: 'Complete document translation for permanent residence and citizenship applications.',
    url: 'https://www.cethos.com/services/certified/pr-citizenship-translation',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/pr-citizenship-translation', params.locale)
}


export default function PRCitizenshipTranslationPage() {
  return <PRCitizenshipContent />
}

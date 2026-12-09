import { Metadata } from 'next'
import ImmigrationTranslationContent from './ImmigrationTranslationContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Immigration Translation Services Canada | IRCC Certified',
  description: 'IRCC-certified immigration translations across Canada. Birth certificates, marriage docs, diplomas for PR, citizenship, Express Entry. Same-day service. 100% acceptance guarantee.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/immigration-translation-services',
  },
  openGraph: {
    title: 'Immigration Translation Services Canada | IRCC Certified',
    description: 'IRCC-certified immigration translations across Canada. Same-day service. 100% acceptance guarantee.',
    url: 'https://www.cethos.com/services/certified/immigration-translation-services',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/immigration-translation-services', params.locale)
}


export default function ImmigrationTranslationPage() {
  return <ImmigrationTranslationContent />
}

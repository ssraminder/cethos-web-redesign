import { Metadata } from 'next'
import PoliceClearanceContent from './PoliceClearanceContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Police Clearance Translation Canada | RCMP & FBI Certified | Same-Day',
  description: 'Certified police clearance translation for IRCC. RCMP, FBI, and international police certificates. Same-day service available. 100% acceptance guarantee. Call (587) 600-0786.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/police-clearance-translation',
  },
  openGraph: {
    title: 'Police Clearance Translation Canada | IRCC Certified',
    description: 'Certified police clearance and criminal record check translations for IRCC. Same-day service. 100% acceptance guarantee.',
    url: 'https://www.cethos.com/services/certified/police-clearance-translation',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/police-clearance-translation', params.locale)
}


export default function PoliceClearanceTranslationPage() {
  return <PoliceClearanceContent />
}

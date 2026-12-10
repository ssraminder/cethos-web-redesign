import { Metadata } from 'next'
import LifeSciencesPageContent from './LifeSciencesPageContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Life Sciences Translation Services | Cethos Solutions Inc.',
  description: 'Life sciences translation including linguistic validation, cognitive debriefing, clinical trial documentation, and regulatory submissions. ISPOR-compliant methodology. FDA, EMA, Health Canada expertise.',
  keywords: ['life sciences translation', 'linguistic validation', 'cognitive debriefing', 'clinical trial translation', 'regulatory translation', 'pharmaceutical translation', 'PRO translation', 'COA translation'],
  alternates: {
    canonical: 'https://www.cethos.com/services/lifesciences',
  },
  openGraph: {
    title: 'Life Sciences Translation Services | Cethos Solutions Inc.',
    description: 'Life sciences translation including linguistic validation, cognitive debriefing, clinical trial documentation, and regulatory submissions.',
    url: 'https://www.cethos.com/services/lifesciences',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/lifesciences', params.locale)
}


export default function LifeSciencesPage() {
  return <LifeSciencesPageContent />
}

import { Metadata } from 'next'
import SpousalSponsorshipContent from './SpousalSponsorshipContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Spousal Sponsorship Translation Services | IRCC Certified',
  description: 'IRCC-certified translations for spousal and partner sponsorship applications. Marriage certificates, relationship evidence, police certificates, and identity documents. 100% acceptance guarantee. From $55.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/spousal-sponsorship',
  },
  openGraph: {
    title: 'Spousal Sponsorship Translation Services | IRCC Certified',
    description: 'IRCC-certified translations for spousal and partner sponsorship applications. Marriage certificates, relationship evidence, police certificates, and identity documents. From $55.',
    url: 'https://www.cethos.com/services/certified/spousal-sponsorship',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/spousal-sponsorship', params.locale)
}


export default function SpousalSponsorshipPage() {
  return <SpousalSponsorshipContent />
}

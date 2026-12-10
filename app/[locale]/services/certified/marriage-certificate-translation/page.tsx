import { Metadata } from 'next'
import MarriageCertificateContent from './MarriageCertificateContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Marriage Certificate Translation Canada | IRCC Certified',
  description: 'Certified marriage certificate translation for IRCC spousal sponsorship. Same-day service available. Divorce decrees included. 100% acceptance guarantee. (587) 600-0786.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/marriage-certificate-translation',
  },
  openGraph: {
    title: 'Marriage Certificate Translation Canada | IRCC Certified',
    description: 'Certified marriage certificate translation for IRCC spousal sponsorship. Same-day service.',
    url: 'https://www.cethos.com/services/certified/marriage-certificate-translation',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/marriage-certificate-translation', params.locale)
}


export default function MarriageCertificateTranslationPage() {
  return <MarriageCertificateContent />
}

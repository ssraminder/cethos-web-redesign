import { Metadata } from 'next'
import IqasAlbertaContent from './IqasAlbertaContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'IQAS Translation Services Alberta | Credential Evaluation',
  description: 'Certified translations for IQAS credential evaluations in Alberta. IRCC and Government of Alberta approved. Academic transcripts, diplomas, and professional credentials. Same-day available from $55.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/iqas-alberta',
  },
  openGraph: {
    title: 'IQAS Translation Services Alberta | Credential Evaluation',
    description: 'Certified translations for IQAS credential evaluations in Alberta. IRCC and Government of Alberta approved. Academic transcripts, diplomas, and professional credentials. From $55.',
    url: 'https://www.cethos.com/services/certified/iqas-alberta',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/iqas-alberta', params.locale)
}


export default function IqasAlbertaPage() {
  return <IqasAlbertaContent />
}

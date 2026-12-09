import { Metadata } from 'next'
import AcademicTranscriptContent from './AcademicTranscriptContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Academic Transcript Translation Canada | WES IQAS Certified',
  description: 'Certified academic transcript translation for WES, IQAS, Express Entry. Diplomas, degrees, transcripts. Same-day service available. 100% acceptance guarantee.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/academic-transcript-translation',
  },
  openGraph: {
    title: 'Academic Transcript Translation Canada | WES IQAS Certified',
    description: 'Certified academic transcript translation for WES, IQAS, Express Entry. Same-day service.',
    url: 'https://www.cethos.com/services/certified/academic-transcript-translation',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/academic-transcript-translation', params.locale)
}


export default function AcademicTranscriptTranslationPage() {
  return <AcademicTranscriptContent />
}

import { Metadata } from 'next'
import WesEvaluationContent from './WesEvaluationContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'WES Certified Translation Services | Express Entry & PNP',
  description: 'IRCC-certified translations for WES credential evaluations. Accepted for Express Entry, Provincial Nominee Programs, and academic admissions across Canada. From $55. Same-day available.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/wes-evaluation',
  },
  openGraph: {
    title: 'WES Certified Translation Services | Express Entry & PNP',
    description: 'IRCC-certified translations for WES credential evaluations. Accepted for Express Entry, Provincial Nominee Programs, and academic admissions across Canada. From $55.',
    url: 'https://www.cethos.com/services/certified/wes-evaluation',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/wes-evaluation', params.locale)
}


export default function WesEvaluationPage() {
  return <WesEvaluationContent />
}

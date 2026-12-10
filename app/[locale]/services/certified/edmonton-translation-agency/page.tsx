import { Metadata } from 'next'
import EdmontonTranslationContent from './EdmontonTranslationContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Edmonton Translation Services | IRCC Certified | Remote Service',
  description: 'IRCC-certified translation services for Edmonton. Upload documents online, receive certified translations by email or courier. Same-day available. Call (587) 600-0786.',
  alternates: {
    canonical: 'https://www.cethos.com/services/certified/edmonton-translation-agency',
  },
  openGraph: {
    title: 'Edmonton Translation Services | IRCC Certified',
    description: 'IRCC-certified translation services for Edmonton. Upload online, receive by email or courier.',
    url: 'https://www.cethos.com/services/certified/edmonton-translation-agency',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/certified/edmonton-translation-agency', params.locale)
}


export default function EdmontonTranslationPage() {
  return <EdmontonTranslationContent />
}

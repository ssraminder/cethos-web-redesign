import { Metadata } from 'next'
import CookiesContent from './CookiesContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Learn about how Cethos Solutions Inc. uses cookies and similar tracking technologies on our website.',
  keywords: ['cookie policy', 'cookies', 'tracking', 'privacy', 'website cookies'],
  alternates: {
    canonical: 'https://www.cethos.com/cookies',
  },
  openGraph: {
    title: 'Cookie Policy',
    description: 'Learn about how Cethos Solutions Inc. uses cookies and similar tracking technologies on our website.',
    url: 'https://www.cethos.com/cookies',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/cookies', params.locale)
}


export default function CookiePolicyPage() {
  return <CookiesContent />
}

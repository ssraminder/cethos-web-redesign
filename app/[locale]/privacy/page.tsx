import { Metadata } from 'next'
import PrivacyContent from './PrivacyContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn how Cethos Solutions Inc. collects, uses, and protects your personal information. Read our comprehensive privacy policy.',
  keywords: ['privacy policy', 'data protection', 'PIPEDA', 'GDPR', 'personal information'],
  alternates: {
    canonical: 'https://www.cethos.com/privacy',
  },
  openGraph: {
    title: 'Privacy Policy',
    description: 'Learn how Cethos Solutions Inc. collects, uses, and protects your personal information.',
    url: 'https://www.cethos.com/privacy',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/privacy', params.locale)
}


export default function PrivacyPolicyPage() {
  return <PrivacyContent />
}

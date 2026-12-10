import { Metadata } from 'next'
import ApostilleContent from './ApostilleContent'
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Apostille Services Canada | Hague Convention Authentication',
  description: "Canada-wide apostille concierge. We collect, notarize, submit to Global Affairs Canada or the correct provincial Competent Authority, and return your authenticated documents. From any province. From $159.",
  keywords: [
    'apostille canada',
    'apostille services canada',
    'canadian apostille',
    'hague apostille canada',
    'global affairs canada apostille',
    'apostille calgary',
    'apostille alberta',
    'document apostille canada',
    'apostille birth certificate canada',
    'apostille marriage certificate canada',
  ],
  alternates: {
    canonical: 'https://www.cethos.com/services/apostille',
  },
  openGraph: {
    title: 'Apostille Services Canada | Hague Convention Authentication',
    description: 'Canada-wide apostille concierge. We submit to Global Affairs Canada or the correct provincial authority on your behalf. From $159.',
    url: 'https://www.cethos.com/services/apostille',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/services/apostille', params.locale)
}


export default function ApostillePage() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Apostille Services in Canada',
            description: 'Hague Convention apostille authentication for Canadian documents used abroad.',
            provider: {
              '@type': 'LocalBusiness',
              name: 'Cethos Solutions Inc.',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '421 7 Avenue SW, Floor 30',
                addressLocality: 'Calgary',
                addressRegion: 'AB',
                postalCode: 'T2P 4K9',
                addressCountry: 'CA',
              },
              telephone: '+1-587-600-0786',
            },
            areaServed: {
              '@type': 'Country',
              name: 'Canada',
            },
            serviceType: 'Document Apostille and Authentication',
            offers: {
              '@type': 'Offer',
              price: '159.00',
              priceCurrency: 'CAD',
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: '159.00',
                priceCurrency: 'CAD',
              },
            },
          }),
        }}
      />
      <ApostilleContent />
    </>
  )
}

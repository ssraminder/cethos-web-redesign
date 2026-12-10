import { Metadata } from 'next';
import LocationsIndexContent from './LocationsIndexContent';
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Translation Services Across Canada | Cethos Locations',
  description: 'Certified IRCC translation services across Canada. Serving Calgary, Edmonton, Toronto, Vancouver, Ottawa, Montreal, Winnipeg, Halifax, and Saskatoon. From $55.',
  alternates: {
    canonical: 'https://www.cethos.com/locations'
  }
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/locations', params.locale)
}


export default function LocationsPage() {
  return <LocationsIndexContent />;
}

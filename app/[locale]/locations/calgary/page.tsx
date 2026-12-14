import { Metadata } from 'next';
import LocationPageTemplate from '@/components/locations/LocationPageTemplate';
import { LOCATION_FR } from '@/lib/locations-fr';
import { LOCATION_ES } from '@/lib/locations-es';
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Certified Translator Calgary | Translation & Interpretation',
  description: 'Certified translator in Calgary — IRCC-accepted translation & interpretation services. Birth certificates, marriage certificates, immigration documents. 146 five-star reviews. Same-day available. From $55.',
  alternates: {
    canonical: 'https://www.cethos.com/locations/calgary'
  }
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/locations/calgary', params.locale)
}


export default function CalgaryTranslationPage({ params }: { params: { locale: string } }) {
  return (
    <LocationPageTemplate
      city="Calgary"
      province="Alberta"
      provinceCode="AB"
      h1="Certified Translator & Interpretation Services in Calgary"
      hasSameDay={true}
      pnpProgram="Alberta Advantage Immigration Program (AAIP)"
      pnpName="Alberta Advantage Immigration Program"
      topLanguages={['Tagalog', 'Punjabi', 'Mandarin', 'Spanish', 'Arabic', 'Hindi', 'Urdu', 'French', 'Vietnamese', 'Korean']}
      serviceAreas={['Downtown', 'Beltline', 'Kensington', 'Bridgeland', 'NE Calgary', 'Martindale', 'Taradale', 'Falconridge', 'Forest Lawn', 'NW Calgary', 'SE Calgary', 'SW Calgary', 'Mission', 'Inglewood', 'McKenzie Towne', 'Sundance', 'Evanston', 'Dalhousie', 'Signal Hill']}
      nearbyAreas={['Airdrie', 'Cochrane', 'Okotoks', 'Chestermere', 'High River', 'Canmore', 'Banff', 'Strathmore', 'Crossfield']}
      uniqueFeatures={[
        'Headquarters location - walk-in consultations available (by appointment)',
        'Government of Alberta approved translator',
        'Same-day service available',
        'In-person document pickup available'
      ]}
      faqs={[
        {
          question: 'Where is your Calgary translation office located?',
          answer: 'Our Calgary headquarters is located at 421 7 Avenue SW, Floor 30, Calgary, AB T2P 4K9. Walk-in consultations are available by appointment.'
        },
        {
          question: 'Do you offer same-day certified translation in Calgary?',
          answer: 'Yes! Calgary is our headquarters and we offer same-day certified translation service. Submit your documents by morning for same-day completion.'
        },
        {
          question: 'Is your Calgary translation service accepted by IRCC?',
          answer: 'Absolutely. Our certified translations are 100% accepted by IRCC for all immigration applications including Express Entry, family sponsorship, and citizenship.'
        },
        {
          question: 'How much does certified translation cost in Calgary?',
          answer: 'Certified translation starts from $55 per document (limited-time pricing). This includes translation, certification, and notarization. Get a free instant quote online.'
        },
        {
          question: 'What languages do you translate in Calgary?',
          answer: 'We translate from 200+ languages in Calgary. Popular languages include Tagalog, Punjabi, Mandarin, Spanish, Arabic, Hindi, Urdu, and French. Visit our language-specific pages for Arabic, French, Hindi, Mandarin, Punjabi, and Spanish translation.'
        },
        {
          question: 'Can I pick up my translated documents in Calgary?',
          answer: 'Yes! You can pick up your documents at our Calgary office, or we can deliver via email and mail. Same-day pickup is available for rush orders.'
        },
        {
          question: 'Do you offer interpretation services in Calgary?',
          answer: 'Yes, we provide professional interpretation services in Calgary including on-site, over-the-phone (OPI), and video remote interpretation (VRI) in 200+ languages. Available for medical, legal, business, and conference settings.'
        }
      ]}
      {...(params.locale === 'fr' ? LOCATION_FR.calgary : params.locale === 'es' ? LOCATION_ES.calgary : {})}
    />
  );
}

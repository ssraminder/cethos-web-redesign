import { Metadata } from 'next';
import LocationPageTemplate from '@/components/locations/LocationPageTemplate';
import { LOCATION_FR } from '@/lib/locations-fr';
import { LOCATION_ES } from '@/lib/locations-es';
import { withLocaleAlternates } from '@/lib/seo-alternates'

const baseMetadata: Metadata = {
  title: 'Winnipeg Translation Services | Certified IRCC Translation',
  description: 'Certified translation services in Winnipeg. IRCC accepted for Manitoba PNP & immigration. Birth certificate & marriage certificate translation. 139 five-star reviews. From $55.',
  alternates: {
    canonical: 'https://www.cethos.com/locations/winnipeg'
  }
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/locations/winnipeg', params.locale)
}


export default function WinnipegTranslationPage({ params }: { params: { locale: string } }) {
  return (
    <LocationPageTemplate
      city="Winnipeg"
      province="Manitoba"
      provinceCode="MB"
      h1="Winnipeg Translation Services"
      hasSameDay={false}
      pnpProgram="Manitoba Provincial Nominee Program (MPNP)"
      pnpName="Manitoba Provincial Nominee Program"
      topLanguages={['Tagalog', 'Punjabi', 'Mandarin', 'Ukrainian', 'German', 'Hindi', 'Arabic', 'French', 'Vietnamese', 'Spanish']}
      serviceAreas={['Downtown Winnipeg', 'St. Boniface', 'West End', 'North End', 'St. Vital', 'Transcona', 'St. James', 'River Heights']}
      nearbyAreas={['Brandon', 'Steinbach', 'Portage la Prairie', 'Selkirk', 'Winkler', 'Morden', 'Thompson']}
      uniqueFeatures={[
        "Manitoba PNP expertise (one of Canada's most popular provincial programs)",
        'Strong Tagalog and Filipino language services',
        'Ukrainian document translation expertise',
        'Fast digital delivery across Manitoba'
      ]}
      faqs={[
        {
          question: 'Do you have a Winnipeg translation office?',
          answer: 'We serve Winnipeg with fast digital and courier delivery. Most Manitoba clients receive documents within 24-48 hours.'
        },
        {
          question: 'Are your translations accepted for Manitoba PNP (MPNP)?',
          answer: 'Yes! Our certified translations are 100% accepted for the Manitoba Provincial Nominee Program and all IRCC applications.'
        },
        {
          question: 'Do you translate Filipino/Tagalog documents?',
          answer: "Absolutely! We have extensive expertise in Tagalog and other Filipino languages, serving Winnipeg's large Filipino community."
        },
        {
          question: 'What documents do I need for MPNP?',
          answer: 'Common documents include birth certificates, marriage certificates, police clearances, academic credentials, and employment references. All foreign-language documents need certified translation.'
        },
        {
          question: 'Do you translate Ukrainian documents?',
          answer: "Yes! We have strong expertise in Ukrainian document translation, serving Manitoba's Ukrainian community."
        },
        {
          question: 'How fast can I get documents translated in Winnipeg?',
          answer: 'Standard turnaround is 2-3 business days. Rush service (24-48 hours) is available for urgent deadlines.'
        }
      ]}
      {...(params.locale === 'fr' ? LOCATION_FR.winnipeg : params.locale === 'es' ? LOCATION_ES.winnipeg : {})}
    />
  );
}

import { Metadata } from 'next';
import { withLocaleAlternates } from '@/lib/seo-alternates';

// Hub for /industries/*. Every industry page's breadcrumb links here; before
// this page existed the link returned 404 (Semrush broken internal links).

const INDUSTRIES: { slug: string; name: { en: string; fr: string }; blurb: { en: string; fr: string } }[] = [
  {
    slug: 'pharmaceutical',
    name: { en: 'Pharmaceutical & life sciences', fr: 'Pharmaceutique et sciences de la vie' },
    blurb: {
      en: 'Clinical trial documents, linguistic validation, labelling and regulatory submissions.',
      fr: 'Documents d’essais cliniques, validation linguistique, étiquetage et dossiers réglementaires.',
    },
  },
  {
    slug: 'healthcare',
    name: { en: 'Healthcare', fr: 'Santé' },
    blurb: {
      en: 'Patient materials, medical records and clinical content.',
      fr: 'Documents pour patients, dossiers médicaux et contenu clinique.',
    },
  },
  {
    slug: 'legal',
    name: { en: 'Legal', fr: 'Juridique' },
    blurb: {
      en: 'Contracts, court documents and certified legal translation.',
      fr: 'Contrats, documents judiciaires et traduction juridique certifiée.',
    },
  },
  {
    slug: 'finance',
    name: { en: 'Finance', fr: 'Finance' },
    blurb: {
      en: 'Annual reports, financial statements and fund documents.',
      fr: 'Rapports annuels, états financiers et documents de fonds.',
    },
  },
  {
    slug: 'government',
    name: { en: 'Government & public sector', fr: 'Gouvernement et secteur public' },
    blurb: {
      en: 'Immigration documents, official languages and citizen services.',
      fr: 'Documents d’immigration, langues officielles et services aux citoyens.',
    },
  },
  {
    slug: 'technology',
    name: { en: 'Technology', fr: 'Technologie' },
    blurb: {
      en: 'Software, apps, documentation and continuous localization.',
      fr: 'Logiciels, applications, documentation et localisation continue.',
    },
  },
  {
    slug: 'energy-mining',
    name: { en: 'Energy & mining', fr: 'Énergie et mines' },
    blurb: {
      en: 'HSE documentation, technical manuals and regulatory filings.',
      fr: 'Documentation SSE, manuels techniques et dépôts réglementaires.',
    },
  },
  {
    slug: 'oil-gas',
    name: { en: 'Oil & gas', fr: 'Pétrole et gaz' },
    blurb: {
      en: 'Drilling, pipeline and refining documents, from our Calgary base.',
      fr: 'Documents de forage, de pipelines et de raffinage, depuis Calgary.',
    },
  },
  {
    slug: 'manufacturing',
    name: { en: 'Manufacturing', fr: 'Fabrication' },
    blurb: {
      en: 'Technical manuals, safety documents and quality systems.',
      fr: 'Manuels techniques, documents de sécurité et systèmes qualité.',
    },
  },
  {
    slug: 'ecommerce',
    name: { en: 'E-commerce', fr: 'Commerce électronique' },
    blurb: {
      en: 'Product listings, store content and multilingual SEO.',
      fr: 'Fiches produits, contenu de boutique et SEO multilingue.',
    },
  },
  {
    slug: 'gaming',
    name: { en: 'Gaming', fr: 'Jeux vidéo' },
    blurb: {
      en: 'In-game text, UI, subtitles and game marketing.',
      fr: 'Textes de jeu, interface, sous-titres et marketing.',
    },
  },
];

const baseMetadata: Metadata = {
  title: 'Translation by Industry',
  description:
    'Translation and localization for pharmaceutical, healthcare, legal, finance, government, technology, energy, manufacturing, e-commerce and gaming.',
  alternates: { canonical: 'https://www.cethos.com/industries' },
  openGraph: {
    title: 'Translation by Industry | Cethos',
    url: 'https://www.cethos.com/industries',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/industries', params.locale);
}

export default function IndustriesPage({ params }: { params: { locale: string } }) {
  const fr = params.locale === 'fr';
  const prefix = fr ? '/fr' : '';

  return (
    <div className="bg-white">
      <section className="bg-[#0C2340] text-white pt-32 pb-12">
        <div className="max-w-[1200px] mx-auto px-8">
          <h1 className="text-3xl md:text-4xl font-bold">
            {fr ? 'Traduction par secteur' : 'Translation by industry'}
          </h1>
          <p className="mt-3 text-gray-300 max-w-2xl">
            {fr
              ? 'Chaque secteur a sa terminologie et ses exigences. Choisissez le vôtre.'
              : 'Every industry has its own terminology and requirements. Choose yours.'}
          </p>
        </div>
      </section>
      <div className="max-w-[1200px] mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {INDUSTRIES.map((ind) => (
          <a
            key={ind.slug}
            href={`${prefix}/industries/${ind.slug}`}
            className="block rounded-xl border border-gray-200 p-6 hover:border-[#0891B2] hover:shadow-md transition"
          >
            <h2 className="text-lg font-semibold text-[#0C2340]">{fr ? ind.name.fr : ind.name.en}</h2>
            <p className="mt-2 text-sm text-gray-600">{fr ? ind.blurb.fr : ind.blurb.en}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

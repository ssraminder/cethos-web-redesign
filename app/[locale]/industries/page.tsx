import { Metadata } from 'next';
import { withLocaleAlternates } from '@/lib/seo-alternates';

// Hub for /industries/*. Every industry page's breadcrumb links here; before
// this page existed the link returned 404 (Semrush broken internal links).

const INDUSTRIES: { slug: string; name: { en: string; fr: string; es: string }; blurb: { en: string; fr: string; es: string } }[] = [
  {
    slug: 'pharmaceutical',
    name: { en: 'Pharmaceutical & life sciences', fr: 'Pharmaceutique et sciences de la vie', es: 'Farmacéutica y ciencias de la vida' },
    blurb: {
      en: 'Clinical trial documents, linguistic validation, labelling and regulatory submissions.',
      fr: 'Documents d’essais cliniques, validation linguistique, étiquetage et dossiers réglementaires.',
      es: 'Documentos de ensayos clínicos, validación lingüística, etiquetado y presentaciones regulatorias.',
    },
  },
  {
    slug: 'healthcare',
    name: { en: 'Healthcare', fr: 'Santé', es: 'Salud' },
    blurb: {
      en: 'Patient materials, medical records and clinical content.',
      fr: 'Documents pour patients, dossiers médicaux et contenu clinique.',
      es: 'Materiales para pacientes, historias clínicas y contenido clínico.',
    },
  },
  {
    slug: 'legal',
    name: { en: 'Legal', fr: 'Juridique', es: 'Jurídico' },
    blurb: {
      en: 'Contracts, court documents and certified legal translation.',
      fr: 'Contrats, documents judiciaires et traduction juridique certifiée.',
      es: 'Contratos, documentos judiciales y traducción jurídica certificada.',
    },
  },
  {
    slug: 'finance',
    name: { en: 'Finance', fr: 'Finance', es: 'Finanzas' },
    blurb: {
      en: 'Annual reports, financial statements and fund documents.',
      fr: 'Rapports annuels, états financiers et documents de fonds.',
      es: 'Informes anuales, estados financieros y documentos de fondos.',
    },
  },
  {
    slug: 'government',
    name: { en: 'Government & public sector', fr: 'Gouvernement et secteur public', es: 'Gobierno y sector público' },
    blurb: {
      en: 'Immigration documents, official languages and citizen services.',
      fr: 'Documents d’immigration, langues officielles et services aux citoyens.',
      es: 'Documentos de inmigración, idiomas oficiales y servicios al ciudadano.',
    },
  },
  {
    slug: 'technology',
    name: { en: 'Technology', fr: 'Technologie', es: 'Tecnología' },
    blurb: {
      en: 'Software, apps, documentation and continuous localization.',
      fr: 'Logiciels, applications, documentation et localisation continue.',
      es: 'Software, aplicaciones, documentación y localización continua.',
    },
  },
  {
    slug: 'energy-mining',
    name: { en: 'Energy & mining', fr: 'Énergie et mines', es: 'Energía y minería' },
    blurb: {
      en: 'HSE documentation, technical manuals and regulatory filings.',
      fr: 'Documentation SSE, manuels techniques et dépôts réglementaires.',
      es: 'Documentación de SSA, manuales técnicos y trámites regulatorios.',
    },
  },
  {
    slug: 'oil-gas',
    name: { en: 'Oil & gas', fr: 'Pétrole et gaz', es: 'Petróleo y gas' },
    blurb: {
      en: 'Drilling, pipeline and refining documents, from our Calgary base.',
      fr: 'Documents de forage, de pipelines et de raffinage, depuis Calgary.',
      es: 'Documentos de perforación, oleoductos y refinación, desde nuestra base en Calgary.',
    },
  },
  {
    slug: 'manufacturing',
    name: { en: 'Manufacturing', fr: 'Fabrication', es: 'Manufactura' },
    blurb: {
      en: 'Technical manuals, safety documents and quality systems.',
      fr: 'Manuels techniques, documents de sécurité et systèmes qualité.',
      es: 'Manuales técnicos, documentos de seguridad y sistemas de calidad.',
    },
  },
  {
    slug: 'ecommerce',
    name: { en: 'E-commerce', fr: 'Commerce électronique', es: 'Comercio electrónico' },
    blurb: {
      en: 'Product listings, store content and multilingual SEO.',
      fr: 'Fiches produits, contenu de boutique et SEO multilingue.',
      es: 'Fichas de producto, contenido de tienda y SEO multilingüe.',
    },
  },
  {
    slug: 'gaming',
    name: { en: 'Gaming', fr: 'Jeux vidéo', es: 'Videojuegos' },
    blurb: {
      en: 'In-game text, UI, subtitles and game marketing.',
      fr: 'Textes de jeu, interface, sous-titres et marketing.',
      es: 'Textos del juego, interfaz, subtítulos y marketing de videojuegos.',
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
  const loc: 'en' | 'fr' | 'es' = params.locale === 'fr' ? 'fr' : params.locale === 'es' ? 'es' : 'en';
  const prefix = loc === 'en' ? '' : `/${loc}`;
  const H1 = { en: 'Translation by industry', fr: 'Traduction par secteur', es: 'Traducción por industria' };
  const SUB = {
    en: 'Every industry has its own terminology and requirements. Choose yours.',
    fr: 'Chaque secteur a sa terminologie et ses exigences. Choisissez le vôtre.',
    es: 'Cada industria tiene su propia terminología y requisitos. Elija la suya.',
  };

  return (
    <div className="bg-white">
      <section className="bg-[#0C2340] text-white pt-32 pb-12">
        <div className="max-w-[1200px] mx-auto px-8">
          <h1 className="text-3xl md:text-4xl font-bold">
            {H1[loc]}
          </h1>
          <p className="mt-3 text-gray-300 max-w-2xl">
            {SUB[loc]}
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
            <h2 className="text-lg font-semibold text-[#0C2340]">{ind.name[loc]}</h2>
            <p className="mt-2 text-sm text-gray-600">{ind.blurb[loc]}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

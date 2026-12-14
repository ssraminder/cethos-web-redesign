/**
 * Server-rendered site directory.
 *
 * The header and footer nav are client-side web components
 * (public/embed/cethos-components.js), so crawlers that don't run JavaScript
 * (site auditors, many AI crawlers) see no navigation links and report most
 * sitemap pages as orphans. This list feeds the HTML fallback rendered inside
 * the footer placeholder and the /site-map page, both plain server HTML.
 *
 * Keep it in step with app/sitemap.ts when pages are added or removed.
 */
import { RARE_LANGUAGES } from '@/lib/rare-languages';

export interface DirectoryLink {
  label: string;
  href: string;
  /** English-only page: never prefix with a locale. */
  englishOnly?: boolean;
}

export interface DirectorySection {
  id: string;
  title: { en: string; fr: string; es: string };
  links: DirectoryLink[];
}

export const SITE_DIRECTORY: DirectorySection[] = [
  {
    id: 'lifesciences',
    title: { en: 'Life Sciences', fr: 'Sciences de la vie', es: 'Ciencias de la vida' },
    links: [
      { label: 'Life Sciences Translation', href: '/services/lifesciences' },
      { label: 'Linguistic Validation', href: '/services/lifesciences/linguistic-validation' },
      { label: 'Cognitive Debriefing', href: '/services/lifesciences/cognitive-debriefing' },
      { label: 'Clinician Review', href: '/services/lifesciences/linguistic-validation/clinician-review' },
      { label: 'Clinical Trials', href: '/services/lifesciences/clinical-trials' },
      { label: 'eCOA Migration', href: '/services/lifesciences/ecoa-migration' },
      { label: 'Medical Devices', href: '/services/lifesciences/medical-devices' },
      { label: 'Pharmacovigilance', href: '/services/lifesciences/pharmacovigilance' },
      { label: 'Regulatory Affairs', href: '/services/lifesciences/regulatory-affairs' },
      { label: 'Therapeutic Areas', href: '/services/lifesciences/therapeutic-areas' },
    ],
  },
  {
    id: 'services',
    title: { en: 'Services', fr: 'Services', es: 'Servicios' },
    links: [
      { label: 'All Services', href: '/services' },
      { label: 'Certified Translation', href: '/services/certified' },
      { label: 'Apostille Services', href: '/services/apostille' },
      { label: 'Canadian Translation', href: '/services/canadian' },
      { label: 'Bill 96 French Compliance', href: '/services/canadian/bill-96' },
      { label: 'Business Translation', href: '/services/business' },
      { label: 'Legal Translation', href: '/services/legal' },
      { label: 'Software Localization', href: '/services/software' },
      { label: 'Website Translation', href: '/services/website' },
      { label: 'Multimedia Translation', href: '/services/multimedia' },
      { label: 'Interpretation Services', href: '/services/interpretation' },
      { label: 'Transcription Services', href: '/services/transcription' },
    ],
  },
  {
    id: 'certified',
    title: { en: 'Certified Translation', fr: 'Traduction certifiée', es: 'Traducción certificada' },
    links: [
      { label: 'Immigration Translation', href: '/services/certified/immigration-translation-services' },
      { label: 'Birth Certificate Translation', href: '/services/certified/birth-certificate-translation' },
      { label: 'Marriage Certificate Translation', href: '/services/certified/marriage-certificate-translation' },
      { label: 'Divorce Certificate Translation', href: '/services/certified/divorce-certificate-translation' },
      { label: 'Academic Transcript Translation', href: '/services/certified/academic-transcript-translation' },
      { label: 'PR and Citizenship Translation', href: '/services/certified/pr-citizenship-translation' },
      { label: "Driver's Licence Translation", href: '/services/certified/drivers-license-translation' },
      { label: 'Police Clearance Translation', href: '/services/certified/police-clearance-translation' },
      { label: 'WES Evaluation', href: '/services/certified/wes-evaluation' },
      { label: 'Express Entry', href: '/services/certified/express-entry' },
      { label: 'IQAS Alberta', href: '/services/certified/iqas-alberta' },
      { label: 'Spousal Sponsorship', href: '/services/certified/spousal-sponsorship' },
    ],
  },
  {
    id: 'languages',
    title: { en: 'Languages', fr: 'Langues', es: 'Idiomas' },
    links: [
      { label: 'Translation by Language', href: '/services/languages' },
      { label: 'Arabic Translation', href: '/services/certified/arabic-translation' },
      { label: 'French Translation', href: '/services/certified/french-translation' },
      { label: 'Hindi Translation', href: '/services/certified/hindi-translation' },
      { label: 'Mandarin Translation', href: '/services/certified/mandarin-translation' },
      { label: 'Punjabi Translation', href: '/services/certified/punjabi-translation' },
      { label: 'Spanish Translation', href: '/services/certified/spanish-translation' },
      ...RARE_LANGUAGES.map((l) => ({
        label: `${l.name} Translation`,
        href: `/services/languages/${l.slug}`,
        englishOnly: true,
      })),
    ],
  },
  {
    id: 'industries',
    title: { en: 'Industries', fr: 'Secteurs', es: 'Industrias' },
    links: [
      { label: 'All Industries', href: '/industries' },
      { label: 'Pharmaceutical', href: '/industries/pharmaceutical' },
      { label: 'Healthcare', href: '/industries/healthcare' },
      { label: 'Legal', href: '/industries/legal' },
      { label: 'Finance', href: '/industries/finance' },
      { label: 'Government', href: '/industries/government' },
      { label: 'Technology', href: '/industries/technology' },
      { label: 'Energy & Mining', href: '/industries/energy-mining' },
      { label: 'Oil & Gas', href: '/industries/oil-gas' },
      { label: 'Manufacturing', href: '/industries/manufacturing' },
      { label: 'E-commerce', href: '/industries/ecommerce' },
      { label: 'Gaming', href: '/industries/gaming' },
    ],
  },
  {
    id: 'locations',
    title: { en: 'Locations', fr: 'Emplacements', es: 'Ubicaciones' },
    links: [
      { label: 'All Locations', href: '/locations' },
      { label: 'Calgary', href: '/locations/calgary' },
      { label: 'Edmonton', href: '/locations/edmonton' },
      { label: 'Toronto', href: '/locations/toronto' },
      { label: 'Vancouver', href: '/locations/vancouver' },
      { label: 'Ottawa', href: '/locations/ottawa' },
      { label: 'Montreal', href: '/locations/montreal' },
      { label: 'Winnipeg', href: '/locations/winnipeg' },
      { label: 'Halifax', href: '/locations/halifax' },
      { label: 'Saskatoon', href: '/locations/saskatoon' },
    ],
  },
  {
    id: 'company',
    title: { en: 'Company', fr: 'Entreprise', es: 'Empresa' },
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'Join Our Network', href: '/apply' },
      { label: 'Research Panel', href: '/research' },
      { label: 'Contact', href: '/contact' },
      { label: 'Get a Quote', href: '/get-quote' },
      { label: 'Site Map', href: '/site-map' },
    ],
  },
  {
    id: 'legal',
    title: { en: 'Legal', fr: 'Mentions légales', es: 'Aviso legal' },
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  },
];

/** Locale-aware href: English is unprefixed; English-only pages never get a prefix. */
export function directoryHref(link: Pick<DirectoryLink, 'href' | 'englishOnly'>, locale: string): string {
  if (locale === 'en' || link.englishOnly) return link.href;
  return link.href === '/' ? `/${locale}` : `/${locale}${link.href}`;
}

export function sectionTitle(section: DirectorySection, locale: string): string {
  return locale === 'fr' ? section.title.fr : locale === 'es' ? section.title.es : section.title.en;
}

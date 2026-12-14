import { MetadataRoute } from 'next';
import { getAllPublishedPosts, getAllCategorySlugs } from '@/lib/blog-db';
import { RESEARCH_LANG_VARIANTS, researchUrl, researchHreflangAlternates } from '@/app/[locale]/research/panelLocales';
import { fullTimeRoles } from '@/lib/careers';
import { RARE_LANGUAGES } from '@/lib/rare-languages';

const locales = ['en', 'fr', 'es'] as const;
// Pages with no Spanish version: Quebec-only content, and /research whose
// Spanish variant is the standalone /research/es page.
const NO_ES = new Set(['/services/canadian/bill-96', '/research']);
// Pages whose content is still hardcoded in English: list the English URL only
// until they are translated (their /fr and /es copies would be English text).
const ENGLISH_ONLY = new Set([
  '/apply',
  '/services/apostille',
  '/services/certified/documents',
  '/services/certified/drivers-license-translation/alberta-registries',
  ...fullTimeRoles.map((r) => `/careers/${r.slug}`),
]);
function hasLocale(path: string, locale: string): boolean {
  if (locale === 'en') return true;
  if (ENGLISH_ONLY.has(path)) return false;
  return !(locale === 'es' && NO_ES.has(path));
}
const baseUrl = 'https://www.cethos.com';

/** Build the full URL for a path + locale. English uses no prefix (canonical). */
function localizedUrl(path: string, locale: string): string {
  if (locale === 'en') return `${baseUrl}${path}`;
  return `${baseUrl}/${locale}${path}`;
}

/** Build hreflang alternates for a given path. */
function alternates(path: string): MetadataRoute.Sitemap[number]['alternates'] {
  return {
    languages: Object.fromEntries(
      locales.filter((locale) => hasLocale(path, locale)).map((locale) => [locale, localizedUrl(path, locale)])
    ),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages with their priorities
  const staticPaths: { path: string; changeFrequency: 'daily' | 'weekly' | 'monthly'; priority: number }[] = [
    { path: '/', changeFrequency: 'weekly', priority: 1 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/get-quote', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/blog', changeFrequency: 'daily', priority: 0.8 },
    { path: '/careers', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/apply', changeFrequency: 'weekly', priority: 0.7 },
    // Job-description pages, derived from the role registry so new postings are
    // indexable (Google Jobs picks up their JobPosting JSON-LD).
    ...fullTimeRoles.map((r) => ({
      path: `/careers/${r.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    { path: '/research', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/privacy', changeFrequency: 'monthly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'monthly', priority: 0.3 },
    { path: '/cookies', changeFrequency: 'monthly', priority: 0.3 },
    { path: '/site-map', changeFrequency: 'weekly', priority: 0.3 },

    // Industries
    { path: '/industries', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/industries/ecommerce', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/energy-mining', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/finance', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/gaming', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/government', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/healthcare', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/legal', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/manufacturing', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/oil-gas', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/pharmaceutical', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/technology', changeFrequency: 'monthly', priority: 0.8 },

    // Services - Main
    { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/certified', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/apostille', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/lifesciences', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/canadian', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/canadian/bill-96', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/interpretation', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/business', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/legal', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/software', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/multimedia', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/transcription', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/services/website', changeFrequency: 'weekly', priority: 0.9 },

    // Services - Certified Translation
    { path: '/services/certified/immigration-translation-services', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/birth-certificate-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/marriage-certificate-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/academic-transcript-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/pr-citizenship-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/divorce-certificate-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/drivers-license-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/drivers-license-translation/alberta-registries', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/services/certified/documents', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/services/certified/hindi-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/police-clearance-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/punjabi-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/arabic-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/spanish-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/french-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/mandarin-translation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/wes-evaluation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/express-entry', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/iqas-alberta', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/certified/spousal-sponsorship', changeFrequency: 'weekly', priority: 0.8 },

    // Languages index
    { path: '/services/languages', changeFrequency: 'weekly', priority: 0.8 },

    // Locations
    { path: '/locations', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/locations/calgary', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/edmonton', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/toronto', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/vancouver', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/ottawa', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/montreal', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/winnipeg', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/halifax', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/saskatoon', changeFrequency: 'monthly', priority: 0.8 },

    // Services - Life Sciences
    { path: '/services/lifesciences/cognitive-debriefing', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/lifesciences/linguistic-validation/clinician-review', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/lifesciences/clinical-trials', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/lifesciences/ecoa-migration', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/lifesciences/linguistic-validation', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/lifesciences/medical-devices', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/lifesciences/pharmacovigilance', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/lifesciences/regulatory-affairs', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/services/lifesciences/therapeutic-areas', changeFrequency: 'monthly', priority: 0.7 },
  ];

  // Generate entries for each locale with hreflang alternates
  const staticPages: MetadataRoute.Sitemap = staticPaths.flatMap(({ path, changeFrequency, priority }) =>
    locales.filter((locale) => hasLocale(path, locale)).map((locale) => ({
      url: localizedUrl(path, locale),
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: alternates(path),
    }))
  );

  // Blog posts and categories are English-only content: the /fr URLs render the
  // same English text and canonicalise to the English URL, so listing them made
  // site audits flag ~130 "non-canonical URL in sitemap" errors. List English only.
  const posts = await getAllPublishedPosts();
  const blogPosts: MetadataRoute.Sitemap = posts.map((post) => ({
    url: localizedUrl(`/blog/${post.slug}`, 'en'),
    lastModified: new Date(post.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const categorySlugs = await getAllCategorySlugs();
  const categoryPages: MetadataRoute.Sitemap = categorySlugs.map((slug) => ({
    url: localizedUrl(`/blog/category/${slug}`, 'en'),
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  // Research-page language variants (/research, /fr/research, /research/<lang>)
  // as one hreflang cluster across all 8 languages. The plain /research and
  // /fr/research entries from staticPaths are superseded by these richer ones,
  // but duplicates in a sitemap are harmless.
  const researchAlternates = { languages: researchHreflangAlternates() };
  const researchPages: MetadataRoute.Sitemap = RESEARCH_LANG_VARIANTS
    .filter((v) => v.code !== 'en' && v.code !== 'fr')
    .map((v) => ({
      url: researchUrl(v.code),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: researchAlternates,
    }));

  // Rare-language landing pages are English-only (the /fr copies are noindex),
  // so they are listed once, without hreflang alternates.
  const languagePages: MetadataRoute.Sitemap = RARE_LANGUAGES.map((l) => ({
    url: `${baseUrl}/services/languages/${l.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogPosts, ...categoryPages, ...researchPages, ...languagePages];
}

import { Metadata } from 'next';
import { getAllPublishedPosts, getCategories } from '@/lib/blog-db';
import { fullTimeRoles } from '@/lib/careers';
import { withLocaleAlternates } from '@/lib/seo-alternates';
import { SITE_DIRECTORY, directoryHref, sectionTitle, type DirectorySection } from '@/lib/site-directory';

// Refresh hourly so newly published blog posts appear without a deploy.
export const revalidate = 3600;

const baseMetadata: Metadata = {
  title: 'Site Map',
  description:
    'Every page on cethos.com: life sciences and certified translation services, languages, industries, locations, guides and company pages.',
  alternates: { canonical: 'https://www.cethos.com/site-map' },
  openGraph: {
    title: 'Site Map | Cethos',
    url: 'https://www.cethos.com/site-map',
    siteName: 'Cethos Solutions Inc.',
    type: 'website',
  },
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return withLocaleAlternates(baseMetadata, '/site-map', params.locale);
}

export default async function SiteMapPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const fr = locale === 'fr';

  const [posts, categories] = await Promise.all([
    getAllPublishedPosts().catch(() => []),
    getCategories().catch(() => []),
  ]);

  const dynamicSections: DirectorySection[] = [
    {
      id: 'guides',
      title: { en: 'Guides and articles', fr: 'Guides et articles', es: 'Guías y artículos' },
      links: posts.map((p) => ({ label: p.title, href: `/blog/${p.slug}`, englishOnly: true })),
    },
    {
      id: 'blog-categories',
      title: { en: 'Blog categories', fr: 'Catégories du blogue', es: 'Categorías del blog' },
      links: categories.map((c) => ({ label: c.name, href: `/blog/category/${c.slug}`, englishOnly: true })),
    },
    {
      id: 'careers',
      title: { en: 'Open positions', fr: 'Postes ouverts', es: 'Vacantes' },
      links: fullTimeRoles.map((r) => ({ label: r.title, href: `/careers/${r.slug}` })),
    },
  ].filter((s) => s.links.length > 0);

  const sections = [...SITE_DIRECTORY, ...dynamicSections];

  return (
    <div className="bg-white">
      <section className="bg-[#0C2340] text-white pt-32 pb-12">
        <div className="max-w-[1200px] mx-auto px-8">
          <h1 className="text-3xl md:text-4xl font-bold">{fr ? 'Plan du site' : locale === 'es' ? 'Mapa del sitio' : 'Site map'}</h1>
          <p className="mt-3 text-gray-300 max-w-2xl">
            {fr
              ? 'Toutes les pages de cethos.com, par section.'
              : 'Every page on cethos.com, grouped by section.'}
          </p>
        </div>
      </section>
      <div className="max-w-[1200px] mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {sections.map((section) => (
          <section key={section.id} aria-labelledby={`sm-${section.id}`}>
            <h2 id={`sm-${section.id}`} className="text-lg font-semibold text-[#0C2340] mb-3">
              {sectionTitle(section, locale)}
            </h2>
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li key={link.href}>
                  <a href={directoryHref(link, locale)} className="text-[#0891B2] hover:underline text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

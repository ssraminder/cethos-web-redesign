import { SITE_DIRECTORY, directoryHref, sectionTitle } from '@/lib/site-directory';

/**
 * Plain-HTML footer navigation, server-rendered inside the footer placeholder.
 * Visitors with JavaScript see it only until the <cethos-footer> web component
 * loads; crawlers without JavaScript get real links to every main page.
 * No hooks, so it can be rendered on the server and passed to a client component.
 */
export function SiteDirectoryFallback({ locale }: { locale: string }) {
  return (
    <nav aria-label={locale === 'fr' ? 'Plan du site' : locale === 'es' ? 'Mapa del sitio' : 'Site directory'} className="max-w-[1200px] mx-auto px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
        {SITE_DIRECTORY.map((section) => (
          <div key={section.id}>
            <p className="text-white font-semibold text-sm mb-3">{sectionTitle(section, locale)}</p>
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={directoryHref(link, locale)}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

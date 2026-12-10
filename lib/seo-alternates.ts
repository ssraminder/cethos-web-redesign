import type { Metadata } from 'next'

const BASE_URL = 'https://www.cethos.com'

/**
 * Self-referencing canonical + en/fr hreflang for a page path.
 * English is unprefixed (localePrefix 'as-needed'); French lives under /fr.
 * Before this, every page hardcoded the English URL as canonical, so the
 * /fr/... versions told Google they were duplicates of the English page.
 */
export function localizedAlternates(path: string, locale: string) {
  const suffix = path === '/' ? '' : path
  const en = `${BASE_URL}${suffix}`
  const fr = `${BASE_URL}/fr${suffix}`
  return {
    canonical: locale === 'fr' ? fr : en,
    languages: { en, fr, 'x-default': en },
  }
}

/** Apply locale-aware canonical, hreflang and og:url to a page's static metadata. */
export function withLocaleAlternates(meta: Metadata, path: string, locale: string): Metadata {
  const alternates = localizedAlternates(path, locale)
  return {
    ...meta,
    alternates: { ...meta.alternates, ...alternates },
    openGraph: meta.openGraph
      ? { ...meta.openGraph, url: alternates.canonical, locale: locale === 'fr' ? 'fr_CA' : 'en_CA' }
      : meta.openGraph,
  }
}

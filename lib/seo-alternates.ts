import type { Metadata } from 'next'
import { getLocalizedMeta } from './seo-meta-i18n'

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

/** Apply locale-aware canonical, hreflang, og:url and (when translated) title/description to a page's static metadata. */
export function withLocaleAlternates(meta: Metadata, path: string, locale: string): Metadata {
  const alternates = localizedAlternates(path, locale)
  const loc = locale === 'en' ? undefined : getLocalizedMeta(path, locale)
  const title = loc
    ? meta.title && typeof meta.title === 'object' && 'absolute' in meta.title
      ? { absolute: loc.title }
      : loc.title
    : meta.title
  const description = loc ? loc.description : meta.description
  return {
    ...meta,
    title,
    description,
    alternates: { ...meta.alternates, ...alternates },
    openGraph: meta.openGraph
      ? {
          ...meta.openGraph,
          ...(loc ? { title: loc.title, description: loc.description } : {}),
          url: alternates.canonical,
          locale: locale === 'fr' ? 'fr_CA' : 'en_CA',
        }
      : meta.openGraph,
    twitter: meta.twitter && loc ? { ...meta.twitter, title: loc.title, description: loc.description } : meta.twitter,
  }
}

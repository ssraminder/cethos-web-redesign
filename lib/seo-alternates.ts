import type { Metadata } from 'next'
import { getLocalizedMeta } from './seo-meta-i18n'

const BASE_URL = 'https://www.cethos.com'
const OG_LOCALE: Record<string, string> = { en: 'en_CA', fr: 'fr_CA', es: 'es_LA' }

/**
 * Self-referencing canonical + en/fr/es hreflang for a page path.
 * English is unprefixed (localePrefix 'as-needed'); French and Spanish live under /fr and /es.
 * Before this, every page hardcoded the English URL as canonical, so the
 * /fr/... versions told Google they were duplicates of the English page.
 */
export function localizedAlternates(path: string, locale: string) {
  const suffix = path === '/' ? '' : path
  const en = `${BASE_URL}${suffix}`
  const fr = `${BASE_URL}/fr${suffix}`
  const es = `${BASE_URL}/es${suffix}`
  return {
    canonical: locale === 'fr' ? fr : locale === 'es' ? es : en,
    languages: { en, fr, es, 'x-default': en },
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
          locale: OG_LOCALE[locale] ?? 'en_CA',
        }
      : meta.openGraph,
    twitter: meta.twitter && loc ? { ...meta.twitter, title: loc.title, description: loc.description } : meta.twitter,
  }
}

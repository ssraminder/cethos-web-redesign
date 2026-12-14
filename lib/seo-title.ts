/**
 * Builds a <title> that stays within the length search engines display.
 *
 * The root layout appends " | Cethos" to every page title through its
 * template. Long titles plus that suffix ran past 70 characters (Semrush
 * "title too long", 113 pages in Dec 2026), and some stored titles already
 * ended in "| Cethos", so the brand showed twice.
 *
 * Returns an absolute title, so the layout template is not applied again:
 *  1. strip any brand suffix already present ("| Cethos", "| Cethos Blog", ...)
 *  2. keep " | Cethos" when the whole title still fits in `withBrandMax`
 *  3. otherwise drop the suffix, and if the title alone is still longer than
 *     `max`, cut at the last separator (":", "|", " - ", " — ") or word that fits.
 */
const BRAND = ' | Cethos'
const BRAND_SUFFIX_RE = /\s*[|\-—–]\s*Cethos(?:\s+(?:Blog|Solutions(?:\s+Inc\.?)?|Careers))?\s*$/i

export function fitTitle(
  raw: string,
  { max = 70, withBrandMax = 62 }: { max?: number; withBrandMax?: number } = {},
): { absolute: string } {
  const base = raw.replace(BRAND_SUFFIX_RE, '').trim()

  if ((base + BRAND).length <= withBrandMax) return { absolute: base + BRAND }
  if (base.length <= max) return { absolute: base }

  // Prefer cutting at a separator so the title stays a complete phrase.
  const sepRe = /\s*(?::|\||\s-\s|\s—\s|\s–\s)\s*/g
  let cut = ''
  let m: RegExpExecArray | null
  while ((m = sepRe.exec(base)) !== null) {
    if (m.index <= max && m.index >= 25) cut = base.slice(0, m.index)
  }
  if (cut) {
    return (cut + BRAND).length <= withBrandMax ? { absolute: cut + BRAND } : { absolute: cut }
  }

  // Drop parenthetical asides, e.g. "(ISO 17100 · 9001 · 27001)", when no separator fits.
  const noParens = base.replace(/\s*\([^)]*\)/g, '').replace(/\s{2,}/g, ' ').trim()
  if (noParens !== base) return fitTitle(noParens, { max, withBrandMax })

  // Fall back to the last whole word that fits, without dangling joiners.
  const words = base.split(/\s+/)
  let out = ''
  for (const w of words) {
    if ((out ? out + ' ' + w : w).length > max) break
    out = out ? out + ' ' + w : w
  }
  out = out.replace(/[\s,;:&\-—–|]+$/, '').replace(/\s+(?:and|or|for|of|the|a|an|to|in|with|&)$/i, '')
  return { absolute: out }
}

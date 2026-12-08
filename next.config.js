const createNextIntlPlugin = require('next-intl/plugin')
const { withSentryConfig } = require('@sentry/nextjs')

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  modularizeImports: {
    'lucide-react': {
      transform: 'lucide-react/dist/esm/icons/{{kebabCase member}}',
    },
  },
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year cache for static logos
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lmzoyezvsjgsxveoakdr.supabase.co',
        pathname: '/storage/v1/**', // Covers both /object/ and /render/ paths
      },
      {
        protocol: 'https',
        hostname: 'flagcdn.com',
        pathname: '/**',
      },
      {
        // Royalty-free blog photos (Unsplash License), hotlinked as Unsplash asks.
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/services/certified/edmonton-translation-agency',
        destination: '/locations/edmonton',
        permanent: true,
      },
      // Clinician Review moved under Linguistic Validation (canonical nested URL).
      // Preserves SEO equity from the former flat page. Keep en + fr in sync.
      {
        source: '/services/lifesciences/clinician-review',
        destination: '/services/lifesciences/linguistic-validation/clinician-review',
        permanent: true,
      },
      {
        source: '/fr/services/lifesciences/clinician-review',
        destination: '/fr/services/lifesciences/linguistic-validation/clinician-review',
        permanent: true,
      },
      // Research-page language variants live at /research/<lang> (not site
      // locales). Catch locale-prefix-style URLs; runs before next-intl
      // middleware so /th/research never 404s. Keep the list in sync with
      // PANEL_PAGE_LANGS in app/[locale]/research/panelLocales.ts.
      {
        source: '/:lang(th|ja|pl|de|cs|it)/research',
        destination: '/research/:lang',
        permanent: true,
      },
      {
        source: '/%E6%94%AF%E6%8C%81%E7%9A%84%E8%AF%AD%E8%A8%80',
        destination: '/services/certified',
        permanent: true,
      },
      // Language page URL restructure: drop -calgary suffix
      {
        source: '/services/certified/arabic-translation-calgary',
        destination: '/services/certified/arabic-translation',
        permanent: true,
      },
      {
        source: '/services/certified/french-translation-calgary',
        destination: '/services/certified/french-translation',
        permanent: true,
      },
      {
        source: '/services/certified/hindi-translation-calgary',
        destination: '/services/certified/hindi-translation',
        permanent: true,
      },
      {
        source: '/services/certified/mandarin-translation-calgary',
        destination: '/services/certified/mandarin-translation',
        permanent: true,
      },
      {
        source: '/services/certified/punjabi-translation-calgary',
        destination: '/services/certified/punjabi-translation',
        permanent: true,
      },
      {
        source: '/services/certified/spanish-translation-calgary',
        destination: '/services/certified/spanish-translation',
        permanent: true,
      },
    ];
  },
}

module.exports = withSentryConfig(
  withBundleAnalyzer(withNextIntl(nextConfig)),
  {
    // Build-time source-map upload. Auth token + org/project come from env
    // vars at build time (Netlify). Skipped locally because authToken is unset.
    org: process.env.SENTRY_ORG,
    project: process.env.SENTRY_PROJECT,
    authToken: process.env.SENTRY_AUTH_TOKEN,
    silent: !process.env.CI,
    widenClientFileUpload: true,
    hideSourceMaps: true,
    disableLogger: true,
  },
)

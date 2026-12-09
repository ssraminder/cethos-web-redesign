import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // /_next/ must stay crawlable: it holds the JS, CSS and optimized images
        // Google needs to render pages (Semrush counted 1,176 blocked resources).
        // /embed/ must stay crawlable too: it serves cethos-components.js, the
        // script that renders the site header and footer (all nav links).
        disallow: ['/api/', '/admin/', '/dashboard/', '/private/'],
      },
    ],
    sitemap: 'https://www.cethos.com/sitemap.xml',
  }
}

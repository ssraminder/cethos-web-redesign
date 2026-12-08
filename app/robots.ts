import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/dashboard/', '/_next/', '/embed/', '/private/'],
      },
    ],
    sitemap: 'https://www.cethos.com/sitemap.xml',
  }
}

import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/cdn-cgi/',
          '/*/admin/',
          '/*/account/',
          '/admin/',
          '/account/',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/*/admin/', '/*/account/', '/admin/', '/account/', '/api/', '/cdn-cgi/'],
      },
      {
        userAgent: 'bingbot',
        allow: '/',
        disallow: ['/*/admin/', '/*/account/', '/admin/', '/account/', '/api/', '/cdn-cgi/'],
      },
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
        disallow: ['/*/admin/', '/*/account/', '/admin/', '/account/', '/api/', '/cdn-cgi/'],
      },
      {
        userAgent: 'GPTBot',
        allow: '/',
        disallow: ['/*/admin/', '/*/account/', '/admin/', '/account/', '/api/', '/cdn-cgi/'],
      },
      {
        userAgent: 'ChatGPT-User',
        allow: '/',
        disallow: ['/*/admin/', '/*/account/', '/admin/', '/account/', '/api/', '/cdn-cgi/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}

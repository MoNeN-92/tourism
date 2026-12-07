import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import BlogPageClient, { type ApiBlogPost } from './BlogPageClient'
import {
  absoluteUrl,
  buildCanonicalUrl,
  localizedAlternates,
  openGraphLocale,
  buildTitle,
  buildMetaDescription,
} from '@/lib/seo'
import { buildCloudinaryUrl } from '@/lib/cloudinary'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/structured-data'

const BLOG_OG_IMAGE = buildCloudinaryUrl(
  'https://res.cloudinary.com/dj7qaif1i/image/upload/v1771054787/tourism-platform/osepfgijh6dcvq0lztim.jpg',
)

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'blog' })
  const title = buildTitle(t('seoTitle'))
  const description = buildMetaDescription(t('subtitle'))

  return {
    title,
    description,
    alternates: localizedAlternates(locale, '/blog'),
    openGraph: {
      title,
      description,
      url: absoluteUrl(`/${locale}/blog`),
      siteName: 'Vibe Georgia',
      locale: openGraphLocale(locale),
      type: 'website',
      images: [
        {
          url: BLOG_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: t('title'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [BLOG_OG_IMAGE],
    },
  }
}

async function getPublishedPosts(): Promise<ApiBlogPost[]> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
    const response = await fetch(`${apiUrl}/blog`, { next: { revalidate: 300 } })
    if (!response.ok) return []
    const posts: unknown = await response.json()
    return Array.isArray(posts) ? (posts as ApiBlogPost[]) : []
  } catch {
    return []
  }
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const nav = await getTranslations({ locale, namespace: 'nav' })
  const t = await getTranslations({ locale, namespace: 'blog' })
  const apiPosts = await getPublishedPosts()

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: nav('home'), url: buildCanonicalUrl(locale) },
          { name: t('title'), url: buildCanonicalUrl(locale, '/blog') },
        ])}
      />
      <BlogPageClient locale={locale} apiPosts={apiPosts} />
    </>
  )
}

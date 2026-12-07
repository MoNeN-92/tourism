import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import ContactPageClient from './ContactPageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/structured-data'
import {
  buildCanonicalUrl,
  localizedAlternates,
  openGraphLocale,
  SITE_NAME,
  buildTitle,
  buildMetaDescription,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contact' })
  const title = buildTitle(t('title'))
  const description = buildMetaDescription(t('subtitle'))

  return {
    title,
    description,
    alternates: localizedAlternates(locale, '/contact'),
    openGraph: {
      title,
      description,
      url: buildCanonicalUrl(locale, '/contact'),
      siteName: SITE_NAME,
      locale: openGraphLocale(locale),
      type: 'website',
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  }
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const nav = await getTranslations({ locale, namespace: 'nav' })

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: nav('home'), url: buildCanonicalUrl(locale) },
          { name: nav('contact'), url: buildCanonicalUrl(locale, '/contact') },
        ])}
      />
      <ContactPageClient />
    </>
  )
}

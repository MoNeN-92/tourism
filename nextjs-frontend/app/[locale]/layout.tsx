import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { locales } from '@/i18n/config'
import {
  SITE_NAME,
  SITE_URL,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo'
import '../globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AnalyticsBootstrap from '@/components/AnalyticsBootstrap'
import CookieBannerMount from '@/components/CookieBannerMount'
import JsonLd from '@/components/JsonLd'
import { buildTravelAgencySchema, buildWebSiteSchema } from '@/lib/structured-data'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params

  // OpenGraph locale ფორმატი: ka_GE, en_US, ru_RU
  const ogLocaleMap: Record<string, string> = {
    ka: 'ka_GE',
    en: 'en_US',
    ru: 'ru_RU',
  }

  return {
    title: {
      default: `Private Tours in Georgia | ${SITE_NAME}`,
      template: '%s',
    },
    description:
      'Private tours across Georgia with Vibe Georgia — Kazbegi, Kakheti, Svaneti and day trips from Tbilisi with local expert guides.',
    keywords: [
      'travel Georgia',
      'Tbilisi tours',
      'Georgian wine tours',
      'mountain adventures',
      'Vibe Georgia tours',
    ],
    authors: [{ name: SITE_NAME }],
    metadataBase: new URL(SITE_URL),

    icons: {
      icon: [
        { url: `${SITE_URL}/favicon.ico`, type: 'image/x-icon' },
        { url: `${SITE_URL}/images/icon-192.png`, sizes: '192x192', type: 'image/png' },
        { url: `${SITE_URL}/images/icon-512.png`, sizes: '512x512', type: 'image/png' },
      ],
      shortcut: [`${SITE_URL}/favicon.ico`],
      apple: [
        { url: `${SITE_URL}/images/apple-touch-icon.png`, sizes: '180x180', type: 'image/png' },
      ],
    },

    manifest: `${SITE_URL}/manifest.json`,

    openGraph: {
      title: `${SITE_NAME} - Discover the Caucasus`,
      description: 'Unforgettable travel experiences in the heart of Georgia.',
      url: `${SITE_URL}/${locale}`,
      siteName: SITE_NAME,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} Tours`,
        },
      ],
      locale: ogLocaleMap[locale] ?? 'en_US',
      type: 'website',
    },

    robots: { index: true, follow: true },
  }
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!locales.includes(locale as (typeof locales)[number])) notFound()

  const messages = await getMessages()
  const organizationDescriptions: Record<string, string> = {
    ka: 'Vibe Georgia აერთიანებს ტურების დაგეგმვას, პარტნიორ სასტუმროებს, ტრანსფერს და რეალურ სამოგზაურო გზამკვლევებს საქართველოს მასშტაბით.',
    en: 'Vibe Georgia combines route planning, partner hotels, transfers, and first-hand travel guidance across Georgia.',
    ru: 'Vibe Georgia объединяет планирование маршрутов, партнерские отели, трансферы и практические гиды по Грузии.',
  }

  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          <AnalyticsBootstrap />
          <JsonLd
            data={[
              buildTravelAgencySchema({
                description: organizationDescriptions[locale] || organizationDescriptions.en,
              }),
              buildWebSiteSchema(),
            ]}
          />
          <div className="min-h-screen flex flex-col">
            <Header locale={locale} />
            <main className="flex-1">{children}</main>
            <Footer locale={locale} />
            <CookieBannerMount />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}

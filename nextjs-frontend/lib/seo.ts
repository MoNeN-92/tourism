import { locales, defaultLocale, type Locale } from '@/i18n/config'

export const SITE_URL = 'https://vibegeorgia.com'
export const SITE_HOSTNAME = 'vibegeorgia.com'
export const WWW_SITE_HOSTNAME = 'www.vibegeorgia.com'
export const SITE_NAME = 'Vibe Georgia'
export const SITE_EMAIL = 'info@vibegeorgia.com'
export const SITE_PHONE = '+995596550099'
export const SITE_LOGO_PATH = '/images/icon-512.png'
/** Default social share image (1200×630 JPEG, served by Cloudinary). */
export const DEFAULT_OG_IMAGE =
  'https://res.cloudinary.com/dj7qaif1i/image/upload/c_fill,w_1200,h_630,q_auto,f_jpg/v1771396197/cover_1_secna5.jpg'
export const SITE_SOCIAL_PROFILES = [
  'https://www.facebook.com/vibegeorgia',
  'https://www.instagram.com/vibegeorgia',
] as const
/** hreflang x-default target (international visitors land on English). */
export const X_DEFAULT_LOCALE: Locale = 'en'
export const SITE_ADDRESS = {
  '@type': 'PostalAddress',
  addressLocality: 'Tbilisi',
  addressCountry: 'GE',
} as const

function asLocale(value: string): Locale {
  if (locales.includes(value as Locale)) {
    return value as Locale
  }
  return defaultLocale
}

function normalizedPath(path: string): string {
  if (!path) return ''
  if (path === '/') return ''
  return path.startsWith('/') ? path : `/${path}`
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) {
    return path
  }

  return `${SITE_URL}${normalizedPath(path)}`
}
export function localePath(locale: string, pathAfterLocale = ''): string {
  const safeLocale = asLocale(locale)
  const path = normalizedPath(pathAfterLocale)
  return `/${safeLocale}${path}`
}
export function buildCanonicalUrl(locale: string, pathAfterLocale = ''): string {
  return absoluteUrl(localePath(locale, pathAfterLocale))
}

export function localizedAlternates(locale: string, pathAfterLocale = '') {
  const canonical = buildCanonicalUrl(locale, pathAfterLocale)
  const languageEntries = locales.flatMap((currentLocale) => {
    const url = buildCanonicalUrl(currentLocale, pathAfterLocale)

    if (currentLocale === 'ka') {
      return [
        ['ka', url],
        ['ka-GE', url],
      ]
    }

    if (currentLocale === 'en') {
      return [
        ['en', url],
        ['en-US', url],
      ]
    }

    if (currentLocale === 'ru') {
      return [
        ['ru', url],
        ['ru-RU', url],
      ]
    }

    return [[currentLocale, url]]
  })

  return {
    canonical,
    languages: {
      ...Object.fromEntries(languageEntries),
      'x-default': buildCanonicalUrl(X_DEFAULT_LOCALE, pathAfterLocale),
    },
  }
}

const TITLE_SUFFIX = ` | ${SITE_NAME}`
const TITLE_MAX_LENGTH = 60
const META_DESCRIPTION_MAX_LENGTH = 155

/** Truncates at a word boundary and appends "…" when the text is longer than `maxLength`. */
export function truncateAtWord(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text

  const slice = text.slice(0, maxLength - 1)
  const lastSpace = slice.lastIndexOf(' ')
  const cut = lastSpace > maxLength * 0.6 ? slice.slice(0, lastSpace) : slice
  return `${cut.replace(/[\s,;:.\-–—]+$/, '')}…`
}

/**
 * Builds "{Page} | Vibe Georgia", keeping the whole title within 60 characters.
 * When the page part already contains the brand, it is returned as-is (truncated if needed).
 * Long page titles keep their words and drop the brand suffix instead.
 */
export function buildTitle(page: string): string {
  const clean = page.replace(/\s+/g, ' ').trim()
  if (!clean) return SITE_NAME
  if (clean.includes(SITE_NAME)) return truncateAtWord(clean, TITLE_MAX_LENGTH)
  if (clean.length + TITLE_SUFFIX.length <= TITLE_MAX_LENGTH) return `${clean}${TITLE_SUFFIX}`
  // A complete page title is worth more than the brand suffix: drop the suffix before cutting words.
  return truncateAtWord(clean, TITLE_MAX_LENGTH)
}

/**
 * Meta / OG / Twitter description: strips emoji, math markers and line breaks,
 * then cuts at ~155 characters on a word boundary with "…".
 * Pass a dedicated SEO description first; the body text is used as a fallback.
 */
export function buildMetaDescription(...candidates: Array<string | null | undefined>): string {
  const source = candidates.find((value) => value && value.trim()) || ''
  const clean = source
    .replace(/\$\s*(\d[\d,.\s]*\d|\d)\s*\$/g, '$1')
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '')
    .replace(/[*_#>`]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  return truncateAtWord(clean, META_DESCRIPTION_MAX_LENGTH)
}

export function openGraphLocale(locale: string): 'ka_GE' | 'en_US' | 'ru_RU' {
  if (locale === 'en') return 'en_US'
  if (locale === 'ru') return 'ru_RU'
  return 'ka_GE'
}

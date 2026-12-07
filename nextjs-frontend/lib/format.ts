// Shared display formatters used by tour cards, tour pages and metadata.

export const PRICE_CURRENCY = 'USD'

function intlLocale(locale: string): string {
  if (locale === 'ka') return 'ka-GE'
  if (locale === 'ru') return 'ru-RU'
  return 'en-US'
}

const DAY_LABELS: Record<string, Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }> = {
  en: { one: 'day', other: 'days' },
  ka: { other: 'დღე' },
  ru: { one: 'день', few: 'дня', many: 'дней', other: 'дня' },
}

/**
 * Tour durations are stored as free text; most tours store a bare number of days ("1", "5").
 * Bare numbers get a localized, correctly pluralized unit. Anything else is shown as entered.
 */
export function formatDuration(duration: string | number | null | undefined, locale: string): string {
  const value = String(duration ?? '').trim()
  if (!value) return ''

  if (/^\d+$/.test(value)) {
    const days = Number(value)
    const labels = DAY_LABELS[locale] || DAY_LABELS.en
    const rule = new Intl.PluralRules(intlLocale(locale)).select(days)
    return `${days} ${labels[rule] || labels.other}`
  }

  return value
}

/**
 * Cleans text entered in the admin before display:
 * - `$5047$` (stray LaTeX-style math markers around a number) becomes a localized number: "5,047".
 */
export function cleanContentText(value: string | null | undefined, locale = 'en'): string {
  if (!value) return ''

  return value.replace(/\$\s*(\d[\d,.\s]*\d|\d)\s*\$/g, (_match, raw: string) => {
    const digits = raw.replace(/[,\s]/g, '')
    const number = Number(digits)
    if (!Number.isFinite(number)) return raw
    return new Intl.NumberFormat(intlLocale(locale)).format(number)
  })
}

/**
 * Splits a multi-item field (highlights, includes, ...) into list items.
 * Items are separated by newlines or bullets; as a fallback, a sentence end directly
 * followed by a capital letter with no space ("photoshoot.Ananuri") also starts a new item.
 */
export function splitListItems(value: string | null | undefined): string[] {
  if (!value) return []

  return value
    .replace(/([.!?])(?=[A-ZА-ЯЁ])/g, '$1\n')
    .split(/\r?\n|\s*[•●▪]\s*/)
    .map((item) => item.replace(/^\s*[-–—*]\s+/, '').trim())
    .filter(Boolean)
}

export function hasPrice(price: number | null | undefined): price is number {
  return typeof price === 'number' && Number.isFinite(price) && price > 0
}

export function formatPriceAmount(price: number, locale: string): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: 'currency',
    currency: PRICE_CURRENCY,
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price)
}

const PRICE_LABELS: Record<string, { from: (amount: string) => string; perPerson: string; onRequest: string }> = {
  // No leading "/" in these labels: crawlers treat "/word" strings in page data as URLs.
  en: { from: (amount) => `From ${amount}`, perPerson: 'per person', onRequest: 'Price on request' },
  ka: { from: (amount) => `${amount}-დან`, perPerson: 'ერთ პირზე', onRequest: 'ფასი მოთხოვნით' },
  ru: { from: (amount) => `от ${amount}`, perPerson: 'за человека', onRequest: 'Цена по запросу' },
}

export function getPriceLabels(locale: string) {
  return PRICE_LABELS[locale] || PRICE_LABELS.en
}

/** "From $120 per person" or "Price on request". */
export function formatPriceFrom(price: number | null | undefined, locale: string): string {
  const labels = getPriceLabels(locale)
  if (!hasPrice(price)) return labels.onRequest
  return `${labels.from(formatPriceAmount(price, locale))} ${labels.perPerson}`
}

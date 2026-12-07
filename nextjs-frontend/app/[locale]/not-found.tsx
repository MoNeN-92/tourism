'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'

const COPY: Record<string, { title: string; text: string; home: string; tours: string; contact: string }> = {
  en: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has moved. Explore our private tours across Georgia or get in touch — we will help you plan your trip.',
    home: 'Go to homepage',
    tours: 'Browse tours',
    contact: 'Contact us',
  },
  ka: {
    title: 'გვერდი ვერ მოიძებნა',
    text: 'გვერდი, რომელსაც ეძებ, არ არსებობს ან გადატანილია. ნახე ჩვენი კერძო ტურები საქართველოში ან დაგვიკავშირდი — დაგეხმარებით მოგზაურობის დაგეგმვაში.',
    home: 'მთავარ გვერდზე',
    tours: 'ტურების ნახვა',
    contact: 'დაგვიკავშირდი',
  },
  ru: {
    title: 'Страница не найдена',
    text: 'Страница, которую вы ищете, не существует или была перемещена. Посмотрите наши частные туры по Грузии или напишите нам — поможем спланировать поездку.',
    home: 'На главную',
    tours: 'Смотреть туры',
    contact: 'Связаться с нами',
  },
}

export default function LocaleNotFound() {
  const params = useParams<{ locale?: string }>()
  const locale = params?.locale && COPY[params.locale] ? params.locale : 'en'
  const copy = COPY[locale]

  return (
    <section className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-6xl font-bold text-blue-600">404</p>
      <h1 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">{copy.title}</h1>
      <p className="mt-4 max-w-xl text-gray-600">{copy.text}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href={`/${locale}/tours`}
          className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {copy.tours}
        </Link>
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-gray-300 px-6 text-sm font-semibold text-gray-800 hover:bg-gray-100"
        >
          {copy.home}
        </Link>
        <Link
          href={`/${locale}/contact`}
          className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-gray-300 px-6 text-sm font-semibold text-gray-800 hover:bg-gray-100"
        >
          {copy.contact}
        </Link>
      </div>
    </section>
  )
}

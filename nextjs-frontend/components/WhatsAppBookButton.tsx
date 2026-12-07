'use client'

import { useTranslations } from 'next-intl'
import { SITE_PHONE } from '@/lib/seo'
import { trackMetaPixelEvent } from '@/lib/tracking'

const WHATSAPP_NUMBER = SITE_PHONE.replace(/\D/g, '')

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44a9.4 9.4 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44zm8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.77.7.66 5.8.66 12.08c0 2 .52 3.96 1.52 5.69L.57 23.7l6.06-1.59a11.35 11.35 0 0 0 5.4 1.38h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.34-8.05z" />
    </svg>
  )
}

interface WhatsAppBookButtonProps {
  tourName: string
  tourUrl: string
  tourId: string
  priceLabel: string
}

/**
 * "Book on WhatsApp" call to action for a tour page: an inline button plus a
 * sticky bar at the bottom of the screen on mobile.
 */
export default function WhatsAppBookButton({ tourName, tourUrl, tourId, priceLabel }: WhatsAppBookButtonProps) {
  const t = useTranslations('tourBooking')
  const message = t('whatsappMessage', { tour: tourName, url: tourUrl })
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

  const handleClick = () => {
    trackMetaPixelEvent('Contact', {
      content_ids: tourId,
      content_name: tourName,
      content_category: 'WhatsApp',
    })
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'whatsapp_click', { tour_name: tourName })
      window.gtag('event', 'ads_conversion_Contact_1', {})
    }
  }

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 text-base font-semibold text-white shadow-md transition-colors hover:bg-[#1ebe5a] sm:w-auto"
      >
        <WhatsAppIcon className="h-6 w-6" />
        {t('bookOnWhatsapp')}
      </a>

      {/* Sticky mobile booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-gray-900">{priceLabel}</p>
            <p className="truncate text-xs text-gray-500">{t('stickyHint')}</p>
          </div>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t('bookShort')}
          </a>
        </div>
      </div>
    </>
  )
}

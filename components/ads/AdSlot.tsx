'use client'

import { useEffect, useRef } from 'react'
import { type AdFormat, ADSENSE_SLOT } from './config'

// AdSense drives every slot (Adsterra was removed). The client id is public —
// it's in page source for every visitor — so baking it in is safe; a slot only
// renders once its ad-unit id is set via env.
const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-4265650830157827'

type Props = {
  /** AdSense ad-unit id. Falls back to the env var for this format. */
  slot?: string
  format?: AdFormat
  className?: string
  /**
   * Accepted for call-site compatibility (callers used it to force the fixed
   * banner over the old Adsterra native unit). Now a no-op — AdSense serves
   * every slot the same way.
   */
  forceBanner?: boolean
}

export default function AdSlot({ slot, format = 'in-article', className = '' }: Props) {
  const slotId = slot || ADSENSE_SLOT[format]
  const adsenseConfigured = Boolean(CLIENT && slotId)
  const pushed = useRef(false)

  useEffect(() => {
    if (!adsenseConfigured || pushed.current) return
    try {
      // The loader script (in the locale layout) defines window.adsbygoogle.
      ;((window as unknown as { adsbygoogle: unknown[] }).adsbygoogle ||= []).push({})
      pushed.current = true
    } catch {
      /* AdSense not loaded (blocked / offline) — fail silently. */
    }
  }, [adsenseConfigured])

  // Not configured yet (no slot id): show a labelled placeholder while
  // developing so the slot is visible, but render nothing in production so the
  // live site never shows empty ad boxes before approval.
  if (!adsenseConfigured) {
    if (process.env.NODE_ENV === 'production') return null
    return (
      <div
        aria-hidden
        className={`flex items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 text-[11px] uppercase tracking-wide text-gray-400 ${
          format === 'vertical' ? 'min-h-[600px] w-full' : 'min-h-[250px] w-full'
        } ${className}`}
      >
        Ad&nbsp;·&nbsp;{format === 'vertical' ? '300×600' : 'responsive'}
      </div>
    )
  }

  return (
    <ins
      className={`adsbygoogle block ${className}`}
      style={{ display: 'block' }}
      data-ad-client={CLIENT}
      data-ad-slot={slotId}
      data-ad-format={format === 'vertical' ? 'vertical' : 'auto'}
      data-full-width-responsive="true"
    />
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useLocale } from 'next-intl'
import { AD_LABEL, ADSENSE_CLIENT, ADSENSE_SLOT, adsAllowed, footerAdAllowed, type AdPlacement } from './config'

type AdsWindow = Window & { adsbygoogle?: { loaded?: boolean; push: (o: object) => unknown } }

/** Embedded in our own classroom iframe, or the installed course app. */
function isAppOrEmbedded(): boolean {
  try {
    if (window.self !== window.top) return true
  } catch {
    return true
  }
  const nav = window.navigator as Navigator & { standalone?: boolean }
  return nav.standalone === true || !!window.matchMedia?.('(display-mode: standalone)').matches
}

/** Loads Google's ad code once, the first time an ad is about to be shown.
 *  Not in the page head: it is heavier than the rest of the page together. */
function loadAdCode() {
  if (document.getElementById('adsense-code')) return
  const s = document.createElement('script')
  s.id = 'adsense-code'
  s.async = true
  s.crossOrigin = 'anonymous'
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`
  document.head.appendChild(s)
}

/**
 * One AdSense unit. Renders nothing on pages where ads are not allowed (see
 * ./config). Space is reserved up front so the text doesn't jump, the ad is
 * requested only when the reader gets near it, and the space closes again if
 * no ad arrives (none available, or an ad blocker).
 */
export default function AdSlot({ placement, footer = false, className = '' }: { placement: AdPlacement; footer?: boolean; className?: string }) {
  const pathname = usePathname()
  const locale = useLocale()
  if (!adsAllowed(pathname, locale)) return null
  if (footer && !footerAdAllowed(pathname, locale)) return null

  const slot = ADSENSE_SLOT[placement]
  if (!slot) {
    if (process.env.NODE_ENV === 'production') return null
    return (
      <div aria-hidden data-ad-placement={placement} className={`ad-slot ad-slot--placeholder ${className}`}>
        Ad · {placement}
      </div>
    )
  }
  // Keyed by path: after an in-app navigation the ad must be a fresh element.
  return <LiveAd key={pathname} slot={slot} placement={placement} label={AD_LABEL[locale] ?? AD_LABEL.en} className={className} />
}

function LiveAd({ slot, placement, label, className }: { slot: string; placement: AdPlacement; label: string; className: string }) {
  const box = useRef<HTMLDivElement>(null)
  const ins = useRef<HTMLModElement>(null)
  const requested = useRef(false)
  const [state, setState] = useState<'waiting' | 'requested' | 'closed'>('waiting')

  // Wait until the reader is close, then mount the <ins>. The others
  // also wait a moment: while the page text is still arriving, the footer sits
  // at the top of the screen and would load its ad much too early.
  useEffect(() => {
    const el = box.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        observer.disconnect()
        const blocked = isAppOrEmbedded() || document.querySelector('[data-no-ads]') !== null
        setState(blocked ? 'closed' : 'requested')
      },
      { rootMargin: '600px 0px' },
    )
    const start = window.setTimeout(() => observer.observe(el), placement === 'mid' ? 0 : 1500)
    return () => {
      window.clearTimeout(start)
      observer.disconnect()
    }
  }, [placement])

  // Ask AdSense to fill it; close the space if nothing comes.
  useEffect(() => {
    const el = ins.current
    if (state !== 'requested' || !el) return
    if (!requested.current) {
      requested.current = true
      loadAdCode()
      try {
        const w = window as unknown as AdsWindow
        ;(w.adsbygoogle ||= [] as unknown as NonNullable<AdsWindow['adsbygoogle']>).push({})
      } catch {
        /* AdSense refused the request — the timer below closes the space. */
      }
    }
    const closeIfEmpty = () => {
      if (el.getAttribute('data-ad-status') === 'unfilled') setState('closed')
    }
    const status = new MutationObserver(closeIfEmpty)
    status.observe(el, { attributes: true, attributeFilter: ['data-ad-status'] })
    closeIfEmpty()
    // Blocked script: AdSense never touches the element.
    const timer = window.setTimeout(() => {
      if (!el.getAttribute('data-adsbygoogle-status')) setState('closed')
    }, 12000)
    return () => {
      status.disconnect()
      window.clearTimeout(timer)
    }
  }, [state])

  if (state === 'closed') return null
  return (
    <div ref={box} data-ad-placement={placement} className={`ad-slot ${className}`}>
      <span className="ad-slot-label">{label}</span>
      {state === 'requested' && (
        <ins
          ref={ins}
          className="adsbygoogle"
          style={placement === 'side' ? { display: 'inline-block', width: 160, height: 600 } : { display: 'block' }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slot}
          {...(placement === 'side' ? {} : { 'data-ad-format': 'auto', 'data-full-width-responsive': 'true' })}
        />
      )}
    </div>
  )
}

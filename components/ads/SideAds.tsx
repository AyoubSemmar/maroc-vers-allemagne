'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useLocale } from 'next-intl'
import AdSlot from './AdSlot'
import { adsAllowed, sideAdsMinWidth } from './config'

/**
 * One ad on the left and one on the right, only on screens with real room
 * beside the content. They scroll away with the page ON PURPOSE: AdSense
 * forbids self-made sticky ads on both sides at once
 * (support.google.com/adsense/answer/10734935). Do not make them sticky.
 */
export default function SideAds() {
  const pathname = usePathname()
  const locale = useLocale()
  const allowed = adsAllowed(pathname, locale)
  const minWidth = pathname ? sideAdsMinWidth(pathname, locale) : 0
  const [wide, setWide] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${minWidth}px)`)
    const update = () => setWide(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [minWidth])

  if (!allowed || !wide) return null
  return (
    <div className="ad-sides">
      <AdSlot placement="side" className="ad-side ad-side--left" />
      <AdSlot placement="side" className="ad-side ad-side--right" />
    </div>
  )
}

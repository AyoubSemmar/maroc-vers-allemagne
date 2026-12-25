// Central ad configuration. Two ads per page (three in long articles), plus one
// on each side when the screen is wide enough.
//   'mid'  — inside the content, placed by each page template
//   'end'  — above the footer, placed once in app/[locale]/layout.tsx; articles
//            place it themselves, right after the text (see footerAdAllowed)
//   'side' — left and right of the content (SideAds), also in the layout
//
// AdSense ids are public (they are in the page source), so they live here.
export type AdPlacement = 'mid' | 'end' | 'side'

export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-4265650830157827'

// Ad-unit ids from AdSense → Annonces → Par bloc d'annonces.
// While an id is empty, that ad renders nothing in production.
export const ADSENSE_SLOT: Record<AdPlacement, string> = {
  mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID || '8686993311',
  end: process.env.NEXT_PUBLIC_ADSENSE_SLOT_END || '8165083280',
  side: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDE || '5538919943',
}

// Pages that must stay ad-free. AdSense forbids ads on screens without real
// content (login, search, forms, near-empty pages) and cannot review private
// ones. Error pages opt out with a `data-no-ads` attribute instead, because a
// 404 can happen on any path. Paths are tested without the locale prefix.
const NO_ADS: RegExp[] = [
  /^\/admin-access(\/|$)/,
  /^\/dashboard(\/|$)/,
  /^\/profile(\/|$)/,
  /^\/studybuddy(\/|$)/,
  /^\/(login|signup|forgot-password|reset-password|set-password)(\/|$)/,
  /^\/search(\/|$)/,
  /^\/contact(\/|$)/,
  /^\/learn-german\/(classes|classroom|my-course|results)(\/|$)/,
  /^\/listings\/(new|[^/]+\/edit)(\/|$)/,
  /^\/universities\/[^/]+/,
]

/** `pathname` comes from next/navigation, so it may start with the locale. */
function withoutLocale(pathname: string, locale: string): string {
  return pathname.replace(new RegExp(`^/${locale}(?=/|$)`), '') || '/'
}

export function adsAllowed(pathname: string | null, locale: string): boolean {
  return !!pathname && !NO_ADS.some((re) => re.test(withoutLocale(pathname, locale)))
}

/** Narrowest screen on which a 160px ad fits on both sides with a 24px gap. */
export function sideAdsMinWidth(pathname: string, locale: string): number {
  const path = withoutLocale(pathname, locale)
  if (/^\/articles\/[^/]+$/.test(path)) return 1240 // 768px text
  if (/^\/(tools|learn-german\/[^/]+\/[^/]+)(\/|$)/.test(path)) return 1420 // 1024px column
  return 1680 // full 1280px layout
}

// AdSense only permits the label "Advertisements" or "Sponsored links".
export const AD_LABEL: Record<string, string> = {
  en: 'Advertisements', de: 'Anzeigen', fr: 'Annonces', ar: 'إعلانات',
  es: 'Anuncios', pt: 'Anúncios', tr: 'Reklamlar', ru: 'Реклама',
  uk: 'Реклама', sq: 'Reklama', id: 'Iklan', hi: 'विज्ञापन',
  ur: 'اشتہارات', fa: 'تبلیغات', zh: '广告',
}

/** Articles show the 'end' ad after their text, so not again above the footer. */
export function footerAdAllowed(pathname: string | null, locale: string): boolean {
  return !!pathname && !/^\/articles\/[^/]+$/.test(withoutLocale(pathname, locale))
}

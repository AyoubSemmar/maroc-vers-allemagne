// Central ad configuration. The rule for the whole site: TWO ads per page.
//   'mid' — inside the content, placed by each page template
//   'end' — above the footer, placed once in app/[locale]/layout.tsx
// Never add a second 'mid' to a template: it breaks the two-ad limit.
//
// AdSense ids are public (they are in the page source), so they live here.
export type AdPlacement = 'mid' | 'end'

export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-4265650830157827'

// Ad-unit ids from AdSense → Annonces → Par bloc d'annonces.
// While an id is empty, that ad renders nothing in production.
export const ADSENSE_SLOT: Record<AdPlacement, string> = {
  mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID || '',
  end: process.env.NEXT_PUBLIC_ADSENSE_SLOT_END || '',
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
export function adsAllowed(pathname: string | null, locale: string): boolean {
  if (!pathname) return false
  const path = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), '') || '/'
  return !NO_ADS.some((re) => re.test(path))
}

// AdSense only permits the label "Advertisements" or "Sponsored links".
export const AD_LABEL: Record<string, string> = {
  en: 'Advertisements', de: 'Anzeigen', fr: 'Annonces', ar: 'إعلانات',
  es: 'Anuncios', pt: 'Anúncios', tr: 'Reklamlar', ru: 'Реклама',
  uk: 'Реклама', sq: 'Reklama', id: 'Iklan', hi: 'विज्ञापन',
  ur: 'اشتہارات', fa: 'تبلیغات', zh: '广告',
}

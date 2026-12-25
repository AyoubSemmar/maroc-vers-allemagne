// Texts of the calculators and wizards. English, French and Arabic are written
// in the tool files (newer tools: only English). Everything else lives in lib/tool-i18n/<locale>.json, one
// block per tool, with the ENGLISH TEXT AS THE KEY: after changing an English
// text run `node scripts/content/tool-i18n/check.mjs` to see what needs a new
// translation. Without one the reader gets English.
export type L3<T = string> = { en: T; fr?: T; ar?: T }

const added: Record<string, Record<string, string>> = {}

/** Makes translations known to pick3 (see components/tools/ToolTexts.tsx). */
export function addToolTexts(locale: string, texts: Record<string, string>) {
  added[locale] = { ...added[locale], ...texts }
}

function translate<T>(value: T, texts: Record<string, string>): T {
  if (typeof value === 'string') return (texts[value] ?? value) as T
  if (Array.isArray(value)) return value.map((v) => translate(v, texts)) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, translate(v, texts)])) as T
  }
  return value
}

export function pick3<T>(locale: string, v: L3<T>): T {
  const own = (v as Record<string, T>)[locale]
  if (own !== undefined) return own
  return added[locale] ? translate(v.en, added[locale]) : v.en
}

/** Puts values into a text: fill('Up to {limit}', { limit: 633 }). */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (all, key) => String(values[key] ?? all))
}

/** Number and date format of a locale; Arabic with Latin digits. */
export function toolIntl(locale: string): string {
  return ({ ar: 'ar-MA', fa: 'fa-IR-u-nu-latn', en: 'en-GB', fr: 'fr-FR' } as Record<string, string>)[locale] ?? locale
}

/** Sperrkonto / blocked-account providers. Swap the URLs for referral links
 *  via env once affiliate accounts are approved — no code change needed. */
export const SPERRKONTO_PROVIDERS = [
  {
    name: 'Fintiba',
    url: process.env.NEXT_PUBLIC_AFF_FINTIBA_URL || 'https://fintiba.com/',
    blurb: {
      en: 'Fully digital, opens in ~10 minutes. Insurance bundles available. German embassies do not recommend any provider; you choose freely.',
      fr: '100 % en ligne, ouverture en ~10 minutes. Packs assurance disponibles. Les ambassades allemandes ne recommandent aucun prestataire : le choix est libre.',
      ar: 'رقمي بالكامل، يُفتح في نحو 10 دقائق. تتوفر باقات تأمين. لا توصي السفارات الألمانية بأي مزوّد، والاختيار حر.',
    } as L3,
  },
  {
    name: 'Expatrio',
    url: process.env.NEXT_PUBLIC_AFF_EXPATRIO_URL || 'https://www.expatrio.com/',
    blurb: {
      en: 'Popular value bundle: blocked account + health insurance + free current account in one package.',
      fr: 'Pack économique populaire : compte bloqué + assurance santé + compte courant gratuit en un seul pack.',
      ar: 'باقة شائعة وموفّرة: حساب مجمّد + تأمين صحي + حساب جارٍ مجاني في باقة واحدة.',
    } as L3,
  },
] as const

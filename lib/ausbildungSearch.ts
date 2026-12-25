// Deep links into the Bundesagentur für Arbeit's official job search.
//
// We only LINK. The agency's terms (arbeitsagentur.de/nutzungsbedingungen,
// 10 Nov 2026) allow its interfaces only with a written cooperation agreement
// (HR-BA-XML), and it closed the old one we used (v4 answers 403). Do not
// switch to a newer undocumented version without that agreement.
const SEARCH = 'https://www.arbeitsagentur.de/jobsuche/suche'

export type OfferSearch = {
  /** Profession or keyword, in German. */
  was?: string
  /** City or postcode. */
  wo?: string
  /** Radius in km, only used together with a place. */
  umkreis?: string
  /** Published within the last n days. */
  days?: string | null
}

/** Address of the official search, filtered to Ausbildung (angebotsart 4). */
export function offerSearchUrl({ was, wo, umkreis, days }: OfferSearch): string {
  const p = new URLSearchParams({ angebotsart: '4' })
  if (was?.trim()) p.set('was', was.trim().slice(0, 100))
  if (wo?.trim()) {
    p.set('wo', wo.trim().slice(0, 100))
    if (umkreis) p.set('umkreis', umkreis)
  }
  if (days) p.set('veroeffentlichtseit', days)
  return `${SEARCH}?${p.toString().replace(/\+/g, '%20')}`
}

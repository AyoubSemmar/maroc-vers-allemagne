// German public holidays by rule, school holidays from the KMK lists (lib/schoolHolidays.json).
import { STATES } from './citizenship/test'
import SCHOOL from './schoolHolidays.json'

export const DAY = 86400000
export const STATE_CODES: Record<string, string> = {
  'baden-wuerttemberg': 'BW', bayern: 'BY', berlin: 'BE', brandenburg: 'BB', bremen: 'HB', hamburg: 'HH', hessen: 'HE', 'mecklenburg-vorpommern': 'MV',
  niedersachsen: 'NI', 'nordrhein-westfalen': 'NW', 'rheinland-pfalz': 'RP', saarland: 'SL', sachsen: 'SN', 'sachsen-anhalt': 'ST', 'schleswig-holstein': 'SH', thueringen: 'TH',
}
export { STATES }

/** Easter Sunday (Gauss/Butcher) as UTC midnight. */
export function easter(y: number): number {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, g = Math.floor((8 * b + 13) / 25)
  const h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1)
}

type Rule = { id: string; de: string; at: (y: number) => number; /** Codes of the states; none = all of Germany. */ in?: string; /** Only parts of these states. */ part?: string; only?: number }
const fixed = (m: number, d: number) => (y: number) => Date.UTC(y, m - 1, d)
const feast = (days: number) => (y: number) => easter(y) + days * DAY
export const HOLIDAYS: Rule[] = [
  { id: 'newYear', de: 'Neujahr', at: fixed(1, 1) },
  { id: 'epiphany', de: 'Heilige Drei Könige', at: fixed(1, 6), in: 'BW BY ST' },
  { id: 'women', de: 'Internationaler Frauentag', at: fixed(3, 8), in: 'BE MV' },
  { id: 'goodFriday', de: 'Karfreitag', at: feast(-2) },
  { id: 'easterSunday', de: 'Ostersonntag', at: feast(0), in: 'BB' },
  { id: 'easterMonday', de: 'Ostermontag', at: feast(1) },
  { id: 'labour', de: 'Tag der Arbeit', at: fixed(5, 1) },
  { id: 'ascension', de: 'Christi Himmelfahrt', at: feast(39) },
  { id: 'whitSunday', de: 'Pfingstsonntag', at: feast(49), in: 'BB' },
  { id: 'whitMonday', de: 'Pfingstmontag', at: feast(50) },
  { id: 'corpus', de: 'Fronleichnam', at: feast(60), in: 'BW BY HE NW RP SL', part: 'SN TH' },
  { id: 'uprising', de: 'Jahrestag des 17. Juni 1953', at: fixed(6, 17), in: 'BE', only: 2028 },
  { id: 'peace', de: 'Augsburger Friedensfest', at: fixed(8, 8), in: '', part: 'BY' },
  { id: 'assumption', de: 'Mariä Himmelfahrt', at: fixed(8, 15), in: 'SL', part: 'BY' },
  { id: 'children', de: 'Weltkindertag', at: fixed(9, 20), in: 'TH' },
  { id: 'unity', de: 'Tag der Deutschen Einheit', at: fixed(10, 3) },
  { id: 'reformation', de: 'Reformationstag', at: fixed(10, 31), in: 'BB HB HH MV NI SN ST SH TH' },
  { id: 'allSaints', de: 'Allerheiligen', at: fixed(11, 1), in: 'BW BY NW RP SL' },
  { id: 'repentance', de: 'Buß- und Bettag', at: (y) => { const d = Date.UTC(y, 10, 22); return d - ((new Date(d).getUTCDay() + 4) % 7) * DAY }, in: 'SN' },
  { id: 'christmas', de: '1. Weihnachtstag', at: fixed(12, 25) },
  { id: 'christmas2', de: '2. Weihnachtstag', at: fixed(12, 26) },
]
export type Holiday = { id: string; de: string; date: number; all: boolean; states: string[]; part: string[] }
/** Holidays of a year; with a state only those that count there (also in a part of it). */
export function holidays(year: number, state?: string): Holiday[] {
  return HOLIDAYS.filter((h) => !h.only || h.only === year)
    .map((h) => ({ id: h.id, de: h.de, date: h.at(year), all: h.in === undefined, states: h.in?.split(' ').filter(Boolean) ?? [], part: h.part?.split(' ') ?? [] }))
    .filter((h) => !state || h.all || h.states.includes(state) || h.part.includes(state))
    .sort((a, b) => a.date - b.date)
}

export type Break = { de: string; from: number; to: number }
export function schoolHolidays(state: string): Break[] {
  return (SCHOOL as unknown as Record<string, [string, string, string][]>)[state].map(([de, from, to]) => ({ de, from: Date.parse(from), to: Date.parse(to) }))
}

// Prayer times from the position of the sun (formulas: Meeus, low precision,
// good to a few seconds of time). No outside data.
const RAD = Math.PI / 180
const sin = (d: number) => Math.sin(d * RAD), cos = (d: number) => Math.cos(d * RAD), tan = (d: number) => Math.tan(d * RAD)
const acos = (x: number) => Math.acos(x) / RAD, asin = (x: number) => Math.asin(x) / RAD, atan2 = (y: number, x: number) => Math.atan2(y, x) / RAD
const DAY = 86400000

/** Declination in degrees and equation of time in minutes at a moment. */
function sun(ms: number) {
  const T = (ms / DAY + 2440587.5 - 2451545) / 36525
  const L = 280.46646 + 36000.76983 * T + 0.0003032 * T * T
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T
  const e = 0.016708634 - 0.000042037 * T
  const C = (1.914602 - 0.004817 * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M)
  const O = 125.04 - 1934.136 * T
  const lon = L + C - 0.00569 - 0.00478 * sin(O)
  const eps = 23.439291 - 0.0130042 * T + 0.00256 * cos(O)
  const y = tan(eps / 2) ** 2
  const eq = 4 / RAD * (y * sin(2 * L) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L) - 0.5 * y * y * sin(4 * L) - 1.25 * e * e * sin(2 * M))
  return { dec: asin(sin(eps) * sin(lon)), eq }
}

export type Place = { lat: number; lon: number }

/** Moment (ms, UTC) when the sun passes a height; null if it never does. */
function when(date: number, p: Place, height: number | ((dec: number) => number), side: -1 | 1): number | null {
  let t = date + (720 - 4 * p.lon) * 60000
  const noon = t
  for (let i = 0; i < 5; i++) {
    const s = sun(t)
    const h = typeof height === 'number' ? height : height(s.dec)
    const x = (sin(h) - sin(p.lat) * sin(s.dec)) / (cos(p.lat) * cos(s.dec))
    if (x < -1 || x > 1) return null
    t = noon + (side * acos(x) * 4 - s.eq) * 60000
  }
  return t
}

export type Raw = { fajr: number | null; sunrise: number; dhuhr: number; asr: number; maghrib: number; isha: number | null }

/** Exact times without any extra minutes. `date` = UTC midnight of the day. */
export function rawTimes(date: number, p: Place, fajr: number, isha: number, shadow: 1 | 2): Raw {
  const guess = date + (720 - 4 * p.lon) * 60000
  return {
    fajr: when(date, p, -fajr, -1),
    sunrise: when(date, p, -0.8333, -1)!,
    dhuhr: guess - sun(guess).eq * 60000,
    asr: when(date, p, (dec) => atan2(1, shadow + tan(Math.abs(p.lat - dec))), 1)!,
    maghrib: when(date, p, -0.8333, 1)!,
    isha: when(date, p, -isha, 1),
  }
}

/** Direction of the Kaaba in degrees from north, and the distance in km. */
export function qibla(p: Place) {
  const lat = 21.42252, dl = 39.82621 - p.lon
  const angle = (atan2(sin(dl), cos(p.lat) * tan(lat) - sin(p.lat) * cos(dl)) + 360) % 360
  const km = acos(sin(p.lat) * sin(lat) + cos(p.lat) * cos(lat) * cos(dl)) * RAD * 6371
  return { angle, km }
}

const lastSunday = (year: number, month: number) => {
  const d = new Date(Date.UTC(year, month + 1, 0))
  return Date.UTC(year, month, d.getUTCDate() - d.getUTCDay(), 1)
}
/** Minutes that German clocks are ahead of UTC. */
export function berlinOffset(ms: number): 60 | 120 {
  const y = new Date(ms).getUTCFullYear()
  return ms >= lastSunday(y, 2) && ms < lastSunday(y, 9) ? 120 : 60
}
/** "HH:MM" on German clocks, rounded to the minute. */
export function clock(ms: number): string {
  const r = Math.round(ms / 60000) * 60000
  return new Date(r + berlinOffset(r) * 60000).toISOString().slice(11, 16)
}
/** UTC midnight of today's date in Germany. */
export function berlinToday(now = Date.now()): number {
  return Math.floor((now + berlinOffset(now) * 60000) / DAY) * DAY
}

export const PRAYERS = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const
export type Prayer = (typeof PRAYERS)[number]
export type Method = 'diyanet' | 'mwl' | 'deg15'

type Times = Record<Prayer, number>

const MIN = 60000
// Common methods. Where the sun doesn't get low enough in summer, Fajr and Isha
// take at most angle/60 of the night (the usual "angle based" rule).
const ANGLES = { mwl: [18, 17], deg15: [15, 15] } as const

function byAngle(date: number, p: Place, [f, i]: readonly [number, number], shadow: 1 | 2): Times {
  const raw = rawTimes(date, p, f, i, shadow)
  const night = raw.sunrise + DAY - raw.maghrib
  return { ...raw, fajr: Math.max(raw.fajr ?? 0, raw.sunrise - night * f / 60), isha: Math.min(raw.isha ?? Infinity, raw.maghrib + night * i / 60) }
}

// Diyanet doesn't publish its formula. These rules were measured against its
// 2027 tables (December 2026): Fajr 18 degrees, Isha 16 degrees (not 17 as many
// apps say), extra minutes for sunrise, noon, Asr and sunset, the sun taken once
// a day at 0h UT. In summer Fajr and Isha follow one third of the night; before
// and after that the clock time moves in a straight line. The minutes added in
// the core of summer differ by city without a visible reason: [Fajr, Isha].
const SUMMER_MINUTES: [number, number, number, number][] = [
  [52.52, 13.405, 17, 7.5], [53.5511, 9.9937, 21.5, 11.25], [52.3759, 9.732, 21.25, 11.5], [54.3233, 10.1228, 21.5, 11.25],
  [50.9375, 6.9603, 16, 6.5], [48.7758, 9.1829, 17, 7], [48.1374, 11.5755, 15.5, 4.75], [47.999, 7.8421, 16, 4.75],
]
// Last and first normal day around the summer, by latitude: [latitude, last day
// for Fajr, for Isha, first day again for Isha, for Fajr], counted from 1 January.
const SUMMER_DAYS = [
  [47.999, 121, 128, 219, 219], [48.1374, 120, 127, 220, 220], [48.7758, 115, 121, 224, 227], [50.1109, 113, 116, 227, 232], [50.9375, 111, 113, 230, 235],
  [52.3759, 109, 110, 232, 237], [52.52, 107, 108, 233, 239], [53.5511, 106, 107, 235, 240], [54.3233, 104, 105, 237, 242],
]
function summerDays(lat: number): number[] {
  const j = Math.max(1, SUMMER_DAYS.findIndex((r) => r[0] >= lat)), hi = lat >= SUMMER_DAYS.at(-1)![0] ? SUMMER_DAYS.length - 1 : j
  const a = SUMMER_DAYS[hi - 1], b = SUMMER_DAYS[hi], x = Math.min(1, Math.max(0, (lat - a[0]) / (b[0] - a[0])))
  return a.slice(1).map((v, k) => Math.round(v + (b[k + 1] - v) * x))
}
function diyanetDay(date: number, p: Place, shadow: 1 | 2) {
  const s = sun(date), noon = date + (720 - 4 * p.lon - s.eq) * MIN
  const at = (h: number) => {
    const x = (sin(h) - sin(p.lat) * sin(s.dec)) / (cos(p.lat) * cos(s.dec))
    return x < -1 || x > 1 ? null : acos(x) * 4 * MIN
  }
  const set = at(-0.8333)!, f = at(-18), i = at(-16)
  return { noon, up: noon - set, down: noon + set, night: DAY - 2 * set, fajr: f === null ? null : noon - f, isha: i === null ? null : noon + i, asr: noon + at(atan2(1, shadow + tan(Math.abs(p.lat - s.dec))))! }
}
type Season = { core: [number, number]; fajr: [number, number]; isha: [number, number]; kf: number; ki: number }
const seasons = new Map<string, Season>()
/** Days of the year (from 1 January) on which the summer rules start and end. */
function season(year: number, p: Place): Season {
  const key = `${year}/${p.lat}/${p.lon}`, known = seasons.get(key)
  if (known) return known
  const jan1 = Date.UTC(year, 0, 1), long = Math.round((Date.UTC(year, 5, 21) - jan1) / DAY)
  // Core: the days on which the sun never gets 18 degrees below the horizon.
  const dark = (n: number) => diyanetDay(jan1 + n * DAY, p, 1).fajr !== null
  const core: [number, number] = [long, long]
  while (!dark(core[0] - 1)) core[0]--
  while (!dark(core[1] + 1)) core[1]++
  const own = SUMMER_MINUTES.find(([lat, lon]) => Math.hypot(lat - p.lat, (lon - p.lon) * 0.62) < 0.15)
  const [f1, i1, i2, f2] = summerDays(p.lat)
  const out: Season = { core, fajr: [f1, f2], isha: [i1, i2], kf: own?.[2] ?? 16.5, ki: own?.[3] ?? 7 }
  if (seasons.size > 200) seasons.clear()
  seasons.set(key, out)
  return out
}
function diyanet(date: number, p: Place, shadow: 1 | 2): Times {
  const d = diyanetDay(date, p, shadow), year = new Date(date).getUTCFullYear()
  const jan1 = Date.UTC(year, 0, 1), n = Math.round((date - jan1) / DAY), s = season(year, p)
  const summer = (kind: 'fajr' | 'isha'): number => {
    const [from, to] = s[kind]
    if (n <= from || n >= to) return d[kind]!
    const core = (day: number) => {
      const x = diyanetDay(jan1 + day * DAY, p, 1)
      const third = (x.fajr === null ? x.night / 2 : x.night - (x.up - x.fajr)) / 3
      return kind === 'fajr' ? x.up - third - s.kf * MIN : x.down + third + s.ki * MIN
    }
    const [a, b] = s.core
    if (n >= a && n <= b) return core(n)
    const [d1, d2] = n < a ? [from, a] : [b, to]
    const value = (day: number) => (day === from || day === to ? diyanetDay(jan1 + day * DAY, p, 1)[kind]! : core(day)) - day * DAY
    return value(d1) + (value(d2) - value(d1)) * (n - d1) / (d2 - d1) + n * DAY
  }
  return { fajr: summer('fajr'), sunrise: d.up - 7 * MIN, dhuhr: d.noon + 5 * MIN, asr: d.asr + 4 * MIN, maghrib: d.down + 7 * MIN, isha: summer('isha') }
}

/** Prayer times of one day. `date` = UTC midnight of the day. */
export function prayerTimes(date: number, p: Place, method: Method, shadow: 1 | 2): Times {
  return method === 'diyanet' ? diyanet(date, p, shadow) : byAngle(date, p, ANGLES[method], shadow)
}

/** Ramadan 1448 by calculation (Diyanet): first day and number of days. */
export const RAMADAN = { start: Date.UTC(2027, 1, 8), days: 29 }
/** Rough border of Germany, for "use my location". */
export const inGermany = (p: Place) => p.lat > 47.2 && p.lat < 55.2 && p.lon > 5.8 && p.lon < 15.1

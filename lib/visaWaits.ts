// German embassies and consulates with a visa section, for the waiting-time tool.
// Shared by the page, the form and /api/visa-wait.
export const VISAS = ['work', 'ausbildung', 'study', 'family', 'chancenkarte', 'other'] as const
export type Visa = (typeof VISAS)[number]

export const MISSIONS: Record<string, string[]> = {
  AE: ['Abu Dhabi', 'Dubai'],
  AL: ['Tirana'],
  AM: ['Yerevan'],
  AR: ['Buenos Aires'],
  AZ: ['Baku'],
  BA: ['Sarajevo'],
  BD: ['Dhaka'],
  BR: ['Brasília', 'Porto Alegre', 'Recife', 'Rio de Janeiro', 'São Paulo'],
  BY: ['Minsk'],
  CI: ['Abidjan'],
  CL: ['Santiago'],
  CM: ['Yaoundé'],
  CN: ['Beijing', 'Chengdu', 'Guangzhou', 'Shanghai', 'Shenyang'],
  CO: ['Bogotá'],
  DZ: ['Algiers'],
  EG: ['Cairo'],
  ET: ['Addis Ababa'],
  GE: ['Tbilisi'],
  GH: ['Accra'],
  GN: ['Conakry'],
  ID: ['Jakarta'],
  IN: ['Bengaluru', 'Chennai', 'Kolkata', 'Mumbai', 'New Delhi'],
  IQ: ['Baghdad', 'Erbil'],
  IR: ['Tehran'],
  JO: ['Amman'],
  KE: ['Nairobi'],
  KZ: ['Almaty', 'Astana'],
  LB: ['Beirut'],
  LK: ['Colombo'],
  MA: ['Rabat'],
  MD: ['Chișinău'],
  ME: ['Podgorica'],
  MK: ['Skopje'],
  MX: ['Mexico City'],
  NG: ['Abuja', 'Lagos'],
  NP: ['Kathmandu'],
  PE: ['Lima'],
  PH: ['Manila'],
  PK: ['Islamabad', 'Karachi'],
  RS: ['Belgrade'],
  RU: ['Moscow'],
  SA: ['Jeddah', 'Riyadh'],
  SN: ['Dakar'],
  TH: ['Bangkok'],
  TG: ['Lomé'],
  TJ: ['Dushanbe'],
  TM: ['Ashgabat'],
  TN: ['Tunis'],
  TR: ['Ankara', 'Istanbul', 'Izmir'],
  UA: ['Kyiv'],
  UG: ['Kampala'],
  UZ: ['Tashkent'],
  VN: ['Hanoi', 'Ho Chi Minh City'],
  XK: ['Pristina'],
  ZA: ['Cape Town', 'Pretoria'],
}

export type Official = { country: string; mission: string; weeks: number; asOf: string; kind?: 'spouse' | 'child' | 'refugee' }
/**
 * Weeks until the appointment for a family visa, from the government's answers
 * to parliament. 53 means "more than 52 weeks". The November table names only
 * the longest waits; the other embassies keep their number of May.
 */
export const OFFICIAL: Official[] = [
  { country: 'GN', mission: 'Conakry', weeks: 53, asOf: '2026-11' },
  { country: 'SN', mission: 'Dakar', weeks: 53, asOf: '2026-11' },
  { country: 'BD', mission: 'Dhaka', weeks: 53, asOf: '2026-11' },
  { country: 'TJ', mission: 'Dushanbe', weeks: 53, asOf: '2026-11' },
  { country: 'IQ', mission: 'Erbil', weeks: 53, asOf: '2026-11' },
  { country: 'PK', mission: 'Islamabad', weeks: 53, asOf: '2026-11' },
  { country: 'UG', mission: 'Kampala', weeks: 53, asOf: '2026-11' },
  { country: 'NG', mission: 'Lagos', weeks: 53, asOf: '2026-11' },
  { country: 'MA', mission: 'Rabat', weeks: 53, asOf: '2026-11' },
  { country: 'IR', mission: 'Tehran', weeks: 53, asOf: '2026-11' },
  { country: 'UZ', mission: 'Tashkent', weeks: 50, asOf: '2026-11' },
  { country: 'TM', mission: 'Ashgabat', weeks: 48, asOf: '2026-11' },
  { country: 'GH', mission: 'Accra', weeks: 44, asOf: '2026-11' },
  { country: 'IQ', mission: 'Baghdad', weeks: 43, asOf: '2026-11' },
  { country: 'DZ', mission: 'Algiers', weeks: 40, asOf: '2026-11' },
  { country: 'CM', mission: 'Yaoundé', weeks: 30, asOf: '2026-11' },
  { country: 'JO', mission: 'Amman', weeks: 26, asOf: '2026-11' },
  { country: 'PT', mission: 'Lisbon', weeks: 24, asOf: '2026-11' },
  { country: 'FR', mission: 'Paris', weeks: 16, asOf: '2026-11' },
  { country: 'ET', mission: 'Addis Ababa', weeks: 32, asOf: '2026-05' },
  { country: 'TR', mission: 'Ankara', weeks: 53, asOf: '2026-05', kind: 'spouse' },
  { country: 'TR', mission: 'Ankara', weeks: 12, asOf: '2026-05', kind: 'child' },
  { country: 'AM', mission: 'Yerevan', weeks: 10, asOf: '2026-05' },
  { country: 'VN', mission: 'Hanoi', weeks: 7, asOf: '2026-05' },
  { country: 'TR', mission: 'Istanbul', weeks: 11, asOf: '2026-05' },
  { country: 'TR', mission: 'Izmir', weeks: 28, asOf: '2026-05' },
  { country: 'EG', mission: 'Cairo', weeks: 40, asOf: '2026-05' },
  { country: 'TG', mission: 'Lomé', weeks: 14, asOf: '2026-05' },
  { country: 'KE', mission: 'Nairobi', weeks: 2, asOf: '2026-05' },
  { country: 'KE', mission: 'Nairobi', weeks: 12, asOf: '2026-05', kind: 'refugee' },
  { country: 'SA', mission: 'Riyadh', weeks: 26, asOf: '2026-05' },
  { country: 'TN', mission: 'Tunis', weeks: 52, asOf: '2026-05' },
  { country: 'LB', mission: 'Beirut (SYR)', weeks: 14, asOf: '2026-05', kind: 'refugee' },
]
export const OFFICIAL_SOURCES = [
  ['21/9188', 'https://dserver.bundestag.de/btd/21/091/2109188.pdf'],
  ['21/5984', 'https://dserver.bundestag.de/btd/21/059/2105984.pdf'],
  ['21/6457', 'https://dserver.bundestag.de/btd/21/064/2106457.pdf'],
] as const

/** Fewer reports than this say nothing about an embassy, so no number is shown. */
export const MIN_REPORTS = 3

export type Report = { country: string; mission: string; visa: Visa; weeks_appointment: number; weeks_decision: number | null }
export type Wait = {
  country: string
  mission: string
  visa: Visa
  reports: number
  /** Middle value, shortest and longest; missing below MIN_REPORTS. */
  appointment?: [number, number, number]
  decision?: [number, number, number]
}

const span = (list: number[]): [number, number, number] | undefined => {
  if (list.length < MIN_REPORTS) return undefined
  const s = [...list].sort((a, b) => a - b), m = s.length >> 1
  return [s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2), s[0], s[s.length - 1]]
}

export function summarise(rows: Report[]): Wait[] {
  const groups = new Map<string, Report[]>()
  for (const r of rows) {
    const key = `${r.country}|${r.mission}|${r.visa}`
    groups.set(key, [...(groups.get(key) ?? []), r])
  }
  return [...groups.values()].map((g) => ({
    country: g[0].country,
    mission: g[0].mission,
    visa: g[0].visa,
    reports: g.length,
    appointment: span(g.map((r) => r.weeks_appointment)),
    decision: span(g.flatMap((r) => (r.weeks_decision === null ? [] : [r.weeks_decision]))),
  }))
}

/** Checks what the form sent and turns the dates into weeks. Returns null if anything is wrong. */
export function toReport(b: Record<string, unknown>, today = new Date()): (Report & { month: string }) | null {
  const day = (v: unknown) => {
    if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return null
    const d = new Date(`${v}T00:00:00Z`)
    return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v ? null : d
  }
  const { country, mission, visa } = b
  if (typeof country !== 'string' || !Object.hasOwn(MISSIONS, country) || typeof mission !== 'string' || !MISSIONS[country].includes(mission)) return null
  if (!VISAS.includes(visa as Visa)) return null
  const asked = day(b.asked), met = day(b.met), decided = b.decided ? day(b.decided) : null
  if (!asked || !met || (b.decided && !decided)) return null
  const weeks = (a: Date, z: Date) => Math.round((z.getTime() - a.getTime()) / 604_800_000)
  // Appointments of the last 18 months; nothing in the future, nothing in the wrong order.
  if (met > today || met < asked || (decided && (decided < met || decided > today))) return null
  if (weeks(met, today) > 78 || weeks(asked, met) > 260) return null
  return {
    country, mission, visa: visa as Visa,
    month: `${(b.met as string).slice(0, 7)}-01`,
    weeks_appointment: weeks(asked, met),
    weeks_decision: decided ? weeks(met, decided) : null,
  }
}

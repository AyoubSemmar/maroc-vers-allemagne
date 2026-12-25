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
  TN: ['Tunis'],
  TR: ['Ankara', 'Istanbul', 'Izmir'],
  UA: ['Kyiv'],
  UZ: ['Tashkent'],
  VN: ['Hanoi', 'Ho Chi Minh City'],
  XK: ['Pristina'],
  ZA: ['Cape Town', 'Pretoria'],
}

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

export const DAY_MS = 86_400_000

/** UTC day, YYYY-MM-DD. The usage tables count in UTC too. */
export const dayKey = (d: Date | string | number) => new Date(d).toISOString().slice(0, 10)

/** The last n UTC days, oldest first, today included. */
export function lastDays(n: number, end = Date.now()): string[] {
  return Array.from({ length: n }, (_, i) => dayKey(end - (n - 1 - i) * DAY_MS))
}

/** The n UTC days just before the last n. */
export const daysBefore = (n: number) => lastDays(n, Date.now() - n * DAY_MS)

export const today = () => dayKey(Date.now())

export const isWithin = (iso: string | null | undefined, days: number) => !!iso && Date.now() - Date.parse(iso) < days * DAY_MS

/** First instant of the window that covers the last n UTC days. */
export const windowStart = (n: number) => `${dayKey(Date.now() - (n - 1) * DAY_MS)}T00:00:00.000Z`

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const shortDay = (day: string) => `${Number(day.slice(8, 10))} ${MONTHS[Number(day.slice(5, 7)) - 1]}`
export const longDay = (day: string) => `${shortDay(day)} ${day.slice(0, 4)}`
export const monthName = (month: string) => MONTHS[Number(month.slice(5, 7)) - 1]

export function ago(iso: string | null | undefined): string {
  if (!iso) return 'never'
  const s = (Date.now() - new Date(iso).getTime()) / 1000
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min ago`
  if (s < 86_400) return `${Math.round(s / 3600)} h ago`
  const d = Math.round(s / 86_400)
  if (d < 60) return d === 1 ? 'yesterday' : `${d} days ago`
  return longDay(dayKey(iso))
}

/** Column buckets for a date range: days up to 45, then weeks (Mon to Sun). */
export function buckets(days: string[]): { key: string; label: string; full: string; days: string[] }[] {
  if (days.length <= 45) return days.map((d) => ({ key: d, label: shortDay(d), full: longDay(d), days: [d] }))
  const out: { key: string; label: string; full: string; days: string[] }[] = []
  for (const d of days) {
    const monday = dayKey(Date.parse(d) - ((new Date(d).getUTCDay() + 6) % 7) * DAY_MS)
    const last = out[out.length - 1]
    if (last?.key === monday) last.days.push(d)
    else out.push({ key: monday, label: shortDay(d), full: '', days: [d] })
  }
  for (const b of out) b.full = `${shortDay(b.days[0])} to ${longDay(b.days[b.days.length - 1])}`
  return out
}

export function rangeFrom(raw: string | undefined, allowed: number[], fallback: number): number {
  const n = Number(raw)
  return allowed.includes(n) ? n : fallback
}

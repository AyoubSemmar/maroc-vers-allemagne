// Dates as "2027-01-31" and UTC, so no time zone can move a day.
const DAY = 86400000
export const parse = (iso: string) => { const t = Date.parse(`${iso}T00:00:00Z`); return Number.isNaN(t) ? null : new Date(t) }
export const iso = (d: Date) => d.toISOString().slice(0, 10)
export const addDays = (d: Date, n: number) => new Date(d.getTime() + n * DAY)
export const monthEnd = (y: number, m: number) => new Date(Date.UTC(y, m + 1, 0))
/** Same day n months later, or the last day of that month (§ 188 (3) BGB). */
export function addMonths(d: Date, n: number): Date {
  const end = monthEnd(d.getUTCFullYear(), d.getUTCMonth() + n)
  return new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), Math.min(d.getUTCDate(), end.getUTCDate())))
}
/** Full years between two days. */
export function fullYears(from: Date, to: Date): number {
  let y = to.getUTCFullYear() - from.getUTCFullYear()
  if (addMonths(from, y * 12) > to) y--
  return Math.max(0, y)
}
/** Full months between two days. */
export function fullMonths(from: Date, to: Date): number {
  let m = (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + to.getUTCMonth() - from.getUTCMonth()
  if (addMonths(from, m) > to) m--
  return Math.max(0, m)
}
export const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY)

// Krankengeld of the public health insurers, § 47 SGB V.
import { careRate, RATES } from '../germanPayroll'
import { addDays, addMonths } from './dates'

const PENSION = 0.093, UNEMPLOYMENT = 0.013
/** Highest sick pay per day: 70% of the insurance limit per day. */
export const MAX_DAY = Math.round((RATES[2027].healthLimit / 30) * 0.7 * 100) / 100
const cents = (n: number) => Math.round(n * 100) / 100

/** gross and net per month without extras; extras = holiday or Christmas pay of the last 12 months (gross). */
export function sickPay({ gross, net, extras = 0, children = 0, under23 = false, saxony = false }: { gross: number; net: number; extras?: number; children?: number; under23?: boolean; saxony?: boolean }) {
  const g = gross / 30, n = Math.min(net, gross) / 30, e = extras / 360
  const limit = RATES[2027].healthLimit / 30
  const base = Math.min(g + e, limit)
  const by70 = base * 0.7
  const by90 = (n + (g ? (e * n) / g : 0)) * 0.9
  const day = cents(Math.max(0, Math.min(by70, by90, n)))
  const rule = n <= Math.min(by70, by90) ? 'net' : by90 < by70 ? '90' : g + e > limit ? 'max' : '70'
  const pension = day * PENSION, unemployment = day * UNEMPLOYMENT, care = day * careRate(2027, children, under23, saxony)
  const dayNet = cents(day - pension - unemployment - care)
  return { day, dayNet, pension, unemployment, care, month: cents(day * 30), monthNet: cents(dayNet * 30), gap: cents(Math.max(0, net - dayNet * 30)), rule: rule as 'net' | '90' | 'max' | '70' }
}
/** From the first day of illness: 6 weeks of pay, then sick pay until 78 weeks in 3 years are used. */
export function sickDates(first: Date) {
  return { payEnds: addDays(first, 41), sickPayStarts: addDays(first, 42), sickPayEnds: addDays(first, 78 * 7 - 1), blockEnds: addDays(addMonths(first, 36), -1) }
}

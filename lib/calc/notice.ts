// Notice periods: jobs (§ 622 BGB), public service (§ 34 TVöD), flats (§ 573c BGB).
import { holidays } from '../holidays'
import { addDays, addMonths, fullMonths, fullYears, iso, monthEnd } from './dates'

/** Length of a notice period and the day on which it may end. */
export type Period = { n: number; unit: 'day' | 'week' | 'month'; to: 'any' | 'mid' | 'month' | 'quarter' }

/** First allowed end day on or after a day. */
export function nextEnd(d: Date, to: Period['to']): Date {
  const y = d.getUTCFullYear(), m = d.getUTCMonth()
  if (to === 'any') return d
  if (to === 'mid') return d.getUTCDate() <= 15 ? new Date(Date.UTC(y, m, 15)) : monthEnd(y, m)
  if (to === 'month') return monthEnd(y, m)
  return monthEnd(y, m - (m % 3) + 2)
}
/** Last day of the contract. The day the notice arrives does not count (§ 187 BGB). */
export function lastDay(arrives: Date, p: Period): Date {
  const over = p.unit === 'month' ? addMonths(arrives, p.n) : addDays(arrives, p.unit === 'week' ? p.n * 7 : p.n)
  return nextEnd(over, p.to)
}

export const EMPLOYER_STEPS: [years: number, months: number][] = [[2, 1], [5, 2], [8, 3], [10, 4], [12, 5], [15, 6], [20, 7]]
export const EMPLOYEE: Period = { n: 4, unit: 'week', to: 'mid' }
export const PROBATION: Period = { n: 2, unit: 'week', to: 'any' }

export type By = 'employee' | 'employer'
export function legalPeriod(by: By, years: number, probation: boolean): Period {
  if (probation) return PROBATION
  if (by === 'employee') return EMPLOYEE
  const step = [...EMPLOYER_STEPS].reverse().find(([y]) => years >= y)
  return step ? { n: step[1], unit: 'month', to: 'month' } : EMPLOYEE
}
/** § 34 (1) TVöD and TV-L, the same for both sides. */
export function publicServicePeriod(start: Date, arrives: Date): Period {
  const y = fullYears(start, arrives), m = fullMonths(start, arrives)
  if (m < 6 || (m === 6 && addMonths(start, 6) >= arrives)) return { n: 2, unit: 'week', to: 'month' }
  if (y < 1) return { n: 1, unit: 'month', to: 'month' }
  if (y < 5) return { n: 6, unit: 'week', to: 'quarter' }
  return { n: y < 8 ? 3 : y < 10 ? 4 : y < 12 ? 5 : 6, unit: 'month', to: 'quarter' }
}

export type JobInput = { by: By; start: Date; arrives: Date; rule: 'law' | 'contract' | 'public'; probation: boolean; contract?: Period }
export function jobNotice(p: JobInput) {
  const years = fullYears(p.start, p.arrives)
  const legal = legalPeriod(p.by, years, p.probation)
  const legalEnd = lastDay(p.arrives, legal)
  if (p.rule === 'public') { const period = publicServicePeriod(p.start, p.arrives); return { years, period, end: lastDay(p.arrives, period), longerLaw: false } }
  if (p.rule === 'contract' && p.contract) {
    const end = lastDay(p.arrives, p.contract)
    // A contract can make the period longer, not shorter than the law.
    return end >= legalEnd ? { years, period: p.contract, end, longerLaw: false } : { years, period: legal, end: legalEnd, longerLaw: true }
  }
  return { years, period: legal, end: legalEnd, longerLaw: false }
}

/** Third working day of a month. Saturdays count, Sundays and holidays in all of Germany don't. */
export function thirdWorkingDay(y: number, m: number): Date {
  const free = new Set(holidays(y).filter((h) => h.all).map((h) => iso(new Date(h.date))))
  let d = new Date(Date.UTC(y, m, 1)), n = 0
  for (;;) {
    if (d.getUTCDay() !== 0 && !free.has(iso(d)) && ++n === 3) return d
    d = addDays(d, 1)
  }
}
export function flatMonths(by: 'tenant' | 'landlord', years: number): number {
  return by === 'tenant' || years < 5 ? 3 : years < 8 ? 6 : 9
}
export function flatNotice(by: 'tenant' | 'landlord', start: Date, arrives: Date) {
  const years = fullYears(start, arrives), months = flatMonths(by, years)
  const y = arrives.getUTCFullYear(), m = arrives.getUTCMonth()
  const limit = thirdWorkingDay(y, m), inTime = arrives <= limit
  return { years, months, limit, inTime, end: monthEnd(y, m + months - (inTime ? 1 : 0)) }
}

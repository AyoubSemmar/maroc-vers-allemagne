// Vacation days: Bundesurlaubsgesetz, JArbSchG, § 208 SGB IX.
import { addDays, addMonths, fullMonths } from './dates'

/** Legal minimum per year: 24 working days for a six-day week, so four weeks. Under 18: 30, 27 or 25. */
export function legalDays(week: number, age: 'adult' | 'under16' | 'under17' | 'under18' = 'adult'): number {
  return ({ adult: 24, under18: 25, under17: 27, under16: 30 }[age] * week) / 6
}
/** Half a day or more becomes a full day (§ 5 (2) BUrlG), smaller parts stay. */
export function round5(days: number): number {
  const whole = Math.floor(days + 1e-9), rest = days - whole
  return rest >= 0.5 - 1e-9 ? whole + 1 : Math.round(days * 100) / 100
}
export type VacationInput = {
  year: number
  /** Working days per week. */
  week: number
  /** Days per year in the contract, given for a full week of `contractWeek` days. */
  contract?: number
  contractWeek?: number
  age?: 'adult' | 'under16' | 'under17' | 'under18'
  disabled?: boolean
  /** First and last day of the job, if they are in this year. */
  start?: Date
  end?: Date
}
export function vacation(p: VacationInput) {
  const extra = p.disabled ? p.week : 0
  const legal = legalDays(p.week, p.age) + extra
  const own = p.contract ? Math.max(legal, (p.contract * p.week) / (p.contractWeek || 5) + extra) : legal
  const first = new Date(Date.UTC(p.year, 0, 1)), last = new Date(Date.UTC(p.year, 11, 31))
  const from = p.start && p.start > first ? p.start : first
  const to = p.end && p.end < last ? p.end : last
  const inYear = to >= from
  const months = inYear ? Math.min(12, fullMonths(from, addDays(to, 1))) : 0
  // Six months of work in this company, reached this year (§ 4 BUrlG)?
  const waited = !p.start || addMonths(p.start, 6) <= to
  const leavesEarly = !!p.end && p.end < last && p.end < new Date(Date.UTC(p.year, 6, 1))
  const partial = inYear && (!waited || leavesEarly)
  const legalNow = !inYear ? 0 : partial ? (legal * months) / 12 : legal
  const ownNow = (own * months) / 12
  return { legal, own, months, waited, partial, legalNow: round5(legalNow), days: round5(Math.max(legalNow, ownNow)) }
}
/** Pay for one vacation day: earnings of the last 13 weeks (§ 11 BUrlG). */
export const dayPay = (monthGross: number, week: number) => (week ? Math.round(((monthGross * 3) / (13 * week)) * 100) / 100 : 0)

// Severance pay and the one-fifth rule (§ 34 EStG).
import { EMPLOYEE_ALLOWANCE, incomeTax, RATES, SPECIAL_EXPENSES } from '../germanPayroll'

/** § 1a KSchG: more than six months count as a full year. Shorter rests count as they are. */
export const countedYears = (years: number, months: number) => years + (months > 6 ? 1 : months / 12)
export const severance = (gross: number, years: number, factor: number) => Math.round(gross * years * factor * 100) / 100

/** Rough taxable income of an employee for one year. */
export function taxableYear(gross: number, married: boolean, extra = 0): number {
  const r = RATES[2026]
  const insurance = Math.min(gross, r.pensionLimit * 12) * 0.093 + Math.min(gross, r.healthLimit * 12) * (0.07 + r.extraHealth + 0.018 + r.childless)
  return Math.max(0, gross - EMPLOYEE_ALLOWANCE - SPECIAL_EXPENSES * (married ? 2 : 1) - insurance + extra)
}
const soli = (tax: number, married: boolean) => { const free = 20350 * (married ? 2 : 1); return tax > free ? Math.min(tax * 0.055, (tax - free) * 0.119) : 0 }

/** Income tax on the severance with and without the one-fifth rule. `other` = taxable income of the year without it. */
export function severanceTax(amount: number, other: number, married: boolean, church = 0) {
  const t = (x: number) => (married ? 2 * incomeTax(x / 2) : incomeTax(x))
  const all = (tax: number) => tax + soli(tax, married) + tax * church
  const before = t(other)
  const normal = t(other + amount)
  const fifth = Math.min(normal, before + 5 * (t(other + amount / 5) - before))
  const cost = (tax: number) => Math.round(all(tax) - all(before))
  return { normal: cost(normal), fifth: cost(fifth), saved: cost(normal) - cost(fifth), net: Math.round(amount - cost(fifth)) }
}

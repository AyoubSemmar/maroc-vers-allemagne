/**
 * German wage tax and social insurance, shared by the net salary and the tax
 * refund tools. ALL rates live here: change them once a year in RATES.
 *
 * The wage tax follows the official payroll method (Programmablaufplan of the
 * finance ministry). scripts/test-payroll.mjs compares it with the ministry's
 * printed 2026 table; run it after every change.
 *
 * 2027: by the ministry's letter of 4 December 2026, employers may go on with
 * the complete 2026 plan (its insurance limits included) until the 2027 plan is
 * out. The draft has a basic allowance of €12,564; the vote is expected in
 * January 2027. Then update the tariff and set TAX_PLAN to 2027. The insurance
 * contributions themselves already use the final 2027 rates.
 */
export type TaxClass = 1 | 2 | 3 | 4 | 5 | 6

type Rates = {
  pensionLimit: number // per month; also unemployment insurance
  healthLimit: number // per month; also care insurance
  extraHealth: number // average extra rate of the insurers, employee's half
  childless: number // care surcharge without children from age 23
  miniJob: number // mini-job limit per month
  midiFactor: number // factor F for jobs up to €2,000, published by the labour ministry
}

export const RATES: Record<2026 | 2027, Rates> = {
  2026: { pensionLimit: 8450, healthLimit: 5812.5, extraHealth: 0.0145, childless: 0.006, miniJob: 603, midiFactor: 0.6619 },
  2027: { pensionLimit: 8850, healthLimit: 6375, extraHealth: 0.0145, childless: 0.009, miniJob: 633, midiFactor: 0.7683 },
}
/** Year of the wage tax plan that payroll uses at the moment. */
const TAX_PLAN = 2026
const PENSION = 0.093
const UNEMPLOYMENT = 0.013
const HEALTH = 0.073
const HEALTH_FOR_TAX = 0.07 // rate without sick pay, the one that lowers the tax
const CARE = 0.018
const MIDI_LIMIT = 2000

export const EMPLOYEE_ALLOWANCE = 1230
export const SPECIAL_EXPENSES = 36
export const SINGLE_PARENT_RELIEF = 4260
const CHILD_ALLOWANCE = 9756 // per child and year, both parents together (2026)
const SOLI_FREE = 20350 // yearly wage tax up to which there is no surcharge

/** Income tax for one year, § 32a EStG, 2026 tariff. */
export function incomeTax(income: number): number {
  const x = Math.floor(income)
  if (x <= 12348) return 0
  if (x <= 17799) { const y = (x - 12348) / 10000; return Math.floor((914.51 * y + 1400) * y) }
  if (x <= 69878) { const z = (x - 17799) / 10000; return Math.floor((173.1 * z + 2397) * z + 1034.87) }
  if (x <= 277825) return Math.floor(0.42 * x - 11135.63)
  return Math.floor(0.45 * x - 19470.38)
}

/** Employee's care rate: surcharge without children, less from the 2nd child. */
export function careRate(year: 2026 | 2027, children: number, under23 = false, saxony = false): number {
  const base = CARE + (saxony ? 0.005 : 0)
  if (children === 0) return base + (under23 ? 0 : RATES[year].childless)
  return base - 0.0025 * Math.min(Math.max(children - 1, 0), 4)
}

/** Insurance that lowers the taxable income (Vorsorgepauschale), per year. */
function insuranceDeduction(grossYear: number, cls: TaxClass, year: 2026 | 2027, care: number): number {
  const r = RATES[year]
  const pension = Math.min(grossYear, r.pensionLimit * 12) * PENSION
  const health = Math.min(grossYear, r.healthLimit * 12) * (HEALTH_FOR_TAX + r.extraHealth + care)
  const up = (n: number) => Math.ceil(n - 1e-9)
  if (cls === 6) return up(pension + health)
  const withUnemployment = Math.min(1900, Math.min(grossYear, r.pensionLimit * 12) * UNEMPLOYMENT + health)
  return Math.max(up(pension + health), up(pension + withUnemployment))
}

function taxForClass(taxable: number, cls: TaxClass): number {
  if (cls === 3) return 2 * incomeTax(Math.floor(taxable / 2))
  const x = Math.floor(taxable)
  if (cls < 5) return incomeTax(x)
  // Classes V and VI have their own steps.
  const W1 = 14071, W2 = 34939, W3 = 222260
  const step = (z: number) => Math.max(2 * (incomeTax(z * 1.25) - incomeTax(z * 0.75)), Math.floor(z * 0.14))
  if (x > W3) return Math.floor(step(W2) + (W3 - W2) * 0.42 + (x - W3) * 0.45)
  if (x > W2) return Math.floor(step(W2) + (x - W2) * 0.42)
  if (x > W1) return Math.min(step(x), Math.floor(step(W1) + (x - W1) * 0.42))
  return step(x)
}

/** Wage tax for a full year. `childAllowance` only matters for soli and church tax. */
export function wageTaxYear(grossYear: number, cls: TaxClass, year: 2026 | 2027, care: number, childAllowance = 0): number {
  const fixed = cls === 6 ? 0 : EMPLOYEE_ALLOWANCE + SPECIAL_EXPENSES + (cls === 2 ? SINGLE_PARENT_RELIEF : 0)
  const taxable = grossYear - fixed - insuranceDeduction(grossYear, cls, year, care) - childAllowance
  return taxForClass(Math.max(0, taxable), cls)
}

export type PayrollInput = {
  gross: number // per month
  cls: TaxClass
  children?: number
  under23?: boolean
  saxony?: boolean
  church?: 0 | 0.08 | 0.09
  /** Mini-job only: false if the worker opted out of pension insurance. */
  miniPension?: boolean
}

/** Net pay for one month in 2027. */
export function payroll2027(p: PayrollInput) {
  const year = 2027
  const r = RATES[year]
  const gross = Math.max(0, p.gross)
  const children = p.children ?? 0
  const result = (pension: number, unemployment: number, health: number, care: number, tax: number, soli: number, church: number, kind: 'mini' | 'midi' | 'normal') => {
    const deductions = pension + unemployment + health + care + tax + soli + church
    return { gross, pension, unemployment, health, care, tax, soli, church, deductions, net: gross - deductions, kind }
  }

  // Mini-job: no tax and no health or care contributions. The worker pays 3.6%
  // to the pension fund unless they opted out.
  if (gross <= r.miniJob) return result(p.miniPension === false ? 0 : gross * 0.036, 0, 0, 0, 0, 0, 0, 'mini')

  const care = careRate(year, children, p.under23, p.saxony)
  const surcharge = children === 0 && !p.under23 ? r.childless : 0
  let pensionBase = Math.min(gross, r.pensionLimit)
  let healthBase = Math.min(gross, r.healthLimit)
  let surchargeBase = healthBase
  const midi = gross <= MIDI_LIMIT
  if (midi) {
    // Reduced contributions between the mini-job limit and €2,000 (§ 20 SGB IV).
    const G = r.miniJob
    const factor = r.midiFactor
    pensionBase = healthBase = (MIDI_LIMIT / (MIDI_LIMIT - G)) * (gross - G)
    surchargeBase = factor * G + (MIDI_LIMIT / (MIDI_LIMIT - G) - (G / (MIDI_LIMIT - G)) * factor) * (gross - G)
  }

  const planCare = careRate(TAX_PLAN, children, p.under23, p.saxony)
  const tax = wageTaxYear(gross * 12, p.cls, TAX_PLAN, planCare)
  // Soli and church tax are taken from the tax a parent would pay with the
  // child allowance: all of it in class III, half in I, II and IV.
  const share = p.cls === 3 ? 1 : p.cls <= 4 ? 0.5 : 0
  const base = share && children ? wageTaxYear(gross * 12, p.cls, TAX_PLAN, planCare, children * CHILD_ALLOWANCE * share) : tax
  const free = SOLI_FREE * (p.cls === 3 ? 2 : 1)
  const soli = base > free ? Math.min(base * 0.055, (base - free) * 0.119) : 0

  return result(
    pensionBase * PENSION,
    pensionBase * UNEMPLOYMENT,
    healthBase * (HEALTH + r.extraHealth),
    healthBase * (care - surcharge) + surchargeBase * surcharge,
    tax / 12, soli / 12, (base * (p.church ?? 0)) / 12,
    midi ? 'midi' : 'normal',
  )
}

export type RefundInput = {
  grossMonth: number
  /** Months with a German salary in 2026. */
  months: number
  cls: 1 | 2 | 3 | 4
  children?: number
  /** Job costs: commute, home office, equipment, training, moving. */
  costs: number
  /** Income from the same year before the move, in euros. Raises the tax rate. */
  foreignIncome?: number
}

/**
 * Tax return for 2026. The employer takes tax every month as if the salary ran
 * for twelve months. The return counts what was really earned, so people who
 * worked only part of the year get much of it back.
 * Class III assumes a spouse without income, class IV two similar incomes.
 */
export function refund2026(p: RefundInput) {
  const months = Math.min(12, Math.max(1, p.months))
  const care = careRate(2026, p.children ?? 0)
  const withheld = (wageTaxYear(p.grossMonth * 12, p.cls, 2026, care) / 12) * months

  const r = RATES[2026]
  const earned = p.grossMonth * months
  const insurance = Math.min(p.grossMonth, r.pensionLimit) * months * PENSION
    + Math.min(p.grossMonth, r.healthLimit) * months * (HEALTH_FOR_TAX + r.extraHealth + care)
  const relief = p.cls === 2 ? (SINGLE_PARENT_RELIEF / 12) * months : 0
  const special = p.cls === 3 ? 2 * SPECIAL_EXPENSES : SPECIAL_EXPENSES
  const taxable = Math.max(0, earned - Math.max(EMPLOYEE_ALLOWANCE, p.costs) - special - relief - insurance)

  const tariff = (x: number) => (p.cls === 3 ? 2 * incomeTax(x / 2) : incomeTax(x))
  const foreign = Math.max(0, p.foreignIncome ?? 0)
  // Foreign income is not taxed again, but it sets the rate (§ 32b EStG).
  const due = foreign > 0 && taxable > 0 ? (tariff(taxable + foreign) / (taxable + foreign)) * taxable : tariff(taxable)
  return { withheld: Math.round(withheld), due: Math.round(due), refund: Math.round(withheld - due) }
}

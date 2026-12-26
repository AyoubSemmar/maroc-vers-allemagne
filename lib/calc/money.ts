// Compound interest, savings plans, VAT and fuel.
export type YearRow = { year: number; paid: number; interest: number; end: number }

/** Interest is added `perYear` times a year; `monthly` is paid at the end of each month. */
export function compound({ start, monthly = 0, rate, years, perYear = 1 }: { start: number; monthly?: number; rate: number; years: number; perYear?: number }): YearRow[] {
  const rows: YearRow[] = []
  let paid = start, end = start
  const month = Math.pow(1 + rate / 100 / perYear, perYear / 12)
  for (let y = 1; y <= years; y++) {
    const before = end
    if (perYear >= 12) {
      for (let m = 0; m < 12; m++) end = end * month + monthly
    } else {
      // Between two interest days money earns simple interest, as at a German bank.
      const span = 12 / perYear, r = rate / 100
      for (let k = 0; k < perYear; k++) {
        let interest = (end * r * span) / 12
        for (let m = 1; m <= span; m++) interest += (monthly * r * (span - m)) / 12
        end += monthly * span + interest
      }
    }
    paid += monthly * 12
    rows.push({ year: y, paid, interest: end - before - monthly * 12, end })
  }
  return rows
}
/** Years until money doubles. */
export const doubling = (rate: number) => (rate > 0 ? Math.log(2) / Math.log(1 + rate / 100) : Infinity)

/** ETF plan: the return is per year after costs, spread over the months. `raise` lifts the plan every year (percent). */
export function etfPlan({ start = 0, monthly, rate, cost = 0, years, raise = 0 }: { start?: number; monthly: number; rate: number; cost?: number; years: number; raise?: number }): YearRow[] {
  const month = Math.pow(Math.max(0.01, (1 + rate / 100) * (1 - cost / 100)), 1 / 12)
  const rows: YearRow[] = []
  let paid = start, end = start, plan = monthly
  for (let y = 1; y <= years; y++) {
    const before = end
    for (let m = 0; m < 12; m++) end = (end + plan) * month
    paid += plan * 12
    rows.push({ year: y, paid, interest: end - before - plan * 12, end })
    plan *= 1 + raise / 100
  }
  return rows
}
/** Tax when everything is sold in one year: 30% of the gain of a share fund is free, 25% plus soli on the rest. */
export function etfTax(gain: number, allowance = 1000): number {
  return Math.max(0, gain * 0.7 - allowance) * 0.25 * 1.055
}
/** Monthly payout for a number of years until the money is used up. */
export function payout(amount: number, rate: number, years: number): number {
  const r = Math.pow(1 + rate / 100, 1 / 12) - 1, n = years * 12
  return r === 0 ? amount / n : (amount * r) / (1 - Math.pow(1 + r, -n))
}

const cents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100
export function vat(amount: number, rate: number, from: 'net' | 'gross') {
  const net = from === 'net' ? cents(amount) : cents(amount / (1 + rate / 100))
  const gross = from === 'gross' ? cents(amount) : cents(amount * (1 + rate / 100))
  return { net, gross, tax: cents(gross - net) }
}

export function trip({ km, per100, price, people = 1 }: { km: number; per100: number; price: number; people?: number }) {
  const litres = (km * per100) / 100, cost = litres * price
  return { litres, cost, each: cost / Math.max(1, people), per100: per100 * price, perKm: (per100 * price) / 100 }
}
/** Litres per 100 km from one full tank to the next. */
export const consumption = (litres: number, km: number) => (km > 0 ? (litres / km) * 100 : 0)

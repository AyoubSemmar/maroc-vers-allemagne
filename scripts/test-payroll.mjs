// Checks lib/germanPayroll.ts. Run: node scripts/test-payroll.mjs
import { wageTaxYear, careRate, payroll2027, refund2026 } from '../lib/germanPayroll.ts'

let bad = 0
const check = (name, got, want, tolerance = 0) => {
  if (Math.abs(got - want) > tolerance) { bad++; console.log(`WRONG ${name}: ${got}, expected ${want}`) }
}

// Yearly wage tax 2026 printed by the finance ministry (Anlage 1, page 39),
// classes I to V. Class II is printed for a parent with one child.
const TABLE = {
  20000: [380, 0, 0, 380, 2234], 25000: [1251, 359, 0, 1251, 3911], 30000: [2248, 1230, 0, 2248, 5588],
  40000: [4407, 3293, 1000, 4407, 8720], 50000: [6788, 5580, 2810, 6788, 12010], 60000: [9389, 8091, 4822, 9389, 15364],
  75000: [13922, 12476, 8206, 13922, 20633], 100000: [23248, 21634, 15012, 23248, 30157],
}
let n = 0
for (const [gross, row] of Object.entries(TABLE)) row.forEach((want, i) => {
  n++
  check(`table ${gross} class ${i + 1}`, wageTaxYear(Number(gross), i + 1, 2026, careRate(2026, i === 1 ? 1 : 0)), want)
})

// Monthly net pay 2027, worked out by hand for the December 2026 audit.
const NET = [[600, 1, 0, 578], [1000, 1, 0, 879], [1500, 1, 0, 1210], [2500, 1, 0, 1761], [3200, 1, 0, 2157], [3200, 3, 1, 2457], [3200, 5, 0, 1809], [4500, 1, 0, 2858], [6500, 1, 0, 3833], [8500, 1, 0, 4830]]
for (const [gross, cls, children, want] of NET) { n++; check(`net ${gross} class ${cls}`, Math.round(payroll2027({ gross, cls, children }).net), want, 1) }

// Care contribution 2027, worked out by hand: 1.8% plus 0.9% without children
// (§ 55 SGB XI as passed on 11 December 2026), 0.25% less from the 2nd child,
// ceiling €6,375, factor F 0.7683 below €2,000.
const CARE = [[1500, 0, 35.85], [1500, 1, 22.83], [3000, 0, 81], [3000, 1, 54], [3000, 2, 46.5], [6375, 0, 172.13], [8000, 0, 172.13]]
for (const [gross, children, want] of CARE) { n++; check(`care ${gross} children ${children}`, payroll2027({ gross, cls: 1, children }).care, want, 0.006) }

// Net pay may never fall when the gross rises, except at the mini-job limit.
for (const cls of [1, 2, 3, 4, 5, 6]) for (let g = 640; g < 15000; g += 10) {
  const a = payroll2027({ gross: g, cls, church: 0.09 }).net, b = payroll2027({ gross: g + 10, cls, church: 0.09 }).net
  if (b < a - 0.5) { bad++; console.log(`WRONG net falls: class ${cls} at ${g}`); break }
}

// Tax return: moved 1 September / arrived 1 July / full year with job costs.
const REFUND = [
  [{ grossMonth: 3500, months: 4, cls: 1, costs: 964 }, 1620, 60],
  [{ grossMonth: 3000, months: 6, cls: 1, costs: 0 }, 1650, 60],
  [{ grossMonth: 3500, months: 12, cls: 1, costs: 25 * 0.38 * 200 }, 194, 15],
  [{ grossMonth: 5000, months: 12, cls: 1, costs: 40 * 0.38 * 180 + 240 }, 588, 25],
  [{ grossMonth: 2500, months: 12, cls: 1, costs: 10 * 0.38 * 220 + 200 }, 0, 5],
]
for (const [p, want, tolerance] of REFUND) { n++; const r = refund2026(p); console.log(JSON.stringify(p), r); check(`refund ${JSON.stringify(p)}`, r.refund, want, tolerance) }

console.log(bad ? `${bad} WRONG of ${n}` : `all ${n} checks passed`)
process.exit(bad ? 1 : 0)

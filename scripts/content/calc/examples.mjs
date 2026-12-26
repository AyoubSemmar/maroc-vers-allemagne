// Numbers for the texts of the calculator pages. node scripts/content/calc/examples.mjs
import { createJiti } from 'jiti'
const j = createJiti(import.meta.url), I = (f) => j.import(`../../../lib/${f}.ts`)
const [S, A, M, W, P, N, D] = await Promise.all(['calc/sickPay', 'calc/severance', 'calc/money', 'calc/wage', 'germanPayroll', 'calc/notice', 'calc/dates'].map(I))
const net = (g) => P.payroll2027({ gross: g, cls: 1, children: 0 }).net
console.log('net 3000', net(3000), 'hourly 3000/40', W.hourly(3000, 40), 'net/h', net(3000) / 173.333)
for (const h of [14.6, 15, 16, 18, 20, 25, 30]) console.log('h', h, W.monthly(h, 40), net(W.monthly(h, 40)), 'h net', (net(W.monthly(h, 40)) / (520 / 3)).toFixed(2))
console.log('sick', S.sickPay({ gross: 3000, net: net(3000) }), S.sickPay({ gross: 3000, net: 2070 }))
for (const g of [2000, 2500, 3500, 4000, 5000, 6500]) { const s = S.sickPay({ gross: g, net: net(g) }); console.log(g, net(g), s.day, s.monthNet, s.rule) }
const inc = A.taxableYear(42000, false); console.log('sev', A.severance(3500, 8, 0.5), inc, A.severanceTax(14000, inc, false))
console.log('zins', M.compound({ start: 10000, rate: 3, years: 10 }).at(-1), M.compound({ start: 10000, rate: 3, years: 20 }).at(-1).end, M.compound({ start: 10000, monthly: 100, rate: 3, years: 10 }).at(-1), M.compound({ start: 0, monthly: 100, rate: 3, years: 20 }).at(-1))
for (const r of [3, 6, 8]) console.log('etf 100', r, [10, 20, 30].map((y) => Math.round(M.etfPlan({ monthly: 100, rate: r, cost: 0.2, years: y }).at(-1).end)))
const e = M.etfPlan({ monthly: 100, rate: 6, cost: 0.2, years: 20 }).at(-1); console.log('etf tax', e, M.etfTax(e.end - e.paid))
console.log('trip', M.trip({ km: 200, per100: 7, price: 1.84, people: 2 }), M.trip({ km: 20, per100: 7, price: 1.84 }).cost * 20)
console.log('vat', M.vat(100, 19, 'gross'), M.vat(100, 7, 'gross'), M.vat(250, 19, 'net'))
const d = D.parse; for (const a of ['2027-03-01', '2027-03-04']) console.log('notice', a, D.iso(N.jobNotice({ by: 'employee', start: d('2023-04-01'), arrives: d(a), rule: 'law', probation: false }).end), D.iso(N.jobNotice({ by: 'employer', start: d('2021-04-01'), arrives: d(a), rule: 'law', probation: false }).end), D.iso(N.flatNotice('tenant', d('2023-04-01'), d(a)).end))

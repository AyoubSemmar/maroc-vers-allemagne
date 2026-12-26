// Tests of the ten calculators (lib/calc). node scripts/test-calc.mjs
import { createJiti } from 'jiti'
import assert from 'node:assert/strict'
const jiti = createJiti(import.meta.url)
const [T, D, N, S, A, V, M, W] = await Promise.all(['time', 'dates', 'notice', 'sickPay', 'severance', 'vacation', 'money', 'wage'].map((f) => jiti.import(`../lib/calc/${f}.ts`)))
let n = 0
const eq = (a, b, what) => { n++; assert.deepEqual(a, b, what) }
const near = (a, b, what, d = 0.011) => { n++; assert.ok(Math.abs(a - b) <= d, `${what}: ${a} is not ${b}`) }
const d = D.parse, day = (x) => D.iso(x)

// time
eq(['7:30', '0730', '7.30', '7', '24:00', '25:00', '7:75', 'x'].map(T.toMinutes), [450, 450, 450, 420, 1440, null, null, null], 'times')
eq(T.worked({ start: '08:00', end: '16:30', pause: 30 }, false).work, 480, 'normal day')
eq(T.worked({ start: '22:00', end: '06:00', pause: 0 }, true), { present: 480, pause: 30, work: 450 }, 'night shift, legal break')
eq([360, 370, 390, 480, 570, 580, 585, 600, 700].map(T.legalBreak), [0, 10, 30, 30, 30, 40, 45, 45, 45], 'legal breaks')
eq([T.clock(465), T.clock(-30), T.decimal(465), T.decimal(20)], ['7:45', '-0:30', 7.75, 0.33], 'formats')
eq(T.addTimes('7:45 + 8:15 - 0:30\n7,5'), { minutes: 1380, count: 4, wrong: [] }, 'adding')
eq(T.addTimes('8:15 abc 1:75').wrong, ['abc', '1:75'], 'wrong times')
eq(T.addTimes('8:00 - 1:00').minutes, 420, 'minus with a space')

// notice: jobs
const job = (o) => N.jobNotice({ by: 'employee', start: d('2020-01-01'), rule: 'law', probation: false, ...o, arrives: d(o.arrives) })
eq(day(job({ arrives: '2027-01-02' }).end), '2027-01-31', 'four weeks from 2 January')
eq(day(job({ arrives: '2027-01-03' }).end), '2027-01-31', 'four weeks from 3 January')
eq(day(job({ arrives: '2027-01-04' }).end), '2027-02-15', 'one day later')
eq(day(job({ arrives: '2027-01-18' }).end), '2027-02-15', '18 January to 15 February')
eq(day(job({ arrives: '2027-03-01', probation: true }).end), '2027-03-15', 'probation')
eq([1, 2, 4, 5, 8, 10, 12, 15, 20, 30].map((y) => N.legalPeriod('employer', y, false).n), [4, 1, 1, 2, 3, 4, 5, 6, 7, 7], 'employer steps')
eq(day(job({ by: 'employer', arrives: '2027-01-31' }).end), '2027-03-31', 'seven years: two months')
eq(day(job({ by: 'employer', start: d('2024-06-01'), arrives: '2027-01-31' }).end), '2027-02-28', 'one month from 31 January')
eq(day(job({ by: 'employer', start: d('2025-02-01'), arrives: '2027-01-31' }).years ? d('2000-01-01') : d('2000-01-02')), '2000-01-01', 'one full year')
const q6 = { n: 6, unit: 'week', to: 'quarter' }
eq(day(job({ arrives: '2027-02-17', rule: 'contract', contract: q6 }).end), '2027-03-31', 'six weeks to the end of the quarter')
eq(day(job({ arrives: '2027-02-18', rule: 'contract', contract: q6 }).end), '2027-06-30', 'one day too late')
eq(job({ by: 'employer', start: d('2000-01-01'), arrives: '2027-02-17', rule: 'contract', contract: q6 }).longerLaw, true, 'law is longer')
eq(day(job({ arrives: '2027-01-10', rule: 'public', start: d('2026-10-01') }).end), '2027-01-31', 'TVöD first months')
eq([['2026-05-01', 1, 'month'], ['2025-05-01', 6, 'week'], ['2021-01-01', 3, 'month'], ['2018-01-01', 4, 'month'], ['2016-01-01', 5, 'month'], ['2014-01-01', 6, 'month']].map(([s, k, u]) => { const p = N.publicServicePeriod(d(s), d('2027-01-10')); return p.n === k && p.unit === u }), Array(6).fill(true), 'TVöD steps')
// notice: flats
eq(day(N.thirdWorkingDay(2027, 0)), '2027-01-05', 'third working day of January 2027 (Friday is New Year, Sunday)')
eq(day(N.flatNotice('tenant', d('2020-01-01'), d('2027-02-03')).end), '2027-04-30', 'tenant in time')
eq(day(N.flatNotice('tenant', d('2020-01-01'), d('2027-02-04')).end), '2027-05-31', 'tenant too late')
eq([4, 5, 7, 8].map((y) => N.flatMonths('landlord', y)), [3, 6, 6, 9], 'landlord')

// sick pay
eq(S.MAX_DAY, 148.75, 'highest amount 2027')
const s = S.sickPay({ gross: 3000, net: 2100, children: 1 })
eq([s.day, s.rule], [63, '90'], '90% of net is lower than 70% of gross')
near(s.dayNet, 63 * (1 - 0.093 - 0.013 - 0.018), 'after contributions')
eq(S.sickPay({ gross: 3000, net: 2400 }).day, 70, '70% of gross')
eq(S.sickPay({ gross: 9000, net: 5500 }).day, 148.75, 'capped')
near(S.sickPay({ gross: 3000, net: 2100, extras: 3600 }).day, 69.3, 'extras: 90% of (70 + 7)', 0.001)
eq(S.sickPay({ gross: 3000, net: 2100, extras: 4800 }), { ...S.sickPay({ gross: 3000, net: 2100, extras: 4800 }), day: 70, rule: 'net' }, 'never more than the net pay')
eq(Object.values(S.sickDates(d('2027-01-04'))).map(day), ['2027-02-14', '2027-02-15', '2028-07-02', '2030-01-03'], 'dates')

// severance
eq([A.countedYears(10, 7), A.countedYears(10, 6), A.severance(4000, 10, 0.5)], [11, 10.5, 20000], 'years and formula')
const tax = A.severanceTax(20000, 35000, false)
assert.ok(tax.fifth < tax.normal && tax.saved === tax.normal - tax.fifth && tax.net === 20000 - tax.fifth); n++
eq(A.severanceTax(20000, 0, false).fifth, 0, 'no other income: a fifth stays below the basic allowance')

// vacation
eq([5, 6, 3, 1].map((w) => V.legalDays(w)), [20, 24, 12, 4], 'legal days')
eq(V.vacation({ year: 2027, week: 5, contract: 30 }).days, 30, 'full year')
eq(V.vacation({ year: 2027, week: 3, contract: 30 }).days, 18, 'part-time')
eq(V.vacation({ year: 2027, week: 5, contract: 30, start: d('2027-04-01') }).days, 23, 'from April: 22.5')
eq(V.vacation({ year: 2027, week: 5, start: d('2027-04-01') }).days, 20, 'from April, legal days: all of them after six months')
eq(V.vacation({ year: 2027, week: 5, start: d('2027-07-01') }).days, 10, 'from July: a half')
eq(V.vacation({ year: 2027, week: 5, start: d('2020-01-01'), end: d('2027-03-31') }).days, 5, 'leaves in March')
eq(V.vacation({ year: 2027, week: 5, contract: 28, start: d('2020-01-01'), end: d('2027-08-31') }).days, 20, 'leaves in August: at least the legal days')
eq(V.vacation({ year: 2027, week: 5, contract: 30, disabled: true }).days, 35, 'severely disabled')
eq(V.dayPay(3000, 5), 138.46, 'pay per day')

// money
near(M.compound({ start: 10000, rate: 5, years: 10 }).at(-1).end, 16288.95, 'compound interest')
near(M.compound({ start: 10000, rate: 5, years: 10, perYear: 12 }).at(-1).end, 16470.09, 'monthly interest')
near(M.compound({ start: 0, monthly: 100, rate: 0, years: 3 }).at(-1).end, 3600, 'no interest')
near(M.compound({ start: 0, monthly: 100, rate: 3, years: 1 }).at(-1).end, 1216.5, 'savings in the first year')
near(M.compound({ start: 1000, rate: 4, years: 1, perYear: 365 }).at(-1).end, 1040.81, 'daily')
near(M.doubling(6), 11.9, 'doubling', 0.01)
near(M.etfPlan({ monthly: 0, start: 1000, rate: 7, years: 10 }).at(-1).end, 1967.15, 'lump sum')
near(M.etfPlan({ monthly: 100, rate: 0, years: 2, raise: 10 }).at(-1).paid, 2520, 'raise')
near(M.etfTax(10000), (7000 - 1000) * 0.26375, 'tax')
near(M.payout(12000, 0, 10), 100, 'payout without return')
eq([M.vat(100, 19, 'net'), M.vat(119, 19, 'gross'), M.vat(10, 7, 'gross')], [{ net: 100, gross: 119, tax: 19 }, { net: 100, gross: 119, tax: 19 }, { net: 9.35, gross: 10, tax: 0.65 }], 'VAT')
near(M.trip({ km: 200, per100: 7, price: 1.8, people: 2 }).each, 12.6, 'trip')
near(W.hourly(3000, 40), 17.31, 'hourly wage')
near(W.monthly(15, 40), 2600, 'monthly wage')
console.log(`${n} checks passed`)

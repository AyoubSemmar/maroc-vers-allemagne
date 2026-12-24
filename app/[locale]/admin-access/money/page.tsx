// Expenses and gains: monthly result, categories, and the entries behind them.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import Chart from '@/components/admin/charts'
import { BarList, Card, PageHead, RangeTabs, SetupNotice, Stat } from '@/components/admin/ui'
import { AI_CATEGORY, CATEGORIES, DEFAULT_RATES, loadMoney, totalOf } from '@/lib/admin/money'
import { monthName } from '@/lib/admin/dates'
import { fmt } from '@/lib/admin/format'
import MoneyEntries from './MoneyEntries'

export const dynamic = 'force-dynamic'

export default async function MoneyPage({ searchParams }: { searchParams: Promise<{ year?: string }> }) {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const [q, money] = await Promise.all([searchParams, loadMoney()])
  const thisYear = Number(money.thisMonth.slice(0, 4))
  const first = Math.min(thisYear, ...money.lines.map((l) => Number(l.month.slice(0, 4))))
  const years = Array.from({ length: thisYear - first + 1 }, (_, i) => thisYear - i)
  const year = years.includes(Number(q.year)) ? Number(q.year) : thisYear

  const lines = money.lines.filter((l) => l.month.startsWith(`${year}-`))
  const income = totalOf(lines, 'income'), expense = totalOf(lines, 'expense')
  const months = Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, '0')}`).filter((m) => m <= money.thisMonth)
  const rows = months.map((m) => {
    const inMonth = lines.filter((l) => l.month === m)
    const inc = totalOf(inMonth, 'income'), exp = totalOf(inMonth, 'expense')
    return { m, inc, exp, net: inc - exp }
  })
  const now = money.lines.filter((l) => l.month === money.thisMonth)
  const byCategory = (kind: 'income' | 'expense') => {
    const m = new Map<string, number>()
    for (const l of lines) if (l.kind === kind) m.set(l.category, (m.get(l.category) ?? 0) + l.eur)
    return [...m].sort((a, b) => b[1] - a[1]).map(([label, value]) => ({ key: label, label, value }))
  }
  const fixed = money.entries
    .filter((e) => e.kind === 'expense' && e.repeat !== 'none' && e.entry_date.slice(0, 7) <= money.thisMonth && (!e.ends_on || e.ends_on >= new Date().toISOString().slice(0, 10)))
    .reduce((s, e) => s + (e.amount * e.rate_to_eur) / (e.repeat === 'yearly' ? 12 : 1), 0)
  const measuredYear = [...money.measured].filter(([m]) => m.startsWith(`${year}-`)).reduce((s, [, v]) => s + v, 0)

  return (
    <>
      <PageHead title="Expenses and gains" sub="Everything is shown in euros. Each entry keeps its own currency and the exchange rate it was saved with.">
        {years.length > 1 && <RangeTabs base="/admin-access/money" param="year" value={year} options={years.map((y) => [y, String(y)])} />}
      </PageHead>
      <div className="adm-stack">
        {!money.ready && <SetupNotice>Until then you can see measured AI costs, but entries cannot be saved.</SetupNotice>}
        <div className="adm-stats">
          <Stat label={`Result ${year}`} value={fmt(income - expense, 'eur')} sub="Money in minus money out" />
          <Stat label={`Money in ${year}`} value={fmt(income, 'eur')} sub={`${fmt(totalOf(now, 'income'), 'eur')} this month`} />
          <Stat label={`Money out ${year}`} value={fmt(expense, 'eur')} sub={`${fmt(totalOf(now, 'expense'), 'eur')} this month`} />
          <Stat label="Fixed costs per month" value={fmt(fixed, 'eur')} sub="Repeating expenses, yearly ones divided by 12" />
        </div>

        <Card title="Per month">
          <Chart title={`Money in and out in ${year}`} kind="group" unit="eur" height={220} empty={`Nothing recorded in ${year} yet.`}
            series={[{ name: 'Money in' }, { name: 'Money out' }]}
            points={rows.map((r) => ({ label: monthName(r.m), full: `${monthName(r.m)} ${year}: ${fmt(r.net, 'eur')} result`, values: [r.inc, r.exp] }))} />
          <div className="adm-scroll" style={{ marginTop: 14 }}>
            <table className="adm-table">
              <thead><tr><th>Month</th><th className="num">In</th><th className="num">Out</th><th className="num">Result</th></tr></thead>
              <tbody>
                {rows.filter((r) => r.inc || r.exp).reverse().map((r) => <tr key={r.m}><td>{monthName(r.m)} {year}</td><td className="num">{fmt(r.inc, 'eur')}</td><td className="num">{fmt(r.exp, 'eur')}</td><td className="num"><b>{fmt(r.net, 'eur')}</b></td></tr>)}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="adm-grid-2">
          <Card title="Where money goes" note={measuredYear > 0 ? `${AI_CATEGORY} includes ${fmt(measuredYear, 'eur')} measured from the site's own AI use. Add your real bill as an "${AI_CATEGORY}" expense and it replaces the measured amount for that month.` : undefined}>
            <BarList unit="eur" rows={byCategory('expense')} empty="No expense in this year." />
          </Card>
          <Card title="Where money comes from"><BarList unit="eur" rows={byCategory('income')} empty="No income in this year yet." /></Card>
        </div>

        <MoneyEntries entries={money.entries} categories={{ income: [...CATEGORIES.income], expense: [...CATEGORIES.expense] }} rates={DEFAULT_RATES} ready={money.ready} />
      </div>
    </>
  )
}

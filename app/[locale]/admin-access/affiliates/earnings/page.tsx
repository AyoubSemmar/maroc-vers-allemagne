// Affiliate earnings: what each programme has paid, and the payments behind it.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import Chart from '@/components/admin/charts'
import { Card, Empty, PageHead, SetupNotice, Stat } from '@/components/admin/ui'
import { loadAccounts, loadEarnings, STATUSES } from '@/lib/admin/affiliates'
import { longDay, monthName } from '@/lib/admin/dates'
import { fmt } from '@/lib/admin/format'
import { DEFAULT_RATES } from '@/lib/admin/money'
import EarningEntries from './EarningEntries'

export const dynamic = 'force-dynamic'

export default async function AffiliateEarningsPage() {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const [{ accounts, ready }, { earnings, lines, thisMonth }] = await Promise.all([loadAccounts(), loadEarnings()])
  const sum = (ls: typeof lines) => ls.reduce((s, l) => s + l.eur, 0)
  const total = sum(lines)
  const [year, month] = thisMonth.split('-').map(Number)
  const months = Array.from({ length: 12 }, (_, i) => new Date(Date.UTC(year, month - 12 + i, 1)).toISOString().slice(0, 7))

  const known = new Set(accounts.map((a) => a.id))
  const lastPaid = (id: string | null) => earnings.find((e) => (known.has(e.affiliate_id ?? '') ? e.affiliate_id : null) === id)?.entry_date
  const row = (id: string | null, name: string, status: string) => {
    const own = lines.filter((l) => (known.has(l.affiliate_id ?? '') ? l.affiliate_id : null) === id)
    return { id, name, status, month: sum(own.filter((l) => l.month === thisMonth)), year: sum(own.filter((l) => l.month.startsWith(`${year}-`))), total: sum(own), last: lastPaid(id) }
  }
  const rows = accounts.map((a) => row(a.id, a.name, STATUSES[a.status]))
  const loose = row(null, 'Not linked to an account', '–')
  if (loose.total > 0) rows.push(loose)
  rows.sort((a, b) => b.total - a.total || a.name.localeCompare(b.name))
  const best = rows[0]?.total > 0 ? rows[0] : null

  return (
    <>
      <PageHead title="Affiliate earnings" sub="What each affiliate has paid you, in euros. Every payment you add here also counts in Expenses and gains." />
      <div className="adm-stack">
        {!ready && <SetupNotice file="2026-12-26_affiliates.sql">Until then, payments cannot be saved.</SetupNotice>}
        <div className="adm-stats">
          <Stat label="Earned in total" value={fmt(total, 'eur')} sub={`${rows.filter((r) => r.total > 0).length} with a payment`} />
          <Stat label={`Earned in ${year}`} value={fmt(sum(lines.filter((l) => l.month.startsWith(`${year}-`))), 'eur')} />
          <Stat label="Earned this month" value={fmt(sum(lines.filter((l) => l.month === thisMonth)), 'eur')} />
          <Stat label="Best affiliate" value={best?.name ?? '–'} sub={best ? `${fmt(best.total, 'eur')} in total` : 'No payment yet'} />
        </div>

        <Card title="Last 12 months">
          <Chart title="Affiliate earnings per month" kind="group" unit="eur" height={200} empty="No payment in the last 12 months."
            series={[{ name: 'Earned' }]}
            points={months.map((m) => ({ label: monthName(m), full: `${monthName(m)} ${m.slice(0, 4)}`, values: [sum(lines.filter((l) => l.month === m))] }))} />
        </Card>

        <Card title="Per affiliate" link={{ href: '/admin-access/affiliates', label: 'Manage accounts' }}>
          {rows.length === 0 ? <Empty>Add your first affiliate under Affiliate accounts. It then appears here.</Empty> : (
            <div className="adm-scroll">
              <table className="adm-table">
                <thead><tr><th>Affiliate</th><th>Status</th><th>Last payment</th><th className="num">This month</th><th className="num">{year}</th><th className="num">Total</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id ?? 'loose'}>
                      <td>{r.name}</td><td>{r.status}</td><td>{r.last ? longDay(r.last) : '–'}</td>
                      <td className="num">{fmt(r.month, 'eur')}</td><td className="num">{fmt(r.year, 'eur')}</td><td className="num"><b>{fmt(r.total, 'eur')}</b></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <EarningEntries accounts={accounts.map((a) => ({ id: a.id, name: a.network && a.network !== 'Own programme' && a.network !== a.name ? `${a.name} (${a.network})` : a.name }))}
          earnings={earnings} rates={DEFAULT_RATES} ready={ready} />
      </div>
    </>
  )
}

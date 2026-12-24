// All AI use on the site: calls, cost, who, and what failed.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import { Link } from '@/i18n/navigation'
import Chart from '@/components/admin/charts'
import { Card, Empty, PageHead, RangeTabs, SetupNotice, Stat } from '@/components/admin/ui'
import { SERIES_COLORS } from '@/lib/admin/format'
import { AI_FEATURES, featureName, loadAi, sumAi } from '@/lib/admin/ai'
import { authUsers } from '@/lib/admin/db'
import { ago, buckets, dayKey, daysBefore, lastDays, longDay, rangeFrom } from '@/lib/admin/dates'
import { fmt } from '@/lib/admin/format'
import { FREE_DAILY_LIMITS, PREMIUM_DAILY_LIMITS } from '@/lib/entitlements'

export const dynamic = 'force-dynamic'

export default async function AiUsagePage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const [q, ai, users] = await Promise.all([searchParams, loadAi(), authUsers()])
  const n = rangeFrom(q.days, [7, 30, 90, 365], 30)

  const days = lastDays(n)
  const inRange = new Set(days)
  const earlier = new Set(daysBefore(n))
  const cells = ai.cells.filter((c) => inRange.has(c.day))
  const now = sumAi(cells), before = sumAi(ai.cells.filter((c) => earlier.has(c.day)))
  const people = new Set(cells.map((c) => c.userId).filter(Boolean)).size
  const email = new Map(users.map((u) => [u.id, u.email ?? u.id]))

  const byDay = new Map<string, typeof cells>()
  for (const c of cells) byDay.set(c.day, [...(byDay.get(c.day) ?? []), c])
  const used = AI_FEATURES.map((f, slot) => ({ f, slot, t: sumAi(cells.filter((c) => c.feature === f.id)) }))
  const shown = used.filter((u) => u.t.calls > 0)
  const chart = (pick: 'calls' | 'cost') => buckets(days).map((b) => {
    const inside = b.days.flatMap((d) => byDay.get(d) ?? [])
    return { label: b.label, full: b.full, values: shown.map((u) => inside.filter((c) => c.feature === u.f.id).reduce((s, c) => s + c[pick], 0)) }
  })
  const series = shown.map((u) => ({ name: u.f.name, color: SERIES_COLORS[u.slot] }))

  const byUser = new Map<string, { calls: number; cost: number; tools: Set<string>; last: string }>()
  for (const c of cells) {
    if (!c.userId) continue
    const u = byUser.get(c.userId) ?? { calls: 0, cost: 0, tools: new Set<string>(), last: c.day }
    u.calls += c.calls; u.cost += c.cost; u.tools.add(featureName(c.feature))
    if (c.day > u.last) u.last = c.day
    byUser.set(c.userId, u)
  }
  const top = [...byUser.entries()].sort((a, b) => b[1].cost - a[1].cost).slice(0, 15)

  const calls = ai.calls.filter((c) => inRange.has(dayKey(c.created_at)))
  const tokens = (id: string, key: 'input_tokens' | 'output_tokens') =>
    calls.filter((c) => (id === 'admin' ? c.feature.startsWith('admin') : c.feature === id)).reduce((s, c) => s + c[key], 0)
  const limit = (x: number) => (Number.isFinite(x) ? `${x} per day` : 'No limit')

  return (
    <>
      <PageHead title="AI usage" sub="Every AI call the site makes. Costs are in US dollars, as the providers bill them.">
        <RangeTabs base="/admin-access/ai" value={n} options={[[7, '7 days'], [30, '30 days'], [90, '90 days'], [365, '1 year']]} />
      </PageHead>
      <div className="adm-stack">
        {!ai.logReady && <SetupNotice>Until then only the number of calls is known, and costs are estimates.</SetupNotice>}
        <div className="adm-stats">
          <Stat label="Cost" value={fmt(now.cost, 'usd')} now={now.cost} before={before.cost} upIsGood={false} sub={now.estimated ? `${fmt(now.estimated)} of ${fmt(now.calls)} calls estimated` : 'From real token counts'} />
          <Stat label="Calls" value={fmt(now.calls)} now={now.calls} before={before.calls} sub={`${(now.calls / n).toFixed(1)} per day`} />
          <Stat label="People who used AI" value={fmt(people)} sub={people ? `${fmt(now.cost / people, 'usd')} each` : undefined} />
          <Stat label="Cost per call" value={fmt(now.calls ? now.cost / now.calls : 0, 'usd')} />
          <Stat label="Failed calls" value={fmt(now.failed)} sub={ai.logReady ? 'Counted since the log started' : 'Counted once the log runs'} />
        </div>

        <div className="adm-grid-2">
          <Card title="Cost"><Chart title="AI cost" unit="usd" series={series} points={chart('cost')} /></Card>
          <Card title="Calls"><Chart title="AI calls" series={series} points={chart('calls')} /></Card>
        </div>

        <Card title="By tool" note="Tokens are the units Claude bills. They are known for calls made since the log started.">
          <div className="adm-scroll">
            <table className="adm-table">
              <thead><tr><th>Tool</th><th>Model</th><th className="num">Calls</th><th className="num">Failed</th><th className="num">Tokens in</th><th className="num">Tokens out</th><th className="num">Cost</th><th className="num">Per call</th></tr></thead>
              <tbody>
                {used.map(({ f, t }) => (
                  <tr key={f.id}>
                    <td>{f.name}</td><td className="adm-mute">{f.model}</td><td className="num">{fmt(t.calls)}</td><td className="num">{fmt(t.failed)}</td>
                    <td className="num">{fmt(tokens(f.id, 'input_tokens'))}</td><td className="num">{fmt(tokens(f.id, 'output_tokens'))}</td>
                    <td className="num">{fmt(t.cost, 'usd')}</td><td className="num">{t.calls ? fmt(t.cost / t.calls, 'usd') : '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="adm-grid-2">
          <Card title="Who uses AI most" note="Sorted by cost.">
            {top.length === 0 ? <Empty>Nobody used an AI tool in this period.</Empty> : (
              <div className="adm-scroll">
                <table className="adm-table">
                  <thead><tr><th>Student</th><th className="num">Calls</th><th className="num">Cost</th><th className="num">Last</th></tr></thead>
                  <tbody>
                    {top.map(([id, u]) => (
                      <tr key={id}>
                        <td>{email.has(id) ? <Link href={`/admin-access/students/${id}`} prefetch={false}>{email.get(id)}</Link> : 'Deleted account'}<small>{[...u.tools].join(', ')}</small></td>
                        <td className="num">{u.calls}</td><td className="num">{fmt(u.cost, 'usd')}</td><td className="num" style={{ whiteSpace: 'nowrap' }}>{longDay(u.last)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
          <Card title="Latest calls" note="The last 25, with errors.">
            {calls.length === 0 ? <Empty>{ai.logReady ? 'No call logged in this period.' : 'The log starts after the setup step above.'}</Empty> : (
              <ul className="adm-feed">
                {calls.slice(0, 25).map((c) => (
                  <li key={c.id}>
                    <div className="adm-feed-main">{featureName(c.feature)}<small>{c.ok ? `${c.model}${c.duration_ms ? `, ${(c.duration_ms / 1000).toFixed(1)} s` : ''}` : c.error}</small></div>
                    {c.ok ? <span>{fmt(c.cost_usd, 'usd')}</span> : <span className="adm-pill adm-pill--bad">Failed</span>}
                    <time dateTime={c.created_at}>{ago(c.created_at)}</time>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <Card title="Limits" note="Set in lib/entitlements.ts. Reading, writing and lesson tasks need an account and have no server limit.">
          <div className="adm-scroll">
            <table className="adm-table">
              <thead><tr><th>Tool</th><th>Free account</th><th>Premium</th></tr></thead>
              <tbody>{([['cv', 'CV builder'], ['motivation', 'Motivation letter'], ['photo', 'Photo enhancer']] as const).map(([k, name]) => <tr key={k}><td>{name}</td><td>{limit(FREE_DAILY_LIMITS[k])}</td><td>{limit(PREMIUM_DAILY_LIMITS[k])}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="adm-card-note" style={{ marginTop: 12 }}>
            Compare with the real bills: <a className="adm-link" href="https://platform.claude.com/settings/usage" target="_blank" rel="noreferrer">Claude usage</a>, <a className="adm-link" href="https://replicate.com/account/billing" target="_blank" rel="noreferrer">Replicate billing</a>.
          </p>
        </Card>
      </div>
    </>
  )
}

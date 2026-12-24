// Admin overview: what happened lately, and what needs attention.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import { Link } from '@/i18n/navigation'
import Chart from '@/components/admin/charts'
import { BarList, Card, Empty, PageHead, Score, Stat } from '@/components/admin/ui'
import { adminDb } from '@/lib/admin/db'
import { AI_FEATURES, loadAi, sumAi } from '@/lib/admin/ai'
import { loadMoney, totalOf } from '@/lib/admin/money'
import { learnersByDay, loadLearning, loadStudents, scoreOf } from '@/lib/admin/students'
import { ago, dayKey, isWithin, lastDays, longDay, shortDay, today, windowStart } from '@/lib/admin/dates'
import { fmt } from '@/lib/admin/format'

export const dynamic = 'force-dynamic'

export default async function AdminOverviewPage() {
  if (!(await hasAdminAccess())) return <AdminSignedOut />

  const db = adminDb()
  const [students, learning, byDay, ai, money, views, comments] = await Promise.all([
    loadStudents(), loadLearning(), learnersByDay(), loadAi(), loadMoney(),
    db.rpc('analytics_daily', { p_days: 31 }),
    db.from('article_comments').select('id', { count: 'exact', head: true }).gte('created_at', windowStart(7)),
  ])

  const days = lastDays(30)
  const week = new Set(lastDays(7))
  const weekBefore = new Set(lastDays(14).slice(0, 7))
  const viewsBy = new Map(((views.data ?? []) as { day: string; views: number }[]).map((v) => [v.day, Number(v.views)]))
  const viewsIn = (set: Set<string>) => [...set].reduce((s, d) => s + (viewsBy.get(d) ?? 0), 0)
  const joinedIn = (set: Set<string>) => students.filter((s) => set.has(dayKey(s.joined))).length
  const learnersWeek = new Set([...week].flatMap((d) => [...(byDay.get(d) ?? [])])).size
  const learning30 = students.filter((s) => s.state === 'learning').length

  const month = money.thisMonth
  const aiMonth = sumAi(ai.cells.filter((c) => c.day.startsWith(month)))
  const lines = money.lines.filter((l) => l.month === month)
  const income = totalOf(lines, 'income'), expense = totalOf(lines, 'expense')

  const byId = new Map(students.map((s) => [s.id, s]))
  const titles = new Map(learning.assignments.map((a) => [a.id, a]))
  const monthDays = new Set(days)
  const aiRows = AI_FEATURES.map((f) => ({ key: f.id, label: f.name, value: sumAi(ai.cells.filter((c) => c.feature === f.id && monthDays.has(c.day))).calls }))
    .filter((r) => r.value > 0).sort((a, b) => b.value - a.value)

  const alerts: { text: string; href?: string; link?: string }[] = []
  if (!ai.logReady || !learning.activityReady || !money.ready) alerts.push({ text: 'One setup step is left: run db/migrations/2026-12-24_admin_panel.sql in Supabase. Until then, AI costs are estimates and expenses cannot be saved.' })
  const failed = ai.calls.filter((c) => !c.ok && isWithin(c.created_at, 1))
  if (failed.length) alerts.push({ text: `${failed.length} AI ${failed.length === 1 ? 'call' : 'calls'} failed in the last 24 hours.`, href: '/admin-access/ai', link: 'See the errors' })
  if (comments.count) alerts.push({ text: `${comments.count} new ${comments.count === 1 ? 'comment' : 'comments'} in the last 7 days.`, href: '/admin-access/comments', link: 'Read' })
  if (views.error) alerts.push({ text: `Page views could not be loaded: ${views.error.message}` })

  return (
    <>
      <PageHead title="Overview" sub={`${longDay(today())}. Weekly numbers cover the last 7 days, today included.`} />
      <div className="adm-stack">
        {alerts.length > 0 && (
          <div>
            {alerts.map((a) => (
              <div key={a.text} className="adm-banner adm-banner--warn">
                <div>{a.text} {a.href && <Link href={a.href} className="adm-link">{a.link}</Link>}</div>
              </div>
            ))}
          </div>
        )}

        <div className="adm-stats">
          <Stat label="Students learning, 7 days" value={fmt(learnersWeek)} sub={`${learning30} in the last 30 days`} href="/admin-access/students?show=learning" />
          <Stat label="New accounts, 7 days" value={fmt(joinedIn(week))} now={joinedIn(week)} before={joinedIn(weekBefore)} sub={`${fmt(students.length)} accounts in total`} href="/admin-access/students?sort=joined" />
          <Stat label="Page views, 7 days" value={fmt(viewsIn(week))} now={viewsIn(week)} before={viewsIn(weekBefore)} sub="Compared with the 7 days before" href="/admin-access/statistics" />
          <Stat label="AI cost this month" value={fmt(aiMonth.cost, 'usd')} sub={`${fmt(aiMonth.calls)} calls`} href="/admin-access/ai" />
          <Stat label="Result this month" value={fmt(income - expense, 'eur')} sub={`${fmt(income, 'eur')} in, ${fmt(expense, 'eur')} out`} href="/admin-access/money" />
        </div>

        <div className="adm-grid-2">
          <Card title="Students learning per day" note="Took a lesson, an exercise or a word drill." link={{ href: '/admin-access/exercises', label: 'Lessons and exercises' }}>
            <Chart title="Students learning per day" series={[{ name: 'Students' }]} points={days.map((d) => ({ label: shortDay(d), full: longDay(d), values: [byDay.get(d)?.size ?? 0] }))} />
          </Card>
          <Card title="Page views per day" link={{ href: '/admin-access/statistics', label: 'Statistics' }}>
            <Chart title="Page views per day" kind="line" series={[{ name: 'Page views' }]} points={days.map((d) => ({ label: shortDay(d), full: longDay(d), values: [viewsBy.get(d) ?? 0] }))} />
          </Card>
        </div>

        <div className="adm-grid-2">
          <Card title="Latest exercise results" link={{ href: '/admin-access/exercises', label: 'All results' }}>
            <ul className="adm-feed">
              {learning.submissions.slice(0, 7).map((x) => {
                const a = titles.get(x.assignment_id)
                return (
                  <li key={x.id}>
                    <div className="adm-feed-main">
                      <Link href={`/admin-access/students/${x.user_id}`}>{byId.get(x.user_id)?.name || byId.get(x.user_id)?.email || 'Deleted account'}</Link>
                      <small>{a ? `${a.level_id} · ${a.title}` : 'Removed exercise'}</small>
                    </div>
                    <Score value={scoreOf(x)} />
                    <time dateTime={x.submitted_at}>{ago(x.submitted_at)}</time>
                  </li>
                )
              })}
            </ul>
            {learning.submissions.length === 0 && <Empty>No exercise handed in yet.</Empty>}
          </Card>
          <Card title="Newest accounts" link={{ href: '/admin-access/students?sort=joined', label: 'All students' }}>
            <ul className="adm-feed">
              {[...students].sort((a, b) => Date.parse(b.joined) - Date.parse(a.joined)).slice(0, 7).map((s) => (
                <li key={s.id}>
                  <div className="adm-feed-main">
                    <Link href={`/admin-access/students/${s.id}`}>{s.name || s.email}</Link>
                    <small>{s.lessonsDone || s.exercises ? `${s.lessonsDone} lessons, ${s.exercises} exercises` : 'Nothing started yet'}</small>
                  </div>
                  <time dateTime={s.joined}>{ago(s.joined)}</time>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card title="AI tools used, last 30 days" note="Number of calls per tool." link={{ href: '/admin-access/ai', label: 'AI usage' }}>
          <BarList rows={aiRows} />
        </Card>
      </div>
    </>
  )
}

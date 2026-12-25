// Site data: visits, sign-ups, learning, what people read, search and create.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import Chart from '@/components/admin/charts'
import { BarList, Card, PageHead, RangeTabs, Stat } from '@/components/admin/ui'
import { adminDb, readAll } from '@/lib/admin/db'
import { learnersByDay, loadLearning, loadStudents } from '@/lib/admin/students'
import { daysBefore, buckets, dayKey, lastDays, rangeFrom } from '@/lib/admin/dates'
import { fmt } from '@/lib/admin/format'

export const dynamic = 'force-dynamic'

const LANGUAGES: Record<string, string> = {
  ar: 'Arabic', fr: 'French', en: 'English', de: 'German', es: 'Spanish', tr: 'Turkish', fa: 'Persian', pt: 'Portuguese',
  ru: 'Russian', hi: 'Hindi', ur: 'Urdu', zh: 'Chinese', uk: 'Ukrainian', sq: 'Albanian', id: 'Indonesian',
}
const SECTIONS: Record<string, string> = {
  '': 'Home page', 'learn-german': 'German course', articles: 'Articles', tools: 'Tools', ausbildung: 'Ausbildung guide',
  'ausbildung-jobs': 'Ausbildung jobs', universities: 'Universities', studium: 'Study guide', login: 'Login', signup: 'Sign-up',
}
const DOCS: Record<string, string> = {
  lebenslauf: 'CV', motivationsschreiben: 'Motivation letter', arbeitsbescheinigung: 'Work certificate',
  praktikumsbescheinigung: 'Internship certificate', akademisches_zertifikat: 'Academic certificate',
}
const nameOf = (path: string) => SECTIONS[path] ?? path.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())
type Dim = { label: string; views: number }

export default async function StatisticsPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const n = rangeFrom((await searchParams).days, [7, 30, 90, 365], 30)
  const db = adminDb()
  const head = (table: string) => db.from(table).select('*', { count: 'exact', head: true })

  const [students, learning, byDay, docs, daily, pages, terms, languages, sources, articles, jobs, unis, newsletter, toolRes] = await Promise.all([
    loadStudents(), loadLearning(), learnersByDay(),
    readAll<{ doc_type: string; created_at: string }>('user_documents', 'doc_type,created_at', 'created_at,id'),
    db.rpc('analytics_daily', { p_days: n * 2 }),
    db.rpc('analytics_top_pages', { p_days: n, p_limit: 1000 }),
    db.rpc('analytics_top_terms', { p_days: n, p_limit: 15 }),
    db.rpc('analytics_top_dim', { p_dim: 'locale', p_days: n, p_limit: 15 }),
    db.rpc('analytics_top_dim', { p_dim: 'ref', p_days: n, p_limit: 40 }),
    head('articles'), head('ausbildung_jobs'), head('universities'), head('newsletter_subscribers'),
    db.rpc('analytics_tools', { p_days: n }),
  ])

  const days = lastDays(n), inRange = new Set(days), earlier = new Set(daysBefore(n))
  const viewRows = (daily.data ?? []) as { day: string; views: number }[]
  const views = new Map(viewRows.map((v) => [v.day, Number(v.views)]))
  // Only compare when the whole earlier period was measured.
  const comparable = viewRows.length > 0 && viewRows[0].day <= [...earlier][0]
  const sum = (set: Set<string>) => [...set].reduce((s, d) => s + (views.get(d) ?? 0), 0)
  const joined = (set: Set<string>) => students.filter((s) => set.has(dayKey(s.joined)))
  const newcomers = joined(inRange)
  const learners = new Set(days.flatMap((d) => [...(byDay.get(d) ?? [])]))
  const made = docs.rows.filter((d) => inRange.has(dayKey(d.created_at)))
  const cols = buckets(days)

  const joinedPerDay = new Map<string, number>()
  for (const s of newcomers) joinedPerDay.set(dayKey(s.joined), (joinedPerDay.get(dayKey(s.joined)) ?? 0) + 1)

  const pageRows = (pages.data ?? []) as { path: string; views: number }[]
  const sections = new Map<string, number>()
  for (const p of pageRows) {
    const key = p.path.split('/')[1] ?? ''
    sections.set(key, (sections.get(key) ?? 0) + Number(p.views))
  }
  const sourceNames = new Map<string, number>()
  for (const s of (sources.data ?? []) as Dim[]) {
    const h = s.label
    const name = h === '(none)' ? 'Direct or unknown'
      : h === 'accounts.google.com' ? 'Google sign-in'
      : /(^|\.)google\./.test(h) && !h.startsWith('gemini') ? 'Google search'
      : /bing\.com$/.test(h) ? 'Bing' : /chatgpt|openai/.test(h) ? 'ChatGPT' : h.startsWith('gemini') ? 'Gemini'
      : h.replace(/^www\./, '')
    sourceNames.set(name, (sourceNames.get(name) ?? 0) + Number(s.views))
  }
  const count = <T,>(rows: T[], key: (r: T) => string) => {
    const m = new Map<string, number>()
    for (const r of rows) m.set(key(r), (m.get(key(r)) ?? 0) + 1)
    return ranked(m)
  }
  const ranked = (m: Map<string, number>) => [...m].sort((a, b) => b[1] - a[1]).map(([label, value]) => ({ key: label, label, value }))

  const submitted = new Set(learning.submissions.map((x) => x.user_id))
  const total = Math.max(1, newcomers.length)
  const steps = [
    ['Created an account', newcomers.length],
    ['Started the course', newcomers.filter((s) => s.lastLearned).length],
    ['Finished 3 lessons or more', newcomers.filter((s) => s.lessonsDone >= 3).length],
    ['Handed in an exercise', newcomers.filter((s) => submitted.has(s.id)).length],
  ] as const
  // Tools: page views, first uses, followed links, partner clicks.
  const events = (toolRes.data ?? []) as { kind: string; page: string; target: string | null; events: number }[]
  const byKind = (kind: string, key: (e: (typeof events)[number]) => string) => {
    const m = new Map<string, number>()
    for (const e of events) if (e.kind === kind) m.set(key(e), (m.get(key(e)) ?? 0) + Number(e.events))
    return m
  }
  const toolOf = (path: string) => nameOf(path.split('/')[2] ?? path)
  const toolViews = byKind('pageview', (e) => toolOf(e.page))
  const toolUses = byKind('tool_use', (e) => toolOf(e.page))
  const nextSteps = byKind('next_step', (e) => `${toolOf(e.page)} → ${e.target}`)
  const partnerClicks = byKind('partner_click', (e) => `${(e.target ?? '').replace(/^www\./, '')} (${e.page})`)
  const errors = [daily, pages, terms, languages, sources, toolRes].map((r) => r.error?.message).filter(Boolean)

  return (
    <>
      <PageHead title="Statistics" sub="Counted by the site itself, without cookies. Some visits come from bots, so read page views as a trend rather than as people.">
        <RangeTabs base="/admin-access/statistics" value={n} options={[[7, '7 days'], [30, '30 days'], [90, '90 days'], [365, '1 year']]} />
      </PageHead>
      <div className="adm-stack">
        {errors.length > 0 && <div className="adm-banner adm-banner--warn">Some numbers could not be loaded: {errors[0]}</div>}
        <div className="adm-stats">
          <Stat label="Page views" value={fmt(sum(inRange))} now={comparable ? sum(inRange) : undefined} before={comparable ? sum(earlier) : undefined} sub={`${fmt(sum(inRange) / n)} per day`} />
          <Stat label="New accounts" value={fmt(newcomers.length)} now={newcomers.length} before={joined(earlier).length} sub={`${fmt(students.length)} in total`} />
          <Stat label="Students learning" value={fmt(learners.size)} sub={`${fmt((learners.size / Math.max(1, students.length)) * 100, 'pct')} of all accounts`} />
          <Stat label="Documents saved" value={fmt(made.length)} sub={`${fmt(docs.rows.length)} in total`} />
          <Stat label="Newsletter" value={fmt(newsletter.count ?? 0)} sub="Subscribers in total" />
        </div>

        <Card title="Page views">
          <Chart title="Page views" kind="line" height={220} series={[{ name: 'Page views' }]} points={cols.map((b) => ({ label: b.label, full: b.full, values: [b.days.reduce((s, d) => s + (views.get(d) ?? 0), 0)] }))} />
        </Card>
        <div className="adm-grid-2">
          <Card title="New accounts">
            <Chart title="New accounts" series={[{ name: 'Accounts' }]} points={cols.map((b) => ({ label: b.label, full: b.full, values: [b.days.reduce((s, d) => s + (joinedPerDay.get(d) ?? 0), 0)] }))} />
          </Card>
          <Card title="Students learning" note="Days before the activity log started are undercounted: only the latest date of each lesson was kept.">
            <Chart title="Students learning" series={[{ name: 'Students' }]} points={cols.map((b) => ({ label: b.label, full: b.full, values: [new Set(b.days.flatMap((d) => [...(byDay.get(d) ?? [])])).size] }))} />
          </Card>
        </div>

        <div className="adm-grid-2">
          <Card title="From account to exercise" note="Accounts created in this period, and how far they got.">
            <BarList unit="int" rows={steps.map(([label, value]) => ({ key: label, label: `${label} (${Math.round((value / total) * 100)}%)`, value }))} />
          </Card>
          <Card title="Current level" note="Students who learned in this period, by the level they worked on last.">
            <BarList rows={count(students.filter((s) => learners.has(s.id) && s.level), (s) => s.level!)} />
          </Card>
        </div>

        <div className="adm-grid-2">
          <Card title="Parts of the site" note="From the 1,000 most viewed pages."><BarList rows={ranked(sections).slice(0, 12).map((r) => ({ ...r, label: nameOf(r.key) }))} /></Card>
          <Card title="Most viewed pages"><BarList rows={pageRows.slice(0, 12).map((p) => ({ key: p.path, label: p.path, value: Number(p.views), href: p.path }))} /></Card>
          <Card title="Languages"><BarList rows={((languages.data ?? []) as Dim[]).map((d) => ({ key: d.label, label: LANGUAGES[d.label] ?? d.label, value: Number(d.views) }))} /></Card>
          <Card title="Where visitors come from" note="Direct also covers clicks between pages of the site."><BarList rows={ranked(sourceNames).slice(0, 12)} /></Card>
          <Card title="Searches on the site"><BarList empty="No searches in this period." rows={((terms.data ?? []) as { term: string; searches: number }[]).map((t) => ({ key: t.term, label: t.term, value: Number(t.searches) }))} /></Card>
          <Card title="Documents saved"><BarList rows={count(made, (d) => DOCS[d.doc_type] ?? d.doc_type)} /></Card>
        </div>

        <div className="adm-grid-2">
          <Card title="Tools used" note="Counted once per visit, when somebody first types or chooses something. The share compares it with the views of that tool.">
            <BarList empty="No tool use counted in this period." rows={ranked(toolUses).map((r) => ({ ...r, label: toolViews.get(r.key) ? `${r.label} (${Math.min(100, Math.round((r.value / toolViews.get(r.key)!) * 100))}% of views)` : r.label }))} />
          </Card>
          <Card title="Clicks to partners" note="Links marked as sponsored, with the page they were on."><BarList empty="No partner clicks in this period." rows={ranked(partnerClicks).slice(0, 15)} /></Card>
          <Card title="Next step after a tool"><BarList empty="No clicks counted in this period." rows={ranked(nextSteps).slice(0, 15)} /></Card>
        </div>

        <Card title="Content online">
          <div className="adm-stats">
            <Stat label="Articles in the database" value={fmt(articles.count ?? 0)} sub="Includes merged and hidden ones" href="/admin-access/articles" />
            <Stat label="Exercises online" value={fmt(learning.assignments.filter((a) => a.is_published).length)} href="/admin-access/exercises" />
            <Stat label="Ausbildung jobs" value={fmt(jobs.count ?? 0)} href="/admin-access/jobs" />
            <Stat label="Universities" value={fmt(unis.count ?? 0)} href="/admin-access/unis" />
          </div>
        </Card>
      </div>
    </>
  )
}

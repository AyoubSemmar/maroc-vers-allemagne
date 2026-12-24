// One student: progress, scores, texts, AI use, and account controls.
import { notFound } from 'next/navigation'
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import { Link } from '@/i18n/navigation'
import Chart from '@/components/admin/charts'
import { BarList, Card, Empty, PageHead, Score, Stat } from '@/components/admin/ui'
import { adminDb } from '@/lib/admin/db'
import { AI_FEATURES, loadAi, sumAi } from '@/lib/admin/ai'
import { LEVEL_IDS, average, lessonIndex, loadLearning, loadStudents, scoreOf } from '@/lib/admin/students'
import { ago, buckets, dayKey, lastDays, longDay } from '@/lib/admin/dates'
import { fmt } from '@/lib/admin/format'
import { SKILL_LABELS, type Skill } from '@/lib/learn-german/assignmentAI'
import { isAdmin } from '@/lib/entitlements'
import { createClient } from '@/lib/supabase-server'
import ManageStudent from './ManageStudent'

export const dynamic = 'force-dynamic'

type Text = {
  id: string; assignment_id: string; submitted_at: string; ai_score: number | null
  answers: { text?: string } | null
  ai_feedback: { corrected?: string; tip?: string; mistakes?: { original?: string; correction?: string; explanation?: string }[] } | null
}

/** Account controls call an API that needs a logged-in admin account. */
async function viewerHasAdminAccount() {
  const { data: { user } } = await (await createClient()).auth.getUser()
  return !!user && isAdmin(user.id)
}

export default async function StudentPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const { id } = await params
  const students = await loadStudents()
  const s = students.find((x) => x.id === id)
  if (!s) notFound()

  const db = adminDb()
  const [l, ai, canManage, profile, docs, credits, unlocks, texts] = await Promise.all([
    loadLearning(), loadAi(), viewerHasAdminAccount(),
    db.from('profiles').select('whatsapp,status,premium_until').eq('user_id', id).maybeSingle(),
    db.from('user_documents').select('id,doc_type,created_at').eq('user_id', id).order('created_at', { ascending: false }).limit(50),
    db.from('user_credits').select('photo_credits,cv_enhance_credits,motivation_credits').eq('user_id', id).maybeSingle(),
    db.from('user_unlocks').select('kind,key').eq('user_id', id),
    db.from('assignment_submissions').select('id,assignment_id,submitted_at,ai_score,answers,ai_feedback')
      .eq('user_id', id).not('ai_score', 'is', null).order('submitted_at', { ascending: false }).limit(20),
  ])

  const { byId, perLevel } = lessonIndex()
  const scores = l.scores.filter((x) => x.user_id === id)
  const progress = l.progress.filter((x) => x.user_id === id)
  const subs = l.submissions.filter((x) => x.user_id === id)
  const vocab = l.vocab.filter((x) => x.user_id === id)
  const titles = new Map(l.assignments.map((a) => [a.id, a]))
  const cells = ai.cells.filter((c) => c.userId === id)

  const perLevelRows = LEVEL_IDS.map((level) => {
    const sc = scores.filter((x) => x.level_id === level)
    const done = new Set([...sc.map((x) => x.lesson_id), ...(progress.find((x) => x.level_id === level)?.completed_lessons ?? [])])
    const ex = subs.filter((x) => titles.get(x.assignment_id)?.level_id === level)
    return {
      level, done: done.size, total: perLevel.get(level) ?? 0, avg: average(sc.map((x) => x.best_score)),
      ex: ex.length, exAvg: average(ex.map(scoreOf).filter((x): x is number => x != null)),
      words: vocab.filter((x) => x.level_id === level).length,
    }
  }).filter((r) => r.done || r.ex || r.words)

  // What this student did per week, last 12 weeks.
  const actions = new Map<string, number>()
  const count = (day: string, n = 1) => actions.set(day, (actions.get(day) ?? 0) + n)
  if (l.activityReady) for (const a of l.activity) { if (a.user_id === id) count(a.day, a.count) }
  else {
    for (const x of [...scores, ...vocab]) count(dayKey(x.updated_at))
    for (const x of subs) count(dayKey(x.submitted_at))
  }
  const weeks = buckets(lastDays(84)).map((b) => ({ label: b.label, full: b.full, values: [b.days.reduce((n, d) => n + (actions.get(d) ?? 0), 0)] }))

  const events = [
    ...scores.map((x) => {
      const lesson = byId.get(x.lesson_id)
      return { at: x.updated_at, what: `Lesson test ${x.level_id}${lesson ? `, lesson ${lesson.order}` : ''}`, detail: `${x.attempts} ${x.attempts === 1 ? 'try' : 'tries'}, best ${x.best_score}%`, score: x.last_score as number | null }
    }),
    ...subs.map((x) => {
      const a = titles.get(x.assignment_id)
      return { at: x.submitted_at, what: a ? `${SKILL_LABELS[a.skill as Skill] ?? a.skill} ${a.level_id}: ${a.title}` : 'Removed exercise', detail: 'Exercise', score: scoreOf(x) }
    }),
    ...(docs.data ?? []).map((d) => ({ at: d.created_at as string, what: `Saved a document: ${String(d.doc_type).replace(/_/g, ' ')}`, detail: 'Document', score: null })),
    ...cells.filter((c) => c.feature !== 'homework').map((c) => ({ at: `${c.day}T12:00:00Z`, what: `${AI_FEATURES.find((f) => f.id === c.feature)?.name}, ${c.calls} ${c.calls === 1 ? 'call' : 'calls'}`, detail: 'AI tool', score: null })),
  ].sort((a, b) => Date.parse(b.at) - Date.parse(a.at))

  const used = AI_FEATURES.map((f) => ({ f, t: sumAi(cells.filter((c) => c.feature === f.id)) })).filter((x) => x.t.calls)

  return (
    <>
      <PageHead
        title={s.name || s.email}
        sub={<>{s.name && <>{s.email}<br /></>}Joined {longDay(dayKey(s.joined))}. Last sign-in {ago(s.lastSignIn)}.{profile.data?.whatsapp && <> WhatsApp {profile.data.whatsapp}.</>}</>}
      >
        <Link href="/admin-access/students" className="adm-btn adm-btn--ghost">All students</Link>
      </PageHead>
      <div className="adm-stack">
        <div className="adm-stats">
          <Stat label="Last learned" value={ago(s.lastLearned)} sub={s.level ? `Working on ${s.level}` : 'No lesson yet'} />
          <Stat label="Lessons" value={fmt(s.lessonsDone)} sub={s.lessonAvg == null ? 'No test taken' : `Test average ${s.lessonAvg}%`} />
          <Stat label="Exercises" value={fmt(s.exercises)} sub={s.exerciseAvg == null ? 'None handed in' : `Average ${s.exerciseAvg}%`} />
          <Stat label="Words learned" value={fmt(s.words)} sub={`${vocab.length} practised`} />
          <Stat label="AI use" value={fmt(s.aiCalls)} sub={`${fmt(s.aiCost, 'usd')} in total`} />
        </div>

        <div className="adm-grid-2">
          <Card title="Learning per week" note="Lessons, exercises and words, last 12 weeks.">
            <Chart title="Learning per week" series={[{ name: 'Actions' }]} points={weeks} height={170} empty="No learning in the last 12 weeks." />
          </Card>
          <Card title="Progress per level">
            {perLevelRows.length === 0 ? <Empty>This student has not started a level.</Empty> : (
              <div className="adm-scroll">
                <table className="adm-table">
                  <thead><tr><th>Level</th><th className="num">Lessons</th><th className="num">Test avg.</th><th className="num">Exercises</th><th className="num">Exercise avg.</th></tr></thead>
                  <tbody>
                    {perLevelRows.map((r) => (
                      <tr key={r.level}><td>{r.level}</td><td className="num">{r.done} of {r.total}</td><td className="num"><Score value={r.avg} /></td><td className="num">{r.ex}</td><td className="num"><Score value={r.exAvg} /></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>

        <div className="adm-grid-2">
          <Card title="Activity" note="Newest first. Repeated tests and exercises show their latest result.">
            {events.length === 0 ? <Empty>Nothing recorded yet.</Empty> : (
              <ul className="adm-feed" style={{ maxHeight: 420, overflowY: 'auto' }}>
                {events.slice(0, 100).map((e, i) => (
                  <li key={i}>
                    <div className="adm-feed-main">{e.what}<small>{e.detail}</small></div>
                    {e.score != null && <Score value={e.score} />}
                    <time dateTime={e.at}>{longDay(dayKey(e.at))}</time>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          <Card title="AI tools used" note="Number of calls. Hover for the cost.">
            <BarList empty="No AI tool used." rows={used.map(({ f, t }) => ({ key: f.id, label: f.name, value: t.calls, hint: fmt(t.cost, 'usd') }))} />
          </Card>
        </div>

        {(texts.data?.length ?? 0) > 0 && (
          <Card title="Texts written" note="The student's text, the correction and the tip they received. Latest 20.">
            {(texts.data as Text[]).map((t) => (
              <details key={t.id} className="adm-chart-table">
                <summary>{titles.get(t.assignment_id)?.level_id ?? ''} {titles.get(t.assignment_id)?.title ?? 'Removed exercise'}, {t.ai_score}%, {longDay(dayKey(t.submitted_at))}</summary>
                <div className="adm-text" lang="de">{t.answers?.text || 'No text saved.'}</div>
                {t.ai_feedback?.corrected && <><strong>Corrected</strong><div className="adm-text" lang="de">{t.ai_feedback.corrected}</div></>}
                {(t.ai_feedback?.mistakes?.length ?? 0) > 0 && (
                  <ul className="adm-feed">
                    {t.ai_feedback!.mistakes!.map((m, i) => <li key={i}><div className="adm-feed-main" dir="auto">{m.original} → <b>{m.correction}</b><small>{m.explanation}</small></div></li>)}
                  </ul>
                )}
                {t.ai_feedback?.tip && <p className="adm-card-note" dir="auto">{t.ai_feedback.tip}</p>}
              </details>
            ))}
          </Card>
        )}

        <Card title="Manage account">
          <ManageStudent
            email={s.email} canManage={canManage} admin={s.admin} banned={s.banned} premium={s.premium}
            premiumUntil={(profile.data?.premium_until as string | null) ?? null}
            credits={{ photo: credits.data?.photo_credits ?? 0, cv: credits.data?.cv_enhance_credits ?? 0, motivation: credits.data?.motivation_credits ?? 0 }}
            templates={(unlocks.data ?? []).filter((u) => u.kind === 'template').map((u) => u.key as string)}
          />
        </Card>
      </div>
    </>
  )
}

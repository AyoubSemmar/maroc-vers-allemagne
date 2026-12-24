// What students do in the German course: levels, lessons, exercises, results.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import { Link } from '@/i18n/navigation'
import Chart from '@/components/admin/charts'
import { Card, Empty, PageHead, RangeTabs, Score, Stat } from '@/components/admin/ui'
import { LEVEL_IDS, average, lessonIndex, loadLearning, loadStudents, scoreOf } from '@/lib/admin/students'
import { ago } from '@/lib/admin/dates'
import { fmt } from '@/lib/admin/format'
import { SKILLS, SKILL_LABELS, type Skill } from '@/lib/learn-german/assignmentAI'

export const dynamic = 'force-dynamic'

const MIN_STUDENTS = 3
const marks = (xs: (number | null)[]) => average(xs.filter((x): x is number => x != null))

export default async function ExercisesPage({ searchParams }: { searchParams: Promise<{ level?: string }> }) {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const [q, l, students] = await Promise.all([searchParams, loadLearning(), loadStudents()])
  const level = LEVEL_IDS.includes(q.level ?? '') ? q.level! : LEVEL_IDS[0]

  const { byId, perLevel } = lessonIndex()
  const who = new Map(students.map((s) => [s.id, s]))
  const exercise = new Map(l.assignments.map((a) => [a.id, a]))
  const published = l.assignments.filter((a) => a.is_published)

  // Students who finished each lesson (marked complete, or took its test).
  const finished = new Map<string, Set<string>>()
  const add = (lesson: string, user: string) => {
    let s = finished.get(lesson)
    if (!s) finished.set(lesson, s = new Set())
    s.add(user)
  }
  for (const x of l.scores) add(x.lesson_id, x.user_id)
  for (const x of l.progress) for (const id of x.completed_lessons ?? []) add(id, x.user_id)

  const levelRows = LEVEL_IDS.map((id) => {
    const tests = l.scores.filter((x) => x.level_id === id)
    const subs = l.submissions.filter((x) => exercise.get(x.assignment_id)?.level_id === id)
    const people = new Set([...tests, ...subs].map((x) => x.user_id))
    for (const [lesson, users] of finished) if (byId.get(lesson)?.level === id) for (const u of users) people.add(u)
    return {
      id, lessons: perLevel.get(id) ?? 0, people: people.size, tests: tests.length, testAvg: average(tests.map((x) => x.best_score)),
      exercises: published.filter((a) => a.level_id === id).length, subs: subs.length, subAvg: marks(subs.map(scoreOf)),
    }
  })
  const skillRows = SKILLS.map((skill) => {
    const subs = l.submissions.filter((x) => exercise.get(x.assignment_id)?.skill === skill)
    return { skill, published: published.filter((a) => a.skill === skill).length, subs: subs.length, people: new Set(subs.map((x) => x.user_id)).size, avg: marks(subs.map(scoreOf)) }
  })

  const perExercise = published.map((a) => {
    const subs = l.submissions.filter((x) => x.assignment_id === a.id)
    return { a, n: subs.length, avg: marks(subs.map(scoreOf)) }
  })
  const hardest = perExercise.filter((x) => x.n >= MIN_STUDENTS && x.avg != null).sort((x, y) => x.avg! - y.avg!).slice(0, 8)
  const popular = perExercise.filter((x) => x.n > 0).sort((x, y) => y.n - x.n).slice(0, 8)
  const lessons = [...byId.entries()].filter(([, x]) => x.level === level).sort((x, y) => x[1].order - y[1].order)
  const label = (a: { skill: string }) => SKILL_LABELS[a.skill as Skill] ?? a.skill

  const list = (rows: typeof hardest) => (
    <div className="adm-scroll">
      <table className="adm-table">
        <thead><tr><th>Exercise</th><th className="num">Students</th><th className="num">Average</th></tr></thead>
        <tbody>{rows.map(({ a, n, avg }) => <tr key={a.id}><td>{a.title}<small>{a.level_id}, {label(a)}</small></td><td className="num">{n}</td><td className="num"><Score value={avg} /></td></tr>)}</tbody>
      </table>
    </div>
  )

  return (
    <>
      <PageHead title="Lessons and exercises" sub="How the German course is used, for all time. Each student counts once per lesson or exercise, with their latest result." />
      <div className="adm-stack">
        <div className="adm-stats">
          <Stat label="Students with a test or exercise" value={fmt(new Set([...l.scores, ...l.submissions].map((x) => x.user_id)).size)} />
          <Stat label="Lesson tests taken" value={fmt(l.scores.reduce((s, x) => s + x.attempts, 0))} sub={`${fmt(l.scores.length)} without repeats`} />
          <Stat label="Test average" value={fmt(average(l.scores.map((x) => x.best_score)) ?? 0, 'pct')} sub="Best result per lesson" />
          <Stat label="Exercises handed in" value={fmt(l.submissions.length)} sub={`${published.length} exercises online`} />
          <Stat label="Exercise average" value={fmt(marks(l.submissions.map(scoreOf)) ?? 0, 'pct')} />
        </div>

        <Card title="By level">
          <div className="adm-scroll">
            <table className="adm-table">
              <thead><tr><th>Level</th><th className="num">Students</th><th className="num">Lessons</th><th className="num">Lesson tests</th><th className="num">Test avg.</th><th className="num">Exercises online</th><th className="num">Handed in</th><th className="num">Exercise avg.</th></tr></thead>
              <tbody>{levelRows.map((r) => <tr key={r.id}><td>{r.id}</td><td className="num">{r.people}</td><td className="num">{r.lessons}</td><td className="num">{r.tests}</td><td className="num"><Score value={r.testAvg} /></td><td className="num">{r.exercises}</td><td className="num">{r.subs}</td><td className="num"><Score value={r.subAvg} /></td></tr>)}</tbody>
            </table>
          </div>
        </Card>

        <Card title={`Where students stop in ${level}`} note="Students who finished each lesson, in course order. A sharp drop shows a lesson worth improving.">
          <div style={{ marginBottom: 14 }}>
            <RangeTabs base="/admin-access/exercises" param="level" value={level} options={LEVEL_IDS.map((x) => [x, x])} />
          </div>
          <Chart title={`Students per lesson in ${level}`} series={[{ name: 'Students' }]} empty="Nobody has finished a lesson in this level yet."
            points={lessons.map(([id, x]) => ({ label: String(x.order), full: `Lesson ${x.order}`, values: [finished.get(id)?.size ?? 0] }))} />
        </Card>

        <div className="adm-grid-2">
          <Card title="Hardest exercises" note={`Lowest average, with at least ${MIN_STUDENTS} students.`}>
            {hardest.length ? list(hardest) : <Empty>Not enough results yet.</Empty>}
          </Card>
          <Card title="Most used exercises">{popular.length ? list(popular) : <Empty>No exercise handed in yet.</Empty>}</Card>
        </div>

        <Card title="By skill">
          <div className="adm-scroll">
            <table className="adm-table">
              <thead><tr><th>Skill</th><th className="num">Exercises online</th><th className="num">Handed in</th><th className="num">Students</th><th className="num">Average</th></tr></thead>
              <tbody>{skillRows.map((r) => <tr key={r.skill}><td>{SKILL_LABELS[r.skill]}</td><td className="num">{r.published}</td><td className="num">{r.subs}</td><td className="num">{r.people}</td><td className="num"><Score value={r.avg} /></td></tr>)}</tbody>
            </table>
          </div>
        </Card>

        <Card title="Latest results" note="The last 40 exercises handed in.">
          {l.submissions.length === 0 ? <Empty>No exercise handed in yet.</Empty> : (
            <div className="adm-scroll">
              <table className="adm-table">
                <thead><tr><th>Student</th><th>Exercise</th><th className="num">Result</th><th className="num">When</th></tr></thead>
                <tbody>
                  {l.submissions.slice(0, 40).map((x) => {
                    const a = exercise.get(x.assignment_id), s = who.get(x.user_id)
                    return (
                      <tr key={x.id}>
                        <td>{s ? <Link href={`/admin-access/students/${s.id}`} prefetch={false}>{s.name || s.email}</Link> : 'Deleted account'}</td>
                        <td>{a ? <>{a.title}<small>{a.level_id}, {label(a)}</small></> : 'Removed exercise'}</td>
                        <td className="num"><Score value={scoreOf(x)} /></td>
                        <td className="num" style={{ whiteSpace: 'nowrap' }}>{ago(x.submitted_at)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </>
  )
}

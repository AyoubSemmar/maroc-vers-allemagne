'use client'

import { useMemo, useState } from 'react'
import { Link } from '@/i18n/navigation'
import type { Student } from '@/lib/admin/students'
import { ago, dayKey, longDay } from '@/lib/admin/dates'
import { fmt, toCsv } from '@/lib/admin/format'

const STATES: Record<Student['state'], { label: string; pill: string; help: string }> = {
  learning: { label: 'Learning', pill: 'adm-pill--good', help: 'Did a lesson, exercise or word drill in the last 30 days' },
  active: { label: 'Visiting', pill: 'adm-pill--info', help: 'Signed in or used an AI tool in the last 30 days, without learning' },
  quiet: { label: 'Stopped', pill: 'adm-pill--warn', help: 'Used the course before, nothing for 30 days' },
  never: { label: 'Never started', pill: '', help: 'No lesson or exercise yet, and nothing for 30 days' },
}
const FILTERS = [['all', 'All'], ['learning', 'Learning'], ['active', 'Visiting'], ['quiet', 'Stopped'], ['never', 'Never started']] as const
type Show = (typeof FILTERS)[number][0]

const time = (s: string | null) => (s ? Date.parse(s) : 0)
const SORTS = {
  active: (s: Student) => time(s.lastActive),
  joined: (s: Student) => time(s.joined),
  lessons: (s: Student) => s.lessonsDone,
  exercises: (s: Student) => s.exercises,
  score: (s: Student) => s.exerciseAvg ?? s.lessonAvg ?? -1,
  words: (s: Student) => s.words,
  ai: (s: Student) => s.aiCalls,
}
type Sort = keyof typeof SORTS
const PER_PAGE = 50

function Th({ id, sort, onSort, children }: { id: Sort; sort: Sort; onSort: (s: Sort) => void; children: React.ReactNode }) {
  return (
    <th className="num" aria-sort={sort === id ? 'descending' : undefined}>
      <button type="button" onClick={() => onSort(id)}>{children}{sort === id ? ' ↓' : ''}</button>
    </th>
  )
}

export default function StudentsTable({ students, levels, initialShow, initialSort }: {
  students: Student[]; levels: string[]; initialShow?: string; initialSort?: string
}) {
  const [show, setShow] = useState<Show>(FILTERS.find(([k]) => k === initialShow)?.[0] ?? 'all')
  const [sort, setSort] = useState<Sort>(initialSort && initialSort in SORTS ? (initialSort as Sort) : 'active')
  const [level, setLevel] = useState('')
  const [kind, setKind] = useState('')
  const [q, setQ] = useState('')
  const [page, setPage] = useState(0)

  const matching = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return students.filter((s) =>
      (!needle || s.email.toLowerCase().includes(needle) || s.name.toLowerCase().includes(needle)) &&
      (!level || s.level === level) &&
      (!kind || (kind === 'premium' ? s.premium : kind === 'admin' ? s.admin : s.banned)))
  }, [students, q, level, kind])
  const rows = useMemo(
    () => matching.filter((s) => show === 'all' || s.state === show).sort((a, b) => SORTS[sort](b) - SORTS[sort](a)),
    [matching, show, sort],
  )
  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE))
  const shown = rows.slice(page * PER_PAGE, (page + 1) * PER_PAGE)
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(0) }

  function download() {
    const csv = toCsv([
      ['Name', 'Email', 'State', 'Joined', 'Last active', 'Last learned', 'Level', 'Lessons', 'Lesson average', 'Exercises', 'Exercise average', 'Words learned', 'AI calls', 'AI cost USD'],
      ...rows.map((s) => [s.name, s.email, STATES[s.state].label, dayKey(s.joined), s.lastActive && dayKey(s.lastActive), s.lastLearned && dayKey(s.lastLearned),
        s.level, s.lessonsDone, s.lessonAvg, s.exercises, s.exerciseAvg, s.words, s.aiCalls, Number(s.aiCost.toFixed(4))]),
    ])
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    Object.assign(document.createElement('a'), { href: url, download: `students-${dayKey(Date.now())}.csv` }).click()
    setTimeout(() => URL.revokeObjectURL(url), 5000)
  }

  return (
    <section className="adm-card adm-card--flush">
      <div className="adm-filters">
        <input className="adm-input" type="search" aria-label="Search by name or email" placeholder="Search by name or email" value={q} onChange={(e) => reset(setQ)(e.target.value)} />
        <select className="adm-select" aria-label="Level" value={level} onChange={(e) => reset(setLevel)(e.target.value)}>
          <option value="">All levels</option>
          {levels.map((l) => <option key={l}>{l}</option>)}
        </select>
        <select className="adm-select" aria-label="Account type" value={kind} onChange={(e) => reset(setKind)(e.target.value)}>
          <option value="">All account types</option>
          <option value="premium">Premium</option>
          <option value="admin">Admin</option>
          <option value="banned">Blocked</option>
        </select>
        <button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={download} disabled={rows.length === 0}>Download CSV</button>
      </div>
      <div className="adm-filters">
        <div className="adm-seg" style={{ flexWrap: 'wrap' }}>
          {FILTERS.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={show === k} title={k === 'all' ? undefined : STATES[k].help} onClick={() => reset(setShow)(k)}>
              {label} {k === 'all' ? matching.length : matching.filter((s) => s.state === k).length}
            </button>
          ))}
        </div>
      </div>
      <div className="adm-scroll">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Student</th><th>State</th><th>Level</th>
              <Th sort={sort} onSort={reset(setSort)} id="lessons">Lessons</Th><Th sort={sort} onSort={reset(setSort)} id="exercises">Exercises</Th><Th sort={sort} onSort={reset(setSort)} id="score">Average</Th><Th sort={sort} onSort={reset(setSort)} id="words">Words</Th><Th sort={sort} onSort={reset(setSort)} id="ai">AI calls</Th>
              <Th sort={sort} onSort={reset(setSort)} id="joined">Joined</Th><Th sort={sort} onSort={reset(setSort)} id="active">Last active</Th>
            </tr>
          </thead>
          <tbody>
            {shown.map((s) => (
              <tr key={s.id}>
                <td>
                  <Link href={`/admin-access/students/${s.id}`} prefetch={false}>{s.name || s.email}</Link>
                  {s.name && <small>{s.email}</small>}
                </td>
                <td>
                  <span className={`adm-pill ${STATES[s.state].pill}`} title={STATES[s.state].help}>{STATES[s.state].label}</span>
                  {s.premium && <> <span className="adm-pill">Premium</span></>}
                  {s.admin && <> <span className="adm-pill">Admin</span></>}
                  {s.banned && <> <span className="adm-pill adm-pill--bad">Blocked</span></>}
                </td>
                <td>{s.level ?? '–'}</td>
                <td className="num">{s.lessonsDone || '–'}</td>
                <td className="num">{s.exercises || '–'}</td>
                <td className="num">{(s.exerciseAvg ?? s.lessonAvg) == null ? '–' : `${s.exerciseAvg ?? s.lessonAvg}%`}</td>
                <td className="num">{s.words || '–'}</td>
                <td className="num">{s.aiCalls || '–'}</td>
                <td className="num" style={{ whiteSpace: 'nowrap' }}>{longDay(dayKey(s.joined))}</td>
                <td className="num" style={{ whiteSpace: 'nowrap' }}>{ago(s.lastActive)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="adm-empty" style={{ padding: 20 }}>No student matches these filters.</p>}
      <div className="adm-pager">
        <span>{fmt(rows.length)} {rows.length === 1 ? 'student' : 'students'}{pages > 1 && `, page ${page + 1} of ${pages}`}</span>
        {pages > 1 && (
          <div>
            <button type="button" className="adm-btn adm-btn--ghost adm-btn--small" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
            <button type="button" className="adm-btn adm-btn--ghost adm-btn--small" disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        )}
      </div>
    </section>
  )
}

import 'server-only'
import { cache } from 'react'
import { levels } from '@/lib/german-data'
import { VOCAB_LEARNED_THRESHOLD } from '@/lib/learn-german/vocab'
import { authUsers, readAll } from './db'
import { loadAi } from './ai'
import { DAY_MS, dayKey } from './dates'

export type LessonScore = { user_id: string; level_id: string; lesson_id: string; best_score: number; last_score: number; attempts: number; updated_at: string }
export type Submission = { id: string; assignment_id: string; user_id: string; auto_score: number | null; ai_score: number | null; teacher_score: number | null; submitted_at: string }
export type Assignment = { id: string; skill: string; level_id: string; title: string; is_published: boolean }
export type Progress = { user_id: string; level_id: string; completed_lessons: string[] | null; updated_at: string }
type Vocab = { user_id: string; level_id: string; mastery: number; updated_at: string }
type Profile = { user_id: string; full_name: string | null; is_admin: boolean | null; is_premium: boolean | null; premium_until: string | null }
export type Activity = { user_id: string; day: string; kind: string; count: number }

export const scoreOf = (s: Submission) => s.teacher_score ?? s.ai_score ?? s.auto_score
export const average = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null)

/** Lesson id → level and number, plus lesson count per level. */
export const lessonIndex = cache(() => {
  const byId = new Map<string, { level: string; order: number; title: string }>()
  const perLevel = new Map<string, number>()
  for (const l of levels) {
    perLevel.set(l.id, l.lessons.length)
    for (const x of l.lessons) byId.set(x.id, { level: l.id, order: x.order, title: x.title })
  }
  return { byId, perLevel }
})
export const LEVEL_IDS = levels.map((l) => l.id as string)

/** Everything the site records about learning. Small tables, light columns. */
export const loadLearning = cache(async () => {
  const [scores, submissions, assignments, progress, vocab, activity] = await Promise.all([
    readAll<LessonScore>('lesson_scores', 'user_id,level_id,lesson_id,best_score,last_score,attempts,updated_at', 'updated_at,lesson_id,user_id'),
    readAll<Submission>('assignment_submissions', 'id,assignment_id,user_id,auto_score,ai_score,teacher_score,submitted_at', 'submitted_at,id'),
    readAll<Assignment>('assignments', 'id,skill,level_id,title,is_published', 'created_at,id'),
    readAll<Progress>('user_progress', 'user_id,level_id,completed_lessons,updated_at', 'updated_at,user_id,level_id'),
    readAll<Vocab>('vocab_progress', 'user_id,level_id,mastery,updated_at', 'updated_at,user_id,word_key'),
    readAll<Activity>('student_activity', 'user_id,day,kind,count', 'day,user_id,kind'),
  ])
  return {
    scores: scores.rows, submissions: submissions.rows, assignments: assignments.rows,
    progress: progress.rows, vocab: vocab.rows,
    activity: activity.rows, activityReady: !activity.missing,
  }
})

/**
 * Which students learned on which day. From the activity table once it exists.
 * Before that, only the latest date of each lesson, word or exercise is known,
 * so older days are undercounted.
 */
export const learnersByDay = cache(async () => {
  const l = await loadLearning()
  const map = new Map<string, Set<string>>()
  const add = (day: string, user: string) => {
    let s = map.get(day)
    if (!s) map.set(day, s = new Set())
    s.add(user)
  }
  if (l.activityReady) for (const a of l.activity) add(a.day, a.user_id)
  else {
    for (const x of [...l.scores, ...l.vocab]) add(dayKey(x.updated_at), x.user_id)
    for (const x of l.progress) if (x.completed_lessons?.length) add(dayKey(x.updated_at), x.user_id)
    for (const x of l.submissions) add(dayKey(x.submitted_at), x.user_id)
  }
  return map
})

export type Student = {
  id: string; email: string; name: string
  joined: string; lastSignIn: string | null; lastLearned: string | null; lastActive: string | null
  /** learning: did lessons or exercises in 30 days · active: only visited or used a tool · quiet: used the course before · never: no lesson or exercise yet */
  state: 'learning' | 'active' | 'quiet' | 'never'
  level: string | null
  lessonsDone: number; lessonsTested: number; lessonAvg: number | null
  exercises: number; exerciseAvg: number | null
  words: number
  aiCalls: number; aiCost: number
  premium: boolean; admin: boolean; banned: boolean
}

const later = (a: string | null, b: string | null | undefined) => (!b ? a : !a || Date.parse(b) > Date.parse(a) ? b : a)

export const loadStudents = cache(async (): Promise<Student[]> => {
  const [users, profiles, l, ai] = await Promise.all([
    authUsers(),
    readAll<Profile>('profiles', 'user_id,full_name,is_admin,is_premium,premium_until', 'created_at,user_id'),
    loadLearning(),
    loadAi(),
  ])
  const group = <T extends { user_id: string }>(rows: T[]) => {
    const m = new Map<string, T[]>()
    for (const r of rows) { const a = m.get(r.user_id); if (a) a.push(r); else m.set(r.user_id, [r]) }
    return m
  }
  const profile = new Map(profiles.rows.map((p) => [p.user_id, p]))
  const scores = group(l.scores), subs = group(l.submissions), progress = group(l.progress), vocab = group(l.vocab)
  const aiBy = new Map<string, { calls: number; cost: number; last: string }>()
  for (const c of ai.cells) {
    if (!c.userId || c.feature === 'admin') continue
    const a = aiBy.get(c.userId) ?? { calls: 0, cost: 0, last: c.day }
    a.calls += c.calls; a.cost += c.cost
    if (c.day > a.last) a.last = c.day
    aiBy.set(c.userId, a)
  }

  const now = Date.now()
  return users.map((u): Student => {
    const p = profile.get(u.id)
    const sc = scores.get(u.id) ?? [], sb = subs.get(u.id) ?? []
    const pr = (progress.get(u.id) ?? []).filter((x) => x.completed_lessons?.length), vo = vocab.get(u.id) ?? []
    const a = aiBy.get(u.id)
    let lastLearned: string | null = null
    for (const x of [...sc, ...pr, ...vo]) lastLearned = later(lastLearned, x.updated_at)
    for (const x of sb) lastLearned = later(lastLearned, x.submitted_at)
    const lastActive = later(later(lastLearned, u.last_sign_in_at), a?.last)
    const within = (iso: string | null) => !!iso && now - Date.parse(iso) < 30 * DAY_MS
    const done = new Set([...pr.flatMap((x) => x.completed_lessons ?? []), ...sc.map((x) => x.lesson_id)])
    const latest = [...sc, ...pr].sort((x, y) => Date.parse(y.updated_at) - Date.parse(x.updated_at))[0]
    const marks = sb.map(scoreOf).filter((x): x is number => x != null)
    return {
      id: u.id, email: u.email ?? '', name: p?.full_name || u.user_metadata?.full_name || u.user_metadata?.name || '',
      joined: u.created_at, lastSignIn: u.last_sign_in_at ?? null, lastLearned, lastActive,
      state: within(lastLearned) ? 'learning' : within(lastActive) ? 'active' : lastLearned ? 'quiet' : 'never',
      level: latest?.level_id ?? null,
      lessonsDone: done.size, lessonsTested: sc.length, lessonAvg: average(sc.map((x) => x.best_score)),
      exercises: sb.length, exerciseAvg: average(marks),
      words: vo.filter((x) => x.mastery >= VOCAB_LEARNED_THRESHOLD).length,
      aiCalls: a?.calls ?? 0, aiCost: a?.cost ?? 0,
      premium: !!p?.is_premium && (!p.premium_until || Date.parse(p.premium_until) > now),
      admin: !!p?.is_admin,
      banned: !!u.banned_until && Date.parse(u.banned_until) > now,
    }
  }).sort((x, y) => Date.parse(y.lastActive ?? y.joined) - Date.parse(x.lastActive ?? x.joined))
})

import 'server-only'
import { cache } from 'react'
import { readAll } from './db'
import { dayKey } from './dates'

/** Fixed order: it also fixes each feature's chart colour. The photo enhancer
 *  left the site on 2026-12-24 and stays here so past usage and cost still add up. */
export const AI_FEATURES = [
  { id: 'cv',       name: 'CV builder',          model: 'Claude Sonnet 5',  estimate: 0.028 },
  { id: 'letter',   name: 'Motivation letter',   model: 'Claude Sonnet 5',  estimate: 0.010 },
  { id: 'photo',    name: 'Photo enhancer (removed)', model: 'Nano Banana',      estimate: 0.039 },
  { id: 'reading',  name: 'Reading exercise',    model: 'Claude Haiku 4.5', estimate: 0.007 },
  { id: 'writing',  name: 'Writing correction',  model: 'Claude Haiku 4.5', estimate: 0.005 },
  { id: 'homework', name: 'Lesson writing task', model: 'Claude Haiku 4.5', estimate: 0.005 },
  { id: 'admin',    name: 'Admin tools',         model: 'Several',          estimate: 0 },
] as const
export type FeatureId = (typeof AI_FEATURES)[number]['id']
export const featureName = (id: string) => AI_FEATURES.find((f) => f.id === groupOf(id))?.name ?? id
const groupOf = (feature: string): FeatureId => (feature.startsWith('admin') ? 'admin' : feature as FeatureId)

export type AiCall = {
  id: number; created_at: string; user_id: string | null; feature: string; model: string
  input_tokens: number; output_tokens: number; cost_usd: number; ok: boolean; error: string | null; duration_ms: number | null
}
/** One feature, one student, one day. */
export type AiCell = {
  day: string; feature: FeatureId; userId: string | null
  calls: number; failed: number; cost: number
  /** calls known only from the old daily counters, priced with an estimate */
  estimated: number
}

type Counter = { user_id: string; day: string; count: number }

const COUNTERS: [FeatureId, string][] = [
  ['cv', 'cv_enhance_usage'], ['letter', 'motivation_usage'], ['photo', 'photo_enhance_usage'],
  ['reading', 'reading_exercise_usage'], ['writing', 'writing_exercise_usage'],
]

/**
 * All AI use, from two sources: the detailed log (exact cost) and the older
 * daily counters (number of calls only). For each feature, student and day the
 * log wins; calls the log does not know are added with an estimated cost.
 */
export const loadAi = cache(async () => {
  const [log, homework, ...counters] = await Promise.all([
    readAll<AiCall>('ai_usage_log', 'id,created_at,user_id,feature,model,input_tokens,output_tokens,cost_usd,ok,error,duration_ms', 'id'),
    readAll<{ user_id: string; submitted_at: string; ai_score: number | null }>('assignment_submissions', 'user_id,submitted_at,ai_score', 'submitted_at,id'),
    ...COUNTERS.map(([, table]) => readAll<Counter>(table, 'user_id,day,count', 'day,user_id')),
  ])

  const cells = new Map<string, AiCell>()
  const cell = (day: string, feature: FeatureId, userId: string | null) => {
    const key = `${day}|${feature}|${userId ?? ''}`
    let c = cells.get(key)
    if (!c) cells.set(key, c = { day, feature, userId, calls: 0, failed: 0, cost: 0, estimated: 0 })
    return c
  }
  const calls = log.rows.map((r) => ({ ...r, cost_usd: Number(r.cost_usd) }))
  for (const r of calls) {
    const c = cell(dayKey(r.created_at), groupOf(r.feature), r.user_id)
    c.calls++
    c.cost += r.cost_usd
    if (!r.ok) c.failed++
  }

  const known = new Map<string, Counter & { feature: FeatureId }>()
  COUNTERS.forEach(([feature], i) => {
    for (const r of counters[i].rows) known.set(`${feature}|${r.user_id}|${r.day}`, { ...r, feature })
  })
  for (const r of homework.rows) {
    if (r.ai_score == null) continue
    const day = dayKey(r.submitted_at)
    const key = `homework|${r.user_id}|${day}`
    const k = known.get(key)
    if (k) k.count++
    else known.set(key, { user_id: r.user_id, day, count: 1, feature: 'homework' })
  }
  for (const k of known.values()) {
    if (k.count <= 0) continue
    const c = cell(k.day, k.feature, k.user_id)
    const extra = Math.max(0, k.count - (c.calls - c.failed))
    c.calls += extra
    c.estimated += extra
    c.cost += extra * AI_FEATURES.find((f) => f.id === k.feature)!.estimate
  }
  return { cells: [...cells.values()], calls, logReady: !log.missing, logSince: calls.at(-1)?.created_at ?? null }
})

export const sumAi = (cells: AiCell[]) => cells.reduce(
  (a, c) => ({ calls: a.calls + c.calls, failed: a.failed + c.failed, cost: a.cost + c.cost, estimated: a.estimated + c.estimated }),
  { calls: 0, failed: 0, cost: 0, estimated: 0 },
)

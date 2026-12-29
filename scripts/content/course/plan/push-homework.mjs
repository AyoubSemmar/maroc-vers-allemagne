// Puts the homework files of a level into `assignments` and unpublishes the old rows.
//   node scripts/content/course/plan/push-homework.mjs A1            only shows what would happen
//   node scripts/content/course/plan/push-homework.mjs A1 --apply    writes (only together with the release)
//   node scripts/content/course/plan/push-homework.mjs A1 --undo     publishes the old rows again, hides the new ones
import fs from 'node:fs'
import { createHash } from 'node:crypto'

const LEVEL = process.argv[2]
const mode = process.argv[3] ?? ''
const LOCS = ['ar', 'en', 'fr', 'de', 'es', 'tr', 'fa', 'pt', 'ru', 'hi', 'ur', 'zh', 'uk', 'sq', 'id']
const SKILLS = { hoeren: 'Hören', lesen: 'Lesen', schreiben: 'Schreiben' }
const DIR = `scripts/content/course/homework/${LEVEL}/`
const json = (p) => JSON.parse(fs.readFileSync(p, 'utf8'))
const env = Object.fromEntries(
  fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]),
)
const api = async (path, init = {}) => {
  const r = await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      'content-type': 'application/json',
      prefer: 'return=minimal,resolution=merge-duplicates',
      ...init.headers,
    },
  })
  if (!r.ok) throw new Error(`${r.status} ${await r.text()}`)
  return r.status === 204 || r.status === 201 ? null : r.json()
}
// The same lesson and skill always get the same id, so a second run updates instead of adding.
const uuid = (key) => {
  const h = createHash('sha256').update(`gogermany-homework-2027:${key}`).digest('hex')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`
}
const DE = { hoeren: 'Hören Sie den Text und beantworten Sie die Fragen.', lesen: 'Lesen Sie den Text und beantworten Sie die Fragen.' }

const ids = json('lib/german-data/deep/order.json')[LEVEL].ids
const rows = []
const missing = []
ids.forEach((id, i) => {
  const base = json(`${DIR}${id}.json`)
  const loc = Object.fromEntries(LOCS.flatMap((l) => {
    const p = `${DIR}${id}.${l}.json`
    if (!fs.existsSync(p)) { missing.push(`${id}.${l}`); return [] }
    return [[l, json(p)]]
  }))
  const title = json(`lib/german-data/deep/${id}.json`).titleDe
  if (!title) throw new Error(`${id}: no titleDe`)
  for (const skill of Object.keys(SKILLS)) {
    const s = base[skill]
    const t = Object.entries(loc).map(([l, v]) => [l, v[skill]])
    const questions = (s.questions ?? []).map((q, n) => ({ q: loc.en[skill].q[n], options: q.options }))
    rows.push({
      id: uuid(`${id}-${skill}`), skill, level_id: LEVEL, title: `Devoir ${i + 1} — ${SKILLS[skill]} · ${title}`,
      instructions: s.instructions ?? DE[skill], max_points: 100, is_published: true,
      content: skill === 'schreiben'
        ? { lessonId: id, lessonOrder: i + 1, lessonTitle: title, minWords: s.minWords, maxWords: s.maxWords }
        : { text: s.text, lessonId: id, lessonOrder: i + 1, lessonTitle: title, questions },
      answer_key: skill === 'schreiben' ? {} : { correct: s.questions.map((q) => q.answer), explanations: loc.en[skill].why },
      content_i18n: Object.fromEntries(t.map(([l, v]) => [l, skill === 'schreiben' ? { instructions: v.instructions } : { instructions: v.instructions, questions: v.q.map((q) => ({ q })) }])),
      answer_key_i18n: skill === 'schreiben' ? {} : Object.fromEntries(t.map(([l, v]) => [l, { explanations: v.why }])),
    })
  }
})
const mine = new Set(rows.map((r) => r.id))
const existing = await api(`assignments?select=id,title,is_published&level_id=eq.${LEVEL}&limit=1000`)
const old = existing.filter((r) => !mine.has(r.id) && r.is_published)
const list = (a) => `id=in.(${a.map((r) => r.id).join(',')})`
const undoFile = `${DIR}state.json`
console.log(`${LEVEL}: ${rows.length} new rows, ${existing.length - existing.filter((r) => !mine.has(r.id)).length} of them already there, ${old.length} old rows published, ${missing.length} translations missing`, missing.slice(0, 5).join(' '))
if (mode === '--apply') {
  if (missing.length) throw new Error('translations missing')
  if (old.length) fs.writeFileSync(undoFile, JSON.stringify(old, null, 1))
  for (let i = 0; i < rows.length; i += 6) await api('assignments', { method: 'POST', body: JSON.stringify(rows.slice(i, i + 6)) })
  if (old.length) await api(`assignments?${list(old)}`, { method: 'PATCH', body: JSON.stringify({ is_published: false }) })
  console.log('written, old rows hidden')
} else if (mode === '--undo') {
  await api(`assignments?${list(json(undoFile))}`, { method: 'PATCH', body: JSON.stringify({ is_published: true }) })
  await api(`assignments?${list(rows)}`, { method: 'PATCH', body: JSON.stringify({ is_published: false }) })
  console.log('old rows back, new rows hidden')
}

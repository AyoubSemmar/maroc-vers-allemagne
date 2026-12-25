// node scripts/content/course/add-homework.cjs <backup.json> [--live]
// Ukrainian, Albanian and Indonesian homework texts, two new listening tasks, three shorter texts, one untranslated explanation list.
const fs = require('fs'), LIVE = process.argv.includes('--live'), P = 'scripts/content/course/packs/'
const env = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter((l) => l.includes('=')).map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')] }))
const sb = require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8')), eq = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const tasks = J(P + 'homework.in.json'), HW = Object.fromEntries(['uk', 'sq', 'id'].map((l) => [l, J(`${P}${l}-homework.out.json`)]))
const CUT = {
  '9fda7936-8591-4b22-8a9e-20b034ab75e5': ['Ich bin hungrig und durstig — aber zuerst lerne ich!', 'Er kommt heute Abend nach Hause und wir essen zusammen.'],
  '635dfb6f-228d-4838-84c7-a878fe198fc5': ['Ich mache mir wirklich Sorgen, weil die Tasche vielleicht weg ist.', 'Er denkt, dass jemand die Tasche gefunden hat.', /Im Büro gibt es eine Liste[^.]*Sachen\./],
  '4cee321a-9465-450e-80d0-aeef4f870c2b': ['Ach ja, ich habe auch ein neues Buch gekauft. Es gehört mir, aber Tim möchte es auch lesen.'],
}
const EN_X = { 'de6919af-403b-4589-aeeb-85ed9a5a331b': [
  'Dr. Soltau explains that the most common mistake is trying to give too much information at once.',
  'Jonas gives the exact number: he had prepared twenty-three slides for his first presentation.',
  'His supervisor advised him to use ten to twelve slides at most.',
  'Jonas admits that at first he became defensive at once when somebody disagreed.',
  'Dr. Soltau advises students to think of possible objections beforehand and to prepare short answers.',
  'Jonas recommends pausing briefly before you answer, because this looks confident to the audience.'] }
;(async () => {
  const backup = []; let n = 0
  for (const t of tasks) {
    const { data: r, error } = await sb.from('assignments').select('id,title,content,content_i18n,answer_key_i18n').eq('id', t.id).single()
    if (error) throw error
    const o = structuredClone(r), en = r.content_i18n.en
    if (!eq((en.questions || []).map((x) => x.q), t.q)) { console.log('questions changed since export:', r.title); continue }
    for (const l of ['uk', 'sq', 'id']) {
      const x = HW[l][t.id]
      if (!x || x.q.length !== t.q.length || x.x.length !== t.x.length) { console.log('missing', l, r.title); continue }
      r.content_i18n[l] = { ...en, questions: en.questions.map((q, i) => ({ ...q, q: x.q[i] })) }
      r.answer_key_i18n[l] = { ...r.answer_key_i18n.en, explanations: x.x }
    }
    if (EN_X[t.id]) r.answer_key_i18n.en = { ...r.answer_key_i18n.en, explanations: EN_X[t.id] }
    for (const a of Object.values(r.answer_key_i18n)) if (Array.isArray(a?.explanations)) a.explanations = a.explanations.map((e) => (typeof e === 'string' ? e.replace(/\s*[—–-]\s*option B\.?$/i, '.').replace('Vorbereitung is der', 'Vorbereitung ist der') : e))
    for (const c of CUT[t.id] || []) { const b = r.content.text; r.content.text = b.replace(c, '').replace(/ {2,}/g, ' ').replace(/ +\n/g, '\n').replace(/\n /g, '\n').trim(); if (b === r.content.text) console.log('NOT FOUND', r.title, String(c)) }
    const patch = {}; for (const k of ['content', 'content_i18n', 'answer_key_i18n']) if (!eq(r[k], o[k])) patch[k] = r[k]
    if (!Object.keys(patch).length) continue
    n++; backup.push(o)
    if (CUT[t.id]) console.log(r.title, '\n', r.content.text)
    if (LIVE) { fs.writeFileSync(process.argv[2], JSON.stringify(backup)); const { error: e } = await sb.from('assignments').update(patch).eq('id', t.id); if (e) throw e }
  }
  console.log(tasks.length, 'read', n, 'changed')
  // Two new listening tasks
  const W = J(P + 'words.in.json'), NEW = J('scripts/content/course/new-homework.json')
  const { data: s } = await sb.from('assignments').select('*').eq('level_id', 'A1').eq('skill', 'hoeren').is('group_id', null).limit(1).single()
  console.log('model row', JSON.stringify({ ...s, content: { ...s.content, text: '…' }, content_i18n: Object.keys(s.content_i18n), answer_key_i18n: Object.keys(s.answer_key_i18n) }).slice(0, 1200))
  const { data: sib } = await sb.from('assignments').select('content->>lessonId, content->>lessonOrder, content->>lessonTitle').in('content->>lessonId', Object.keys(NEW))
  console.log(sib)
  for (const [lesson, h] of Object.entries(NEW)) {
    const { count } = await sb.from('assignments').select('id', { count: 'exact', head: true }).eq('title', h.title)
    if (count) { console.log('exists', h.title); continue }
    const at = (l, i, k) => { const w = W.find((z) => z.where === `hw ${lesson} ${i} ${k}`); return l === 'en' ? w.en : J(`${P}${l}-words.out.json`)[w.n] }
    const info = LESSON[lesson], ov = {}, ak = {}
    for (const l of ['ar', 'en', 'de', 'es', 'tr', 'fa', 'pt', 'ru', 'hi', 'ur', 'zh', 'uk', 'sq', 'id']) {
      ov[l] = { ...(s.content_i18n[l]?.instructions ? { instructions: s.content_i18n[l].instructions } : {}), questions: h.q.map((_, i) => ({ q: at(l, i, 'q') })) }
      ak[l] = { explanations: h.q.map((_, i) => at(l, i, 'x')) }
    }
    const row = { group_id: null, skill: 'hoeren', level_id: 'A1', title: h.title, instructions: s.instructions, due_at: null, is_published: true,
      content: { text: h.text, ...info, lessonId: lesson, questions: h.q.map((q, i) => ({ q: at('fr', i, 'q'), options: q[1] })) },
      answer_key: { ...s.answer_key, correct: h.correct, explanations: h.q.map((_, i) => at('fr', i, 'x')) }, content_i18n: ov, answer_key_i18n: ak }
    console.log(JSON.stringify(row).slice(0, 900))
    if (LIVE) { const { error: e } = await sb.from('assignments').insert(row); if (e) throw e }
  }
})()
const LESSON = { 'a1-00': { lessonOrder: 0, lessonTitle: 'Das Alphabet & Aussprache' }, 'a1-18': { lessonOrder: 0, lessonTitle: 'Begrüßungen und Höflichkeit' } }

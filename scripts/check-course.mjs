// node --no-warnings scripts/check-course.mjs [-v] : can every exercise be answered correctly, in every language?
import fs from 'node:fs'
const V = process.argv.includes('-v'), D = 'lib/german-data/'
const { norm, isRight } = await import('../lib/learn-german/checkAnswer.ts')
const LOC = 'ar en fr de es tr fa pt ru hi ur zh uk sq id'.split(' '), bad = {}, add = (k, id, l, x = '') => ((bad[k] ??= {})[id] ??= []).push(l + (x ? ` ${x}` : ''))
const extra = JSON.parse(fs.readFileSync(D + 'extra-lessons.json')); let n = 0
const ARAB = /[\u0600-\u06FF]/, dash = s => s.normalize('NFC')
for (const lv of ['a1', 'a2', 'b1', 'b2', 'c1']) {
  const mod = await import(`../${D}${lv}.ts`), level = Object.values(mod).find(x => x?.lessons)
  for (const l of LOC) {
    const ov = l === 'ar' ? null : JSON.parse(fs.readFileSync(`${D}translations/${lv}.${l}.json`)).lessons
    for (const base of [...level.lessons, ...extra.filter(e => e.level === lv.toUpperCase()).map(e => e.lesson)]) {
      const les = ov?.[base.id] ?? base, qs = (les.exercise ?? base.exercise)?.questions ?? []
      if (l !== 'ar' && !ov?.[base.id]?.exercise) add('not translated', base.id, l)
      const ids = new Set()
      for (const q of qs) {
        n++; if (ids.has(q.id)) add('id twice', q.id, l); ids.add(q.id)
        if (q.type === 'multiple-choice') {
          const hit = (q.options ?? []).filter(o => isRight(o, q)).length
          if (!hit) add('key not among options', q.id, l, `[${q.answer}] ${JSON.stringify(q.options)}`); if (hit > 1) add('two options right', q.id, l)
          if (hit && !(q.options.includes(q.answer))) add('key spelled differently', q.id, l)
          if (new Set((q.options ?? []).map(norm)).size < (q.options ?? []).length) add('same option twice', q.id, l)
        }
        if (q.type === 'drag-drop') {
          const w = s => norm(s).split(' ').filter(Boolean).sort().join(' ')
          if (w((q.words ?? []).join(' ')) !== w(q.answer)) add('tiles do not give the key', q.id, l, `[${q.answer}] ${JSON.stringify(q.words)}`)
        }
        if (q.type === 'fill-blank') {
          const gaps = (q.question.match(/_{2,}|\.{4,}|…/g) ?? []).length
          if (gaps > 1 || /[,;…]|\.\.\./.test(q.answer)) add('several gaps or special key', q.id, l, `${gaps} gaps [${q.answer}]`)
        }
        if (q.type === 'matching') { const r = (q.pairs ?? []).map(p => norm(p.right)), a = (q.pairs ?? []).map(p => norm(p.left)); if (new Set(r).size < r.length || new Set(a).size < a.length) add('pairs not unique', q.id, l) }
        const txt = JSON.stringify([q.question, q.options, q.hint, q.pairs])
        if (!['ar', 'fa', 'ur'].includes(l) && ARAB.test(txt)) add('Arabic text left', q.id, l)
        if (l !== 'en' && l !== 'de' && /\b(the|correct|choose|sentence|translation|which)\b/i.test(q.question.replace(/["“«„(].*?["”»“)]/g, ''))) add('English question', q.id, l, q.question.slice(0, 60))
      }
    }
  }
}
for (const [k, o] of Object.entries(bad)) { console.log(`\n## ${k}: ${Object.keys(o).length} exercises`); for (const [id, ls] of Object.entries(o).slice(0, V ? 999 : 12)) console.log('  ', id, ls.map(x => x.slice(0, 2)).join(' '), '|', ls[0].slice(3, 210)) }
console.log(`\n${n} exercises looked at`)

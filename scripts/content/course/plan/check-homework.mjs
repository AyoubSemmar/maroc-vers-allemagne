// node scripts/content/course/plan/check-homework.mjs A1 [ids] [--loc=xx]
import fs from 'node:fs'
const args = process.argv.slice(2), loc = args.find((a) => a.startsWith('--loc='))?.slice(6) ?? 'en'
const [level, ...only] = args.filter((a) => !a.startsWith('--')), dir = `scripts/content/course/homework/${level}/`
const ids = only.length ? only : JSON.parse(fs.readFileSync('lib/german-data/deep/order.json', 'utf8'))[level].ids
let bad = 0, spread = [0, 0, 0]
for (const id of ids) {
  const err = (m) => { bad++; console.log(id, m) }
  let b, t
  try { b = JSON.parse(fs.readFileSync(`${dir}${id}.json`, 'utf8')); t = JSON.parse(fs.readFileSync(`${dir}${id}.${loc}.json`, 'utf8')) } catch (e) { err(e.message.slice(0, 90)); continue }
  for (const k of ['hoeren', 'lesen']) {
    const x = b[k], y = t[k]
    if (!x?.text || !y?.instructions) { err(`${k}: text or instructions missing`); continue }
    if (x.questions.length < 4 || y.q.length !== x.questions.length || y.why.length !== x.questions.length) err(`${k}: number of questions ${x.questions.length}/${y.q.length}/${y.why.length}`)
    x.questions.forEach((q, i) => {
      if (q.options.length !== 3 || new Set(q.options).size !== 3 || !(q.answer in q.options)) err(`${k} ${i + 1}: options`)
      spread[q.answer]++
      const l = q.options.map((o) => o.length)
      if (l[q.answer] > 1.6 * Math.max(...l.filter((_, j) => j !== q.answer)) && l[q.answer] > 15) err(`${k} ${i + 1}: the right answer is much longer`)
    })
    if (x.questions.every((q) => q.answer === x.questions[0].answer)) err(`${k}: always the same answer`)
    if ([...y.q, ...y.why].some((s) => !s.trim())) err(`${k}: empty text`)
    const w = x.text.split(/\s+/).length
    if (w < 15 || w > 260) err(`${k}: ${w} words`)
    if (k === 'hoeren' && /\d/.test(x.text)) err('hoeren: digits in the spoken text')
  }
  if (!b.schreiben?.instructions || !t.schreiben?.instructions || !(b.schreiben.minWords < b.schreiben.maxWords)) err('schreiben incomplete')
  if (/\p{Extended_Pictographic}/u.test(JSON.stringify([b, t]))) err('emoji')
}
console.log(`${ids.length} lessons, ${bad} errors, right answers per place ${spread}`)

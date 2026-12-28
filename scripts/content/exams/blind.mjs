// node scripts/content/exams/blind.mjs strip <id>  -> scripts/content/exams/blind-<id>.json without the key
// node scripts/content/exams/blind.mjs compare <id> -> compares solved-<id>.json {"1":"f", "6":"0"} with the key
import fs from 'node:fs'
const [mode, id] = process.argv.slice(2), exam = JSON.parse(fs.readFileSync(`lib/exams/${id}.json`, 'utf8')), dir = 'scripts/content/exams/'
if (mode === 'strip') {
  const parts = exam.parts.filter((p) => !['write', 'speak'].includes(p.kind)).map((p) => { const q = structuredClone(p); delete q.answers; q.items?.forEach((i) => { delete i.answer; delete i.why }); q.fields?.forEach((f) => { delete f.answers; delete f.why }); return q })
  fs.writeFileSync(`${dir}blind-${id}.json`, JSON.stringify(parts, null, 1))
} else {
  const solved = JSON.parse(fs.readFileSync(`${dir}solved-${id}.json`, 'utf8')); let bad = 0, n = 0
  for (const p of exam.parts) for (const [k, right] of p.answers ? Object.entries(p.answers).map(([a, b]) => [a, b.k]) : (p.items ?? []).map((i) => [i.n, String(i.answer)]).concat((p.fields ?? []).filter((f) => f.n).map((f) => [f.n, f.answers]))) { n++; if (Array.isArray(right) ? !right.includes(String(solved[k]).trim()) : String(solved[k]) !== right) { bad++; console.log(p.title, k, 'key', right, 'solver', solved[k]) } }
  console.log(n, 'tasks', bad, 'different')
}

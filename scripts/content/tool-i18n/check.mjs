// Are the tool translations complete? node scripts/content/tool-i18n/check.mjs
// Lists English texts without a translation, leftovers of old texts, lost
// {placeholders}, and numbers that differ from the English text.
import { readFileSync, readdirSync } from 'node:fs'
import { out, onlyEn, problems } from './extract.mjs'

let bad = problems.length
problems.forEach((p) => console.log('not plain text:', p))
const digits = (s) => (s.replace(/, |، /g, '; ').match(/\d[\d.,\u00a0\u202f ]*/g) || []).map((n) => n.replace(/\D/g, '')).filter((n) => n.length > 1).sort().join(' ')
for (const f of readdirSync('lib/tool-i18n')) {
  const book = JSON.parse(readFileSync(`lib/tool-i18n/${f}`, 'utf8'))
  for (const [tool, list] of Object.entries(/^(fr|ar)/.test(f) ? onlyEn : out)) {
    // These languages only have some of the tools, mainly for people who already live in Germany.
    if (/^(de|pt|uk|ur|sq|id|hi|zh)\./.test(f) && !book[tool]) continue
    if (!book[tool]) { console.log(`${f} ${tool}: not translated (${list.length} texts)`); bad++; continue }
    for (const s of list) {
      const t = book[tool][s]
      if (!t) { console.log(`${f} ${tool}: MISSING ${s.slice(0, 80)}`); bad++; continue }
      const marks = (x) => (x.match(/\{\w+\}/g) || []).sort().join()
      if (marks(s) !== marks(t)) { console.log(`${f} ${tool}: PLACEHOLDER ${s.slice(0, 80)}`); bad++ }
      if (digits(s) !== digits(t)) { console.log(`${f} ${tool}: NUMBERS ${digits(s)} | ${digits(t)} | ${s.slice(0, 60)}`); bad++ }
    }
    for (const s of Object.keys(book[tool])) if (!list.includes(s)) { console.log(`${f} ${tool}: OLD ${s.slice(0, 80)}`); bad++ }
  }
}
console.log(bad ? `${bad} to look at` : 'all complete')
process.exit(bad ? 1 : 0)

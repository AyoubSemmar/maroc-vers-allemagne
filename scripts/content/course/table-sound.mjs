// node scripts/content/course/table-sound.mjs : what the sound button of each grammar table row says.
// A cell is German when it is the same in English, French, Turkish and Russian. Run again after changing tables.
import fs from 'node:fs'
const out = {}
let n = 0
const clean = (s) => s.replace(/\*\*/g, '').replace(/\([^)]*\)/g, '').replace(/[→←↔=📌]+/g, ',').replace(/_{2,}/g, '').replace(/\s+/g, ' ').trim()
for (const lv of ['a1', 'a2', 'b1', 'b2', 'c1']) {
  const [en, ...rest] = ['en', 'fr', 'tr', 'ru'].map((l) => JSON.parse(fs.readFileSync(`lib/german-data/translations/${lv}.${l}.json`, 'utf8')).lessons)
  for (const [id, l] of Object.entries(en)) {
    const tables = (l.grammar.tables ?? []).map((t, ti) => t.rows.map((r, ri) => {
      const cells = r.cells.map((c, ci) => {
        const g = clean(c)
        if (!rest.every((o) => clean(o[id]?.grammar?.tables?.[ti]?.rows?.[ri]?.cells?.[ci] ?? '') === g)) return null
        const letter = /^([A-Z]) [a-z]$/.exec(g)
        if (letter) return letter[1]
        // Endings (-en), single letters and names of grammar terms say nothing on their own.
        if (!/[A-Za-zÄÖÜäöüß]{2}/.test(g) || /^[-+]/.test(g) || /^(Nominativ|Akkusativ|Dativ|Genitiv|Singular|Plural|Maskulin|Feminin|Neutrum|Position \d|sch|ch|ei|ie|eu \/ äu|st \/ sp|A1|A2|B1|B2|C1)$/i.test(g)) return null
        return g
      }).filter(Boolean)
      if (!cells.some((c) => c.length > 1)) return null
      n++
      return cells.join(', ')
    }))
    if (tables.some((t) => t.some(Boolean))) out[id] = tables
  }
}
fs.writeFileSync('lib/german-data/table-sound.json', JSON.stringify(out))
console.log(Object.keys(out).length, 'lessons', n, 'rows', fs.statSync('lib/german-data/table-sound.json').size, 'bytes')
for (const id of ['a1-00', 'a1-01', 'a2-04', 'b1-04', 'c1-09']) console.log(id, JSON.stringify(out[id])?.slice(0, 420))

// node scripts/content/salary-links.cjs [--write]
// Salary articles link to the salaries of the same field first: 5 of the 8 "Read also" places, shared out evenly.
// lib/relatedArticles.json keeps every other neighbour it had, after those five.
const fs = require('fs'), F = 'lib/relatedArticles.json', SHOWN = 8
const FIELDS = {
  health: [261, 264, 265, 267, 269, 271, 273, 275, 277, 280, 282, 284, 464, 465, 466, 467, 468, 469, 470, 471, 472],
  office: [286, 288, 290, 292, 294, 297, 299, 309, 444, 445, 446, 447, 448, 449, 450, 451, 452, 453, 473, 474, 478, 301, 303, 305],
  trades: [308, 311, 313, 315, 320, 322, 323, 345, 460, 461, 462, 463],
  service: [325, 327, 330, 332, 334, 336, 338, 340, 342, 454, 455, 456, 457, 458, 459, 475, 476, 477],
}
const rel = JSON.parse(fs.readFileSync(F, 'utf8')), before = JSON.parse(JSON.stringify(rel))
const inbound = (r) => { const n = {}; for (const k in r) n[k] ??= 0; for (const k in r) for (const x of r[k].slice(0, SHOWN)) n[x] = (n[x] || 0) + 1; return n }
for (const ids of Object.values(FIELDS)) {
  const live = ids.filter((i) => rel[i]), got = Object.fromEntries(live.map((i) => [i, 0]))
  for (const id of live) {
    // Fewest links so far first; among equals, the ones that were already neighbours.
    const near = (x) => { const i = before[id].indexOf(x); return i < 0 ? 99 : i }
    const pick = live.filter((x) => x !== id).sort((a, b) => got[a] - got[b] || near(a) - near(b)).slice(0, 5)
    pick.forEach((x) => got[x]++)
    rel[id] = [...pick, ...before[id].filter((x) => !pick.includes(x))]
  }
}
// Nobody may lose their last links: give an article that dropped below 3 its old place back.
const all = new Set(Object.values(FIELDS).flat())
for (let round = 0; round < 5; round++) {
  const n = inbound(rel), old = inbound(before)
  for (const x of Object.keys(n).map(Number)) if (n[x] < Math.min(3, old[x])) {
    const k = Object.keys(rel).find((k) => all.has(+k) && before[k].slice(0, SHOWN).includes(x) && !rel[k].slice(0, SHOWN).includes(x))
    if (k) { const l = rel[k].filter((y) => y !== x); l.splice(5, 0, x); rel[k] = l; n[x]++ }
  }
}
const a = inbound(before), b = inbound(rel), S = [...all].filter((i) => rel[i])
console.log('salary articles', S.length, '| fewest links before', Math.min(...S.map((i) => a[i])), 'after', Math.min(...S.map((i) => b[i])))
console.log('all articles: under 3 links before', Object.keys(rel).filter((i) => a[i] < 3).length, 'after', Object.keys(rel).filter((i) => b[i] < 3).length)
console.log('missing ids', [...all].filter((i) => !rel[i]).join(' ') || 'none')
if (process.argv.includes('--write')) fs.writeFileSync(F, JSON.stringify(rel))

// Checks out-<lang>.json against the English texts and merges it into lib/tool-i18n/<lang>.json.
//   node scripts/content/calc/merge.mjs de fr ...
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
const { out } = await import('../tool-i18n/extract.mjs')
const read = (f) => JSON.parse(readFileSync(f, 'utf8'))
const len = (s) => [...s].length
for (const l of process.argv.slice(2)) {
  const add = read(`scripts/content/calc/out-${l}.json`), todo = read(`scripts/content/calc/todo-${l}.json`), names = read(`scripts/content/calc/names-${l}.json`)
  const file = `lib/tool-i18n/${l}.json`, raw = existsSync(file) ? readFileSync(file, 'utf8') : '{}', book = JSON.parse(raw)
  const say = (...a) => console.log(l, ...a)
  for (const [tool, list] of Object.entries(todo)) {
    const own = add[tool] ?? {}
    const miss = list.filter((s) => !own[s])
    if (miss.length) say(tool, 'MISSING', miss.length, miss[0].slice(0, 60))
    if (!/grade|netto|residence|shared|hub/.test(tool)) {
      const [a, b] = list.filter((s) => own[s]), max = l === 'zh' ? [32, 80] : [62, 158]
      if (own[a] && len(own[a]) > max[0]) say(tool, 'TITLE', len(own[a]), own[a])
      if (own[b] && len(own[b]) > max[1]) say(tool, 'DESCRIPTION', len(own[b]))
    }
    book[tool] = { ...book[tool], ...Object.fromEntries(list.filter((s) => own[s]).map((s) => [s, own[s].trim()])) }
    // Texts that no longer exist in English.
    for (const s of Object.keys(book[tool])) if (!(out[tool] ?? []).includes(s)) delete book[tool][s]
  }
  for (const [k, v] of Object.entries(names)) if (!v.name || !v.desc || len(v.name) > 42 || len(v.desc) > 95) say('NAME', k, len(v.name ?? ''), len(v.desc ?? ''))
  writeFileSync(file, JSON.stringify(book, null, raw.match(/^\{\n( +)"/)?.[1].length ?? 1) + (raw.endsWith('\n') ? '\n' : ''))
  say('merged', Object.keys(add).length, 'tools')
}

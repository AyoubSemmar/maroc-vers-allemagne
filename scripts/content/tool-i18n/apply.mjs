// Turns a translator's file ({ tool: [texts in the order of extract.mjs] })
// into lib/tool-i18n/<locale>.json.
//   node scripts/content/tool-i18n/apply.mjs <english.json> <translated.json> <locale>
import { readFileSync, writeFileSync } from 'node:fs'
const [enFile, trFile, locale] = process.argv.slice(2)
const en = JSON.parse(readFileSync(enFile, 'utf8')), tr = JSON.parse(readFileSync(trFile, 'utf8')), book = {}
for (const [tool, list] of Object.entries(en)) {
  if (tr[tool]?.length !== list.length) throw new Error(`${tool}: ${tr[tool]?.length} of ${list.length} texts`)
  book[tool] = Object.fromEntries(list.map((s, i) => [s, tr[tool][i].trim()]))
}
writeFileSync(`lib/tool-i18n/${locale}.json`, JSON.stringify(book, null, 1) + '\n')
console.log(`${locale}: ${Object.values(book).reduce((n, b) => n + Object.keys(b).length, 0)} texts`)

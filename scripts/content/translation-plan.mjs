/* Which locale files are still missing in a batch? (resume helper)
 * Usage: GEN_DIR=scripts/out/map/b2 node scripts/content/translation-plan.mjs
 * Prints, per locale, the slugs whose en.json exists but <locale>.json does not.
 */
import fs from 'fs'
const OUT = process.env.GEN_DIR
const topics = JSON.parse(fs.readFileSync(`${OUT}/topics.json`, 'utf8'))
const need = {}; let enMissing = []
for (const t of topics) {
  const dir = `${OUT}/articles/${t.slug}`
  if (!fs.existsSync(`${dir}/en.json`)) { enMissing.push(t.slug); continue }
  for (const l of t.locales) if (l !== 'en' && !fs.existsSync(`${dir}/${l}.json`)) (need[l] = need[l] || []).push(t.slug)
}
if (enMissing.length) console.log(`EN source missing (${enMissing.length}): ${enMissing.join(', ')}`)
let total = 0
for (const [l, s] of Object.entries(need).sort((a, b) => b[1].length - a[1].length)) { total += s.length; console.log(`${l} (${s.length}): ${s.join(', ')}`) }
console.log(`translations missing: ${total}`)

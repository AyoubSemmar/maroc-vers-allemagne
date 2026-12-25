// Writes scripts/content/<dir>/<locale>.json (flat, dotted keys) into messages/<locale>.json.
// Usage: node scripts/content/apply-texts.mjs texts-a
import fs from 'node:fs'
const dir = `scripts/content/${process.argv[2]}`
const nums = (s) => (s.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).match(/\d[\d.,\s\u00a0\u202f٬٫’']*\d|\d/g) || []).map((x) => x.replace(/\D/g, '')).sort().join(' ')
const en = JSON.parse(fs.readFileSync(`${dir}/en.json`, 'utf8'))
for (const f of fs.readdirSync(dir).filter((x) => /^[a-z]{2}\.json$/.test(x))) {
  const loc = f.replace('.json', '')
  const patch = JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'))
  const missing = Object.keys(en).filter((k) => !patch[k]?.trim())
  if (missing.length || Object.keys(patch).length !== Object.keys(en).length) throw new Error(`${loc}: keys differ ${missing}`)
  const file = `messages/${loc}.json`
  const raw = fs.readFileSync(file, 'utf8')
  const eol = raw.includes('\r\n') ? '\r\n' : '\n'
  const m = JSON.parse(raw)
  const ser = (o) => JSON.stringify(o, null, 2).replace(/\n/g, eol) + (raw.endsWith('\n') ? eol : '')
  if (ser(m) !== raw) console.warn(`${loc}: file is not in the standard format, the diff will be larger`)
  for (const [k, v] of Object.entries(patch)) {
    if (nums(v) !== nums(en[k])) console.warn(`${loc} ${k}: numbers "${nums(v)}" vs "${nums(en[k])}"`)
    const p = k.split('.'); const last = p.pop()
    p.reduce((o, x) => (o[x] ??= {}), m)[last] = v
  }
  fs.writeFileSync(file, ser(m))
}

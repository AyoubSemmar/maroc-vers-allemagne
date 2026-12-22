// Validate subagent-written article files before insert.
import fs from 'fs'
const OUT = process.env.GEN_DIR || 'scripts/out/gen20'
const topics = JSON.parse(fs.readFileSync(`${OUT}/topics.json`, 'utf8'))

let okTopics = 0, totalFiles = 0, problems = 0
const gaps = []
for (const t of topics) {
  const missing = [], bad = []
  for (const loc of t.locales) {
    const p = `${OUT}/articles/${t.slug}/${loc}.json`
    if (!fs.existsSync(p)) { missing.push(loc); continue }
    totalFiles++
    try {
      const a = JSON.parse(fs.readFileSync(p, 'utf8'))
      const faqs = Array.isArray(a.faqs) ? a.faqs.filter(f => (f.q || f.question) && (f.a || f.answer)) : []
      const text = String(a.content || '')
      // zh has no spaces: ~2 characters ≈ 1 English word
      const words = loc === 'zh' ? Math.round(text.replace(/\s/g, '').length / 2) : text.split(/\s+/).length
      const issues = []
      if (!a.title) issues.push('no-title')
      if (!a.summary) issues.push('no-summary')
      if (words < 500) issues.push(`short(${words}w)`)
      if (faqs.length < 5 || faqs.length > 8) issues.push(`faqs=${faqs.length}`)
      // links: internal ids must exist (checked at insert); flag invented absolute self-links
      if (/https?:\/\/(www\.)?gogermany\.ma\/[a-z]{2}\/articles\//.test(text)) issues.push('absolute-self-link')
      if (issues.length) bad.push(`${loc}:${issues.join('/')}`)
    } catch { bad.push(`${loc}:PARSE`) }
  }
  if (missing.length || bad.length) {
    problems++
    gaps.push({ slug: t.slug, locales: t.locales.length, missing, bad })
    console.log(`✗ ${t.slug} (${t.locales.length} loc)`)
    if (missing.length) console.log(`    missing: ${missing.join(', ')}`)
    if (bad.length) console.log(`    bad: ${bad.join(', ')}`)
  } else {
    okTopics++
    console.log(`✓ ${t.slug} — all ${t.locales.length} locales OK`)
  }
}
console.log(`\nTopics OK: ${okTopics}/${topics.length} | files present: ${totalFiles} | topics with problems: ${problems}`)
if (gaps.length) fs.writeFileSync(`${OUT}/gaps.json`, JSON.stringify(gaps, null, 2))

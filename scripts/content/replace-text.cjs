// node scripts/content/replace-text.cjs <file.json> [--live]
// file: { "<article id>": { "<locale>": [["find", "replace"], ...] } }. Each "find" must occur exactly once in
// that language's content or FAQs. One row at a time; the row is saved to C:/…/GoGermany backups first.
const fs = require('fs'), path = require('path')
const LIVE = process.argv.includes('--live'), jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
const env = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter((l) => l.includes('=')).map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')] }))
const sb = require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const isAr = (s) => (s.match(/[\u0600-\u06FF]/g) || []).length / ((s.match(/\p{L}/gu) || []).length || 1) > 0.3
const BACKUP = path.join(require('os').homedir(), 'OneDrive/Bureau/GoGermany backups/articles-before-replace-text')
;(async () => {
  fs.mkdirSync(BACKUP, { recursive: true })
  for (const [id, locs] of Object.entries(jobs)) {
    const { data: r, error } = await sb.from('articles').select('id,title,summary,content,faqs,translations').eq('id', id).single()
    if (error) { console.log(id, error.message); continue }
    try {
      const baseLoc = isAr(r.content) ? 'ar' : 'en', up = {}, tr = { ...r.translations }
      for (const [loc, edits] of Object.entries(locs)) {
        const src = loc === baseLoc ? r : tr[loc]
        if (!src?.content) throw new Error('no language ' + loc)
        let content = src.content, faqs = JSON.stringify(src.faqs ?? null)
        for (const [find, replace] of edits) {
          const f = JSON.stringify(find).slice(1, -1), a = content.split(find).length - 1, b = faqs.split(f).length - 1
          if (a + b !== 1) throw new Error(`${loc}: found ${a + b} times: ${find.slice(0, 50)}`)
          if (a) content = content.replace(find, () => replace); else faqs = faqs.replace(f, () => JSON.stringify(replace).slice(1, -1))
        }
        const done = { content, faqs: JSON.parse(faqs) }
        if (loc === baseLoc) Object.assign(up, done); else { tr[loc] = { ...src, ...done }; up.translations = tr }
      }
      if (LIVE) {
        fs.writeFileSync(path.join(BACKUP, `${id}-${Date.now()}.json`), JSON.stringify(r))
        const { error: e } = await sb.from('articles').update(up).eq('id', id)
        if (e) throw new Error(e.message)
        await new Promise((s) => setTimeout(s, 250))
      }
      console.log(id, LIVE ? 'updated' : 'dry run ok', Object.keys(locs).join(' '))
    } catch (x) { console.log(id, 'NOT CHANGED:', x.message) }
  }
})()

// node scripts/content/set-titles.cjs <file.json> [--live]
// file: { "<article id>": { "<locale>": { title: [old, new], summary: [old, new], open: [find, replace] } } }
// Every old value must match. One row at a time; the row is saved to the backup folder first.
const fs = require('fs'), path = require('path')
const LIVE = process.argv.includes('--live'), jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
const env = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter((l) => l.includes('=')).map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')] }))
const sb = require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const isAr = (s) => (s.match(/[\u0600-\u06FF]/g) || []).length / ((s.match(/\p{L}/gu) || []).length || 1) > 0.3
const BACKUP = path.join(require('os').homedir(), 'OneDrive/Bureau/GoGermany backups/articles-before-set-titles')
;(async () => {
  fs.mkdirSync(BACKUP, { recursive: true })
  let ok = 0, bad = 0
  for (const [id, locs] of Object.entries(jobs)) {
    const { data: r, error } = await sb.from('articles').select('id,title,summary,content,translations').eq('id', id).single()
    try {
      if (error) throw new Error(error.message)
      const baseLoc = isAr(r.content) ? 'ar' : 'en', up = {}, tr = { ...r.translations }
      for (const [loc, e] of Object.entries(locs)) {
        const src = tr[loc]?.content ? tr[loc] : loc === baseLoc ? r : null
        if (!src) throw new Error('no language ' + loc)
        const done = {}
        for (const k of ['title', 'summary']) if (e[k] && e[k][0] !== e[k][1]) { if (src[k] !== e[k][0]) throw new Error(`${loc}: ${k} differs`); done[k] = e[k][1] }
        if (e.open) { if (!src.content.includes(e.open[0])) throw new Error(`${loc}: opening not found`); done.content = src.content.replace(e.open[0], () => e.open[1]) }
        if (loc === baseLoc && src === r) Object.assign(up, done)
        else { tr[loc] = { ...src, ...done }; up.translations = tr; if (loc === baseLoc) Object.assign(up, done) }
      }
      if (LIVE) {
        fs.writeFileSync(path.join(BACKUP, `${id}-${Date.now()}.json`), JSON.stringify(r))
        const { error: e } = await sb.from('articles').update(up).eq('id', id)
        if (e) throw new Error(e.message)
      }
      ok++
    } catch (x) { bad++; console.log(id, 'NOT CHANGED:', x.message) }
    await new Promise((s) => setTimeout(s, 200))
  }
  console.log(LIVE ? 'updated' : 'dry run', ok, 'articles;', bad, 'refused')
})()

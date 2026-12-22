/* Pre-insert link audit for subagent-written articles.
 * Usage (repo root): GEN_DIR=scripts/out/map/b2 node scripts/content/check-links.mjs [--fix]
 *  - internal links  /articles/<id>  → id must exist AND be visible (_meta.locales non-empty, not merged)
 *    merged ids are rewritten to their winner with --fix (lib/merged-articles.json)
 *  - external links  → must be in scripts/content/official-sources.json or <GEN_DIR>/extra-sources.txt,
 *    otherwise HTTP-checked; non-200 links are reported (and unlinked with --fix, keeping the text).
 */
import fs from 'fs'; import path from 'path'
import { createClient } from '@supabase/supabase-js'
for (const l of fs.readFileSync('.env.local', 'utf8').split('\n')) { const m = l.replace(/\r$/, '').match(/^([^#=]+)=(.*)$/); if (m && !process.env[m[1].trim()]) process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '') }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const OUT = process.env.GEN_DIR; const FIX = process.argv.includes('--fix')
if (!OUT) { console.error('set GEN_DIR'); process.exit(1) }

const merged = JSON.parse(fs.readFileSync('lib/merged-articles.json', 'utf8'))
const allowed = new Set(JSON.parse(fs.readFileSync('scripts/content/official-sources.json', 'utf8')).sources.filter(s => s.status !== 'verify-at-use').map(s => s.url.replace(/\/$/, '')))
const extraP = path.join(OUT, 'extra-sources.txt'); if (fs.existsSync(extraP)) fs.readFileSync(extraP, 'utf8').split(/\r?\n/).filter(Boolean).forEach(u => allowed.add(u.trim().replace(/\/$/, '')))

const visible = new Map()
for (let from = 0; ; from += 1000) {
  const { data } = await sb.from('articles').select('id, locs:translations->_meta->locales').range(from, from + 999)
  if (!data?.length) break
  data.forEach(r => visible.set(r.id, Array.isArray(r.locs) ? r.locs.length > 0 : true))
  if (data.length < 1000) break
}
const files = []
const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/^[a-z]{2}\.json$/.test(e.name)) files.push(p) })
walk(path.join(OUT, 'articles'))

const httpCache = new Map()
async function httpOk(u) {
  if (httpCache.has(u)) return httpCache.get(u)
  let ok = false
  try { const r = await fetch(u, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 Chrome/131' }, signal: AbortSignal.timeout(20000) }); ok = r.status < 400 || /diplo\.de|auswaertiges-amt\.de/.test(u) } catch {}
  httpCache.set(u, ok); return ok
}
let bad = 0, fixed = 0
for (const f of files) {
  const a = JSON.parse(fs.readFileSync(f, 'utf8'))
  let changed = false
  const scan = async (text) => {
    let out = text
    for (const m of text.matchAll(/\]\(\/articles\/(\d+)\)/g)) {
      const id = +m[1]
      if (merged[id]) { console.log(`  ${f}: /articles/${id} merged → ${merged[id]}`); if (FIX) { out = out.split(`](/articles/${id})`).join(`](/articles/${merged[id]})`); changed = true; fixed++ } else bad++ }
      else if (!visible.has(id) || !visible.get(id)) { console.log(`  ${f}: /articles/${id} DOES NOT EXIST/HIDDEN`); bad++; if (FIX) { out = out.replace(new RegExp(`\\[([^\\]]+)\\]\\(/articles/${id}\\)`, 'g'), '$1'); changed = true; fixed++ } }
    }
    for (const m of text.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)) {
      const u = m[2].replace(/\/$/, '')
      if (allowed.has(u)) continue
      if (await httpOk(m[2])) { console.log(`  ${path.basename(path.dirname(f))}/${path.basename(f)}: not-whitelisted but live: ${m[2]}`); continue }
      console.log(`  ${f}: DEAD external ${m[2]}`); bad++
      if (FIX) { out = out.split(m[0]).join(m[1]); changed = true; fixed++ }
    }
    return out
  }
  a.content = await scan(a.content || '')
  if (Array.isArray(a.faqs)) for (const q of a.faqs) q.a = await scan(q.a || '')
  if (changed && FIX) fs.writeFileSync(f, JSON.stringify(a, null, 1))
}
console.log(`\nfiles ${files.length} | problems ${bad} | fixed ${fixed}${FIX ? '' : ' (run with --fix to repair)'}`)

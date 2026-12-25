// Small WebP copies (480, 800, 1200 px wide) of the article photos, saved next
// to the originals in article-images/w/. Used by lib/articleImage.ts.
//   node scripts/article-photo-sizes.mjs <path to .env.local> [--limit N] [--check]
// Only adds files: originals stay, copies that exist are skipped, so it can be
// run again at any time. --check reports missing copies and writes nothing.
import { readFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'
import { photoCopies } from './photo-copies.mjs'

const args = process.argv.slice(2)
const env = Object.fromEntries(readFileSync(args[0], 'utf8').split(/\r?\n/)
  .map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].replace(/^["']|["']$/g, '')]))
const limit = args.includes('--limit') ? Number(args[args.indexOf('--limit') + 1]) : Infinity
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const bucket = sb.storage.from('article-images')

const { data: rows, error } = await sb.from('articles').select('image_url').limit(1000)
if (error) throw error
const names = [...new Set(rows.map((r) => r.image_url?.match(/\/article-images\/(pexels-\d+-[a-z0-9]+)\.jpg$/)?.[1]).filter(Boolean))]

const have = new Set()
for (let offset = 0; ; offset += 1000) {
  const { data, error: e } = await bucket.list('w', { limit: 1000, offset })
  if (e) throw e
  data.forEach((f) => have.add(f.name))
  if (data.length < 1000) break
}
const todo = names.filter((n) => [480, 800, 1200].some((w) => !have.has(`${n}-${w}.webp`)))
console.log(`${names.length} photos, ${todo.length} without all copies`)
if (args.includes('--check')) process.exit(todo.length ? 1 : 0)

let done = 0, failed = 0, before = 0
const bytes = {}
const queue = todo.slice(0, limit)
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let n; (n = queue.shift()); ) {
    try {
      const res = await fetch(bucket.getPublicUrl(`${n}.jpg`).data.publicUrl)
      if (!res.ok) throw new Error(`download ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      before += buf.length
      for (const [w, size] of await photoCopies(bucket, n, buf)) bytes[w] = (bytes[w] || 0) + size
      if (++done % 50 === 0) console.log(`${done} done`)
    } catch (e) { failed++; console.log(`FAILED ${n}: ${e.message}`) }
  }
}))
const kb = (x) => Math.round(x / 1024 / Math.max(done, 1))
console.log(`${done} done, ${failed} failed. Average KB: original ${kb(before)}, ${Object.entries(bytes).map(([w, b]) => `${w}: ${kb(b)}`).join(', ')}`)
process.exit(failed ? 1 : 0)

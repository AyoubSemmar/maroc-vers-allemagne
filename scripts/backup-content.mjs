// Copies the site's content tables to a folder on this computer.
//   node scripts/backup-content.mjs <path to .env.local> <folder>
// Supabase already backs up the whole database every day. This is the second
// copy, outside Supabase, of what took the most work: articles with all
// translations, universities and exercises. No user data is copied.
// Articles are read ONE AT A TIME with a pause: reading the translations of
// many rows at once brought the database down on 2026-12-22.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'

const TABLES = { articles: 1, universities: 100, assignments: 20 } // rows per read
const [envFile, root] = process.argv.slice(2)
const env = Object.fromEntries(readFileSync(envFile, 'utf8').split(/\r?\n/)
  .map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].replace(/^["']|["']$/g, '')]))
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const dir = `${root}/${new Date().toISOString().slice(0, 10)}`
mkdirSync(dir, { recursive: true })

const key = env.SUPABASE_SERVICE_ROLE_KEY
const api = await (await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/`, { headers: { apikey: key, Authorization: `Bearer ${key}` } })).json()
const info = { made: new Date().toISOString(), tables: {} }

for (const [table, step] of Object.entries(TABLES)) {
  const { data: ids, error } = await sb.from(table).select('id').order('id').limit(5000)
  if (error) throw new Error(`${table}: ${error.message}`)
  const lines = []
  for (let i = 0; i < ids.length; i += step) {
    const part = ids.slice(i, i + step).map((r) => r.id)
    let res
    for (let attempt = 0; attempt < 3; attempt++) {
      res = await sb.from(table).select('*').in('id', part)
      if (!res.error) break
      await new Promise((r) => setTimeout(r, 3000))
    }
    if (res.error) throw new Error(`${table} ${part[0]}: ${res.error.message}`)
    res.data.forEach((r) => lines.push(JSON.stringify(r)))
    if (lines.length % 100 === 0) console.log(`${table} ${lines.length}/${ids.length}`)
    await new Promise((r) => setTimeout(r, 200))
  }
  if (lines.length !== ids.length) throw new Error(`${table}: ${lines.length} of ${ids.length} rows`)
  const text = lines.join('\n')
  writeFileSync(`${dir}/${table}.ndjson.gz`, gzipSync(text))
  info.tables[table] = {
    rows: lines.length,
    sha256: createHash('sha256').update(text).digest('hex'),
    columns: Object.fromEntries(Object.entries(api.definitions[table].properties).map(([k, v]) => [k, v.format])),
  }
  console.log(`${table}: ${lines.length} rows saved`)
}
writeFileSync(`${dir}/info.json`, JSON.stringify(info, null, 2))
console.log(`done: ${dir}`)

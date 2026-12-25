// Proves that a backup made by backup-content.mjs can be restored: builds an
// empty Postgres in memory, loads every row and compares it with the file.
//   npm i --no-save @electric-sql/pglite
//   node scripts/backup-restore-test.mjs <backup folder with info.json>
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'
import { createRequire } from 'node:module'
const { PGlite } = await import(process.env.PGLITE || createRequire(import.meta.url).resolve('@electric-sql/pglite'))

const dir = process.argv[2]
const info = JSON.parse(readFileSync(`${dir}/info.json`, 'utf8'))
const db = new PGlite()
let bad = 0
for (const [table, t] of Object.entries(info.tables)) {
  const text = gunzipSync(readFileSync(`${dir}/${table}.ndjson.gz`)).toString('utf8')
  if (createHash('sha256').update(text).digest('hex') !== t.sha256) { console.log(`${table}: FILE DAMAGED`); bad++; continue }
  const cols = Object.entries(t.columns).map(([k, f]) => `"${k}" ${f === 'character' ? 'text' : f}${k === 'id' ? ' primary key' : ''}`)
  await db.exec(`create table "${table}" (${cols.join(', ')})`)
  let same = 0
  for (const line of text.split('\n')) {
    await db.query(`insert into "${table}" select * from jsonb_populate_record(null::"${table}", $1::jsonb)`, [line])
    const row = JSON.parse(line)
    const back = (await db.query(`select to_jsonb(x) j from "${table}" x where id::text = $1`, [String(row.id)])).rows[0].j
    // Same moment, other spelling (2026-01-01T00:00:00.1+00:00): compare as dates.
    for (const [k, f] of Object.entries(t.columns)) if (f.startsWith('timestamp') && row[k]) { row[k] = +new Date(row[k]); back[k] = +new Date(back[k]) }
    if (isDeepStrictEqual(row, back)) same++
    else if (bad++ < 5) console.log(`${table} ${row.id}: differs in ${Object.keys(row).filter((k) => !isDeepStrictEqual(row[k], back[k]))}`)
  }
  console.log(`${table}: ${same} of ${t.rows} rows restored without a difference`)
  if (same !== t.rows) bad++
}
console.log(bad ? 'RESTORE TEST FAILED' : 'restore test passed')
process.exit(bad ? 1 : 0)

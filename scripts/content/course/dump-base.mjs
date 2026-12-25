// node --no-warnings scripts/content/course/dump-base.mjs <out.json> : the Arabic original of all lessons as one JSON file
import fs from 'node:fs'
const out = {}
for (const lv of ['a1', 'a2', 'b1', 'b2', 'c1']) for (const l of Object.values(await import(`../../../lib/german-data/${lv}.ts`)).find(x => x?.lessons).lessons) out[l.id] = l
for (const e of JSON.parse(fs.readFileSync('lib/german-data/extra-lessons.json'))) out[e.lesson.id] = e.lesson
fs.writeFileSync(process.argv[2], JSON.stringify(out)); console.log(Object.keys(out).length, 'lessons')

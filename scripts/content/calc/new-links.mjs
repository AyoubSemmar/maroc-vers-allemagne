// Turns /articles/NEW:<slug> into the coming article number (679 + place in topics.json) in all guide files.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
const D = 'scripts/out/map/calc', topics = JSON.parse(readFileSync(`${D}/topics.json`, 'utf8'))
const id = Object.fromEntries(topics.map((t, i) => [t.slug, 679 + i])), where = Object.fromEntries(topics.map((t) => [t.slug, t.locales]))
for (const slug of readdirSync(`${D}/articles`)) for (const f of readdirSync(`${D}/articles/${slug}`)) {
  const p = `${D}/articles/${slug}/${f}`, s = readFileSync(p, 'utf8')
  const out = s.replace(/\[([^\]]+)\]\(\/articles\/NEW:([a-z0-9-]+)\)/g, (all, text, to) => {
    if (!id[to]) { console.log(p, 'unknown', to); return text }
    // No link to a guide that does not exist in this language.
    return where[to].includes(f.slice(0, 2)) ? `[${text}](/articles/${id[to]})` : text
  })
  if (out !== s) { writeFileSync(p, out); console.log(p, 'done') }
}

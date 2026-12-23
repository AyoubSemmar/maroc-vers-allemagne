/* Build an upgrade file from passage-level edits (English edits + translated edits).
 * Usage: node scripts/content/merge-edits.cjs <dir> <edits-a.json,edits-b.json> <out file name> <date>
 *   <dir>/<edits>.json            { id: [{field: content|faqs|summary|title, old, new}] }   English
 *   <dir>/edits/<id>.<loc>.json   [{n, field, old, new} | {n, skip}]                        other languages
 * Reads the live text from scripts/out/map/src/<id>.json (dump again first). Every `old` must match exactly once.
 * Writes <dir>/upgrades/<out> only when there are no problems.
 */
const fs = require('fs'), path = require('path');
const [dir, files, outName, date] = process.argv.slice(2);
const EN = Object.assign({}, ...files.split(',').map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))));
const out = {}; let bad = 0, applied = 0, skipped = 0;
const count = (s, x) => String(s || '').split(x).length - 1;
const shape = c => [(c.match(/\]\(/g) || []).length, (c.match(/^\|/gm) || []).length, (c.match(/^## /gm) || []).length].join('/');
function run(id, loc, cur, list) {
  const o = { title: cur.title, summary: cur.summary, content: cur.content, faqs: (cur.faqs || []).map(f => ({ ...f })) };
  let hit = 0;
  for (const e of list) {
    if (e.skip) { skipped++; console.log('skip', id, loc, e.n, e.skip); continue; }
    if (!e.old || e.new == null) { bad++; console.log('BAD', id, loc, e.n, 'no old/new'); continue; }
    if (e.field === 'faqs') {
      const spots = []; o.faqs.forEach((f, i) => { for (const k of ['q', 'a']) for (let c = count(f[k], e.old); c > 0; c--) spots.push([i, k]); });
      if (spots.length !== 1) { bad++; console.log('BAD', id, loc, e.n, 'faq matches', spots.length); continue; }
      const [i, k] = spots[0]; o.faqs[i][k] = o.faqs[i][k].split(e.old).join(e.new);
    } else {
      const c = count(o[e.field], e.old);
      if (c !== 1) { bad++; console.log('BAD', id, loc, e.n, e.field, 'matches', c); continue; }
      o[e.field] = o[e.field].split(e.old).join(e.new);
    }
    hit++; applied++;
  }
  if (!hit) return null;
  const r = {};
  for (const k of ['title', 'summary', 'content']) if (o[k] !== cur[k]) r[k] = o[k];
  if (JSON.stringify(o.faqs) !== JSON.stringify(cur.faqs || [])) r.faqsReplace = o.faqs;
  r._shape = shape(o.content);
  return r;
}
for (const id in EN) {
  const s = JSON.parse(fs.readFileSync(`scripts/out/map/src/${id}.json`, 'utf8'));
  const T = s.translations || {}, enBase = !T.en, base = enBase ? 'en' : 'ar';
  const locs = [...new Set([base, 'en', ...Object.keys(T).filter(l => !l.startsWith('_') && T[l] && T[l].content)])].filter(l => l !== 'nl');
  out[id] = { date, locales: {} };
  for (const loc of locs) {
    const cur = loc === base && !T[loc] ? s : T[loc];
    let list = EN[id].map((e, n) => ({ n, ...e }));
    if (loc !== 'en') {
      const f = path.join(dir, 'edits', `${id}.${loc}.json`);
      if (!fs.existsSync(f)) { bad++; console.log('BAD', id, loc, 'file missing'); continue; }
      list = JSON.parse(fs.readFileSync(f, 'utf8'));
      const n = new Set(list.map(e => e.n));
      EN[id].forEach((_, i) => { if (!n.has(i)) { bad++; console.log('BAD', id, loc, 'edit', i, 'not covered'); } });
    }
    const r = run(id, loc, cur, list);
    if (r) out[id].locales[loc] = r;
  }
  const want = out[id].locales.en && out[id].locales.en._shape;
  for (const l in out[id].locales) { const r = out[id].locales[l]; if (want && r._shape !== want) console.log('note', id, l, 'links/table lines/H2', r._shape, 'en', want); delete r._shape; }
}
console.log('applied', applied, 'skipped', skipped, 'bad', bad, 'articles', Object.keys(out).length);
if (!bad) { fs.mkdirSync(path.join(dir, 'upgrades'), { recursive: true }); fs.writeFileSync(path.join(dir, 'upgrades', outName), JSON.stringify(out, null, 1)); console.log('written', outName); }

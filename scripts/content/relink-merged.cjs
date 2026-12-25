/* Rewrite internal links that point at merged (hidden) articles to their winner.
 * Usage: node scripts/content/relink-merged.cjs [--apply]   backups → scripts/out/map/relink-backups/ */
const fs = require('fs'); const path = require('path');
const env = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter(l => l.includes('=')).map(l => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; }));
const sb = require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const merged = require('../../lib/merged-articles.json');
const APPLY = process.argv.includes('--apply'); const BK = 'scripts/out/map/relink-backups'; fs.mkdirSync(BK, { recursive: true });
const fix = s => typeof s === 'string' ? s.replace(/\/articles\/(\d+)\)/g, (m, id) => merged[id] ? `/articles/${merged[id]})` : m) : s;
const deep = v => Array.isArray(v) ? v.map(deep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)])) : fix(v);
(async () => {
  // Never select full translations for many rows (it crashed the database on 2026-12-22): find the
  // articles in the local English copies (cache-live-en.cjs), then read them one at a time.
  const EN = process.env.LIVE_EN || 'scripts/out/map/live-en', rows = [];
  for (const f of fs.readdirSync(EN)) {
    const ids = [...fs.readFileSync(path.join(EN, f), 'utf8').matchAll(/\/articles\/(\d+)\)/g)].map(m => m[1]);
    if (!ids.some(id => merged[id])) continue;
    const { data, error } = await sb.from('articles').select('id,content,faqs,translations').eq('id', f.slice(0, -5)).single();
    if (error) console.log(f, error.message); else rows.push(data);
    await new Promise(r => setTimeout(r, 200));
  }
  let n = 0;
  for (const r of rows) {
    if (r.translations?._meta?.merged_into) continue;
    const patch = { content: fix(r.content), faqs: deep(r.faqs), translations: deep(r.translations) };
    if (JSON.stringify(patch) === JSON.stringify({ content: r.content, faqs: r.faqs, translations: r.translations })) continue;
    n++; console.log(`#${r.id} relinked`);
    if (APPLY) { fs.writeFileSync(path.join(BK, `${r.id}.json`), JSON.stringify(r)); const { error } = await sb.from('articles').update(patch).eq('id', r.id); if (error) console.log('  ✗', error.message); await new Promise(r => setTimeout(r, 200)); }
  }
  console.log(`${n} articles ${APPLY ? 'updated' : 'would change (dry)'}`);
})();

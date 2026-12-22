/* Replace one external URL with another across every article (content, faqs, translations).
 * Usage: node scripts/content/replace-url.cjs <oldUrl> <newUrl> [--apply]
 * Backups → scripts/out/map/url-backups/<id>.json (only when --apply). */
const fs = require('fs'); const path = require('path');
const env = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter(l => l.includes('=')).map(l => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; }));
const sb = require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const [OLD, NEW] = process.argv.slice(2).filter(a => !a.startsWith('--'));
if (!OLD || !NEW) { console.log('usage: replace-url.cjs <old> <new> [--apply]'); process.exit(1); }
const APPLY = process.argv.includes('--apply'); const BK = 'scripts/out/map/url-backups'; fs.mkdirSync(BK, { recursive: true });
const fix = s => typeof s === 'string' ? s.split(OLD).join(NEW) : s;
const deep = v => Array.isArray(v) ? v.map(deep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)])) : fix(v);
(async () => {
  let rows = []; for (let f = 0; ; f += 100) { const { data, error } = await sb.from('articles').select('id,content,faqs,translations').order('id').range(f, f + 99); if (error) { console.log(error.message); process.exit(1); } if (!data?.length) break; rows = rows.concat(data); if (data.length < 100) break; }
  let n = 0;
  for (const r of rows) {
    if (!JSON.stringify(r).includes(OLD)) continue;
    const patch = { content: fix(r.content), faqs: deep(r.faqs), translations: deep(r.translations) };
    n++; console.log(`#${r.id}`);
    if (APPLY) { fs.writeFileSync(path.join(BK, `${r.id}.json`), JSON.stringify(r)); const { error } = await sb.from('articles').update(patch).eq('id', r.id); if (error) console.log('  ✗', error.message); }
  }
  console.log(`scanned ${rows.length}; ${n} articles ${APPLY ? 'updated' : 'would change (dry)'}`);
})();

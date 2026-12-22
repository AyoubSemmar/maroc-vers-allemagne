/* Dump one article row for upgrade writers.
 * Usage (repo root): node scripts/content/dump-article.cjs <id> [<id>...]
 * Writes scripts/out/map/src/<id>.json and prints base language, locales, EN title + word count.
 */
const fs = require('fs');
const env = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter(l => l.includes('=')).map(l => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; }));
const sb = require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const arabicRatio = s => { const t = String(s || '').replace(/\s/g, ''); return t ? (t.match(/[\u0600-\u06FF]/g) || []).length / t.length : 0; };
(async () => {
  fs.mkdirSync('scripts/out/map/src', { recursive: true });
  for (const id of process.argv.slice(2).map(Number)) {
    const { data, error } = await sb.from('articles').select('*').eq('id', id).single();
    if (error) { console.log(`#${id} error: ${error.message}`); continue; }
    fs.writeFileSync(`scripts/out/map/src/${id}.json`, JSON.stringify(data, null, 1));
    const base = arabicRatio(data.content) > 0.3 ? 'ar' : 'en';
    const en = base === 'ar' ? (data.translations?.en || {}) : data;
    console.log(`#${id} base=${base} locales=${(data.translations?._meta?.locales || []).join(',')} | EN: "${en.title}" ${String(en.content || '').split(/\s+/).length}w, ${(en.faqs || []).length} faqs`);
  }
})();

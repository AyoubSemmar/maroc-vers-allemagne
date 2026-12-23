/* Rebuild scripts/out/map/link-targets.tsv = live articles (non-empty _meta.locales) as
 * id \t category \t <n>loc \t English title.  Usage (repo root): node scripts/content/build-link-targets.cjs */
const fs = require('fs');
const env = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter(l => l.includes('=')).map(l => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^"|"$/g, '')]; }));
const H = { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: 'Bearer ' + env.SUPABASE_SERVICE_ROLE_KEY };
(async () => {
  const rows = [];
  for (let from = 0; ; from += 20) {
    const r = await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/articles?select=id,title,category,meta:translations->_meta,entitle:translations->en->>title&order=id&offset=${from}&limit=20`, { headers: H });
    const b = await r.json(); if (!Array.isArray(b)) throw new Error(JSON.stringify(b)); rows.push(...b); if (b.length < 20) break; await new Promise(s => setTimeout(s, 300));
  }
  const isAr = s => /[\u0600-\u06FF]/.test(s || '');
  const out = [];
  for (const a of rows) {
    const m = a.meta || {}; const locs = m.locales || [];
    if (!locs.length || m.merged_into) continue;
    const t = isAr(a.title) ? a.entitle || a.title : a.title;
    out.push([a.id, a.category, locs.length + 'loc', String(t).replace(/\s+/g, ' ')].join('\t'));
  }
  fs.writeFileSync('scripts/out/map/link-targets.tsv', 'id\tcategory\tlocales\ttitle (EN)\n' + out.join('\n') + '\n');
  console.log('live articles:', out.length);
})();

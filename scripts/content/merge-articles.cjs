/* Merge duplicate articles into their best-ranking twin — reversible, no deletes.
 *
 * Usage (repo root):  node scripts/content/merge-articles.cjs <groups.json> [--apply]
 *   groups.json: [{ "keep": 177, "merge": [30, 213] }, ...]
 *   Optional per group: "pick": { "72": [1, 2, 5] } chooses which questions move.
 *   Without --apply it only reports (locales, word counts, FAQs that would move).
 *
 * For each loser:
 *   1. backup full row → scripts/out/map/b1/backups/<id>.json
 *   2. fold its FAQs into the winner, per locale the winner has (deduped by question, cap 10)
 *   3. hide it: _meta.locales_before = old locales, _meta.locales = [], _meta.merged_into = keep
 *      (sitemap + listings + related blocks filter on _meta.locales; the page itself then renders
 *       noindex with a canonical elsewhere until the 301 in lib/merged-articles.json is deployed)
 *   4. record loser→winner in lib/merged-articles.json (read by next.config.ts redirects)
 * Undo: restore _meta.locales from _meta.locales_before (or the backup) and drop the map entry.
 */
const fs = require('fs');
const path = require('path');
const GROUPS = process.argv[2];
const APPLY = process.argv.includes('--apply');
const env = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter(l => l.includes('='))
  .map(l => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; }));
const { createClient } = require('@supabase/supabase-js');
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

const BACKUP = 'scripts/out/map/b1/backups';
const MAP = 'lib/merged-articles.json';
const base = r => { const s = String(r.content || ''); const L = (s.match(/\p{L}/gu) || []).length || 1; return (s.match(/[\u0600-\u06FF]/g) || []).length / L > 0.3 ? 'ar' : 'en'; };
const locs = r => (r.translations && r.translations._meta && r.translations._meta.locales) || [];
const loc = (r, l) => l === base(r) ? { content: r.content, faqs: r.faqs } : ((r.translations || {})[l] || {});
const words = s => String(s || '').split(/\s+/).filter(Boolean).length;
const load = async id => { const { data, error } = await sb.from('articles').select('*').eq('id', id).single(); if (error) throw new Error(`#${id}: ${error.message}`); return data; };

(async () => {
  const groups = JSON.parse(fs.readFileSync(GROUPS, 'utf8'));
  fs.mkdirSync(BACKUP, { recursive: true });
  const map = fs.existsSync(MAP) ? JSON.parse(fs.readFileSync(MAP, 'utf8')) : {};
  for (const g of groups) {
    const keep = await load(g.keep);
    const kb = base(keep);
    console.log(`\nKEEP #${keep.id} [${kb}] ${locs(keep).length} loc, ${words(loc(keep, 'en').content || keep.content)}w — ${String((keep.translations?.en?.title) || keep.title).slice(0, 70)}`);
    const patch = { faqs: keep.faqs, translations: JSON.parse(JSON.stringify(keep.translations || {})) };
    // per-locale cap: winner keeps its own FAQs + at most 4 carried over in total (max 10)
    const cap = {};
    for (const l of locs(keep)) cap[l] = Math.min(10, (loc(keep, l).faqs || []).length + 4);
    for (const lid of g.merge) {
      const lose = await load(lid);
      if (lose.translations?._meta?.merged_into) { console.log(`  #${lid} already merged into #${lose.translations._meta.merged_into}`); continue; }
      console.log(`  MERGE #${lid} [${base(lose)}] ${locs(lose).length} loc, ${words(loc(lose, 'en').content || lose.content)}w — ${String((lose.translations?.en?.title) || lose.title).slice(0, 70)}`);
      let moved = 0;
      // g.noFaqs: hide + redirect only (e.g. 36 country pages into one hub — no FAQ carry-over)
      if (!g.noFaqs) for (const l of locs(keep)) {
        if (!locs(lose).includes(l)) continue;
        // g.pick: { "72": [1, 2, 5] } = only these questions, by position (same order in every language)
        const all = loc(lose, l).faqs || [];
        const src = g.pick && g.pick[lid] ? g.pick[lid].map(n => all[n]) : all;
        if (src.some(f => !f)) console.log(`    ! #${lid} ${l}: fewer questions than expected`);
        const tgt = l === kb ? patch.faqs || [] : (patch.translations[l] = patch.translations[l] || {}).faqs || [];
        const have = new Set(tgt.map(f => String(f.q || '').trim().toLowerCase()));
        const add = src.filter(f => f && f.q && f.a && !have.has(String(f.q).trim().toLowerCase()));
        const merged = tgt.concat(add).slice(0, Math.max(cap[l], tgt.length));
        moved += merged.length - tgt.length;
        if (l === kb) patch.faqs = merged; else patch.translations[l].faqs = merged;
      }
      console.log(`    FAQs folded into winner: ${moved} (across locales)`);
      if (APPLY) {
        fs.writeFileSync(path.join(BACKUP, `${lid}.json`), JSON.stringify(lose));
        const tr = { ...(lose.translations || {}) };
        tr._meta = { ...(tr._meta || {}), locales_before: locs(lose), locales: [], merged_into: keep.id };
        const { error } = await sb.from('articles').update({ translations: tr }).eq('id', lid);
        if (error) { console.log(`    ✗ hide failed: ${error.message}`); continue; }
        map[String(lid)] = keep.id;
        console.log(`    ✓ hidden, redirect #${lid} → #${keep.id}`);
      }
    }
    if (APPLY && !g.noFaqs) {
      fs.writeFileSync(path.join(BACKUP, `${keep.id}.keep.json`), JSON.stringify(keep));
      const { error } = await sb.from('articles').update(patch).eq('id', keep.id);
      console.log(error ? `  ✗ winner update failed: ${error.message}` : `  ✓ winner #${keep.id} updated`);
    }
  }
  if (APPLY) fs.writeFileSync(MAP, JSON.stringify(map, null, 1) + '\n');
  console.log(APPLY ? `\nmap: ${Object.keys(map).length} redirects in ${MAP}` : '\n(dry run — add --apply to execute)');
})().catch(e => { console.error(e.message); process.exit(1); });

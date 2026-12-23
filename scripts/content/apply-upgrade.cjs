/* Apply article upgrades (GEO v2 or packaging) to Supabase — base-language aware.
 *
 * Usage (from repo root):
 *   node scripts/content/apply-upgrade.cjs <dir> [--only=<id>] [--dry]
 *   <dir>/upgrades/*.json  — each file: { "<id>": { "date": "2027-01-05", "locales": { "<loc>": {...} } } }
 *
 * Per-locale fields (all optional):
 *   title, summary        replace
 *   content               FULL replacement of the body (GEO v2 rewrite)
 *   tldr                  prepended to the body if it has no "**Quick answer:**" yet (ignored when content is given)
 *   faqs                  appended, deduped by question text
 *   faqsReplace           replaces the FAQ list entirely
 *
 * WHERE EACH LOCALE IS WRITTEN — the bug this file fixes:
 *   Global/Morocco articles keep ARABIC in the base columns and English in translations.en.
 *   Country-targeted articles (audience india/pakistan/…) keep ENGLISH in the base columns and
 *   have NO translations.en. We detect the base language per row (Arabic-script ratio of the base
 *   content); the base-language locale goes to the base columns, every other locale to translations[loc].
 *   Writing translations.en on an English-base row would hide its body (that broke #185 once).
 *
 * Safety: every touched row is backed up to <dir>/backups/<id>.json before the update.
 * A locale not listed in translations._meta.locales is never added, unless the entry has "addLocales": true.
 * "audience": "global" in the entry updates _meta.audience (needed when a morocco article is widened,
 * otherwise enforce-article-locales.mjs would delete the new locales again).
 * Complete translations that are skipped because of a missing flag are reported as SKIPPED.
 */
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const DIR = args.find(a => !a.startsWith('--'));
const ONLY = (args.find(a => a.startsWith('--only=')) || '').slice(7) || null;
const DRY = args.includes('--dry');
if (!DIR) { console.error('usage: apply-upgrade.cjs <dir> [--only=id] [--dry]'); process.exit(1); }

const env = Object.fromEntries(
  fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter(l => l.includes('='))
    .map(l => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; })
);
const { createClient } = require('@supabase/supabase-js');
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

const MARK = '**Quick answer:**';

function baseLanguage(row) {
  const s = String(row.content || row.title || '');
  const letters = (s.match(/\p{L}/gu) || []).length || 1;
  const arabic = (s.match(/[\u0600-\u06FF]/g) || []).length;
  if (arabic / letters > 0.3) return 'ar';
  // Non-Arabic base: country articles are English-base. If a translations.en body also exists,
  // the row is ambiguous — refuse rather than guess.
  return 'en';
}

function mergeLocale(cur, up) {
  const out = { ...cur };
  if (up.title) out.title = String(up.title).trim();
  if (up.summary) out.summary = String(up.summary).trim();
  if (up.content) {
    out.content = String(up.content).trim();
  } else if (up.tldr && !String(out.content || '').includes(MARK)) {
    out.content = String(up.tldr).trim() + '\n\n---\n\n' + (out.content || '');
  }
  if (Array.isArray(up.faqsReplace) && up.faqsReplace.length) {
    out.faqs = up.faqsReplace.filter(f => f && f.q && f.a);
  } else if (Array.isArray(up.faqs) && up.faqs.length) {
    const existing = Array.isArray(out.faqs) ? out.faqs : [];
    const have = new Set(existing.map(f => String(f.q || '').trim().toLowerCase()));
    out.faqs = existing.concat(up.faqs.filter(f => f && f.q && f.a && !have.has(String(f.q).trim().toLowerCase())));
  }
  return out;
}

(async () => {
  const upDir = path.join(DIR, 'upgrades');
  const upgrades = {};
  for (const f of fs.readdirSync(upDir).filter(f => f.endsWith('.json'))) Object.assign(upgrades, JSON.parse(fs.readFileSync(path.join(upDir, f), 'utf8')));
  let ids = Object.keys(upgrades);
  if (ONLY) ids = ids.filter(id => id === ONLY);
  const bdir = path.join(DIR, 'backups'); fs.mkdirSync(bdir, { recursive: true });
  console.log(`${DRY ? '[dry] ' : ''}applying ${ids.length} articles`);
  let ok = 0, fail = 0;
  for (const id of ids) {
    const up = upgrades[id];
    const { data: row, error } = await sb.from('articles').select('*').eq('id', id).single();
    if (error || !row) { console.log(`  #${id} LOAD FAIL ${error && error.message}`); fail++; continue; }
    const tr = row.translations || {};
    const metaLocs = (tr._meta && tr._meta.locales) || [];
    const base = baseLanguage(row);
    if (base === 'en' && tr.en && tr.en.content) { console.log(`  #${id} AMBIGUOUS (non-Arabic base AND translations.en) — skipped`); fail++; continue; }
    const patch = { translations: { ...tr } };
    const touched = [];
    const added = [];
    const skipped = [];
    for (const [loc, upLoc] of Object.entries(up.locales || {})) {
      if (!metaLocs.includes(loc)) {
        // New locale: only with "addLocales": true in the upgrade entry, and only a complete translation.
        if (!up.addLocales || loc === base || !(upLoc.title && upLoc.summary && upLoc.content && Array.isArray(upLoc.faqsReplace))) { skipped.push(loc); continue; }
        added.push(loc);
      }
      if (loc === base) {
        const m = mergeLocale({ title: row.title, summary: row.summary, content: row.content, faqs: row.faqs }, upLoc);
        Object.assign(patch, { title: m.title, summary: m.summary, content: m.content, faqs: m.faqs });
        touched.push(loc + '(base)');
      } else {
        const cur = tr[loc] || {};
        patch.translations[loc] = mergeLocale({ title: cur.title, summary: cur.summary, content: cur.content, faqs: cur.faqs }, upLoc);
        touched.push(loc);
      }
    }
    if (added.length) {
      patch.translations._meta = { ...(tr._meta || {}), locales: [...metaLocs, ...added] };
      touched.push('+' + added.join('+'));
    }
    if (up.audience && up.audience !== (tr._meta || {}).audience) {
      patch.translations._meta = { ...(patch.translations._meta || {}), audience: up.audience };
      touched.push('audience=' + up.audience);
    }
    if (skipped.length) console.log(`  #${id} SKIPPED locales not in _meta: ${skipped.join(',')} (addLocales missing?)`);
    if (up.date) patch.date = up.date;
    if (DRY) { console.log(`  #${id} [dry] base=${base} would touch [${touched.join(',')}]`); ok++; continue; }
    fs.writeFileSync(path.join(bdir, `${id}.json`), JSON.stringify(row));
    const { error: uerr } = await sb.from('articles').update(patch).eq('id', id);
    if (uerr) { console.log(`  #${id} UPDATE FAIL ${uerr.message}`); fail++; continue; }
    ok++;
    console.log(`  #${id} ok base=${base} [${touched.join(',')}] date=${up.date || row.date}`);
  }
  console.log(`DONE ok=${ok} fail=${fail}`);
})();

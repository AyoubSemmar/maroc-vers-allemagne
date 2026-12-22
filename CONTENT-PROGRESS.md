# Content programme — progress tracker

Source of truth for the 29-batch schedule in `CONTENT-MAP-600.md`. Update after every step.
Rules: **no paid APIs** (no ANTHROPIC_API_KEY, no Replicate — Pexels images only; subagents write all text). Commit locally freely; **push/deploy only with the owner's explicit OK**.

Pipeline: `scripts/content/` (topics → subagent-written JSON per locale in `scripts/out/map/<batch>/articles/<slug>/<loc>.json` → `GEN_DIR=scripts/out/map/<batch> node scripts/gen20-validate.mjs` → `GEN_DIR=… node scripts/gen20-insert.mjs`).

## Status

| # | Batch | Status | Notes |
|---|---|---|---|
| 1 | Setup + merges | in progress | |
| 2 | N-Diaspora (Ramadan deadline: live by mid-Jan 2027) | todo | |
| 3 | U1 striking-distance 1–20 | todo | |
| 4 | N1 Pillars + Morocco | todo | |
| 5 | U2 | todo | |
| 6 | N2 Turkey + India + core visa | todo | |
| 7 | U3 | todo | |
| 8 | N3 Visa + citizenship | todo | |
| 9 | U4 | todo | |
| 10 | N4 Professions A | todo | |
| 11 | U5 | todo | |
| 12 | N5 Professions B | todo | |
| 13 | U6 | todo | |
| 14 | N6 Ausbildung | todo | |
| 15 | N7 Jobs + applications | todo | |
| 16 | N8 Applications + study | todo | |
| 17 | N9 Money | todo | |
| 18 | N10 Insurance, health, family | todo | |
| 19 | N11 Housing + phone | todo | |
| 20 | N12 Admin + driving | todo | |
| 21 | N13 Language | todo | |
| 22 | N14 Cities + tax | todo | |
| 23–24 | R1–R2 Chancenkarte-from-X | todo | |
| 25–29 | R3–R7 remaining upgrades | todo | |

## Batch 1 steps
- [x] Official-source whitelist → `scripts/content/official-sources.json` (65 HTTP-200 + 7 browser-verified; 10 "verify-at-use": TLScontact, iDATA, VFS, consulat.ma, APS India, some diplo hosts). Embassy hosts: rabat.diplo.de, kairo.diplo.de, india/pakistan.diplo.de.
- [x] Hardened apply script → `scripts/content/apply-upgrade.cjs` (dry-tested #185 en-base, #265 ar-base)
- [x] 10 merge groups applied (14 losers hidden, backups in `scripts/out/map/b1/backups/`), commit 5fbd740. **Deferred to U1** (winner shorter than loser — rewrite winner absorbing loser body first, then merge): 207←7, 197←196, 215←32, 198←143. Note #224 lost uk/sq/id from #381 → add those locales in U1.
- [x] Redirect map `lib/merged-articles.json` wired into `next.config.ts` (verified on dev: /en/articles/30 → 308 /en/articles/177). Needs deploy.
- [ ] STU-01 student-visa hub (`scripts/out/map/b1`, topics.json ready): EN writer launched → then 14 translations → validate → check-links → insert → hide 36 student-visa pages NOT in the keep list (keep: 263,258,247,279,233,227,274,272,293,260,259,205,218,228,237,221,216,217) via a merge group into the hub id + redirects

- [x] **Hub inserted as #388** (15 loc, Pexels). 36 country pages hidden → 388 via `scripts/out/map/b1/sv-hub-group.json` (merge-articles.cjs `noFaqs`); #159 and #235 deliberately NOT hidden (they matched the slug filter but are general guides). lib/merged-articles.json = 50 redirects. 14 live articles relinked to winners (`scripts/content/relink-merged.cjs`, backups in scripts/out/map/relink-backups/).
- [x] **APS fix applied** to #178 (rewritten), #218, #216 (all locales; also €11,904, 140/280 work days).
- [x] Remonstration: 19 articles sentence-fixed + applied 2026-12-22 (file moved to remon-fix/applied/). [x] #160 APPLIED 2026-12-22 (12 loc, renders; #244→160 redirect ok). Was: EN rewrite done (`remon-fix/160/en.json`, base of #160 is **ar**), 11 Sonnet translations running → build `remon-fix/upgrades/160.json` {"160":{"date","locales":{<12 locales>:{title,summary,content,faqsReplace}}}} → apply.
- [ ] **Remonstration fix** (original note) (abolished worldwide 1 July 2025 — Auswärtiges Amt): #160 (632 impr, 12 loc) full EN rewrite → then 11 translations (Sonnet) → apply; 19 other articles sentence fixes → `scripts/out/map/b1/remon-fix/upgrades/remon19.json` → apply. Also still open from the APS fixer: #218 names service2.diplo.de (maybe outdated), #216 mentions an Alexandria consulate + "(2025)" headings → U-batch.
- [x] Hub EN written (57-char title, 54 country rows, 7 FAQs, check-links clean). [ ] 14 translations (5 agents launched).
- [ ] **APS correctness fix** (found by hub writer, verified by web search: APS = China, India, Vietnam, Mongolia ONLY): #178 "APS Pakistan" (328 impr) rewritten to answer "not needed — what to do instead"; APS claims removed from kept pages #218 Pakistan & #216 Egypt. Output `scripts/out/map/b1/aps-fix/upgrades/aps.json` → apply with `node scripts/content/apply-upgrade.cjs scripts/out/map/b1/aps-fix`. (Bangladesh/Indonesia/Ghana/Thailand/Taiwan pages with the same false claim get hidden by the hub merge.) Also: APS India (#152) should mention the 70% Class XII rule from WS 2026/27 — do in U-batch.

## Later-batch notes
- #127 Deutschlandticket title still says €58 → €63 (2026) / €66.80 from Jan 2027 — fix in its U-batch.
- #199 Brutto/Netto: 2027 tax allowance (€12,564 plan) awaited Bundestag/Bundesrat on 18 Dec 2026 — refresh #199 once decided.
- Rundfunkbeitrag: KEF recommended €18.64 from 2027, not yet adopted — recheck.

## Batch 5 = U2 (started 2026-12-22)
- Queue items 21–40 (u-queue.json): 211, 94, 368, 134, 82, 174, 97, 81, 90, 124, 58, 387, 86, 199, 37, 141, 208, 29, 46, 48 (all Arabic-base; 134/387/86 = ar/fr/en/de; 368/97/46 = 15 loc; rest 12 loc). Sources dumped to scripts/out/map/src/.
- link-targets.tsv regenerated (356 live, adds 403–416, drops merged 7/32/143/196): `node scripts/content/build-link-targets.cjs`. UPGRADE-BRIEF known facts + new pillar ids updated.
- [x] EN upgrades — all 20 done (A 94/86/90/199, B 368/37/141/46, C 82/81/174/29, D 211/58/124/97, E 134/387/208/48) → scripts/out/map/u2/<id>/en.json. #387 keeps one commercial link to madeingermany.ma (as before) — owner may remove.
- [x] Translations (Sonnet, scratch u2t-a*…e*; 14 agents resumed after the usage-limit reset) — all locales; numbers cross-checked vs EN for every file (only formatting false positives)
- [x] verify-upgrade-dir 20/20 OK → build (u2/applied/u2-batch5.json) → dry → APPLIED 20/20 2026-12-22 → dev render 20/20 OK → committed
- **Batch 5 DONE 2026-12-22.** Next: Batch 6 = N2 Turkey + India + core visa (CONTENT-MAP-600.md).

## Batch 4 = N1 pillars + Morocco (started 2026-12-22)
- Topics: `scripts/out/map/b4/topics.json` (14: CIT-01, HOU-01, JOB-01, APP-01, LNG-01, CTY-01, AUS-01 → 15 loc; VIS-04, VIS-05, ADM-09, ADM-14, DRV-03, DRV-05, MON-16 → ar/fr/en/de)
- [x] EN sources — all 14 written (6 Opus writers). Translations: 23 Sonnet agents (scratch b4t-*)
- [x] Translations (Sonnet) — 133 files; numbers cross-checked vs EN for every file
- [x] validate 14/14 → check-links 0 problems → inserted ids 403–416 with Pexels images → renders 200 (15 spot checks) → committed
- Fix applied pre-insert: #412 "honorary consuls e.g. Munich" → Tutzing (Bavaria), per AA list (browser-checked).
- **Batch 4 DONE 2026-12-22.** Next: Batch 5 per CONTENT-MAP-600.md / U2 upgrades.

## Batch 3 = U1 — DONE 2026-12-22 (20 upgrades, 33 apostille fixes, 4 merges, #224 +3 loc)
- Upgrade queue (live, not yet GEO v2, by impressions): `scripts/out/map/u-queue.json` (244). U1 = first 20: 131, 50, 49, 43, 84, 27, 111, 47, 200, 105, 34, 92, 189, 19, 148, 78, 101, 88, 103, 93 (all Arabic-base; 18×12 loc, #101/#88 ×4 loc).
- Brief: `scripts/out/map/UPGRADE-BRIEF.md`; sources dumped by `scripts/content/dump-article.cjs` → scripts/out/map/src/; link targets `scripts/out/map/link-targets.tsv` (346 live).
- [x] EN upgrades → `scripts/out/map/u1/<id>/en.json` — all 20 done 2026-12-22 (#148 Blue Card 2027 €53,100/€48,108.60 hedged as "expected", not yet in Bundesanzeiger)
- [x] Translations (Sonnet) — all 20 articles × all locales, verified and APPLIED 2026-12-22 (u1/applied/u1-ab.json, u1-cd.json); dev render checked
- [x] **Apostille correction — APPLIED 2026-12-22: 33 articles** (#158 rewritten; #326 China reversed: apostille works since 7 Nov 2023, APS only hedged for Chancenkarte; 31 passage-level fixes; files in fix-apostille/applied/). Not covered by the table, left as is: #363 Senegal, #371 Ethiopia. Original note: Germany objected to Morocco/Tunisia/Algeria/India/Pakistan/… apostilles (HCCH verified) → `scripts/content/apostille-germany.md`, rule 11 in WRITER-BRIEF. 57 live articles mention apostille: #158 full rewrite (Opus) → `scripts/out/map/fix-apostille/158/`; 3 Sonnet fixers → `scripts/out/map/fix-apostille/upgrades/apost-g1/g2/g3.json` (dry-run only). Then review → apply-upgrade.cjs scripts/out/map/fix-apostille → move to applied/.
- [x] Built + applied (see above)
- [x] Merges DONE 2026-12-22: 207←7, 197←196, 215←32, 198←143 — winners rewritten (Opus) + 12 loc (Sonnet), applied; losers hidden + redirects in lib/merged-articles.json (54, need deploy); relink-merged applied (11 articles). #224 +uk/sq/id applied (apply-upgrade.cjs now supports addLocales).
- [x] (Batch 1 leftovers handled above)

## Batch 1 — DONE 2026-12-22 (merges, hub #388, APS + remonstration corrections). Author name normalised to Latin "Ayoub Semmar" in all files + DB rows 388–402.

## Batch 2 — DONE 2026-12-22: 14 articles inserted #389–#402 (103 locale files, Pexels images); dev-render checked (ar/tr/zh/ur/de/fr 200 + tables). Translators: Opus wave 1, Sonnet wave 2 — Sonnet passed the untranslated-paragraph/H2/FAQ check, so **Sonnet for all translations from now on**.
## Batch 2 (original notes)
- Topics: `scripts/out/map/b2/topics.json` (14), facts: `scripts/out/map/b2/FACTS.md` (dates, 12-city fasting table, 2027 holidays, law)
- [x] EN sources — all 14 written 2026-12-22 (check-links clean; antidiskriminierungsstelle.de is bot-blocked 403 but real → in b2/extra-sources.txt)
- [ ] Translations wave 1 launched: COM-01..04 → ar/tr/de/ur/id; rest → ar, tr, de, fr. **Wave 2 still to launch**: es (cities, emergency, holidays, finance, headscarf), ur (same 5), id (cities, emergency, holidays, headscarf), pt/fa/ru/hi/zh/uk/sq (cities, emergency, holidays). Use translation-plan.mjs to see exactly what is missing. Give every agent its own scratch subfolder (parallel agents overwrote shared scratch files).
- [ ] Translations (~89 files) — see `GEN_DIR=scripts/out/map/b2 node scripts/content/translation-plan.mjs`
- [ ] validate (`scripts/gen20-validate.mjs`) → links (`scripts/content/check-links.mjs --fix`) → insert (`scripts/gen20-insert.mjs`)

## Shared tooling (all batches)
- `scripts/content/WRITER-BRIEF.md` — GEO v2 standard + JSON format for every subagent
- `scripts/content/check-links.mjs` — pre-insert link audit (internal ids visible/merged, external whitelisted or live)
- `scripts/content/translation-plan.mjs` — missing locale files per batch
- `scripts/pexels-image.mjs` now honours `topic.imageQuery`

## Deploy log
| Date | Commit | What went live |
|---|---|---|

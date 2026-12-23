# Content programme — progress tracker

Source of truth for the 29-batch schedule in `CONTENT-MAP-600.md`. Update after every step.
Rules: **no paid APIs** (no ANTHROPIC_API_KEY, no Replicate — Pexels images only; subagents write all text). Commit locally freely; **push/deploy only with the owner's explicit OK**.

Pipeline: `scripts/content/` (topics → subagent-written JSON per locale in `scripts/out/map/<batch>/articles/<slug>/<loc>.json` → `GEN_DIR=scripts/out/map/<batch> node scripts/gen20-validate.mjs` → `GEN_DIR=… node scripts/gen20-insert.mjs`).

## Status

| # | Batch | Status | Notes |
|---|---|---|---|
| 1 | Setup + merges | done 2026-12-22 | |
| 2 | N-Diaspora (Ramadan deadline: live by mid-Jan 2027) | done 2026-12-22 | ids 389–402 (needs deploy before mid-Jan) |
| 3 | U1 striking-distance 1–20 | done 2026-12-22 | |
| 4 | N1 Pillars + Morocco | done 2026-12-22 | ids 403–416 |
| 5 | U2 | done 2026-12-22 | 20 upgrades, commit 25f67c8 |
| 6 | N2 Turkey + India + core visa | done 2026-12-22 | ids 417–429 |
| 7 | U3 | done 2026-12-22 | 20 upgrades |
| 8 | N3 Visa + citizenship | done 2026-12-22 | ids 430–443 |
| 9 | U4 | done 2026-12-22 | 20 upgrades |
| 10 | N4 Professions A | done 2026-12-22 | ids 444–461 |
| 11 | U5 | done 2026-12-22 | 20 upgrades (132 locale versions) |
| 12 | N5 Professions B | done 2026-12-22 | ids 462–478 |
| 13 | U6 | done 2026-12-22 | 20 upgrades (178 locale versions) |
| 14 | N6 Ausbildung | done 2026-12-22 | ids 479–499 |
| 15 | N7 Jobs + applications | done 2026-12-22 | ids 500–515 |
| 16 | N8 Applications + study | done 2026-12-22 | ids 516–531 |
| 17 | N9 Money | done 2026-12-23 | ids 532–547 |
| 18 | N10 Insurance, health, family | done 2026-12-23 | ids 548–563 |
| 19 | N11 Housing + phone | done 2026-12-23 | ids 564–577 |
| 20 | N12 Admin + driving | done 2026-12-23 | ids 578–591 |
| 21 | N13 Language | done 2026-12-23 | ids 592–605 |
| 22 | N14 Cities + tax | DONE | 20 new (#606–625), 142 locale versions |
| 23 | R1 Chancenkarte-from-X (1/2) | DONE | 16 upgrades (41 locale versions) |
| 24 | R2 Chancenkarte-from-X (2/2) + #154/#190 | DONE | 17 upgrades (43 locale versions) + native-speaker fix #312/#367 |
| 25–34 | R3–R11 remaining upgrades + 40 salary pages | DONE 2026-12-23 | all live |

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

## Batch 8 = N3 Visa + citizenship (started 2026-12-22)
- Topics: `scripts/out/map/b8/topics.json` (14, 86 files): VIS-07 eg- (ar,en,de; audience egypt), VIS-13 al- (sq,en,de; audience albania), CIT-05 (en,es,pt,de), VIS-10/VIS-11/CIT-04/CIT-08 Core+hi,ur, CIT-03 Core+fa,ur, VIS-14/VIS-15/CIT-02/CIT-06/CIT-07/CIT-10 Core.
- Overlap check: links instead of duplicates — #160 (after refusal), #403 citizenship pillar, #424 Turks, #170 OCI, #93/#150/#156 permanent residence, #216/#310 Egypt, #102 baby.
- Writer task `b8/WRITER-TASK.md`. Writers (Opus): W1 VIS-07/13, W2 VIS-10/11, W3 VIS-14/15, W4 CIT-02/03/06, W5 CIT-04/05/07, W6 CIT-08/10.
- [x] EN sources 14/14 (W2 VIS-10/11, W4 CIT-02/03/06, W5 CIT-04/05/07 also done). 49 new official URLs → b8/extra-sources.txt (all 200, or bot-blocked diplo.de/auswaertiges-amt/bva/destatis pages verified in browser by writers or me). Earlier notes — done: VIS-14, VIS-15 (AufenthV §45 €93/96/98/100 and §47 €13 checked vs law text), CIT-08, CIT-10, VIS-07 (Cairo: TLScontact/Auslandsportal/embassy channels), VIS-13 (BeschV §26 quota 50,000 checked vs law; cut to 25,000 proposed in Bundesrat Drs. 636/26 but not adopted as of 22 Dec — **recheck in Jan 2027**)
- [x] Translations 72/72 (Sonnet, b8t-1…18), every file number-checked vs EN (missing: none). Removed 2 padded sentences the ar translator added to CIT-06 to hit the length ratio.
- [x] translation-plan (0 missing) → gen20-validate 14/14 → check-links 86 files, 0 problems → gen20-insert ids 430–443 (Pexels) → render 86/86 OK on localhost
- Follow-ups: recheck BeschV §26 Westbalkan quota (50,000 → 25,000 proposal) Jan 2027; CIT-05 BVA processing time hedged; CIT-04 home-country rules hedged "confirm with your consulate"; CIT-06 Stuttgart figure is press (labelled).
- **Batch 8 DONE 2026-12-22.** Next: Batch 9 = U4 (u-queue items 61–80, skip ids already upgraded).

## Batch 7 = U3 (started 2026-12-22) — DONE
- Queue items 41–60 with #197 swapped for #170 (197 already rewritten in the Batch 3 merge): 15, 135, 175, 129, 385, 128, 312, 179, 107, 263, 191, 187, 110, 118, 115, 161, 149, 367, 102, 170. Locales: 135/385 = 15 loc; 15/312 = ar/fr/en/de; 263/367 = fr/en/de (EN base); 191/187 = ur/en/de (EN base); 170 = hi/en/de (EN base); rest 12 loc. 165 translations. Sources in scripts/out/map/src/.
- UPGRADE-BRIEF updated with pillar ids 417–429.
- [x] EN upgrades (Opus: A 15/175/179/107, B 135/385/129/128, C 312/367/263/170, D 191/187/161/149, E 110/118/115/102) → scripts/out/map/u3/<id>/en.json — 20/20 done
  - B notes: #135 removed invented "BAG 2 AZR 499/12" ruling; antidiskriminierungsstelle.gov.de/EN/... returns 403 to curl → whitelist it; #129 fines checked vs BKatV annex; #385 2027 Blue Card values hedged "expected". TzBfG §15(6) continuation rule verified (current numbering).
  - A done (15/175/179/107; §18(4) "+6 months" checked against the law text). C done (312/367/263/170). D done (191/187/161/149). E done (110/118/115/102; Kindergeld 2027 €267 + childless care surcharge 0.9% hedged as "planned" — recheck after Bundesrat 18 Dec). B running.
- [x] Translations (Sonnet, u3/TRANSLATOR-TASK.md, private scratch subfolders) → u3/<id>/<loc>.json — launched: A group (u3t-a1…a7), C group (u3t-c1…c3), D group (u3t-d1…d5), E group (u3t-e1…e8), B group (u3t-b1…b9). Numbers cross-checked per file as they land (only word/lakh-format false positives so far).
- Writer notes: many new official URLs (gesetze-im-internet §§ TzBfG/AGG/ArbSchG/BetrVG/§36/anlage, zab.kmk.org, jaunde.diplo.de, rabat.diplo.de, pakistan.diplo.de, goethe.de/ins/pk, sbp.org.pk RDA, bundesbank, indianembassyberlin, AA consular-services-portal) → collect into u3/extra-sources.txt after check-links. #161 has 7 internal links (incl. 160 remonstration) — acceptable.
- [x] Link check of all 82 external URLs in u3 en.json: diplo.de / auswaertiges-amt (400 to curl, whitelisted/browser-verified), sbp.org.pk + goethe.de/ins/pk (403 bot block, writer-loaded) OK. **arbeitsagentur.de/en/welcome was a real 404** → replaced by https://www.arbeitsagentur.de/en/home everywhere: new script `scripts/content/replace-url.cjs` applied to DB (#19, 27, 34, 111, 207, 420; backups scripts/out/map/url-backups/), official-sources.json and 71 local JSON copies.
- [x] Translations 165/165 (185 files incl. en) — numbers cross-checked for every file (false positives only: time formats "20 h 00", lakh grouping 1,18,000 / 2,46,000, Arabic "السبعين"); no non-Western digits.
- [x] verify-upgrade-dir 20/20 OK → build (u3/applied/u3-batch7.json, warnings 0) → dry ok=20 → APPLIED 20/20 2026-12-22 → dev render 20/20 OK (+ en for 263/107/170) → committed
- Follow-ups: #102 Kindergeld 2027 (€259→€267) and #118 childless care surcharge (0.6→0.9%) hedged as "planned" — update once Bundesrat 18 Dec 2026 result is published. #385 2027 Blue Card thresholds hedged "expected" — update when BMI publishes.
- **Batch 7 DONE 2026-12-22.** Next: Batch 8 = N3 Visa + citizenship (VIS-07/10/11/13/14/15, CIT-02…08, CIT-10).

## Batch 6 = N2 Turkey + India + core visa (started 2026-12-22) — DONE
- Topics: `scripts/out/map/b6/topics.json` (13): VIS-01, VIS-02, JOB-06 → ar,fr,en,de,es,tr,hi,ur (global); VIS-03 → ar,fr,en,de,es,tr,ur (global); VIS-06, VIS-12, ADM-10, CIT-09, DRV-04, MON-15 → tr,en,de (audience turkey, EN base); VIS-08, LNG-02 → hi,en,de (india); VIS-09 → ur,en,de (pakistan). 58 files total.
- Common writer task: `scripts/out/map/b6/WRITER-TASK.md`. Writers (Opus): W1 VIS-01/02, W2 VIS-03/JOB-06, W3 VIS-06/12/ADM-10, W4 CIT-09/DRV-04/MON-15, W5 VIS-08/09/LNG-02.
- [x] EN sources → b6/articles/<slug>/en.json — 13/13 done. New official URLs checked (browser / check-links live) → b6/extra-sources.txt (32 URLs; Goethe India, tuerkei.diplo.de iDATA €39.92, EEAS cascade, FeV Anlage 11 — Turkey NOT listed).
- [x] Translations (Sonnet) — 45 files, 16 agents; numbers cross-checked vs EN for every file (only formatting/ordinal false positives)
- [x] translation-plan 0 missing → validate 13/13 (58 files) → check-links 0 problems → inserted **ids 417–429** with Pexels images → renders OK (13 locale spot checks + en for 3) → link-targets.tsv rebuilt (369 live) → committed
- New ids: 417 visa fees, 418 D-visa checklist, 419 Schengen visit visa, 420 job offer/invitation myth, 421 iDATA, 422 Turkish citizens visa/green passport, 423 Turkish consulates, 424 Turks & citizenship/Mavi Kart, 425 Turkish licence, 426 German pension in Turkey, 427 work visa India, 428 work visa Pakistan, 429 Goethe India.
- Follow-ups: konsolosluk.gov.tr deep links (#423) show the consulate selected in the visitor's session; recheck #423 military-service amount after 1 Jan 2027.
- **Batch 6 DONE 2026-12-22.** Next: Batch 7 = U3 (striking-distance queue items 41–60).

## Batch 5 = U2 (started 2026-12-22) — DONE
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

## Batch 9 = U4 (started 2026-12-22)
- Queue items 62–81 (61 = #170 done in U3): 240, 177, 13, 96, 201, 57, 359, 125, 38, 335, 188, 22, 219, 180, 383, 184, 122, 382, 73, 39. Sources dumped to scripts/out/map/src/. 175 translations (219/383 = 15 loc; 13/96/22 = ar/fr/de; 359 = fr/ar/de; 335 = de; 382 = es/de; rest 12 loc).
- UPGRADE-BRIEF.md now lists pillars 430–443. Translator task: u4/TRANSLATOR-TASK.md.
- Writers (Opus): W1 240/96/219/383, W2 359/335/382/13, W3 177/180/188/125, W4 38/39/22/57, W5 201/184/122/73.
- [x] EN 20/20 — W1 240/96/219/383 (§30 A1 exemptions incl. §18a/b spouses; Regelbedarf 563/506; GKV Zusatzbeitrag 2027 2.9%; taxable pension share §22 EStG), W2 359/335/382/13 (points table checked vs §20b annex; embassy specifics Tunis/Nairobi/Lima; Lima checklist says €1,092). FOLLOW-UP: #411 says legalisation rarely needs a translation, but Rabat embassy note (used in #96) says a translation is usually needed — align #411. Earlier: 38, 39, 22, 57 (W4), 177, 180, 188, 125 (W3; many legal corrections e.g. §18a = any qualified job, Blue Card change reporting = first 12 months), 201, 184, 122, 73 (W5; §9d BÄO Kenntnisprüfung default; DAAD sites offline after 17 Dec cyberattack — not cited, recheck DAAD entries in official-sources.json). W4 notes: reporting threshold for payments abroad now €50,000 per AWV §67; all bank rates/provider fees removed, examples labelled illustrative)
- [x] Translations 175/175 (Sonnet u4t-1…40), all number-checked vs EN. Fixes: removed padding clause from 201/ar (ratio 0.848, faithful); Persian-script digits normalised in 122/219/383 fa; 22/ar grammar; 180 zh title ≤32. Detail: launched u4t-1…6 (38/39/57 all 11 loc, 22 ar/fr/de), u4t-7…17 (177/180/188/125 all 11 loc; zh done+numchecked, 180 zh title shortened to 32). All translator groups launched: u4t-18…40 (201/184 & 122/73 all pairs + zh u4t-20…30; 240 u4t-31…33; 219/383 u4t-34…40; 96+13 u4t-18; 359/335/382 u4t-19). Number-checked & clean so far: 38/39/57 all 11 loc, 22 ar/fr/de (ar grammar slip fixed), 177/180/188/125 all 11 loc (180 zh title shortened). numcheck false positives: zh 万 notation (38), ar word السابع (22).
- [x] verify-upgrade-dir 20/20 OK → URL check (52 new URLs; 15 non-200 = bot blocks on diplo.de/bafin/bzst/kas/deutschlandstipendium/ADS/bsg, sample verified in browser) → build (0 warnings; NB output file needs .json extension) → dry ok=20 → apply ok=20 → render 195/195 OK
- **Batch 9 DONE 2026-12-22.** Next: Batch 10 = N4 Professions A.

## Batch 10 = N4 Professions A (started 2026-12-22)
- Topics: `scripts/out/map/b10/topics.json` (PRO-01…18, 120 files = 102 translations). Slugs follow the live series `g-working-as-a-<x>-in-germany-salary-visa-and-demand`, category jobs, audience global. Locales: Core (01, 09, 10, 12), Core+hi (02–08), ar/fr/en/de/tr (11), Core+ur (13, 14), Core+ur+hi (15), ar/fr/en/de/sq/uk (16), Core+sq (17, 18).
- Writer task `b10/WRITER-TASK.md` (pay from Entgeltatlas/Tarif, honest visa routes for low-skilled jobs). Writers (Opus): W1 02/04/05, W2 06/07/08, W3 01/03/09, W4 10/11/12, W5 13/14/15, W6 16/17/18.
- [x] EN 18/18 → b10/articles/<slug>/en.json. PRO-10/11/12 (W4): €1,048 gross Ausbildung-pay threshold (2026) verified in browser on make-it-in-germany.com training page; its URL switched to the final /en/visa-recognition/visa-types/training (old path redirects). NRW retail table from tarifvertrag-online.de citing ver.di — labelled portal. — done: PRO-02/04/05 (W1; pay from Entgeltatlas codes 43353/43383/43384/43323/43414, data year 2025). FACT: 2027 pension contribution ceiling €8,850/month verified on DRV (Bundesrat 20 Nov 2026) → expected 2027 Blue Card €53,100 / €48,108.60; added to UPGRADE-BRIEF; sent to W2/W3. FOLLOW-UP: update #385 and other Blue Card articles with expected 2027 values. Done: PRO-06/07/08 (W2; Entgeltatlas 43223/43224, 71393, 43394, 23223/23224; spot-check later: PMP/PRINCE2/IPMA bodies, Ingenieur title). Done: PRO-01/03/09 (W3; Entgeltatlas 73134/73184, 25214, 92112-92194; §206 BRAO annex 1, RDG §10, EuRAG §11; FOLLOW-UP: TalentRocket big-law figures came from search snippets only, labelled as portal data — RESOLVED: W3 loaded talentrocket.de/gehalt/gehalt-in-der-grosskanzlei--informationen, figures confirmed (Stand April 2026); only the source label got more specific, no translation patch needed). Done: PRO-16/17/18 (W6; BA seasonal agreements only Georgia + Moldova, none with Morocco; no construction Mindestlohn since 2021; roofing Mindestlohn 2 €17.10 in 2027) — W6 fixes done (Emre kalfalık hedged as needing confirmation; 2027 Sachbezug values labelled as reported by health insurers — SvEV page still shows 2026: FOLLOW-UP recheck SvEV §2 in Jan 2027). Done: PRO-13/14/15 (W5; cleaning-sector minimum wage expired 31 Dec 2026 after failed talks 8 Dec → only €14.60 for new hires — FOLLOW-UP: recheck Gebäudereinigung deal in Jan 2027 and update the cleaner article #456; security wages from BAnz AVE BW + BE-BB; courier §73 PostG, FeV Anlage 11).
- [x] Translations 102/102 (Sonnet b10t-1…19), all number-checked vs EN (false positives: ar word-form numerals السبع / السادسة). Fixes: fr titles "Carte bleue" → "Blue Card" (PM, automotive); ar roofer name Emre was rendered عمر → إمره; tr security summary trimmed to 153. Detail: — launched b10t-1/2/3 (PRO-02/04/05 × ar,fr / de,es / tr,hi), b10t-4/5/6 (PRO-06/07/08, same split), b10t-7/8/9 (PRO-01/03/09 × ar,fr / de,es / tr + 03 hi), b10t-10/11/12 (PRO-16/17/18 × ar,fr / de + es(17,18) + uk(16) / sq + tr(17,18)), b10t-13/14/15/16 (PRO-13/14/15 × ar,fr / de,es / tr + 15 hi / ur), b10t-17/18/19 (PRO-10/11/12 × ar,fr / de,es for 10+12 / tr ×3 + 11 de). Number-checked clean so far: PRO-02/04/05 all 6 locales (ar "7" = السبع, word-form false positive), PRO-06/07/08 ar/fr (fr PM title "Carte bleue" → "Blue Card"), PRO-01/03/09 tr + 03 hi.
- [x] extra-sources.txt (34 URLs, all HTTP 200) → translation-plan 0 missing → gen20-validate 18/18, 120 files → check-links 0 problems → slug collisions 0 → gen20-insert Created 18 (ids 444–461, all with Pexels images) → render 120/120 OK → commit → link-targets
- **Batch 10 DONE 2026-12-22** (commits f3a6689 + link-targets 770e9a7). Next: Batch 11 = U5.

## Batch 11 = U5 (started 2026-12-22)
- Next 20 not-yet-upgraded ids from u-queue (items ~81–101): 167, 10, 60, 328, 31, 165, 258, 235, 371, 247, 331, 152, 41, 56, 314, 306, 279, 132, 375, 156. Sources dumped to scripts/out/map/src/. 112 translations (60/31/165/41 = 11 loc; 235/56/156 = 14 loc; 10/258/132 = ar,fr,de; 167/152 = hi,de; 328 fa,de; 331 ru,de; 314 tr,de; 279 es,de; 375 ar,de; 371/247/306 = de).
- UPGRADE-BRIEF now lists professions 444–461. Translator task: u5/TRANSLATOR-TASK.md.
- Writers (Opus): W1 167/152/10/60, W2 235/258/247/279 (247 Italy = EU, fix honestly), W3 328/371/331/314, W4 306/375/165/156, W5 31/41/56/132.
- [x] EN 20/20 — 31/41/56/132 (W5; 31: 2027 contribution values verified, childless care surcharge 0.6→0.9 pts passed Bundesrat 18 Dec 2026 per TK → FOLLOW-UP update #118 accordingly; BMF: employers use 2026 wage-tax formulas in Jan 2027; 41: Rundfunkbeitrag collected quarterly €55.08, payee check since 9 Oct 2025; 56: digital TestDaF structure, €29 combined certificate; 132: invented mosques/addresses removed, only site-verified mosques kept, IZH Hamburg banned July 2024). Earlier: 167/152/10/60 (W1; big corrections: APS does NOT exist for Morocco (old #10 said it did), APS fee ₹18,000 not €100, APS since 1 Nov 2022, anabin has no "H" class, ZAB €208, TUM non-EU fees, DAAD doctoral ~€1,300). #60 DAAD interim link removed (durable wording). FOLLOW-UP Jan 2027: remove DAAD outage notes from #60 once daad.de is back; recheck DAAD entries in official-sources.json. Done: 235/258/247/279 (W2; Rome embassy handles all Italy visas, Milan CG none; Tunis: all docs need German translation, Germany-only blocked accounts; Lima: in-person, Peruvian apostilles accepted; 235: student applicant visa §17, Consular Services Portal). Done: 306/375/165/156 (W4; Chancenkarte points table corrected vs §20b annex, Manila/Beirut specifics; 165 B1 not A1–A2, fee €109 §44a AufenthV; 156 skilled-worker NE after 3 years not 4, fees per §§44/45 AufenthV). Done: 328/371/331/314 (W3; all share the official §20b Anlage points table; Iran: embassy in restricted mode, TLS waiting lists, EU sanctions reimposed Sept 2025; Russia: St Petersburg CG closed 18 Sept 2026, Russian bank accounts no longer accepted, Goethe stopped in Russia 13 Sept 2026; Ethiopia: documents cannot be legalised, verification ≥6 months; Turkey: invented points table replaced, iDATA only provider). Add gesetze-im-internet.de/aufenthg_2004/anlage.html to official-sources.json.
- [ ] Translations (Sonnet) — launched u5t-1…5 (167/152 hi,de; 10 ar,fr,de + 60 ar; 60 fr,de,es / tr,fa,pt / ru,hi,ur,zh); u5t-6…18 (306 de; 375 ar,de; 247 de; 258 fr,ar,de; 279 es,de; 165 ×11; 156 ×14; 235 ×14); u5t-19/20 (328 fa,de; 331 ru,de; 314 tr,de; 371 de); u5t-21…31 (31 ×11, 41 ×11, 56 ×14, 132 ar,fr,de).
- [x] 112 translations, all number-checked (41 ar/fa "15th" written as a word = false positive)
- [x] verify-upgrade-dir 20/20 OK
- [x] URLs: 35 extra (u5/extra-urls.txt); 18 non-diplo HTTP 200; 17 diplo.de verified in built-in browser (correct page titles)
- [x] build u5-batch11.json → apply --dry → apply: ok=20 fail=0; build file in u5/applied
- [x] render: 132/132 OK on localhost
- **Batch 11 DONE 2026-12-22.** Next: Batch 12 = N5 Professions B.
- [ ] numcheck → verify-upgrade-dir → URL check → build-upgrade-from-dir (outName .json) → apply --dry → apply → render → commit

## Batch 12 = N5 Professions B (started 2026-12-22)

- Dir: scripts/out/map/b12 (topics.json, WRITER-TASK.md incl. "Batch 12 specifics", TRANSLATOR-TASK.md). 17 topics PRO-19…35, slugs checked: 0 collisions (max id 461).
- Locales: Core (ar fr en de es tr) for all; + hi for PRO-19/23/24/25/26/30/31; + id for PRO-26; + zh for PRO-31 → 94 translations.
- [x] EN 17 — ALL DONE (W3 last: OTA/ATA — ATA-OTA-G, TVöD-P; Pflegehelfer — PflegeArbbV 7 minimums €16.95/18.26/21.58 from 1 Jul 2027, new federal Pflegefachassistenz training from 1 Jan 2027; OT — Ergotherapeutengesetz (path bearbthg), Engpass 2.7). Writers: W1 PRO-19/20/21, W2 22/23/24, W3 25/26/27, W4 28/29/35, W5 30/31/32, W6 33/34. DONE: W5 (chemist, postdoc — TV-L E13 €4,854.56–6,899.98 from 1 Mar 2027 per NRW table, WissZeitVG reform passed Bundestag 12 Nov 2026; pilot — Entgeltatlas codes 52313/52314), W6 (flight attendant — ver.di–BDLS aviation-security deal €18.01–25.90/h 2027; waiter — NRW DEHOGA-NGG 2027 rates, official Ausbildung name "Fachmann/Fachfrau für Restaurants und Veranstaltungsgastronomie"). FOLLOW-UP: Westbalkan quota — cabinet decided 25,000 from 2027 (BR-Drs. 636/26) but Bundesrat reportedly took it off the agenda → recheck in Jan 2027 and update #433.
- W4 DONE (speech therapist — LogopG, Hamburg B2; psychologist — PsychThG §11 non-EU = Kenntnisprüfung only, Psychologe vs Psychotherapeut table; translator — JVEG §9 €93/h, §11 per-line rates, GDolmG, old Land oaths valid in court until 31 Dec 2027).
- W2 DONE (PTA — own law PTAG 2020, not MTBG; ADA-ADEXA 2026 rates, 2027 table not yet published → FOLLOW-UP recheck; MTL/MTR — MTBG, TVöD VKA table valid to 31 Mar 2027; Engpass scores PTA 1.83, MTL 1.33, MTR 2.17).
- W1 DONE (CNC — IG Metall Nov 2026 deal +2.0% from 1 May 2027, machining no longer a shortage occupation (score 1.8); solar — NAV §13 installer register, electrical trade minimum €15.49 in 2027; dental technician — HwO Anlage A no. 37, Engpass 2.2, §18 age-45 rule).
- Translators launched: b12t-29/30 OTA-ATA, b12t-31/32 Pflegehelfer, b12t-33/34 OT; b12t-23/24 CNC, b12t-25/26 solar, b12t-27/28 dental tech; b12t-17/18 PTA, b12t-19/20 MTL, b12t-21/22 MTR; b12t-11/12 speech, b12t-13/14 psychologist, b12t-15/16 translator; b12t-1/2 chemist, b12t-3/4 postdoc, b12t-5/6 pilot, b12t-7/8 flight attendant, b12t-9/10 waiter
- [x] translations 94 (Sonnet, label b12t-N). Number-checked clean (94/94): pilot, flight attendant, waiter, chemist, postdoc, speech, psychologist, translator, PTA, MTL, MTR, CNC, solar, dental tech — all locales (false positives: dental fr "middle 50%", PTA ar "2.5 years" in words). Fixes: chemist fr title (Carte bleue → Blue Card), translator fr summary 157→148. OTA-ATA, Pflegehelfer, OT also clean. de titles of OT and Pflegehelfer: added "Deutschland".
- [x] extra-sources.txt: 56 URLs, all HTTP 200
- [x] translation-plan 0 missing · gen20-validate 17/17 (111 files) · check-links 0 problems · slugs 0 collisions · gen20-insert: Created 17, ids 462–478, all with Pexels images · render 111/111 OK
- **Batch 12 DONE 2026-12-22.** Next: Batch 13 per CONTENT-MAP-600.md.
- FOLLOW-UPS from B12: ADA-ADEXA 2027 PTA table (Jan 2027); TVöD after 31 Mar 2027 (MTL/MTR/OT/OTA articles); WissZeitVG reform entry into force (postdoc #474); solar subsidy reform Bundesrat/EU approval (#463).

## Batch 13 = U6 (started 2026-12-22)

- ids (next 20 in u-queue.json): 89, 87, 123, 2, 53, 233, 227, 257, 121, 72, 361, 274, 369, 139, 192, 272, 206, 67, 293, 98. Dumped to scripts/out/map/src.
- Translations (158): 12-loc ar-base ids 89/87/123/53/257/121/72/139/192/206/67/98 → ar fr de es tr fa pt ru hi ur zh; #2 → same 11 + uk sq id; 233/227/369 → de; 361 → fr ar de; 274/272 → ar de; 293 → ru de.
- u6/TRANSLATOR-TASK.md (copied from u5). UPGRADE-BRIEF.md updated: Batch 12 ids 462–478 + verified 2027 social-insurance values + Westbalkan quota caveat.
- [x] EN 20 — all 5 Opus writers done (W1 89/87/121/257, W2 2/53/72/139, W3 233/227/274/272/293, W4 361/369/206/192, W5 123/67/98)
- EN W2: ID check is §172 TKG (not §111), before activation; Riester reform PASSED (Altersvorsorgereformgesetz, new products 1 Jan 2027, no new Riester contracts from 2027); prices only ALDI TALK/congstar examples dated 22 Dec 2026.
- EN W5: Aufstiegs-BAföG §8 AFBG residence rules; EQ €276 (§54a), excluded from MiLoG (§22); Kindergeld €259 (2027 rise to €267 still pending, reportedly postponed); agreement rates Turkey/ex-YU €5.11/12.78/30.68/35.79 (BT-Drs 21/6786); Morocco/Tunisia rates only from NWB copy of H 31 EStH (hedged).
- [x] extra-urls.txt: 65 new URLs; 43 non-diplo all HTTP 200; all 22 diplo.de pages loaded in browser with matching titles
- EN W3 done (233 Kenya, 227 Nepal, 274 Saudi, 272 Lebanon, 293 Uzbekistan): 13 new diplo.de mission URLs loaded in browser by writer (to recheck). Unverified/hedged: BW tuition €1,500, TLS fees, Nepal apostille status, Lebanon refugee fee €94 vs €110 (used newer page).
- EN W4 done (361 Algeria, 369 Ghana, 206 Brazil, 192 Personalvermittlung). W4 corrected my brief: §296 SGB III does NOT make placement always free — fee allowed only after a job contract, written contract, no advance, cap €2,000 incl. VAT; free for Minijob/Ausbildung (§296a). Ghana is on §38 BeschV list (health/care recruitment only via BA). 17 new URLs (algier/accra/brasil diplo, BeschV, AufenthV §41, SGB III §296/297/299, AufenthG §40, faire-anwerbung).
- EN W1 done (89 Führungszeugnis, 87 Ausbildung permit renewal, 121 NE after Ausbildung/study, 257 18-month post-study). 12 new URLs (BfJ ×3, BZRG §30a/§32, AufenthG §81/§2/§20/§4a/§18c, AufenthV §44/§45). Digital Führungszeugnis since 1 Oct 2026 (BfJ page).
- [x] translations 158 (Sonnet, u6t-1…50) — all number-checked clean (false positive: 98 ar/fa/hi/ur "7th child" as ordinal word); 0 eastern digits.
- FOLLOW-UPS from U6: #257 nearly duplicates #63 (post-graduation job-seeker permit) — consider merge; #145 title is outdated (six-month job-seeker visa abolished → Chancenkarte); Brazil Blue Card page lists €47,790 for 2027 new graduates (odd) — recheck when BMI publishes.
- [x] verify-upgrade-dir 20/20 · build u6-batch13.json (0 warnings) · apply --dry ok=20 · apply ok=20 · render 178/178 OK
- **Batch 13 DONE 2026-12-22.** Next: Batch 14 (N6 Ausbildung, AUS-02…22, 21 new).

## Batch 14 = N6 Ausbildung (started 2026-12-22)

- topics.json: 21 topics AUS-02…22, category ausbildung, audience global. Locales: AUS-02 all 15; AUS-03 en/de/hi/ur; others Core (+hi AUS-12, +sq AUS-20, +hi/id AUS-22) → 116 translations. Slug check: 0 collisions (max id 478).
- AUS-22 refocused on the new federal Pflegefachassistenz training (2027) because #469 already covers the Pflegehelfer job; profession-Ausbildung pages focus on training and link the salary pages (#303, #322, #342, #460, #469, #325, #455).
- WRITER-TASK.md / TRANSLATOR-TASK.md written.
- [x] EN 21 done (all 6 writers). Writer notes: €992 kept as 2026 figure (30th BAföG amendment Drs. 21/8405 would raise housing €380→€440 from SS 2027, not yet passed); AUS-22 Pflegefachassistenz is <2 years so not "qualified" training (§2(12a)) — no §17 search visa, work route §19c+§22a BeschV; MFA trainee pay 2027 €1,050/1,150/1,250; no English-taught Ausbildung found anywhere (Saxony only an intention). Writers: W1 AUS-02..05, W2 AUS-06..08, W3 AUS-09..11, W4 AUS-12/13/21/22, W5 AUS-14/15/16/18, W6 AUS-17/19/20
- EN W6 done (AUS-17 Hotelfachmann, AUS-19 Friseur, AUS-20 Maurer): DEHOGA NRW/Berlin-Brandenburg training pay, Friseur NRW AVE €785/910/1,065, Bau €1,122/1,351/1,610 (to 31 Mar 2027); §17 search visa (under 35, B1, HZB, funds +10%, 9 months); §20 job search after Ausbildung = 18 months. €992 benchmark 2027 not yet published.
- EN W3 done (AUS-09 Einzelhandel, AUS-10 Büromanagement, AUS-11 Industriekaufmann): new Ausbildungsverordnungen cited; Entgeltatlas medians via BA API (KldB 62102/71402/71302). FOLLOW-UP: #455 says job search after Ausbildung = 12 months → should be 18 (§20(1) Nr. 3, §20(2)); grep other articles for "12 months" job search. BAföG housing part may rise €380→€440 from summer semester 2027 (cabinet Aug 2026, not confirmed passed) → €992 benchmark may change.
- [x] translations 116/116 (43 Sonnet translators b14t-1..43)
- [x] number-check clean (only written-out numbers: ar "24 months", "4th half-year", "15 months", "30/40", "2.5 years"; ur "3.5"); Eastern digits 0 · extra-sources.txt 62 URLs all HTTP 200 · translation-plan 0 missing · gen20-validate 21/21 (137 files) · check-links 0 problems · slugs 0 collisions · gen20-insert ids 479–499 all with images · render 137/137

**Batch 14 DONE 2026-12-22.** Next: Batch 15 per CONTENT-MAP-600.md.

Batch 14 follow-ups:
- #455 (and grep others) says job search after Ausbildung = 12 months → now 18 (§20(1) Nr. 3, §20(2) AufenthG).
- €992 funds benchmark: 30th BAföG amendment (Drs. 21/8405, housing €380→€440 from SS 2027) not yet passed as of Nov 2026 — recheck in 2027 and update #479–499 + visa articles.
- Metal/electrical 2026/27 pay round result; Bau training pay after 31 Mar 2027; Berlin SHK new rates (from 1 Sep 2026, not yet in Tarifregister).
- Add b14/extra-sources.txt URLs to official-sources.json.

## Batch 15 = N7 Jobs + applications (started 2026-12-22)

- topics.json: 16 topics (JOB-02…05, 07, 08, 10…14, APP-02…06), audience global; locales per CONTENT-MAP-600 → 120 translations. Slug check: 0 collisions (max id 499).
- Overlaps handled in WRITER-TASK: link #19/#27/#406 (CV, Anschreiben, Bewerbung), #28/#62 (Minijob, student jobs), #242 (lost job permit side), #105/#106/#99 (trainee leave), #420 (job offer/§81a).
- UPGRADE-BRIEF updated: Batch 14 ids 479–499, §20 job search 18 months, BAföG reform pending.
- [ ] EN 16 — Opus writers: W1 JOB-02/03/04, W2 JOB-05/07/12, W3 JOB-08/10/11, W4 JOB-13/14, W5 APP-02/03/04, W6 APP-05/06
- EN W2 done (JOB-05 part-time — Midijob band €633.01–2,000 for 2027 (F-factor not yet published), §16b student work now a 140-day account with half-day/2.5-day lecture-week rules; JOB-07 EzB form version 02/2024 sections A–L; JOB-12 ArbZG — time-recording reform draft not passed). Brief wording "140 full / 280 half days" is slightly outdated → update UPGRADE-BRIEF.
- EN W1 done (JOB-02 without German, JOB-03 visa sponsorship — §81a fee €411 confirmed in §47 AufenthV, JOB-04 without a degree — §6 BeschV experience route). 2027 Blue Card/§6 thresholds kept as "expected".
- EN W4 done (JOB-13 ALG I vs Grundsicherungsgeld — Bürgergeld renamed by the Neue Grundsicherung reform, 2027 rate freeze €563 reported passed Bundesrat 18 Dec 2026 but not confirmed in BGBl; JOB-14 leave rights — Elterngeld reform and child-sick-days 10/20 vs 15/30 still open). FOLLOW-UP: recheck these in Jan 2027.
- EN W5 done (APP-02 Lebenslauf examples nurse/engineer/Azubi/IT, APP-03 Anschreiben Ausbildung, APP-04 Anschreiben nursing incl. §16d(3) recognition partnership; all example people/employers invented and labelled).
- EN W6 done (APP-05 applying in English, APP-06 Motivationsschreiben; uni-assist €75 first + €30 each further programme).
- [x] translations 120/120 (Sonnet b15t-1..50), all number-checked (flags = written-out numbers/dates only). Fixed es/fr JOB-14 summaries ("up to" €1,800 / 3 years).
- [x] translation-plan 0 missing · gen20-validate 16/16 topics, 136 files · check-links 0 problems
- [x] DB outage 2026-12-22 ~15:05–16:20 UTC: project went UNHEALTHY after my slug-check query selected full `translations` for all rows on Nano compute. Owner approved restart; restarted via dashboard, back ~16:20 UTC, live pages OK. LESSON: never select full translations for many rows; use `.in("translations->_meta->>slug", slugs)`. Consider upgrading compute from Nano.
- [x] slug check 0 collisions · gen20-insert ids 500–515 (16 created, all with images) · render 136/136 OK
**Batch 15 DONE 2026-12-22.** Follow-ups: brutto-netto tool childless surcharge 0.6 vs 0.9 (task chip); recheck JOB-13 Grundsicherung €563 freeze, JOB-14 Elterngeld/child sick days, 2027 Blue Card + §6 BeschV thresholds, TV-Ärzte table in Jan 2027; update UPGRADE-BRIEF student-work wording (140-day account); add b15 extra-sources URLs to official-sources.json.
- [x] EN W3 done (JOB-08 highest-paying — Entgeltatlas API medians as of 31 Dec 2025, TV-Ärzte/VKA June 2026 table from Haufe (unlinked); JOB-10 average salary — Destatis €4,851/month 2025, BA median €4,217; JOB-11 fake job offers — §296 SGB III €2,000 cap, §38 BeschV). NOTE: site brutto-netto tool still uses 0.6-pt childless surcharge; brief says 0.9 for 2027 → follow-up.
- [x] extra-sources.txt: 33 URLs, all HTTP 200
- [ ] number-check · extra-sources.txt + HTTP check · translation-plan · gen20-validate · check-links · slug check · gen20-insert · render · commit · build-link-targets + commit


## Batch 16 (N8 Applications + study): started 2026-12-22

- [x] topics.json: 16 topics (APP-07…12, STU-02…11), audience global, 96 translations; slug check 0 collisions
- [x] WRITER-TASK.md (study/application overlap list; global versions of #12/#13/#73) + TRANSLATOR-TASK.md
- [x] EN writers (Opus): all 6 done (16 EN articles). STU-08 DAAD rates (€992 graduates / €1,400 doctoral) only from a search snippet since daad.de offline → hedged; recheck Jan 2027. STU-04: TMS replaced by TMSnat (dates 8–9 May / 6–7 Nov 2027, €100). STU-07: APS India 70% Class XII rule from WS 2026/27.
  - NOTE 2026-12-22: daad.de offline (redirects to daad-interim.de after a cyberattack). Keep daad.de/en/ citations (it is in official-sources), but expect its HTTP check to show the redirect; recheck DAAD figures in Jan 2027.
  - FOLLOW-UP: #152 says APS India became mandatory "since November 2024" → should be 1 Nov 2022; it also lists skilled workers/Chancenkarte as needing APS (doubtful). Fix in a later upgrade.
  - APP-11 §6 BeschV: 2026 = €45,630 (45% of €101,400), 2027 expected €47,790.
- [x] translations 96 (Sonnet, b16t-1..38), all number-checked (false positives only; APP-12 ar and STU-07 ar numbers-as-words switched to digits)
- [x] extra-sources.txt 32 URLs all HTTP 200 · translation-plan 0 missing · gen20-validate 16/16 · check-links 0 problems · slug check 0 collisions · gen20-insert ids 516–531 · render 112/112 OK
- Ids: 516 Bewerbungsfoto · 517 email/portals · 518 video interview · 519 Absage · 520 references vs Arbeitszeugnis · 521 Europass vs German CV · 522 cost of studying · 523 study for free (15) · 524 medicine · 525 Master’s · 526 without IELTS · 527 Bachelor after 12th/Bac · 528 DAAD scholarships · 529 uni-assist · 530 English-taught · 531 APS
- FOLLOW-UPS: recheck DAAD rates/deadlines when daad.de is back (#528, #530); TMSnat dates (#524); semester ticket €40.08 from WS 2027/28 (#522/#523); APS India fee (#522); #152 APS date fix.

**Batch 16 DONE 2026-12-22.**

## Batch 17 (N9 Money): started 2026-12-22
- [x] topics.json: 16 topics (MON-01…14, MON-17/18), audience global, 64 translations; slug check 0 collisions
- [x] WRITER-TASK.md (money/banking/pension overlap list; GeldTransFair, Bundesbank AWV, ZKG, SGB VI §210) + TRANSLATOR-TASK.md
- [x] EN writers (Opus): W3 MON-07/08 DONE · W2 MON-04/05/06 DONE · W4 MON-09/10/11 DONE · W6 MON-13/14 DONE · W1 MON-01/02/03 DONE · W5 MON-12/17/18 DONE (all 16 EN done)
  - MON-12: Auswärtiges Amt dropped its provider list in 2022 (article says so). MON-18: brief’s “2023 ruling” did not exist → uses BGH 30.06.2020 XI ZR 119/19. MON-17: comdirect terms + bunq German IBAN only partly verified (hedged).
  - MON-01/03 cite remittanceprices.worldbank.org corridor pages (403 to curl, load in a browser) → expect HTTP-check 403, acceptable. Nigeria "from 1 May 2026" circular date from press only.
  - MON-14 (verified on DRV/§210): brief was wrong — Turkey/Morocco/Tunisia nationals are NOT excluded from Beitragserstattung; India/USA/Canada/Philippines/Albania only with <60 months. Rentenwert €42.52 from 1 Jul 2026. Recheck the article 416/426 refund wording if needed (writer says consistent).
  - MON-10 Ria: ria sites 403 to fetches → no Ria links, Ria facts hedged from search; recheck when possible. Algeria rates/customs from press (bank-of-algeria.dz TLS error).
  - BRIEF FIX 2026-12-22: AWV reporting threshold is €50,000 since 1 Jan 2025 (was €12,500), verified on bundesbank.de; writers W1/W2/W4 told. geldtransfair.de offline, do not cite; outage sentences removed from MON-07/08.
  - FOLLOW-UP: check older articles 22, 162, 187 for the old €12,500 AWV figure.
- [x] translations 64 (Sonnet, b17t-1..27) DONE, all number-checked (MON-18 ur: word-form 8 → digit)
- [x] number check · extra-sources (60 URLs; non-200 accepted: worldbank corridor DE/TR + DE/NG 403, auswaertiges-amt sperrkonto 400 (Enodia check; loaded in browser by writer), revolut news 403, bsp.gov.ph 403, bi.go.id timeout) · translation-plan 0 missing · validate 16/16, 80 files · check-links 0 · slugs 0 collisions · insert ids 532–547 · render ok 80 · commit · link-targets
- Ids: 532 Turkey · 533 Egypt · 534 Nigeria · 535 Tunisia · 536 Algeria · 537 Philippines · 538 Bangladesh · 539 Indonesia · 540 Western Union · 541 Ria · 542 Remitly · 543 blocked-account providers · 544 pension explained · 545 pension refund · 546 online banks · 547 Basiskonto
- Follow-ups: Nigeria CBN circular effective date (press only); comdirect conditions + bunq German IBAN; India TCS rate; P-Konto allowance (not stated); ~~re-check articles 22/162/187 for old €12,500 AWV figure~~ checked 2026-12-23 (all locales): no €12,500 anywhere, nothing to fix.
- **Batch 17 DONE 2026-12-23.**

- 2026-12-22: owner upgraded Supabase compute Nano → Micro after a Disk IO budget warning email. DB healthy after restart (light count query 316 ms). Open proposal (owner not yet answered): lighten admin article list select(*) and article-page full-translations reads.

## Batch 18 (N10 Insurance, health, family): started 2026-12-23
- [x] topics.json (16: INS-01/02/03/05/06/07, HEA-02…06, FAM-01…05; 85 translations). **INS-04 dropped**: duplicate of #255 (travel/incoming insurance for the visa).
- [x] WRITER-TASK.md + TRANSLATOR-TASK.md
- [x] EN writers (Opus): W1 INS-01/05/07 · W2 INS-02/03/06 · W3 HEA-02/03/06 · W4 HEA-04/05 · W1 INS-01/05/07 DONE · W3 HEA-02/03/06 DONE · W4 HEA-04/05 DONE · W5 FAM-01/02/03 DONE · W6 FAM-04/05 DONE · W2 INS-02/03/06 DONE
  - INS-03: 14-semester limit abolished 2020 (now: end of semester you turn 30); 2027 student GKV €142.96 / €150.66. INS-06: SF ½ start only with an EEA-equivalent licence; no official newcomer price table (sourced data points only).
  - INS-05: Pflegegeld abroad (non-EU) 8 weeks/yr (§34 SGB XI), not 6; childless surcharge 0.9 pts from 2027 per press + reform passed 18.12.2026. INS-01: PKV age table = illustrative bands anchored on Finanztest 3/2025; JAEG 2027 €84,150.
  - FAM-05: hedged Moroccan/Turkish recognition of German divorces and Hague-convention status (lawyer to confirm). FAM-04: Berlin waiting figure from press via parliamentary question.
  - FAM-01: child permit deadline is 6 months (§81(2) AufenthG), not 3 as in my brief. Kindergeld stays €259 in 2027 (rise to €267 not passed, Bundesregierung 18.12.2026); KiZ max €304 from 1.1.2027. HEA-05: new U10 (G-BA 20.08.2026, expected ~mid-2027); Kinderkrankengeld back to 10 days in 2027.
  - FOLLOW-UP (U-batch): #98 (Kindergeld €255) and #102 (KiZ €292, one-week registration duty put on parents) have outdated figures.
- [x] translations 85 (Sonnet, b18t-1..35) DONE, all number-checked. Fixes: FAM-04 de title, FAM-01 uk title + ar thousands dots→commas, FAM-05 ar / INS-05 es / INS-07 de,tr word-numbers→digits. Accepted wording: HEA-02 "24/7" as "around the clock", INS-05 ar "السبعينيات".
- [x] number check · extra-sources (68 URLs; only 116117-termine.de 403 bot-block, accepted) · translation-plan 0 missing · validate 16/16, 101 files · check-links 0 · slugs 0 · insert ids 548–563 · render ok 101 · commit · link-targets
- Ids: 548 PKV cost by age · 549 Chancenkarte insurance · 550 student insurance · 551 Pflegeversicherung · 552 car insurance · 553 BU · 554 116117 · 555 pharmacies · 556 ar/tr/fr-speaking doctors · 557 Kinderarzt · 558 hospital stay · 559 baby paperwork · 560 Elterngeld · 561 Kinderzuschlag · 562 school enrolment · 563 divorce
- Follow-ups: #98/#102 outdated Kindergeld/KiZ figures (U-batch); Pflege childless surcharge 0.9 confirm on BMG page; emergency-care reform start date + €15 emergency charge; U10 start; Kindergeld 2027 rise (if passed retroactively → update 98, 559, 561); Basistarif 2027 cap.
- **Batch 18 DONE 2026-12-23.**

## Batch 19 (N11 Housing + phone): started 2026-12-23
- [x] topics.json (14: HOU-02…14, TEL-01; 80 translations; HOU-11 rent table in all 15 locales). HOU-01 = existing #404 pillar. **TEL-02 dropped**: duplicate of #72 (temporary SIM on arrival).
- [x] WRITER-TASK.md + TRANSLATOR-TASK.md
- [x] EN writers (Opus): W1 HOU-02/03/12 DONE · W2 HOU-04/06/10 DONE · W3 HOU-05/09 + TEL-01 DONE · W4 HOU-07/08/13 DONE · W5 HOU-11/14 DONE
- [x] translations 80 (Sonnet, b19t-1..31) DONE, all number-checked. Fixes: de "Term (*Term*)" glosses removed (HOU-02/03/04/06/07/08), German self-"Übersetzung" paragraphs removed (HOU-02/13 de), HOU-08 fr + TEL-01 ur word-numbers → digits, TEL-01 es + HOU-11 es summaries trimmed ≤155. Accepted: HOU-11 ar table headers "غرفة واحدة/غرفتان" (sizes carry the numbers); HOU-11 zh ratio 0.51 (dense script, nothing cut).
  - Check-stage TODO: re-run de-gloss dedupe ("Term (*Term*)" → "Term") on all de.json — fixed so far in HOU-04 (5), HOU-06 (7), HOU-03 (1). Also strip German self-"Übersetzung" paragraphs under German templates in de.json (done HOU-13, HOU-02). HOU-08 fr word-numbers → digits done.
  - Done so far: HOU-02/03/04/06/07/08/10/12/13 all locales (45 files).
  - HOU-11: main table = BBSR asking rents 2025 (pub. 09.06.2026), 14 cities; only Munich/Frankfurt/Stuttgart numeric in BBSR text, other 11 read from BBSR chart (marked ~, ±€0.20); room columns = €/m² × 35/55/75 m² (labelled own calc); 6 extra cities in a separate non-comparable table; Bonn omitted. HOU-14: Berliner Mieterverein €132/yr; 17.12.2026 Bundestag tenancy reform hedged. Follow-ups: tenancy reform in-force date; Berlin Kappungsgrenze 15% to 10.05.2028.
  - HOU-09: Stromsteuer 2.05→0.1 ct/kWh for 2027 (Bundesrat 18.12.2026); Verivox prices as text only (no link). HOU-05: Betriebskostenspiegel 2024 = €2.67/m² avg. Follow-up: confirm CO2 price 2027 (BEHG amendment, Bundesrat stage).
  - HOU-08: NO Wohngeld increase in 2027 (regular adjustment suspended; Bundesrat 18.12.2026; next rise 2029). Wohngeld is a public fund; §3(5) WoGG excludes §16e/§17(1)/§20/§20a holders. Example figure (~€597) is a self-computed estimate.
  - HOU-06: Mietpreisbremse extended to 31.12.2029 (§556d BGB, in force 23.07.2025).
- [x] number check · extra-sources 58 URLs, all 200 · translation-plan 0 missing · validate 14/14, 94 files · check-links 0 · slugs 0 · insert ids 564–577 · render ok 94 · commit · link-targets
- Ids: 564 WG-Gesucht/ImmoScout24 · 565 rental scams · 566 Kaution · 567 Nebenkosten · 568 Mietvertrag · 569 WBS · 570 Wohngeld · 571 electricity/gas · 572 moving out · 573 rent prices by city (15 loc) · 574 Anmeldung without apartment · 575 Mietschuldenfreiheitsbescheinigung · 576 tenant rights/Mieterverein · 577 phone contract without Schufa
- Follow-ups: CO2 price 2027 (BEHG Bundesrat stage) for 567; tenancy reform of 17.12.2026 in-force date (568/576); Berlin Kappungsgrenze 15% to 10.05.2028; HOU-11 chart-read BBSR values → replace with exact BBSR table if published; Wohngeld 2027 details (only buergergeld.org source) → confirm on BMWSB.
- **Batch 19 DONE 2026-12-23.**

## Batch 20 (N12 Admin + driving): started 2026-12-23
- [x] topics.json (14: ADM-01/02/03/04/05/07/08/11/12/13, DRV-01/02/06/07; 80 translations; DRV-01 in all 15 locales, DRV-02 in ar/tr/ru/uk/fa/de). ADM-06/09/10 and DRV-03/04/05 already exist (#402, 412, 423, 414, 425, 415).
- [x] WRITER-TASK.md + TRANSLATOR-TASK.md (+ Batch 19 lessons: no "Term (*Term*)", no German self-gloss in de, word-numbers → digits)
- [x] EN writers (Opus): W1 ADM-01/02/05 DONE · W2 ADM-03/04/11 DONE · W3 ADM-07/08/13 DONE · W4 ADM-12 + DRV-06/07 DONE · W5 DRV-01/02 DONE
  - DRV-02: theory test languages (FeV Anl. 7): EN FR EL IT PL PT RO RU HR ES TR + Hocharabisch; Ukrainian + Kurmanji added (BR-Drs. 318/26, start reported 1.4.2027); Persian NOT offered; interpreter only sign-language. Ukraine on FeV Anl. 11 since 18.08.2026 (exchange without tests). DRV-01: ADAC Dec 2026 total €2,500–4,500; reform: Bundesrat 18.12.2026, start date open.
  - ADM-08: postage from 1.1.2027 Standardbrief €1.15 (was €0.95), provisional BNetzA approval 18.12.2026, final decision maybe spring 2027 → recheck. ADM-13 uses Rundfunkbeitrag €18.36 from UPGRADE-BRIEF → align with ADM-02 finding.
  - ADM-02: Rundfunkbeitrag still €18.36 (KEF €18.64 pending BVerfG). **SITE-WIDE FOLLOW-UP: Bürgergeld renamed "Grundsicherungsgeld" since 1.7.2026 (per rundfunkbeitrag.de) → verify on official source, then update articles mentioning Bürgergeld (509, 570, 547, 566… grep).** Abmeldung: §51 AufenthG lapse rules (6 months; Blue Card 12; NE after 15 yrs).
  - ADM-12: JVEG §11 €1.95/2.15/2.30 per 55 chars. DRV-06: transport ministry domain now bmv.de; HU+AU ~€163 (2026). DRV-07: FeV §29 translation exemptions; Anlage 11 includes Ukraine + Albania.
  - ADM-11: eAT replacement €67 (§45c AufenthV), ~4–8 weeks; block card via 116 116. ADM-04: non-EU (eAT) arrivals cannot use online registration (verified Berlin).
  - Follow-up for #208: add Ukraine on exchange list.
- [x] translations 80 (Sonnet, b20t-1..31) DONE. Fixes: tr Duldung gloss (DRV-01); es summary 159→153 (ADM-01); fr "carte vitale allemande" → "carte d'assurance maladie (Gesundheitskarte)" (ADM-01); fr "rdv" spelled out (ADM-04); ar "سنة واحدة (1)" ×6 cleaned (DRV-07); ar "2 أسبوع/2 نسخة" → dual forms (ADM-13 ×3, ADM-08 ×1, ADM-12 ×3). German sweep: 0 "Term (*Term*)"; ADM-12 de "Übersetzung:" hit is normal prose. Accepted: de "rund um die Uhr" for 24 h (ADM-08), ar duals in ADM-07/13 numcheck.
- [x] steps: extra-sources 59 URLs, all 200 · plan 0 missing · validate 14/14, 94 files · check-links 0 · slugs 0 · insert 578–591 · render ok 94
- ids: 578 ADM-01 SV-Nummer · 579 ADM-02 Rundfunkbeitrag · 580 ADM-03 Wohnungsgeberbestätigung · 581 ADM-04 Bürgeramt appointment · 582 ADM-05 leaving/Abmeldung · 583 ADM-07 recycling/Pfand · 584 ADM-08 post/Packstation · 585 ADM-11 lost passport/eAT · 586 ADM-12 sworn translation · 587 ADM-13 first week · 588 DRV-01 licence from scratch (15 loc) · 589 DRV-02 theory test languages (7 loc) · 590 DRV-06 owning a car · 591 DRV-07 international permit
- follow-ups: Bürgergeld → Grundsicherungsgeld site-wide (verify first) · #208 Ukraine exchange list · postage final decision spring 2027 (584) · Rundfunkbeitrag €18.64 BVerfG (579, 587) · driving-school reform start (588) · Ukrainian/Kurmanji theory test start 1.4.2027 (589)
- **Batch 20 DONE 2026-12-23.**

## Batch 21 (N13 Language & exams): started 2026-12-23
- [x] topics.json (14: LNG-03…16, category integration, audience global; 106 translations; LNG-04/09/14 in all 15 locales; LNG-15 ar/fr/en/tr). Existing: 407 Goethe pillar, 429 Goethe India, 56 TestDaF/DSH, 441 citizenship language.
- [x] WRITER-TASK.md (adds /learn-german course links as allowed internal paths) + TRANSLATOR-TASK.md (+ Batch 20 lessons: Arabic dual forms, no home-country institution swaps, no abbreviations, German exam names/sample answers stay German)
- [x] EN writers (Opus): W1 LNG-03/05/16 DONE · W2 LNG-04/09 DONE · W3 LNG-06/14/15 DONE · W4 LNG-07/08 DONE · W5 LNG-10/11 DONE · W6 LNG-12/13 DONE
  - W2: LNG-04 21-route table verified on gesetze-im-internet.de (§2 level terms, §16a(3), §17, §18c Blue Card 21/27 months, §20a/b points annex, §30 exemptions, §9). Goethe hour ranges from search excerpts (goethe.de 403s fetches); "~55% reach B1" as reported (Mediendienst).
  - W6: Goethe module rules per Prüfungsordnung 1.9.2025 — modules can be re-sat unlimited; the 1-year rule only applies to the optional overall certificate. ~~#407 module fee €104/€114~~ WRONG, €82/€92 is right (see goethefix, 23 Dec) (full exam €259/€289 unchanged).
  - W4: LNG-07 fees from chamber pages (Nordrhein/Westfalen-Lippe €430, Bayern €550, RLP €560 from 2027); new direct-Kenntnisprüfung law start "1 November" (year hedged). **FOLLOW-UP #184: says general German C1 — chambers require B2 general + C1-level medical (FSP).** LNG-08: most Länder now B2 for nurses (BY, HE, BE, NRW checked); telc fee example Uni Mannheim €190.
  - W5: LNG-10/11 formats from Goethe Durchführungsbestimmungen PDFs (1.9.2025); A1 new Sprechen card design from 1.4.2027; Pune fees from Goethe Pune 2026 brochure. **FOLLOW-UP #96: spouse A1 exemptions wrong — §30(1) S.3 Nr.5 exempts spouses of Blue Card/§18a/§18b/§18d/§21 holders outright (not only hardship); no "recognised degree replaces A1".**
  - W3: **Bürgergeld → Grundsicherungsgeld CONFIRMED** (arbeitsagentur.de/grundsicherung-loest-buergergeld-ab: replaced from 1.7.2026) → site-wide follow-up is now verified, do it in a U-batch. LNG-06: 600+100 UE, €2.29/UE (€1,603), 50% refund within 2 yrs, BAMF §44(4) halt 9.2.2026 → reopened 1.8.2026; 2027 budget hedged. LNG-15: Goethe prices for MA/EG/TR read 23.12.2026 in built-in browser (goethe.de blocks fetch).
- [x] translations 106 (Sonnet, label b21t-N): b21t-1..5 LNG-04 ×14 · b21t-6..10 LNG-09 ×14 · b21t-11..14 LNG-12/13 ×5 each · b21t-15..19 LNG-07 ×5, LNG-08 ×6 · b21t-20..24 LNG-10 ×7, LNG-11 ×5 · b21t-25..33 LNG-06 ×7, LNG-14 ×14, LNG-15 ×3 · b21t-34..40 LNG-03 ×7, LNG-05 ×5, LNG-16 ×5: all 106 DONE
  - Fixes: LNG-07 de title "für Ärzte im Ausland" (misleading) → "Medizinisches Deutsch für Ärzte"; LNG-14 tr title restored "Ücretsiz"; LNG-14 en+fr/de/ar 480-hours sentence reworded (480 h is more than the 450 h class time but less than class + homework; translators had read it both ways); LNG-16 es summary 157→144.
- [x] number check (only false positives: hi/ur "11 lakh" = 1.1 million; ar "A2 من 200" parsed as 2200) · extra-sources.txt 45 URLs, all 200 except 7 goethe.de 403 (bot block, pages real) · plan 0 missing · validate 14/14, 120 files · check-links 0 · slugs 0 · insert 592–605 · render ok 120
- ids: 592 LNG-03 Goethe/telc/ÖSD · 593 LNG-04 level per visa · 594 LNG-05 DTZ · 595 LNG-06 Integrationskurs · 596 LNG-07 FSP doctors · 597 LNG-08 telc Pflege · 598 LNG-09 how long B1/B2 · 599 LNG-10 Goethe A1 · 600 LNG-11 Goethe A2 · 601 LNG-12 Goethe B1 · 602 LNG-13 Goethe B2 · 603 LNG-14 apps/free resources · 604 LNG-15 MA/EG/TR schools · 605 LNG-16 results/resits
- Follow-ups (U-batch): ~~#407 module fees~~ (407 was right) · #184 FSP levels · #96 spouse A1 exemptions · Bürgergeld→Grundsicherungsgeld site-wide · A1 Sprechen new card design 1.4.2027 (599) · direct Kenntnisprüfung start date (596) · Integrationskurs 2027 budget (595)

**Batch 21 DONE 2026-12-23.**

## Batch 22 (N14 Cities & taxes): started 2026-12-23
- [x] topics.json (20: CTY-02…16, TAX-01…05; audience global; 122 translations; CTY-03/05 all 15 locales; CTY-10 Düsseldorf ar/fr/en/de/tr). Overlap guards: CTY-03 vs #587/#214, CTY-02 vs #59, TAX-01 vs #113, TAX-03 vs #215/#115.
- [x] WRITER-TASK.md (city writers read #408/#573/#506 sources for consistent numbers; common city skeleton; tax facts to verify) + TRANSLATOR-TASK.md (+ Batch 21 lessons: keep search keywords in shortened titles, city/authority/tax terms, never re-calculate numbers)
- [x] EN writers (Opus): W1 CTY-05/06/07 DONE · W2 CTY-08/09/10 DONE · W3 CTY-11/12/13 DONE · W4 CTY-14/15/16 DONE · W5 CTY-02/03/04 DONE · W6 TAX-01/02 DONE · W7 TAX-03/04/05 DONE
  - W5: blocked account kept €992 (AA/diplo blocked fetches; may rise with 30th BAföG amendment); Kindergeld 2027 (€259→€267?) not confirmed, left out. Census-2022 state rents via state offices.
  - W3: Stuttgart Mietspiegel 2027/28 €11.83/m² (27.11.2026) — **FOLLOW-UP #573**: add it; Saxony rent brake (Leipzig/Dresden) ends 30.6.2027 (#573 says 2029 = federal max); **#506** add Saxony median €3,588. dresden.de returned 503 → Dresden Mietspiegel €7.33 hedged, no link. Re-check Saxony rent brake extension mid-2027.
  - W1: Berlin Mietspiegel 2026 (28.5.2026, median €7.71); Hamburg Mietenspiegel 2025 €9.94; Munich Mietspiegel 2025 €15.38, MVV zone M €74.80 (2027); Berlin Zweitwohnungsteuer 20%. **BA Engpassanalyse 2025 (2.9.2026) no longer lists software development as shortage** → check IT/Blue Card pages saying developers are a shortage job.
  - W2: Hessian rent brake void Dec 2025–Nov 2026, new ordinance 19.11.2026 (71 towns) → **#573 follow-up**; Frankfurt Kita free from age 1; Düsseldorf Kita free ≤35 h from 1.8.2027 → #408 family table follow-up; Deutschlandticket €66.80 2027; no reliable count of Moroccans in Düsseldorf (hedged).
  - W4: Hannover Mietspiegel 2025 €8.73, Nuremberg Mietenspiegel 2026 €10.33 → #573/#408 can cite; #506 add all 16 state medians from BA report (NI €4,029, NRW €4,231, BY €4,363, SN €3,588); #408 spells "Hanover".
  - W6: **3/5 abolition (2030) was dropped from Steuerfortentwicklungsgesetz in Dec 2024**; re-proposed Nov 2026 (press only) — re-check. DTA dates verified on treaty texts.
  - W7: **FOLLOW-UP (Jan/Feb 2027): Einkommensteuerreformgesetz 2027 (BT-Drs. 21/8235) NOT passed yet** — proposes Grundfreibetrag €12,564 (2027) / €12,900 (2028), Arbeitnehmer-Pauschbetrag €1,430, Minijob flat tax 2%→5%; articles use 2026 law values (€12,348 / €1,230) and call the rest "proposed". Re-check after the Bundestag vote. Übungsleiter €3,300 / Ehrenamt €960 (§3 EStG, brief was outdated). 2026 return deadline 2 Aug 2027 (31 Jul is Saturday), with adviser 29 Feb 2028. Add gesetze-im-internet tax deep links to official-sources.json.
- [x] translations 122 (Sonnet, label b22t-N): b22t-1..6 TAX-03 ×6, TAX-04 ×5, TAX-05 ×5 · b22t-7..22 CTY-02 ×7, CTY-03 ×14, CTY-04 ×5, CTY-11/12/13 ×5 each · b22t-23..33 CTY-14/15/16 ×5, TAX-01 ×5, TAX-02 ×7 · b22t-34..48 CTY-05 ×14, CTY-06..09 ×5 each, CTY-10 ×4: all 122 DONE
  - Fixes: none needed (combined scan clean; translators shortened over-long summaries themselves). Accepted: zh content ratio ~0.45 (CTY-03/05, Chinese is denser); es/fr/de TAX-02 titles drop "Germany" to fit 65 (kept in summary).
- [x] number check (only false positives: "2025 157"/"2026 259" year+number runs, Leipzig "6,000th" ordinal, decades/centuries as words, ar "4 treaties" in words) · extra-sources.txt 82 URLs, all 200 (opendata.duesseldorf.de slow, 200 after 20 s) · plan 0 missing · validate 20/20, 142 files · check-links 0 · slugs 0 · insert 606–625 · render ok 142
- ids: 606 CTY-02 student budget · 607 CTY-03 first 30 days (15 loc) · 608 CTY-04 16 states · 609 CTY-05 Berlin (15 loc) · 610 CTY-06 Munich · 611 CTY-07 Hamburg · 612 CTY-08 Frankfurt · 613 CTY-09 Cologne · 614 CTY-10 Düsseldorf Moroccan community · 615 CTY-11 Stuttgart · 616 CTY-12 Leipzig · 617 CTY-13 Dresden · 618 CTY-14 Hannover · 619 CTY-15 Nuremberg · 620 CTY-16 Ruhr · 621 TAX-01 tax classes 3/5 vs 4/4 · 622 TAX-02 double taxation MA/TR/IN/PK · 623 TAX-03 tax return in English · 624 TAX-04 freelance side income · 625 TAX-05 deadlines/penalties
- Follow-ups (U-batch): Einkommensteuerreformgesetz 2027 vote (621–625: Grundfreibetrag/Pauschbetrag/Minijob) · 3/5 abolition re-proposal (621) · #573 rents (Stuttgart €11.83, Saxony brake ends 30.6.2027, Hesse new ordinance 19.11.2026, Hannover €8.73, Nuremberg €10.33, Berlin €7.71, Hamburg €9.94) · #506 state medians · #408 Kita free Frankfurt/Düsseldorf · software dev no longer BA shortage (IT/Blue Card pages) · Kindergeld 2027 €267? (609–625 say €259 for 2026) · blocked account €992 · Deutschlandticket €66.80 · gesetze-im-internet tax links → official-sources.json

**Batch 22 DONE 2026-12-23.**

## Batch 23 = R1 Chancenkarte-from-X, part 1 (started 2026-12-23)
- Scope: 44 country articles #304–386; 13 already upgraded in U batches (306, 312, 314, 328, 331, 335, 359, 361, 367, 369, 371, 375, 382). Remaining 31 split: R1 = 16 (9 with GSC impressions + 7 big source countries), R2 = 15 (339, 341, 343, 346, 348, 352, 354, 356, 358, 365, 373, 376, 378, 380, 386).
- R1 ids: 310 Egypt, 344 Spain (EU), 337 South Africa, 318 Nepal, 333 Mexico, 350 Poland (EU), 384 Chile, 363 Senegal, 326 China, 317 India, 316 Bangladesh, 304 Nigeria, 307 Brazil, 324 Vietnam, 321 Indonesia, 329 Ukraine. Dumped to scripts/out/map/src.
- Translations: 25 (existing locales only — apply script never adds locales): 310 ar,de · 344/333/384 es,de · 363 fr,de · 326 zh,de · 317 hi,de · 307 pt,de · 329 uk,de · 337/318/350/316/304/324/321 de.
- [x] r1/WRITER-TASK.md (model = u3/312 Morocco; country-fact checklist; EU-citizen honesty for Spain/Poland; Ukraine §24; APS check) + r1/TRANSLATOR-TASK.md
- [x] EN writers (Opus): W1 310/363/304 DONE · W2 317/316/318 DONE · W3 326/324/321 DONE · W4 333/384/307 DONE · W5 344/350 DONE · W6 329/337 DONE
  - W6: **brief error corrected** — South Africans (ordinary passports) need a Schengen visa even for short stays. diplo.de/goethe.de/make-it-in-germany sub-pages bot-block fetches → mission facts from search excerpts, hedged. Ukraine: Kyiv visa section closed (2023 notice, no reopening found) → UkraineAufenthÜV route (apply inside Germany, entry by 4.12.2027, expires 4.3.2028); §24 permits valid 1.2.2026 continue to 4.3.2027 (UkraineAufenthFGV), EU protection to 4.3.2028; Blue Card barred under §19f while protected, §20a not. Old #329 had €1,027/month and wrong English-C1 rule. Old #337 had wrong Blue Card threshold, unverified providers/prices. South Africa: Pretoria/Cape Town province split, Auslandsportal, ~4 weeks processing. Translations r1t-1 (329 uk,de), r1t-2 (337 de) running.
  - W5: Spain/Poland reframed ("No — EU citizens need no Chancenkarte", then non-EU residents). Titles now "…2027: EU Citizens vs Non-EU Residents". Madrid embassy only (Barcelona issues no visas; habitual residence >6 months); Warsaw visa section only for all Poland (Kraków/Wrocław/Gdańsk/Opole issue none; free own booking, slots at midnight up to 4 weeks). Old articles: wrong missions, points-table errors ("35–39", shortage row), €1,091 "tied to student rate", links to non-allowed /cv-builder etc. Also mentions §18i (Blue Card mobility) and §38a (EU long-term residents). Translations r1t-3 (344 es,de) DONE, r1t-4 (350 de) DONE.
  - W2: diplo.de/goethe.de/make-it-in-germany/VFS all bot-blocked (Enodia) → mission facts from search excerpts, hedged. India #317: 5 missions + state table (Bengaluru covers Karnataka/Kerala, old article said Chennai), portal + VFS, APS = study requirement not §20a, LRS USD 250k + TCS (reported). Dhaka: portal only, permanent residence in district required, legalisation suspended; Kathmandu: online, €75 in NPR, legalisation suspended, Nepal not Apostille party. Old #316/#317/#318: **invented points tables**, wrong funds (€1,027/€1,054), APS "mandatory", "not a work permit", unsourced addresses. Bangladesh/Nepal cite 7 external URLs (brief says 3–6, accepted). **FOLLOW-UP: check #154 (Chancenkarte for Indians) and #190 (Pakistanis) for the same invented points table / APS claim.**
  - W1: read diplo.de pages in the built-in browser (passed the automatic browser check by itself, no CAPTCHA). Egypt: Auslandsportal → TLScontact (Sheikh Zayed/Alexandria), €75 cash in EGP, anabin H+ printout or ZAB; **no Consulate General in Alexandria** (old article invented one). Senegal: Dakar covers SN/GM/GW/CV, online pre-check then free priority appointment, blocked account only German/European banks; **Senegal apostilles not accepted (Germany objected 18.1.2023)** → added to apostille-germany.md. Nigeria: Lagos handles all Chancenkarte visas (not Abuja), ZAB statement required (anabin not enough), verification ₦370k/₦420k 6–8 months, only Goethe/ÖSD certs taken in Nigeria. Old articles: €1,027, wrong points tables (age 35–45, B2=2), unallowed tool links.
  - **CORRECTION (all Chancenkarte articles):** points row "English C1 or native speaker" is wrong — §20b/annex: only English C1 *proven*. Fixed in r1 en (316/317/318/329/337/344/350) + done translations (329 uk/de, 337 de, 344 es/de, 350 de); W3/W4 and translators r1t-5/6 told. UPGRADE-BRIEF updated. **FOLLOW-UP (live in DB): #27, #180, #312, #367 still say "or native speaker" in all locales → fix in Batch 24.** Also check the other upgraded country articles (306, 314, 328, 331, 335, 359, 361, 369, 371, 375, 382) and #154/#190/#198.
  - Translations: r1t-1 (329 uk,de) DONE, r1t-2 (337 de) DONE; r1t-5 (317 hi,de), r1t-6 (316, 318 de), r1t-7 (310 ar,de), r1t-8 (363 fr,de), r1t-9 (304 de), r1t-10 (326 zh,de), r1t-11 (324, 321 de): all DONE (19/25; W4 pending). Fixes: 310 ar title → "بطاقة الفرصة من مصر 2027…" (matches 312/361); 304 en stray comma. Accepted: 326 zh "5万美元" (= USD 50,000, BOC wording).
  - Checks on the 13 done articles (32 files): verify-upgrade-dir 13/13 OK · numcheck clean (only 326 zh 5万) · scan clean (limits, digits, duals, de self-gloss, no native-speaker wording).
  - W3 (built-in browser for diplo.de): China — 5 missions by main residence (not hukou), Auslandsportal + mission appointment, €75 cash RMB, checklist 2024 has **no APS**, accepts anabin/ZAB/deficit notice, apostille for civil-status docs (degrees exempt), BOC USD 50k FX quota. Vietnam — **no APS, ZAB-Bescheid required**, portal + VFS (Hanoi/HCMC/Da Nang), €75 in VND, ~3 months, VssID proof, age 45+ pension proof, legalisation via MOFA. Indonesia — Jakarta only, portal, up to 25 weeks to pre-check, apostille accepted, BI USD 25k/month rule (news, hedged). Old articles: invented points tables, APS "mandatory" (VN), non-existent Surabaya consulate, €1,063/€1,027 funds.
  - W4 (built-in browser): Mexico — Auslandsportal since 17.2.2025 then **BLS International** (Mexico City/Monterrey), €75 in MXN, apostille + official German translation, anabin H+ or ZAB/DAB (€150), 4–6 weeks. Chile — **not on §41 AufenthV: visa before entry** (old article wrongly said visa-free + apply in Germany), own online booking, 6–8 weeks, €75 cash CLP or Visa/MC. Brazil — Auslandsportal only, **visas only at consulates São Paulo/Rio/Porto Alegre/Recife** (not Brasília), €75 BRL cash or intl. credit card, ~6 weeks; §41(2) visa-free route only without work. Old #307 points table invented, "cannot be extended", wrong permit.
- [x] translations 25 (Sonnet, r1t-1…14) all DONE
- [x] verify-upgrade-dir 16/16 OK · numcheck clean (326 zh 5万 = false positive) · scan clean (41 files)
- [x] URLs: r1/extra-urls.txt 41 new; 10 non-diplo HTTP 200 (goethe.de Nigeria 403 = bot block); all 30 diplo.de pages + Mexico PDF loaded in built-in browser with matching titles, **except spanien.diplo.de …/2591264 = 404** → replaced in #344 en/es/de by …/2806966 ("Wie beantrage ich ein Visum für einen Aufenthalt über 90 Tage?", 22.10.2026), which lists **Chancenkarte = online application** in Madrid → step 4 + Barcelona FAQ reworded (no more hedge).
- [x] build r1-batch23.json (0 warnings) → apply --dry ok=16 → apply ok=16 (backups in r1/backups) → render 41/41 OK on localhost

**Batch 23 DONE 2026-12-23.** Next: Batch 24 = R2 (339, 341, 343, 346, 348, 352, 354, 356, 358, 365, 373, 376, 378, 380, 386) + fix "English C1 or native speaker" in live #27/#180/#312/#367 (+ check other upgraded country pages and #154/#190/#198).


## Batch 24 = R2 — Chancenkarte-from-X part 2 (+ #154 Indians, #190 Pakistanis)
Tasks: scripts/out/map/r2/WRITER-TASK.md, TRANSLATOR-TASK.md. Sources dumped to src/ (incl. 154/190/198).
- [x] EN writers (Opus): W1 339/341/343 DONE · W2 358/356/346 DONE · W3 348/352/365 · W4 373/376/378 DONE · W5 354/380/386 DONE · W6 154/190 DONE
  - W6: #154 rebuilt as eligibility explainer (route 1 = recognised degree, no points/no language; India missions exclude PTE/Duolingo/TOEFL online; one-year ITI fails 2-year gate), procedure left to #317. #190: Islamabad (ICT/Punjab/KP/GB/AJK) vs Karachi (Sindh/Balochistan), portal, €75 in PKR cash, HEC attestation + anabin printouts, no sworn translators in PK, verification PKR 79,000 from 1.9.2026. Old #190: invented points table, DAAD/BIBB instead of ZAB, Lahore→Karachi wrong. Old #154: recognised workers "need language", "Chancenkarte II" extension — wrong.
  - Follow-up: Karachi mission page still says €1,027 + €500 ticket; #317 says "IELTS or TOEFL" but India missions page names neither IELTS nor online TOEFL → recheck #317 wording in a later fix pass.
  - W2: Australia — only CG Sydney issues visas (portal pre-check, >6 months residence, ~2 weeks, €75 card/AUD cash); § 41 route: apply within 90 days, no work before approval, Berlin refuses local Chancenkarte applications unless prior work/study/training visa. Ireland — Dublin embassy directly (not VisaMetric), IRP card, ZAB on points route, Irish not in Schengen/Blue Card. France — only Paris takes visa applications (not the 4 consulates), portal + booking link; Maghreb/Senegal docs = legalisation. Old: Canberra/"other consulates", native-speaker point, ages 35–39, banned tool links.
  - W1: § 41(1) AufenthV covers AU/IL/JP/CA/KR/NZ/UK/US incl. Chancenkarte, BUT Berlin LEA: "No Opportunity card … after visa-free entry", London embassy warns; Munich says switching needs work/training permit → articles present the home-country visa as the safe route. USA: 9 missions by state, portal, €75 in USD. UK: since 01.10.2026 online only, TLScontact London + Edinburgh (Scotland), weekly capacity/waiting list, 2–3 weeks. Canada: only CG Toronto issues visas, €75 = CAD 118, ~4 weeks. Old: Manchester/Ottawa/Montreal/Vancouver as visa offices, invented "studied in Germany" point.
  - W5: Argentina/Colombia not § 41(1) (only short visa-free stays) and § 20a(4) s.2 blocks switching from a tourist stay; Thailand needs a visa for short stays. Buenos Aires portal-only, ~6 weeks, ARS cash; Bogotá portal + ZAB required, apostille + translation, 24-h cancellation = 4-week block; Bangkok portal or paper (not VFS), ~3 weeks, Thai certificates need no legalisation; Thailand joins Apostille Convention 28-02-2027 (hedged).
  - Follow-up: add UK (party, accepted) + Canada (party since 2024 — check German objection) + Thailand (from 28-02-2027) to apostille-germany.md; § 41 Berlin warning also for any Japan/Korea/Israel pages.
  - Follow-up: Dublin mission page still says €1,027 (2024).
  - W4: Amman — portal → pre-check → e-mail booking (~4 weeks wait, ~3 weeks processing), €75 JOD cash, legalisation via VFS after MoFA (€32/doc), private-university docs cannot be legalised, Amman checklist says **€1,092/month = €13,104** (June 2026). Saudi — all national visas at embassy Riyadh (Jeddah no general consular appointments since 1.8.2025), domain now saudiarabien.diplo.de, iqama, ~4 weeks; **embassy: Saudi apostilles not yet accepted without restriction → legalisation** (apostille-germany.md updated). UAE — only CG Dubai (Abu Dhabi embassy no consular work), Emirates ID ≥6 months, portal, up to 12 weeks, MoFA attestation + legalisation €36. Old: Jeddah region split, A2 gate (UAE), native-speaker point, banned links.
  - My fixes: W4 had assumed US$1.15–1.20/€ → replaced with ECB 22-12-2026 US$1.069 (JOD 9,900 / SAR 52,500 / AED 51,400 for 12 months); #343 CAD 20,090 vs 20,100 aligned; #154 de title reworded.
  - Follow-up: check other live articles claiming Saudi apostilles work; Amman €1,092 vs €1,091 → check whether the 2027 figure changed.
- [x] translations (Sonnet r2t-1…13) all DONE. My edits: #154 de title, #341 de "Personen mit Wohnsitz", #376 de labels → Kurzantwort/Wichtige Fakten (2027), #386 de self-gloss removed, #365 fr title, #352 leu → ECB 5.349 (≈70,000 lei)
- [x] verify-upgrade-dir 17/17 OK · numcheck clean · scan clean (43 files)
- [x] URLs: r2/extra-urls.txt 63 new; 6 curl 200 (gesetze, ZAB, Berlin); 57 diplo/germany.info/goethe pages + Pakistan PDF loaded in built-in browser with matching titles — all OK
- [x] build r2-batch24.json (0 warnings) → apply --dry ok=17 → apply ok=17 (backups r2/backups) → render 43/43 OK on localhost
- [x] native-speaker fix: scanned #27/#180/#198/#306/#312/#314/#328/#331/#335/#359/#361/#367/#369/#371/#375/#382 — only **#312 (ar/en/de/fr) and #367 (en/de/fr)** had "English C1 or native speaker" (27/180/369 = false alarms: proofreading advice / already "certificate"). Fixed via r2fix/ (apply ok=2, re-read from DB: 0 left).

**Batch 24 DONE 2026-12-23.** All 44 Chancenkarte-from-X pages now deepened (13 U + 16 R1 + 15 R2) + #154/#190. Next: Batch 25 = R3 (remaining kept articles, lighter GEO v2).

## Batch 25 = R3 — older kept articles, GEO v2 (started 2026-12-23, writers on Opus 5.6)
- Scope re-counted: of the 169 live articles (<388) without a U/R upgrade, 83 were already rewritten in the December cluster work (titles with 2027). **86 old ones remain** → R3–R7 = about 17 each instead of 33. R7 also gets a quick fact check of the 83.
- R3 ids (the 15 with impressions + #12/#14 from the same student group): 169, 59, 55, 183, 100, 24, 260, 259, 61, 11, 214, 62, 16, 248, 144, 12, 14. Dumped to src/.
- Remaining for R4–R7 (69): 17 18 20 23 26 28 33 35 42 44 51 52 54 63 66 76 79 80 85 91 99 104 106 108 109 112 113 114 116 117 119 120 127 130 133 137 138 145 153 155 158 162 163 166 173 176 181 182 186 194 205 209 210 216 217 218 221 222 228 237 238 302 349 353 357 360 370 372 379
- Translations: existing locales only.
- [x] r3/WRITER-TASK.md + r3/TRANSLATOR-TASK.md
- [x] EN writers (Opus 5.6): W1 169/183/260 DONE · W2 259/12/11 DONE · W3 59/14/61 DONE · W4 55/62/100 DONE · W5 24/214/248 DONE · W6 16/144 DONE
  - W6: **law changes to check in other live pages:** July 2026 § 18(4) fixed-term permits run contract + 6 months (was 3); § 18(5) at least 6 months left after a reported job loss (9 if exploited) → check #142, #146, #194, #242; § 45c since Jan 2026 (employer must inform about free advice). § 104c Chancen-Aufenthaltsrecht expired. Old #16/#144: wrong points table, €45,300, €1,027, 4-year settlement, 3-year citizenship, banned links. make-it-in-germany.com now shows a CAPTCHA → link only, no facts from it.
  - W2: **FOLLOW-UP live #522/#523:** Bavaria is outdated ("mostly none"): Hochschule München charges non-EU €500 BA / €700 MA per semester since WS 2026/27, FAU starts summer 2027 (+ €100 per application); semester fee range should start at €97 (LMU), not €150. Algeria: Algiers wants German translations (also of French docs), MFA pre-certification of diplomas, ~3 months + up to 2 months for the appointment; Goethe Algiers no courses until spring 2027. Moroccan/Algerian Bac = no direct access (uni-assist) → check #10/#13/#221/#527. DAAD site offline since 17.12.2026 (daad-interim.de) → no new DAAD links; re-check existing DAAD links later.
  - W5: SCHUFA changed 17.3.2026 (consumer score 100–999, 12 criteria) → **#137 first in R4**; barclays.de → easybank; #163 (R4–R7 list) has remonstration, €934, €22,000. § 21 pension proof Berlin €232,204 / €1,612.53 per month. **FOLLOW-UP #164 (cluster article titled 2027!) still says €934/month and pay from €620** → the 83 cluster articles need a real scan for old figures in R7; #21 bank facts old.
  - W4: 14 citations in #100 (per-city fees), 8 in #55/#62: accepted. Kassel Studienkolleg closes (2026/27 last group); NRW/Brandenburg have none. 2027 tax-free allowance still in parliament. Child-sick days 15 = 2026 only → re-check Jan 2027.
  - W1: **FOLLOW-UP India: #153 (R4–R7 list) and live #427 describe VFS-first booking; since the missions' page of 10.12.2026 the Consular Services Portal is obligatory (Blue Card, skilled worker, study, spouse), appointment link comes after the pre-check.** #388 (live) says Senegal's French documents need sworn translation; Dakar embassy accepts French. #182 (R4–R7 list): HEC stamps vs E-Attestation, embassy legalisation outdated; #183 links to it → do in R4.
  - Translations DONE, all checks OK: 16, 144, 259, 12, 11, 24, 214, 248, 169, 183, 260, 55, 62, 100 (14 of 17), then 59, 14, 61 (r3t-27..35) → 17 of 17.
  - W3: DAAD portal still down (status 21.12.2026, deadlines up to 10 Jan extended) → articles linking daad.de/study-in-germany.de to re-check in January. Saxony-Anhalt non-EU fees: debated 15.12.2026, no decision → watch. Then: build → apply → render → commit.
- [x] translations 139 files (Sonnet) · numcheck/scan OK · links: all reachable pages load (4 make-it-in-germany.com links not checkable: CAPTCHA) · r3.json 0 warnings → apply ok=17 (backups r3/backups) → render 45/45 OK

**Batch 25 DONE 2026-12-23.** Next: Batch 26 = R4.

## Batch 26 = R4 — visa and law group, GEO v2 (started 2026-12-23, writers on Opus 5.6)
- Ids (17): 137, 153, 155, 163, 182, 186, 194, 205, 216, 217, 218, 221, 228, 237, 302, 145, 209. Dumped to src/. Existing locales only (~79 translations).
- Follow-up fixes in the same batch (live pages, passage level → r4fix/): #427 (portal before VFS), #388 (Senegal translations), #522/#523 (Bavaria fees), #164 (€934, €620).
- Remaining for R5–R7 (52): 17 18 20 23 26 28 33 35 42 44 51 52 54 63 66 76 79 80 85 91 99 104 106 108 109 112 113 114 116 117 119 120 127 130 133 138 158 162 166 173 176 181 210 222 238 349 353 357 360 370 372 379
- [x] r4/WRITER-TASK.md + r4/TRANSLATOR-TASK.md
- [ ] EN writers: X1 137/163/194 DONE · X2 145/209/155 DONE · X3 153/205/186 · X4 182/218/302 · X5 216/217/221 DONE · X6 228/237 + follow-up fixes
  - X2: **2027 Blue Card figures official** (digital.diplo.de/blaue-karte: €53,100 / €48,108.60; § 19c(2) €47,790; 45+ €58,410; checked by me) → UPGRADE-BRIEF updated; sweep live pages that say "expected". § 20: 18 months also after Ausbildung. **Live #142 still shows 2025 salaries (€48,300 / €43,759.80)** → fix in r4fix. #257 describes the 6-month job-seeker permit as current; #317 points table (local copy) to check; #63 (R5) €934.
  - X1: 194 switched to the confirmed 2027 salaries. r3/248 checked on service.berlin.de: "foreign health insurance is not sufficient" = correct as written; €41,000 is for the first permit (€46,000 for extensions, not in the article).
  - `scripts/content/cache-live-en.cjs` copies the English of all live articles to scripts/out/map/live-en (one row at a time) for the old-figures scan.
  - X5: Egypt = TLScontact + legalisation (€31), Turkey = portal only, Morocco: Office des Changes rule (15,000 MAD/month, 12 months in advance) covers the blocked account; #388 rows for Egypt/Turkey/Morocco wrong → sent to X6.
  - #248 Arabic title changed (was near-identical to #163) → r4fix/upgrades/title-248.json, apply with the batch.
  - Translations DONE + checks OK: 145, 194, 209, 137, 163. 155, 205, 216, 217, 221 and r4fix/427 also DONE + OK. 153, 186, 228, 237 also DONE + OK. All writers finished (X4, X6). 218, 302 DONE + OK. Running: r4t-23 (182 ur,de), r4t-24..26 (live fixes from r4fix/edits-en.json: 388, 522, 523, 164).
  - #182: HEC's own page unreachable from here (times out); details known only from an archived copy were removed or softened, only facts confirmed live kept. #302: Foreign Office page confirmed live.
  - Follow-ups: #164 needs a full upgrade (already in the 86); #388 rows for Tunisia, Pakistan, Nigeria, Ghana, Kenya, Jordan, Lebanon unchecked (portal?); #178 and #428 still show MOFA as a standard step.
  - X3 DONE: 153/186/205 + r4fix/427/en.json (portal first, 2027 Blue Card figures confirmed). New conflicts in live articles: #152 (visa "filed through VFS"; dMAT before APS documents), #543 (VFS appointment without portal), #158 (applicants cannot start a document verification themselves).
- [ ] translations (Sonnet) · checks · URL check · build · apply · render · commit

## SCOPE CORRECTION 2026-12-23 (scan of all 565 live articles: `scripts/content/scan-old-figures.cjs` on live-en/)
- 410 articles meet the current standard (Quick answer, sources, reviewed line, no banned link); 69 were on the R4–R7 list (17 in Batch 26, 52 left); **86 more do NOT meet it**. The earlier claim "83 already rewritten in the December cluster work" was wrong: they got new titles/FAQs/"2027", but the bodies are mostly 2025 text without sources, with old figures (Blue Card €45,300/€48,300 as "2027", minimum wage €12.82, training pay €620/€649) and links to /cv-builder.
- The 86: 5 6 8 9 19 21 27 64 65 68 69 70 71 74 75 83 142 146 147 150 151 157 159 164 168 171 172 185 193 203 224 229 242 251 253 255 261 264 265 267 269 271 273 275 277 280 282 284 286 288 290 292 294 297 299 301 303 305 308 309 311 313 315 320 322 323 325 327 330 332 334 336 338 340 342 345 347 351 355 362 364 366 374 377 395 406. (19, 27, 406: only the banned links; 395: check; #21 bank facts.)
- New plan: Batch 27 = visa/work pages with wrong law or money facts first (142 146 147 150 151 157 159 164 168 185 193 203 242 251 253 255 63), then the ~36 salary-by-profession pages, the Ausbildung pages, insurance pages and the 52 left of the old list. About **8 more batches (27–34)** instead of 3.
- January sweep (all locales, small edits): "expected" → confirmed 2027 Blue Card figures (52 articles), ZAB "around €200" → €208 (28 articles, mostly Chancenkarte-from-X), 14 articles with DAAD links once the site is back, #156 "contract + 3 months" → + 6.

### Batch 26 (R4) — DONE 2026-12-23 (applied live, not deployed: content comes from the DB)
- 17 articles applied (ok=17), 51 locale-files render sample 39/39 OK. #427 (portal first, 2027 Blue Card), #248 ar title, and passage corrections in every language for #388, #522, #523, #164 (473 edits) applied; render OK.
- Fixed stray ** in ar #11 #164 #248 and zh #163: bold that starts with € or § directly after an Arabic/Chinese letter does not render. Rule for translators: put a space before ** in that case. Older live articles may have the same fault → include in the January sweep.
- Links: 58 load, 25 diplo + 4 others refuse plain checks (opened in the browser by the writers), HEC page times out from here.
- Follow-ups: #388 lines "book as soon as admission arrives" (general tip + Nigeria/Ghana) vs portal pre-check, and its unchecked country rows; #164 full upgrade (translations have an older structure; "job seeker visa", VFS for India); #152 #543 #158 #178 #428 (see above).
- TOOLS: calculators earn 43 clicks per page vs 12 for articles (GSC, 3 months to mid-Dec). Proposed to the owner: improve grade / Chancenkarte / brutto-netto (tr pt id hi ur, next step, save result), then a B1 test, a school-certificate checker. NOT approved yet. Accuracy fix waiting: lib/toolStrings.ts says Fintiba is "officially recognised by German embassies" (the Foreign Office recommends no provider).
- NEXT: Batch 27 (142 146 147 150 151 157 159 164 168 185 193 203 242 251 253 255 63).

## Batch 27 (R5) — started 2026-12-23 (dir scripts/out/map/r5, tasks WRITER-TASK.md / TRANSLATOR-TASK.md)
- Writers: V1 142/150/159 DONE · V2 146/157/164 · V3 147/203/251 DONE · V4 151/242/63 DONE · V5 168/193/185 · V6 253/255 + #388 leftovers (r5fix/edits-388.json).
- Translations needed: 63 142 150 151 157 159 164 168 193 203 251 253 255 ×11; 146 147 242 ×14 (+uk sq id); 185 ur,de. Label r5t-N, Sonnet, ~4 files each.
- Translations running: r5t-1..3 (142), r5t-4..6 (150), r5t-7..9 (159), each ar,fr,de,es / tr,fa,pt,ru / hi,ur,zh. r5t-10..12 (151), r5t-13..16 (242, 16 = uk,sq,id), r5t-17..19 (63). r5t-20..23 (147, 23 = uk,sq,id), r5t-24..26 (203), r5t-27..29 (251). r5t-30..32 (164), r5t-33..36 (146, 36 = uk,sq,id), r5t-37..39 (157). r5t-40..42 (168), r5t-43..45 (193), r5t-46 (185 ur,de). Next label r5t-56. V2 146/157/164 and V5 168/193/185 DONE.
- Follow-ups from V1: live #121 asks for 60 pension months under § 18c (24 with German degree/training, 36 otherwise); #442 absence limit and "Leben in Deutschland" exemption need the nuance in r5/150.
- Follow-ups from V3/V4: live #83 (Familienversicherung) still €505 (now €590), /cv-builder, €16 consultation, no 2028 surcharge → do it early (Batch 28). #257 calls the confirmed 2027 thresholds "expected".
- Translated and checked: 142 150 159 63 151 242 251 147 203 146 157 164.
- **Trainee funds error found:** about 26 live pages give €992 (student amount) for the Ausbildung visa. Portal digital.diplo.de/aus-und-weiterbildung (checked 23 Dec 2026): company-based €1,048 gross or €822 net, school-based €959, search €1,091. Brief `scripts/out/map/r5fund/FUNDS-TASK.md`; writers F1 (87 207 209 479-485 498 499 502 512) and F2 (486-497) → `edits-F1.json`, `edits-F2.json` → translate edits → merge → apply. #9 (€934) is fixed when it is rewritten.
- F2 DONE (73 edits, all match once). Edit translators r5t-47 ar, 48 fr, 49 de, 50 es, 51 tr + 489 hi + 497 sq → `r5fund/edits/<id>.<loc>.json` (brief `r5fund/EDIT-TRANSLATOR-TASK.md`).
- URL check for 15 articles: 99 links, 94 load, 4 pakistan.diplo.de + 1 service.berlin.de refuse automated checks (berlin.de page still to open in a browser).
- Follow-ups from F2: the blocked account calculator has no training option (11 of these pages link to it) → add with the calculator work if the owner agrees; #492/#496 side job wording vs portal (part-time job can count); #490 missing the 20% rule for practices without an agreement; § 17 certificate rule differs between 486-490 and 494; apostille lists differ between 486-495.
- F1 DONE (60 edits, 209 needed none; 480's English is the base row). Edit translators: r5t-52 ar fr, r5t-53 de es, r5t-54 tr (+fa pt ru for 87 207 479), r5t-55 hi ur zh uk sq id. 185 translated and checked.
- Follow-ups from F1: document checklist tool marks the blocked account as mandatory for every trainee (`lib/documentChecklistData.ts` sperrkonto, isAuSt) → optional from €1,048 gross; #207 nursing year 1 €1,340 vs €1,490.69 in #481/#498; #498 side job wording.
- **F2 applied live** (486-497, all languages, 449 edits; merge with `scripts/content/merge-edits.cjs`; `r5fund/applied/funds-f2.json`). Still to render-check with the batch. 168 and 193 translated and checked → 15 of 17 ready.
- **F1 applied live** (87 207 479-485 498 499 502 512, all languages, 459 edits; `r5fund/applied/funds-f1.json`). Trainee funds correction complete on 25 pages; render check with the batch. #87 minimum pay paragraph says only "net pay" → small follow-up.
- service.berlin.de link (#151) opened in a browser: loads and confirms the re-entry rule.
- **15 articles applied live** (63 142 146 147 150 151 157 159 164 168 185 193 203 242 251; `r5/applied/r5a.json`). Render check running (`scratchpad/render5.cjs`).
- V6 DONE: 253, 255, `r5fix/edits-en.json` (388: 45 edits; Brazil visa-free entry confirmed in § 41(2) AufenthV). Translators: 253 r5t-56..58, 255 r5t-59..61; 388 edits r5t-62 ar fr de, 63 es tr fa, 64 pt ru uk, 65 hi ur zh, 66 sq id → `r5fix/edits/388.<loc>.json`. Next label r5t-67.
- Then: check, URL check (253, 255, 388), merge 388 with merge-edits.cjs, apply, render, mark Batch 27 done.
- Follow-ups from V6: #388 Chile/Peru rows not settled, EU rows not checked, India line in the worked example still says VFS service charge.
- **253, 255 applied live** (`r5/applied/r5b.json`); **388 corrections applied live** in 15 languages (675 edits, one portal name per page, worked-example comma, ru/uk thousands with spaces; `r5fix/applied/r5-388.json`); bold fixes for #87 zh and #502 ar (`r5fix/applied/bold.json`). All 17 articles of Batch 27 are live. Only the render check is still open.
- 253/255 links: 9 diplo/auswaertiges-amt pages refuse automated checks (V6 opened them in a browser), 2 others load.
- Render check: 350 of 352 language pages fine at first, #87 zh and #502 ar fixed; second run 41 of 41 (253 255 388 87zh 502ar). **BATCH 27 DONE (17 articles + 25 funds pages + #388).**
- REMAINING after Batch 27: 122 articles = Batches 28–34 (about 17–18 each). List: 71 of the "86" (without 142–255 done) + 51 of the old R5–R7 list (without 63).

## Batch 28 (R6, insurance) — started 2026-12-23 (dir scripts/out/map/r6, tasks WRITER-TASK.md / TRANSLATOR-TASK.md)
- Ids (17): 83 224 76 · 222 85 372 · 351 238 349 · 347 366 · 79 374 357 · 353 355 362 = writers W1..W6 (running).
- Locales: 15 for 224 347 351 366 374 349 372 85 353 355 362 357; 12 for 83 222 238 76 79. Translator labels r6t-1…, Sonnet, groups ar,fr,de,es / tr,fa,pt,ru / hi,ur,zh / uk,sq,id.
- 2027 figures from BMAS (health ceiling €6,375, threshold €84,150, Bezugsgröße €4,130), average Zusatzbeitrag 2.9%.
- Next batches by topic: 29 = insurance rest 360 364 370 377 379 + tax/money 23 42 44 113 114 116 117 119 138 162 176 21 20; 30 = Ausbildung pages 5 6 8 9 64 65 66 68 69 70 71 74 75 229 91 104 112 120; then work/life pages; then the 36 salary pages in two batches.
- W4 DONE (347, 366; § 175(4) SGB V duty to inform checked in the law), translations r6t-1..4 (347), r6t-5..8 (366). W6 DONE (353, 355, 362), translations r6t-9..12 (353), 13..16 (355), 17..20 (362). Next label r6t-21.
- Follow-up from W6 for Batch 29: #364 says ombudsman decisions bind the insurer up to €100,000; the ombudsman's site says €10,000.
- **ALL 17 ENGLISH ARTICLES OF BATCH 28 WRITTEN** (r6/<id>/en.json). Read and approved: 347 366 353 355 362 351 349 238 83 224 76 79 (+ first half of 374, 357). Not yet read: 222 85 372. Fixed by hand: 238 (employer-chosen fund = no 12-month tie), 224 (fund must inform in writing, § 175(4) since 18 Dec 2026).
- Translations: 347 and 366 complete (14 locales each). r6t-9..20 (353, 355, 362) were running at the usage limit: check which files exist, restart only the missing ones.
- STILL TO TRANSLATE (next label r6t-21): 15 locales: 224 351 349 374 372 85 357 · 12 locales: 83 222 238 76 79.
- Before applying: #347 table, mark AOK PLUS as raised "(up from 3.10%)" in every language (text says three AOKs raised, table shows two). #366 "a later notice counts as if you had given it" = the member's cancellation; make clear in en and check locales.
- Then: `scratchpad/r6check.sh`, `boldcheck.cjs`, URL check, build (dir r6), dry run, apply, `render5.cjs`, log, commit.
- **REFORM 2027 (checked in the law text, BR-Drs. 411/26, § 61 SGB V, in force 1 Jan 2027):** medicines 10%, min €7.50, max €15; hospital €15 a day; therapies and home nursing 10% + €15 per prescription. Dental grant 50/60/65% (G-BA 18 Dec 2026). Spouse surcharge from 1 Jan 2028, § 242b (2.5 points; exemptions as in r6/83). **LIVE PAGES WITH OLD CO-PAYMENTS: 78 84 118 401 555 558** → passage corrections in all languages (merge-edits.cjs, like r5fund). Also 207 (care 2.4% → 2.7% childless), 551 (0.52% spouse surcharge from 2028), 490 and 280 (old dental percentages?).
- All 17 English articles read and approved. #347 AOK PLUS row and #366 cancellation sentence fixed in all languages. 347 353 355 362 366 complete in 15 languages, r6check + boldcheck OK. Links of all 17: OK (auswaertiges-amt 400 and mawista 403 to scripts only).
- Translators round 2 running: r6t-21..24 (222+85, 85+224 uk/sq/id), r6t-25..28 (372+374), r6t-29..32 (351+349). Round 3 still to start (labels from r6t-33): 224+83 (ar,fr,de,es / tr,fa,pt,ru / hi,ur,zh), 357+79 (same three groups), 238+76 (same three groups), 357 uk,sq,id.
- **Correction set r6fix** (new co-payments): 48 English edits in r6fix/edits-en.json (78 84 118 207 401 551 555 558), translators r6x-1..3 → r6fix/edits/<id>.<loc>.json, then merge-edits.cjs r6fix edits-en.json copay.json <date>, dry run, apply. NEW FACT: emergency ambulance = fixed €15 per emergency (§ 30(6), § 61 SGB V, emergency care reform 14 Dec 2026), no exception for children. 490 and 280 have no old dental grant; 280 is due in the salary batches (trainee pay €900–1,180 is old).
- [x] r6fix co-payment corrections LIVE (78 84 118 207 401 551 555 558, all languages, 432 edits; r6fix/applied/copay.json). 84: ambulance row children = €15.
- [x] 11 of 17 LIVE: 347 353 355 362 366 222 85 349 351 372 374 (r6/applied/r6a.json).
- [x] Remaining 6 LIVE: 224 83 238 76 79 357 (r6/applied/r6b.json). All 17 live.
- [x] Render check OK: r6a 162/162, r6b 78/78, corrected pages 81/81. BATCH 28 DONE.

## Batch 29 = R7 — insurance rest, tax, money (18) — COMPLETE (started 2026-12-23)
- Ids: 360 364 370 377 379 23 42 44 113 114 116 117 119 138 162 176 21 20. Task files r7/WRITER-TASK.md, r7/TRANSLATOR-TASK.md. Sources dumped.
- Writers running: W1 360 364 377 · W2 370 379 44 · W3 23 113 117 · W4 114 116 138 · W5 119 176 162 · W6 20 21 42. If interrupted: check which r7/<id>/en.json exist, restart only the missing ones.
- Locales: 15 for 360 364 370 377 379 · 12 (no uk sq id) for 20 23 42 44 113 114 116 117 138 · ar fr en de for 21 119 · en hi de for 162 176 (base en).
- Translators: two related articles per agent (cheaper), labels from r7t-1.
- W4 done: 114 116 138 read and approved (wage tax start €1,425 recomputed). Translators r7t-1..3 running for 114+116; 138 to be paired with 42.
- 2027 TAX FIGURES NOT FINAL (23 Dec 2026): bill would raise allowance to €12,564 and lump sum to €1,430, not passed; use 2026 values (€12,348, €1,230) and say so.
- **Correction set r7fix to make:** 215 (B2 German course €500 as deductible: handbook H 9.2 says normally private), 115 (refund only if tax withheld: add mobility premium § 101 EStG). In Batch 30 anyway: 112 (€30–50 tax at €1,200, €967 limit: tax is €0), 91 (2024 figures).
- Batch 28 render: all OK.
- r7fix LIVE (r7fix/applied/r7fix.json): 215 course example replaced, German courses marked as normally private; 115 mobility premium added. 12 languages each. Render check to do.
- W1 done: 360 364 377 read and approved. Translators: r7t-4..7 = 360+364 (r7t-7 uk,sq,id also 377), r7t-8..10 = 377+138 in the other languages.
- To check: live articles saying the EHIC works in "EU/EEA + Switzerland" for everyone. Non-EU passports: not in DK, IS, LI, NO, CH (few exceptions).
- W2, W3, W6 done; 370 379 44 23 113 117 20 21 42 read and approved. Only W5 (119 176 162) open.
- Translators running: r7t-11..14 = 370+379, r7t-15..17 = 23+113, r7t-18..20 = 44+42. To start: 117+20 (12 loc), 21+119 (ar fr de), 162+176 (hi de). Done: 114 116 (12 loc).
- r7fix render 24/24 OK (115, 215).
- W5 done; 119 162 176 approved. ALL 18 English articles approved. Translators r7t-21..23 = 117+20, r7t-24 = 21+119 (ar fr de), r7t-25 = 162+176 (hi de).
- 622: India's Form 10F → Form 41, LIVE in 8 languages (r7fix/applied/r7fix-622.json).

- r7a LIVE: 114 116 138 360 364 377. External links of all 18 checked (tax.gov.ma blocks scripts, fine in a browser). 
- r7b LIVE: 42 44 162 176 370 379 · r7c LIVE: 23 113 · r7d LIVE: 21 119. r7e LIVE: 20 117 → ALL 18 LIVE. Render checks: r7a 81 of 81 ok, page 622 8 of 8 ok; r7b–d 92 of 92 ok, r7e 24 of 24 ok. BATCH 29 DONE.

## Batch 30 = R8 — vocational training (18) — task files ready (r8/WRITER-TASK.md, TRANSLATOR-TASK.md), sources dumped
- Writers RUNNING: W1 5 6 9 · W2 8 64 65 · W3 66 68 69 · W4 70 71 120 · W5 74 75 229 · W6 91 104 112.
- Locales: 15 for 5 69 71 112 · 12 for 6 8 64 65 66 68 70 74 75 229 91 104 120 (6 64 66 74 75 are new in 8 languages) · ar fr en de for 9.
- English approved: 5 6 9 66 70 71 91 104 112 120 (links checked). 68 69 approved too (69: below 80% of the agreed pay the trainee can claim the FULL agreed pay, BAG 9 AZR 784/11). 74 75 229 approved. Waiting for writer W2: 8 64 65.
- r8fix LIVE (r8fix/applied/r8fix.json): 111 six-month search time § 16a (4); 124 AFBG three years instead of 15 months; 410 training visa = embassy waiting list; 411 only the honorary consul in Tangier legalises. Render check 32 of 32 ok.
- Translators: r8t-1..4 = 5+71 (+112 uk sq id in t4), r8t-5..7 = 91+112, r8t-8..10 = 70+120, r8t-11..13 = 66+104, r8t-14 = 6+9 ar fr de. r8t-15..17 = 68+69, r8t-18 = 6 es tr fa pt ru, r8t-19 = 6 hi ur zh + 69 uk sq id, r8t-20..22 = 74+75. 229 waits for a partner from W2 (229+8, 64+65).
- Live 479 481 482 484 492–495 512 already have €1,048/€822: writers saw old dumps, nothing to fix. Later salary batch: 308 332 340 have old unsourced pay figures; page 106 English title still says "Every Moroccan Trainee".
- LIVE 2026-12-23: 9 (r8a) · 5 66 70 71 91 104 112 120 (r8b) · 6 68 69 (r8c) · 6 66 74 75 (r8d, widened to 12 languages, audience morocco → global).
- 8 64 65 approved. Translators r8t-23..25 = 8+229, r8t-26..28 = 64+65. When publishing 64: set "addLocales": true and "audience": "global" in the upgrade file (new in 8 languages).
- apply-upgrade.cjs: now supports "audience" and prints SKIPPED when complete translations are not in _meta.locales. Only 6 and 66 had been affected, fixed the same day.
- 207: nursing pay corrected to the May 2026 municipal rate (€1,490 / 1,550 / 1,650, net about €1,165), LIVE (r8fix2). 299: Blue Card figures old (€48,300 / €43,760 → €53,100 / €48,108.60), fix with the salary batch.

## Batch 31 = R9 — 13 work-life pages (started 2026-12-23)
- Instructions: scripts/out/map/r9/WRITER-TASK.md + TRANSLATOR-TASK.md. Check script r9check.sh in the session scratchpad.
- Writers: W1 = 17 181 28 · W2 = 18 26 33 · W3 = 35 99 106 · W4 = 108 109 · W5 = 171 172.
- Locales: 15 for 26 33 · 12 for the others (18 is new in 8 languages: "addLocales": true, "audience": "global").
- 19 27 406: /cv-builder and /anschreiben-generator links stay. The tools work but redirect visitors to the login page (proxy.ts), and both are in the sitemap. Other pages should not link to them.
- Batch 32 = R10 (daily life): 51 52 54 80 127 130 133 166 173 210 + check 158 and 395. Batches 33 + 34 = salary pages.
- Batch 30: 8 64 65 229 LIVE (r8e) → all 18 articles live. Page check 208/208 and 48/48. BATCH 30 COMPLETE.
- 108 109 approved (W4). Translators r9t-1..3 = 108+109.
- FOLLOW-UP AGG reform: Bundestag 17 Dec 2026, deadline § 15 (4) from 2 to 4 months, Bundesrat early 2027. When § 15 on gesetze-im-internet.de changes, update 69 104 107 109 135 400 517 519 576 (check 177 404 516).
- 171 172 approved (W5). Translators r9t-4..6 = 171+172. Job counts in 172 carry their date (23 December 2026).
- 35 99 106 approved (W3). Translators r9t-7..9 = 35+99+106. Live fixes to make: 560 (only month one is lost), 82 (Elterngeld example), 81 (net of 1,100 gross).
- 17 28 181 approved (W1). Translators r9t-10..12 = 17+28+181. Law checked: § 18 (4) contract + six months, § 18 (5) six months after job loss. 242 and 155 already right; 156 and 34 to correct.
- LIVE: 108 109 (r9a, 12 languages). Corrections LIVE (r8fix3): 34 + 156 (six months, § 18 (4)/(5) AufenthG), 560 (only month one lost), 82 (Elterngeld example €595), 81 (net €867).
- LIVE: 171 172 (r9b, 12 languages). EURES count corrected to 2.57 million before publishing (read on the site, 23 Dec 2026).

## Batch 32 (R10, daily life)
- 10 articles: 51 52 54 80 127 130 133 166 173 210 (158 and 395 already meet the standard). Instructions: scripts/out/map/r10/WRITER-TASK.md. Writers X1 = 51 52 54, X2 = 80 133 173, X3 = 127 130 166 210. Languages: 51 = ar fr en de; 166 173 = hi en de; others 12.
- Batch 31: 35 99 106 LIVE (r9c, 12 languages). Page check 108 109 + corrections: 81/81. Still open: 17 28 181 (translation), 18 26 33 (writer W2).
- Batch 32: writers X1, X2, X3 started.
- 18 26 33 approved (W2). Translators r9t-13..15 = 18+26+33, r9t-16 = 26+33 uk,sq,id. 18 is new in 8 languages: addLocales + audience global.
- CHECKED: childless care surcharge 0.9 points from 1 Jan 2027 is law (PNOG, Bundesrat 18 Dec 2026). Net salary calculator still uses 0.6 (BruttoNetto.tsx): needs the user's yes.
- FOLLOW-UP after 15 January 2027: 33 (VDI-Xpand round, two places, 15 languages). Also 146 (old Blue Card values in the body), 405 (IT and mechanical engineers no longer shortage jobs), 420 and 177 (2027 Blue Card values).
- LIVE: 17 28 181 (r9d, 12 languages). Page checks 171 172: 24/24; 35 99 106: passed. Only 18 26 33 still open in Batch 31.
- LIVE: 18 (now 12 languages, audience global), 26, 33 (15 languages) = r9e. Page check 17 28 181: 36/36. **BATCH 31: all 13 articles live** (page check of 18 26 33 running).
- Page check 18 26 33: 42/42. **BATCH 31 COMPLETE.**
- Batch 32: 80 (X2) and 127 (X3) approved. Translators r10t-1..3 = 80+127.
- LIVE: 80 127 (r10a, 12 languages). 130 133 (X3/X2) and 166 (X3) approved; translators r10t-4..6 running (166 only hi + de). Writers still on 51 52 54 (X1), 173 (X2), 210 (X3).
- January sweep, additions: 133 (AGG deadline two months, when the reform is law). Turkish: trainee = "çırak", never "stajyer".
- Page check 80 127: 24/24.
- 51 52 54 approved (X1). Translators r10t-7..9 running (51 only ar, fr, de). Prices are Christmas/January offers: 51 (Lyca), 54 (O2 until 6 Jan, congstar until 12 Jan) → re-read the prices in the January sweep.
- FIXED LIVE: 49, moving abroad does give a right to leave a home internet contract early (12 languages, map/r10fix).
- 173 approved (X2 done). Translator r10t-10 = 173 hi + de. Only 210 (X3) still being written.
- LIVE: 130 133 (12 languages), 166 173 (en, hi, de) = r10b. Open in Batch 32: 51 52 54 (translators r10t-7..9) and 210 (writer X3).
- LIVE: 51 (ar, fr, en, de), 52 54 (12 languages) = r10c. Page check 130 133 166 173: 30/30.
- 210 approved (X3 done). Translators r10t-11..13 = 210 only; last open article of Batch 32. FOLLOW-UP 210: new tenancy law (Bundestag 17 Dec 2026, Bundesrat early 2027). 588 589: driving school reform expected 1 July 2027 (ADAC) → January sweep.
- LIVE: 210 (12 languages) = r10d. Page check 51 52 54: 28/28.
- **BATCH 32 COMPLETE** (51 52 54 80 127 130 133 166 173 210; 158 and 395 already met the standard).
- Next: Batches 33 + 34 = 40 salary pages, folder scripts/out/map/r11. One shared table of official pay data (Entgeltatlas 2025) for all writers.

## Batch 33 = R11 part 1 (20 salary pages) — COMPLETE (all 20 live, 23 Dec 2026)
Pay data: scripts/out/map/r11/PAY-DATA.md. Writers: S1 261 264 271 273 · S2 265 280 267 277 · S3 269 275 282 284 · S4 286 288 290 292 · S5 294 297 299 301.
Batch 34 = 303 305 308 309 311 313 315 320 322 323 325 327 330 332 334 336 338 340 342 345 (323 and up from 325: 15 languages).
- S4 done: 286 288 290 292 approved. Translators r11t-1..3 = 286 288, r11t-4..6 = 290 292.
FOLLOW-UP: building and TVöD agreements end 31 March 2027 (290); IG Metall +2% May 2027 (286); TV-V table (288).
- S1 done: 261 264 271 273 approved (§ 9d + transition rule BÄO and § 2 NotSanG checked in the law). Translators r11t-7..9 = 261 264, r11t-10..12 = 271 273.
FOLLOW-UP: TV-Ärzte/VKA table can be ended from 31 December 2026, TdL doctors rise 1 September 2027 (261); TVöD-P until 31 March 2027 (264 271 273).
- PAUSED at the usage limit (23 Dec 2026). r11t-1 and r11t-3 finished (286 288: ar fr de es hi ur zh), not yet checked or published. r11t-7..12 (261 264 271 273) were stopped right after the start: run them again. For r11t-2, 4, 5, 6 and writers S2, S3, S5: look at which files exist in scripts/out/map/r11/ before starting anything again.
- RESUMED after the limit. r11a (286 288 290 292) LIVE in 12 languages.
- S2, S3, S5 done: 265 267 269 275 277 280 282 284 294 297 299 301 approved (all 20 English texts of Batch 33 are ready).
- Translators: r11t-7..12 (261 264 271 273) restarted; r11t-13..15 = 265 280, r11t-16..18 = 267 277, r11t-19..21 = 269 275; then r11t-22..24 = 282 284, r11t-25..27 = 294 297, r11t-28..30 = 299 301.
FOLLOW-UP: 267 new ADA-ADEXA pay table 2027 and Nordrhein; 277 framework agreement 2027; 275 care minimum wage 1 July 2027; 284 BaT standards; 301 TV-L 1 March 2027, civil servants BW.
- r11b (261 264), r11c (271 273), r11d (265 267 269 275 277 280) LIVE. 14 of 20 pages of Batch 33 are live. Open: 282 284 (r11t-22..24), 294 297 (r11t-25..27), 299 301 (r11t-28..30).

## Batch 34 = R11 part 2 (20 salary pages) — COMPLETE
Writers started: S6 303 305 309 340 · S7 308 311 313 345 · S8 315 320 322 323 · S9 325 327 330 342 · S10 332 334 336 338. Same task files as Batch 33. Languages: 12; 323 325 327 330 332 334 336 338 340 342 345 have 15 (also uk sq id).
- BATCH 33 COMPLETE: r11e (282 284 294 297) and r11f (299 301) LIVE. Render checks: r11a 48/48, r11b 24/24, r11c 24/24, r11d 72/72, r11e 48/48, r11f 24/24 (240 of 240).
- Batch 34: ALL 20 English texts written, read, checked and approved (23+23+26+24+27 external links all 200). Edits: 334 night rate marked as assumption; 340 38-hour week added; 345 Malerkasse extracts only up to 2011; 327 example renamed Tariq; 342 net at the minimum wage about €1,780.
- Translators running: 332 334 (r11t-31..34), 336 338 (r11t-35..38), 303 305 (r11t-39..41), 340 345 (r11t-42..45), 308 309 (r11t-46..48), 311 313 (r11t-49..51). STILL TO START: 315 320 (12 languages), 322 323 (12; 323 also uk sq id), 325 327 (15), 330 342 (15).
- Follow-ups from Batch 34: 334 craft bakery trainee agreement can end Feb 2027, industry agreement Apr 2027; 345 painters' minimum wage ends 30 June 2027; 325 NRW transport agreement Feb 2027; 330 DB/GDL table Aug 2027; 322 garage agreement 31 May 2027; 313 construction 31 March 2027; 311 NRW SHK +2.55% 1 March 2027; 303 305 TVöD SuE 31 March 2027; 342 Rhineland-Palatinate July 2027.
- Batch 34: ALL 20 pages LIVE 2026-12-23 (r11g 332 334 336 338 · r11h 303 305 · r11i 340 345 · r11j 309 315 320 · r11k 308 311 313 325 · r11l 322 323 327 330 342). Render: r11g 60/60, r11h 24/24, r11i 30/30; r11j–r11l running. Fixes before publishing: 308 bullet "Comparing gross with gross" → "Looking only at the gross salary" (12 languages); id euro sign in front for 327 330 342.
- NEXT: January sweep. Step 1 = refresh live-en cache + scan-old-figures.cjs; step 2 = Blue Card "expected" → confirmed 2027 figures in all locales; then the follow-up list.
- **Batch 34 COMPLETE** (render r11j 36/36, r11k 51/51, r11l 72/72; batch total 273/273). ALL 34 BATCHES DONE.

## January sweep (started 2026-12-23)
- live-en cache refreshed (565). Scan: only two topics need edits: 2027 salary limits still called "expected" and ZAB fee "around €200" (official: €208, zab.kmk.org/de/zeugnisbewertung/gebuehren, checked 23 Dec). All other hits (old blocked-account amounts, 33 months, €48,300 …) are texts that explain the figure is outdated → fine.
- Method: find/replace per passage. scripts/out/map/jan/TASK-EN.md, check.cjs, en/in-1..3.json (87 articles, 285 passages). Line structure is identical in all locales, so keys (c<line>, q/a<index>) are the same everywhere; nl is retired → ignored. Row copies + segs.json in the session scratchpad (sweep/).
- EN agents running → en/out-1..3.json; then locale agents → loc/; then apply one row at a time.
- EN edits approved (313 + 1 edits, 85 articles; budget totals recalculated because of €208). Locale edits done and checked: ar fr es pt tr fa ru hi ur zh uk sq id. **de being redone** (shared scratchpad mixed Arabic into loc/out-de.json). Checks: jan/check.cjs loc + jan/hedge.cjs.
- NEXT: when de is OK → node scripts/content/apply-edits.cjs (dry) → --live (one row at a time, backups in jan/backups, not committed) → sample render check.
- **LIVE 2026-12-23: 2,056 edits in 85 articles, 14 active languages + en (2027 salary limits official, ZAB €208, budget totals).** de redone and checked. Render check of all edited pages running (jan/render.cjs).
- NEXT in the sweep: 142/150 wording check, 146 other languages (old 2024 values?), 184 + 596 against § 9d BÄO, 118 care surcharge (law), 445 income-tax tariff 2027 status, then link-targets.tsv refresh; items that depend on dates in January/February stay on the follow-up list.
- Checked, nothing to change: 146 (all languages), 118 (0.9% is already in), 184 and 596 (exam-first rule is already in), Kindergeld and tax-free allowance (rise still not passed; all pages say so). link-targets.tsv rebuilt (565 live). Categories fixed: 141 → simcards, 178 → universities.
- **Dated follow-ups (nothing to do before these dates):** Dec/Jan: income-tax reform 2027 + Kindergeld €267 vote (23 29 31 91 97 98 102 199 203 219 42 532–539 559–561 611 614 615 621 622 + salary pages) · Jan: 54 prices (O2 6 Jan, congstar 12 Jan), 51 Lyca, 33 after 15 Jan, DAAD links once the site is back (13 178 197 211 388 474 480 515 525 526 528 530 58 60), Bundesrat 29 Jan: AGG (17 69 104 107 109 133 135 400 517 519 576) and tenancy law (210) · Mar 2027: TVöD/TV-L/construction/TVAöD agreements · May–July 2027: ERA, painters, care, driving school reform.
- **ALL 34 BATCHES AND THE JANUARY SWEEP ARE DONE.** Unticked boxes in the older batch sections are leftovers; the batch headings and DONE lines count. Hourly auto-resume job removed.
- goethefix LIVE (601, 602, 7 languages): single Goethe module in Germany is €82 (B1) / €92 (B2), with course discount €65.60 / €73.60. Read on goethe.de fee page (de + en) and the Hamburg, Bremen, Düsseldorf booking pages on 23 Dec 2026. The €104/€114 came from search-result summaries. 407 and 592 were right.
- Checked and already fixed: EHIC wording, 96, 121, 152, 184, 388, 427, 522, 523, 146.
- January sweep render check: 549 pages, all 200; the edited text is live everywhere (flags on FAQ answers were false alarms: closed answers are not in the HTML, only in the FAQPage data). 
- boldfix LIVE: stray ** and * marks in 56 older articles (zh, some ar), 417 lines; only marks moved, words unchanged; 57/57 pages OK. The 26 lines left are footnote stars. Rule for zh translators: put 。：， after the closing **, and a space after a closing bracket + mark.
- IDEA (code, not approved): FAQAccordion renders an answer only when it is open; render all answers and hide them with CSS so that search engines read them in the page.

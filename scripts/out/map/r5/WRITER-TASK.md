# Batch 27 = R5 — upgrade 17 older articles to GEO v2 (English writers)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. You upgrade existing LIVE articles in place (same id, same URL). Output: `scripts/out/map/r5/<id>/en.json` = `{title, summary, content, faqs:[{q,a}]}` with 6 FAQs, written by a Node script and re-parsed.

## Read first
1. `scripts/out/map/UPGRADE-BRIEF.md` — upgrade rules, verified 2026/27 facts, link rules (follow it fully).
2. `scripts/content/WRITER-BRIEF.md` — the GEO v2 standard.
3. `scripts/content/apostille-germany.md` — which countries' apostilles Germany refuses.
4. Models of the finished quality: `scripts/out/map/r3/260/en.json` and `r3/259/en.json` (student visa from a country), `r3/169/en.json` (India, portal procedure), `r3/183/en.json` (Pakistan degrees), `r3/16/en.json` and `r4/194/en.json` (law pages), `r4/145/en.json` (job-search permits), `r4/209/en.json` (route overview).
5. The current article: `scripts/out/map/src/<id>.json` (English is in `translations.en` when the base columns are not English).

These articles were written in 2025/26 and are largely generic. Expect wrong or outdated figures. Check every figure, rule and deadline against an official source before keeping it.

## Facts found in Batches 25 and 26 (re-check at the source when you use them)
- India: since the missions' page of 10 December 2026 the Consular Services Portal (digital.diplo.de) is obligatory for the visa types it lists (Blue Card, skilled worker, study, spouse); the appointment link comes only after a positive pre-check. The old "book VFS first" is wrong. Source: india.diplo.de/in-en/service/… pages.
- Blocked account €11,904 a year = €992 a month. Student visa fee €75. APS certificate = China, India, Vietnam (and Mongolia) only.
- Blue Card thresholds: **2027 is confirmed** on digital.diplo.de/blaue-karte: €53,100 / €48,108.60 (2026: €50,700 / €45,934.20). § 19c(2) experience route €47,790. First-time skilled worker aged 45+: €58,410 (or adequate pension). Never write "expected" for these.
- July 2026 law change: § 18(4) AufenthG permits run for the contract + 6 months; § 18(5): at least 6 months left after a reported job loss (9 if exploited). Remonstration is abolished.
- SCHUFA: new consumer score 100–999 with 12 criteria since 17 March 2026.
- Pakistan: HEC e-Attestation is fully online since May 2026 (`r4/182/en.json`); Germany does not accept Pakistani apostilles.
- § 20 AufenthG: the job-search permit inside Germany is 18 months, also after Ausbildung (see `r4/145/en.json`; verify). The 6-month job-seeker visa from abroad no longer exists.
- Many missions now take national visas only through the Consular Services Portal (digital.diplo.de): portal first, appointment later. Never give "book an appointment at the embassy" as the general rule.
- Minimum training pay for training starting in 2027: €764 / €902 / €1,031 / €1,070 (years 1–4). Funds for § 16a (digital.diplo.de/aus-und-weiterbildung, read 23 Dec 2026): company-based training €1,048 gross or €822 net a month; school-based training €959; search for a training place €1,091.
- ZAB statement of comparability: €208. The Foreign Office recommends no blocked-account provider.
- Student work: 140 full / 280 half days. DAAD site is offline after an attack (no DAAD links). make-it-in-germany.com shows a CAPTCHA: link only to pages already in the source lists, take no facts from it.

## Focus per article (link to newer pages instead of repeating them)
The live versions are mostly 2025 text with a "2027" title: treat every figure as wrong until verified.
- **142 EU Blue Card** (hub, keep "EU Blue Card Germany"): 2027 thresholds, who qualifies (degree, recognised or comparable; shortage list; recent graduates; IT without degree § 18g(2)), step by step from abroad and inside Germany, validity (contract + the period now in § 18g/§ 18: verify after the July 2026 change), fees, family, mobility from another EU state, settlement in short. Link 16, 144, 150, 194, 155. No overlap: 150 has settlement, 194 job change, 144 the Chancenkarte comparison.
- **150 Blue Card → permanent residence**: § 18c(2): 27 months, 21 with B1; pension contributions, which months count, documents, fee, EU long-term residence as alternative, moving abroad. Link 442, 121 and 142.
- **159 Student visa → work permit**: §§ 18a/18b/18g after graduation, job first or § 20 permit first, when a change from § 16b is allowed (verify current § 16b(4)), working while the application runs (Fiktionsbescheinigung), salary, 2-year route to settlement for German graduates (§ 18c(1): verify). Link 63, 16, 151.
- **146 Skilled worker visa** (hub, keep keyword): §§ 18a, 18b, 19c(2); recognition, job offer, accelerated procedure § 81a (fee), portal, 45+ rule, timeline, costs. Link 16, 142, 154.
- **157 National D visa vs Schengen C**: decision page: purpose, length, fees, work rights, conversion inside Germany (who may: § 41 AufenthV, § 39 AufenthV), Schengen days while waiting, travel with a D visa. Link 419, 251.
- **164 Ausbildung visa** (§ 16a): contract, language, funds €1,048 gross or €822 net (school-based €959), minimum pay, portal, Federal Employment Agency approval, side job hours, § 17 visa to look for a training place (conditions and limits), change to work after training. Has old "job seeker visa for six months", "VFS for India", wrong APS claim. Its translations have an older structure and will be fully redone.
- **147 Family reunification** (hub, keep keyword): spouse, children, parents of minors; income and housing in practice, A1 rule and exemptions, skilled-worker privileges (no housing proof, parents under § 36(3): verify), waiting time, fees. Link 96, 149, 169, 191, 599.
- **203 Relocating with family**: practical plan (order of visas, school and Kita, Kindergeld conditions by permit, insurance, housing, budget table). No repetition of 147's law.
- **251 Au pair**: age, language A1, pocket money and hours (current official values: verify), family language rule, insurance, visa through the portal or mission, after the au pair year.
- **151 Fiktionsbescheinigung**: § 81(3)/(4)/(5) AufenthG, the three boxes and what each allows for work and travel, fee, late application, what employers need, digital versions if official.
- **242 Lost job on a work visa**: §§ 4a, 18(5) after July 2026 (6 months; 9 if exploited), who must report what and when, job change in the Blue Card's first year, ALG I conditions, what not to sign. Must agree with `r4/194`. Link 509, 194.
- **63 After graduation: job-search permit** § 20: 18 months, funds, insurance, any work allowed, documents, deadlines, what happens at the end; §18b/18g/18c. Live text has €934, 33 months and /cv-builder. Link 145, 159.
- **168 Agentur für Arbeit**: what the agency does for people in Germany and abroad (ZAV, EURES), registration, Jobsuche portal, vouchers (AVGS), advice on training, ALG I registration deadlines. Verify on arbeitsagentur.de.
- **193 Duales Studium vs Ausbildung**: comparison with 2027 minimum training pay, entry requirements for foreign certificates, visa (§ 16a vs § 16b), costs, degree value. Link 164, 481.
- **185 German embassy Islamabad visa appointment** (Pakistan; EN base, ur, de): how to get an appointment now by visa type (portal, waiting list or external provider), Islamabad vs Karachi district, documents to bring, scams ("agents selling slots"), what happens at the appointment. Must agree with `r4/218` and `r4/182`. Link 218, 191, 428, 302.
- **253 Working holiday**: list of countries with agreements and age/quota per country from the Federal Foreign Office, funds, insurance, work limits per employer, who can apply after arrival. Morocco, India, Pakistan etc. have none: say so and name the alternative.
- **255 Travel health insurance for the visa**: Schengen rule (€30,000, whole Schengen area), what a D visa needs (from entry until statutory cover), students 30+, common refusal reasons, what the certificate must show. No provider ranking without sources. Link 377, 419.

## Rules
- Title: keep the current main keyword, add 2027 where it helps, ≤65 chars. Summary ≤155 chars with a concrete figure.
- Known errors in old texts of this age: 120-day student work rule, 12-month (instead of 18-month) job-search permit, 8-year naturalisation, 3-year fast track, remonstration, apostille for countries whose apostille Germany refuses, €934/€861/€1,027 funds, €49/€58 Deutschlandticket, "native speaker" English point, links to /cv-builder or other pages not in the allowed list.
- Never write facts about law, fees or deadlines from memory: verify on gesetze-im-internet.de, BMI, BAMF, make-it-in-germany.com, DAAD, uni-assist, Studierendenwerke, mission pages. If a plain fetch is blocked, use the built-in browser tools (mcp__Claude_Browser__*: open your OWN tab with tabs_create and pass its tabId on every call; other writers share the browser). Never solve a CAPTCHA or fake a user agent, and do not read blocked or unreachable pages through web archives or caches. Close every tab you open as soon as you are done. If a page cannot be read: hedge or leave out.
- Links: only ids in `scripts/out/map/link-targets.tsv` and the tools listed in UPGRADE-BRIEF.
- External URLs: prefer `scripts/content/official-sources.json`; a new official URL only if you loaded it and it says what you cite. List every new URL in the final report.
- Last line: `*Reviewed December 2026 by Ayoub Semmar, GoGermany. …*`
- Scratch: only your own private folder given in your task. Never call a paid API, never touch the database or git, never edit other files.

## Final report (short)
Per id: title, summary length, word count, new external URLs, facts hedged/dropped, wrong claims found in the OLD article.

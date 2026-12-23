# Batch 25 = R3 — upgrade 17 older articles to GEO v2 (English writers)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. You upgrade existing LIVE articles in place (same id, same URL). Output: `scripts/out/map/r3/<id>/en.json` = `{title, summary, content, faqs:[{q,a}]}` with 6 FAQs, written by a Node script and re-parsed.

## Read first
1. `scripts/out/map/UPGRADE-BRIEF.md` — upgrade rules, verified 2026/27 facts, link rules (follow it fully).
2. `scripts/content/WRITER-BRIEF.md` — the GEO v2 standard (Quick answer, Key facts (2027), question H2s, tables, worked example, sources, 6 FAQs, reviewed line).
3. Model of the finished quality: `scripts/out/map/r2/154/en.json`.
4. The current article: `scripts/out/map/src/<id>.json` (English is in `translations.en` when the base columns are Arabic: 59, 55, 100, 24, 259, 61, 11, 214, 62, 16, 248, 144, 12, 14; in the base columns for 169, 183, 260).

These articles were written in 2025/26 and are largely generic. Expect wrong or outdated figures. Check every figure, rule and deadline against an official source before keeping it.

## Focus per article (avoid competing with our newer pages: link to them instead of repeating them)
- **169 Spouse visa from India** (keep "Spouse Visa Germany from India"): A1 rule and its exceptions (§ 30 AufenthG: Blue Card holders, researchers, certain nationalities, skilled-worker cases: verify the current list), exams accepted in India, documents incl. marriage certificate legalisation status for India, missions/VFS, realistic waiting time, work right on arrival. Link 147 (family reunification general), 429 (Goethe exams India), 427.
- **59 Cheapest student cities**: table of 8–12 cities with a sourced rent figure each (student WG room or Studierendenwerk room), semester fee, city profile. Drop unsourced rents. Link 57, 606 (student budget), 408.
- **55 Studienkolleg**: T/M/W/G/S courses, Feststellungsprüfung, admission test, B1/B2 level, duration, public (free + semester fee) vs private, who needs it (anabin). Moroccan Bac + other countries. Link 527, 529, 388.
- **183 Anabin Pakistani degree** (keep "Anabin" + Pakistani): how to read H+/H+-/H-, degree equivalence classes, Pakistani cases (2-year BA/BSc vs 4-year BS), ZAB statement €208, HEC. Do not claim a given university's status unless you saw it. Link 179, 182, 428, 190.
- **100 Kita**: legal claim from age 1 (§ 24 SGB VIII), Kita-Gutschein systems, cost by Land/city (sourced), application timing, trainees with children, Teilzeitausbildung, documents, no place → rights. Link 98, 482, 408.
- **24 Credit cards for newcomers** (keep credit card + newcomer/Moroccan): debit vs charge vs revolving, SCHUFA, what a new resident can really get, deposit for hotels/car hire, fees and interest traps. No unverified issuer fees: cite the bank's own price page or hedge. Link 20, 21, 137.
- **260 Student visa from Senegal** and **259 Student visa from Algeria**: mission, portal, external provider if any, blocked account, document legalisation (check `apostille-germany.md`), APS not required, Bac recognition/Studienkolleg, waiting time. Model: `scripts/out/map/u*/258/en.json` (Tunisia) and Batch 23 facts on Dakar in `scripts/out/map/r1/363/en.json`. Link 388, 235, 418.
- **61 Life at a German university** = the ACADEMIC culture page: Vorlesung/Seminar/Übung, module handbook, exam registration and attempts, grading scale 1.0–5.0, office hours, e-mails to professors, attendance, plagiarism and AI rules, study support.
- **14 University life for Moroccan students** = the DAILY LIFE page: first weeks, Mensa, semester ticket, Hochschulsport, housing, associations, prayer rooms/halal, friends, loneliness and help, costs. No overlap with #61; the two link to each other.
- **11 How to apply to a German university**: step by step with calendar for winter/summer semester, NC, uni-assist vs direct vs hochschulstart, VPD, language proof, grade conversion. Link 529, 55, /tools/german-grade-calculator, 388.
- **214 Moving to Germany timeline** (currently only ~470 words): a real month-by-month plan (12 months before → 3 months after), one table per route (Ausbildung, study, skilled work, family), and what can run in parallel. Link /tools/migration-timeline, 431, 607 (first 30 days), 418.
- **62 Part-time work while studying**: 140 full/280 half days, 20-hour rule, Werkstudent vs Minijob vs self-employment, social insurance, holidays, HiWi, first-semester and Studienkolleg/language-course rules (verify § 16b/§ 16f AufenthG). Link 29 (Werkstudent details), 28.
- **16 Skilled Immigration Act explained** (English title is half Arabic now: write a clean English title, e.g. "Germany's Skilled Immigration Act 2027: New Rules Explained"): what changed since Nov 2023–June 2024 and what applies in 2027, routes in a comparison table (§ 18a, 18b, 18g, 19c(2), 16d, 20a), who benefits. Link 142, 144, 146, 198.
- **248 Self-employment visa § 21**: business plan contents, criteria in § 21(1), freelancers § 21(5) (short; #163 covers it), pension proof from age 45, who gives opinions (IHK), 3-year permit then settlement, realistic refusal reasons. Do not state a fixed €250,000/5 jobs requirement (abolished).
- **144 Blue Card vs Chancenkarte**: decision page, comparison table, which one fits (with/without job offer), switching from Chancenkarte to Blue Card, family, settlement permit. Link 142, 198, 150.
- **12 Tuition fees** (keep "tuition fees" + Moroccan students): exact cases where non-EU students pay (Baden-Württemberg €1,500/semester, TUM, Saxony options, private universities), exemptions, Semesterbeitrag. #523 covers "study for free", #522 the full cost: link them.

## Rules
- Title: keep the current main keyword, add 2027 where it helps, ≤65 chars. Summary ≤155 chars with a concrete figure.
- Known errors in old texts of this age: 120-day student work rule, 12-month (instead of 18-month) job-search permit, 8-year naturalisation, 3-year fast track, remonstration, apostille for countries whose apostille Germany refuses, €934/€861/€1,027 funds, €49/€58 Deutschlandticket, "native speaker" English point, links to /cv-builder or other pages not in the allowed list.
- Never write facts about law, fees or deadlines from memory: verify on gesetze-im-internet.de, BMI, BAMF, make-it-in-germany.com, DAAD, uni-assist, Studierendenwerke, mission pages. If a plain fetch is blocked, use the built-in browser tools (mcp__Claude_Browser__*: open your OWN tab with tabs_create and pass its tabId on every call; other writers share the browser). Never solve a CAPTCHA or fake a user agent. If a page cannot be read: hedge or leave out.
- Links: only ids in `scripts/out/map/link-targets.tsv` and the tools listed in UPGRADE-BRIEF.
- External URLs: prefer `scripts/content/official-sources.json`; a new official URL only if you loaded it and it says what you cite. List every new URL in the final report.
- Last line: `*Reviewed December 2026 by Ayoub Semmar, GoGermany. …*`
- Scratch: only your own private folder given in your task. Never call a paid API, never touch the database or git, never edit other files.

## Final report (short)
Per id: title, summary length, word count, new external URLs, facts hedged/dropped, wrong claims found in the OLD article.

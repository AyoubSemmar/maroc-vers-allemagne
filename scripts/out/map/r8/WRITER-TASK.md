# Batch 30 = R8 — upgrade 18 vocational training (Ausbildung) articles to GEO v2 (English writers)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. You upgrade existing LIVE articles in place (same id, same URL). Output: `scripts/out/map/r8/<id>/en.json` = `{title, summary, content, faqs:[{q,a}]}` with 6 FAQs, written by a Node script and re-parsed.

## Read first
1. `scripts/out/map/UPGRADE-BRIEF.md` — upgrade rules, verified 2026/27 facts, link rules (follow it fully).
2. `scripts/content/WRITER-BRIEF.md` — the GEO v2 standard.
3. Models of the finished quality: `scripts/out/map/r7/114/en.json` and `scripts/out/map/r6/76/en.json`.
4. The current article: `scripts/out/map/src/<id>.json` (English is in `translations.en`).
5. The neighbour pages named under your article: they are already good. Do not repeat them, link to them. Texts: `scripts/out/map/r7/<id>/en.json` or `r6/<id>/en.json` if they exist, else `scripts/out/map/live-en/<id>.json`.

The old texts are largely generic 2024–2026 material with wrong or outdated figures. Treat every figure as wrong until you have verified it. Length: 1,300–1,900 words; no filler, no "Conclusion" section.

## Verified figures (checked December 2026)
- Minimum training pay for starts in 2027: €764 / €902 / €1,031 / €1,070 (years 1 to 4). Average agreed training pay €1,209 a month (BIBB, 2025 average). Minimum wage €14.60; Minijob €633.
- Social insurance 2027, employee share: pension 9.3%, unemployment 1.3%, health 8.75% at the average surcharge of 2.9%, care 1.8% (2.7% from 23 without children). Health and care ceiling €6,375, pension ceiling €8,850.
- On €1,209 gross a trainee under 23 keeps about €953 and pays no wage tax. Wage tax in class 1 starts at about €1,425 gross a month (2026 formula, still used in January 2027). Tax-free allowance €12,348 and lump sum €1,230 are the 2026 values; higher 2027 values were still before parliament on 23 December 2026.
- Training visa, § 16a AufenthG: B1 German for in-company training as a rule; no blocked account needed if the pay reaches the required amount. Use the figures in UPGRADE-BRIEF and article 164, do not invent new ones.
- Training pay by occupation: only from BIBB (Datenbank Tarifliche Ausbildungsvergütungen), a collective agreement or its union/employer page that you loaded, with region and date. No job boards, no salary portals.

## Focus per article
- **5 What is Ausbildung** (hub, all nationalities): definition, dual vs school-based, length, pay, requirements, cost, who can come from abroad, first steps. Neighbours 409, 479, 481, 164.
- **6 How to find an Ausbildung place** (all nationalities): official portals (Ausbildungsplatzsuche of the Bundesagentur, Lehrstellenbörse IHK, HWK), calendar for autumn 2027, applying from abroad, job-search stay for training § 17 AufenthG (verify the conditions), what employers check, warning about paid agents. Neighbours 512, 479, 484.
- **8 Most in-demand occupations**: use the Bundesagentur bottleneck analysis (Engpassanalyse) and BIBB figures on unfilled places; a table with pay, length, language, chances from abroad. No invented ranking: say how the list was made. Neighbours 409, 207.
- **9 Applying from Morocco** (the only Morocco-specific page here): ANAPEC and official channels, documents and recognition of Moroccan school certificates, legalisation (Germany does not accept Moroccan apostilles), B1 exam centres, visa in Rabat, timeline backwards from September 2027, exchange rules only by link to 21. The old page says €934: wrong. Neighbours 164, 221, 21, 479.
- **64 Nursing training**: generalist training under the PflBG, entry conditions, collective pay in the public sector (TVAöD Pflege: verify the current amounts; our page 207 shows €1,340, another source €1,490.69, so state exactly which agreement, year and date), language B1/B2, permit, recognition compared with training again. Neighbours 189, 264, 499, 207, 597.
- **65 Fachinformatiker**: four specialisations, exam in two parts, pay, language, chances from abroad, AI in the job market only with a source. Neighbours 409, 68.
- **66 Berufsschule**: rename for all nationalities; days per week, block teaching, release from work (§ 15 BBiG), what counts as working time, grades, sick notes, language help, shortening. Neighbours 116 (travel costs), 485, 484.
- **68 IHK final exam**: stretched exam (part 1 and part 2), dates 2027 from IHK pages, admission, weighting, material, cost for the trainee (free, § 37 BBiG), repeat twice. Neighbour 485 covers failing: link only.
- **69 Rights of trainees**: BBiG and JArbSchG by topic with the paragraph, what to do when a right is broken (training adviser of the chamber, arbitration committee § 111 ArbGG), residence permit effects. Neighbours 105, 110, 111, 104, 108, 109.
- **70 Over 25 (and over 30, over 45)**: no age limit in law, § 18g/§ 16a rules on age (check whether any pension proof applies to training: do not guess), living on training pay with a family, shortening, BAB, alternatives. Neighbours 482, 479, 164.
- **71 After the training**: options with a decision table: job and § 18a permit, 12 or 18 months job search (§ 20 AufenthG: verify), Meister/Fachwirt with Aufstiegs-BAföG, university, settlement permit after 2 years. Neighbours 93, 121, 122, 124, 125, 120.
- **74 Logistics**: Fachkraft für Lagerlogistik (3 years) vs Fachlagerist (2 years), forklift licence, pay, shift work, visa; link 495 for truck drivers.
- **75 Cooking and hospitality**: cook and the reformed hospitality occupations since 2022, pay by the DEHOGA/NGG agreements (state and date), working hours, split shifts, tips, meals as a benefit in kind, pork and alcohol at work in neutral words. Neighbour 494.
- **229 Elektroniker**: specialisations, industry vs craft pay, exam parts, safety rules, licence to work on installations, chances from abroad. Neighbours 493, 492.
- **91 Tax class for trainees**: rename with the main keyword "Steuerklasse Ausbildung 2027"; class 1 is automatic, married, child, second job, when class 3 makes no difference because no tax is due. Neighbours 113, 621, 114. The old page uses 2024 figures.
- **104 Probezeit**: 1 to 4 months (§ 20 BBiG), notice without a deadline (§ 22 BBiG), pregnancy, sickness, works council, what happens to the residence permit and how long you have to find a new place (verify § 16a (4) AufenthG). Neighbours 111, 484.
- **112 Payslip of a trainee**: one full example with every line for 2027, codes explained, checks to do each month. The old page claims €30–50 wage tax on €1,200 gross and a tax-free limit of €967 a month: both wrong. Neighbours 31, 118, 91.
- **120 Being kept on (Übernahme)**: no general legal right, collective agreements with a right to be kept on (source), works council members § 78a BetrVG, timing, notice of three months if not kept on (§ 78a) and registering with the Bundesagentur in time (§ 38 SGB III), negotiating pay, permit change § 18a. Neighbours 71, 125, 121.

Write for all newcomers. Drop "for Moroccans" from titles and texts except in 9.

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

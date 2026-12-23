# Batch 28 = R6 — upgrade 17 insurance articles to GEO v2 (English writers)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. You upgrade existing LIVE articles in place (same id, same URL). Output: `scripts/out/map/r6/<id>/en.json` = `{title, summary, content, faqs:[{q,a}]}` with 6 FAQs, written by a Node script and re-parsed.

## Read first
1. `scripts/out/map/UPGRADE-BRIEF.md` — upgrade rules, verified 2026/27 facts, link rules (follow it fully).
2. `scripts/content/WRITER-BRIEF.md` — the GEO v2 standard.
3. Models of the finished quality: `scripts/out/map/r5/255/en.json` (travel insurance for the visa) and `scripts/out/map/r5/242/en.json`.
4. Neighbour pages that are already good, do not repeat them, link to them: 548 (private insurance cost by age), 549 (Chancenkarte holders and job seekers), 550 (students), 551 (Pflegeversicherung), 118 (social contributions in Ausbildung), 255 (insurance for the visa), 621/624 (tax). Their live text: `scripts/out/map/src/<id>.json`.
5. The current article: `scripts/out/map/src/<id>.json` (English is in `translations.en`).

The old texts are largely generic 2024–2026 material with wrong or outdated figures. Treat every figure as wrong until you have verified it.

## Official 2027 figures (checked 23 Dec 2026; cite the source next to the figure)
- BMAS, Sozialversicherungsrechengrößen 2027 (https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/sozialversicherungs-rechengroessenverordnung-2027.html): contribution ceiling health €6,375 a month / €76,500 a year; general compulsory insurance threshold (JAEG) €84,150 a year / €7,012.50 a month; special thresholds § 6(7) €72,900 and the new § 6(8) €80,550 (check who each one applies to; PKV association page is in 548); Bezugsgröße €4,130 a month; pension/unemployment ceiling €8,850.
- General health rate 14.6% (7.3% + 7.3%), reduced rate 14.0%. Average Zusatzbeitrag 2027: 2.9% (Federal Health Ministry, set at the end of October 2026). It is a calculation figure: real rates of the funds are higher on average and change on 1 January. For the rate of a named fund use only the fund's own page or the GKV-Spitzenverband list, with the date you read it; if the 2027 rate is not published yet, say so.
- Pflegeversicherung 2027: see 551 (3.6%; childless surcharge 0.9 points). Sources disagree whether the 2027 care ceiling is €6,375: read the BMAS page before giving a euro amount.
- Family insurance income limit 2027: €590 a month (1/7 of the Bezugsgröße), Minijob €633. From 2028 a surcharge of 2.5% for some co-insured spouses is planned or enacted: read the law or the ministry page, and write who is exempt.
- Minimum wage 2027 €14.60. Minimum training pay for training starting in 2027: €764 / €902 / €1,031 / €1,070.
- The Federal Foreign Office recommends no insurer.

## Special rules for this batch (money and health topics)
- We are not advisers: explain rules, criteria and official data, no personal recommendation. Never call a named insurer or tariff "the best". Titles may keep the search keyword "best" only if the page answers with criteria (for example "Best Dental Insurance Germany 2027: How to Choose").
- Prices, benefits and test results of named private providers: only from the provider's own page or a test organisation's own page that you loaded, with the date; otherwise give no figure. No prices from comparison portals or affiliate blogs. No affiliate wording.
- Good neutral sources: verbraucherzentrale.de, bafin.de, gkv-spitzenverband.de, bundesgesundheitsministerium.de, pkv.de, gesetze-im-internet.de (SGB V, SGB XI, VVG, BGB § 823), kuenstlersozialkasse.de, the funds' own pages.
- Write for all newcomers. Drop "for Moroccans" from titles and texts unless the content is really specific to Morocco (for example the German–Moroccan social security agreement; verify with the DVKA page).

## Focus per article
- **83 Familienversicherung** (keep keyword; live text has €505, a €16 consultation, /cv-builder, no 2028 change): who, €590 / €633, age limits for children (18/23/25), when a parent is privately insured and earns more, stepchildren, family still abroad and the DVKA agreements, how to register, 2028 surcharge.
- **224 Health insurance cost 2027** (hub, keep keyword): table by situation (employee, childless, trainee, student, freelancer, pensioner, family) with worked examples on real gross amounts.
- **222 Public vs private**: decision page: who may choose, cost logic, family, ageing, way back after 55. Link 548, 372, 85. Not a price table.
- **347 TK vs AOK vs Barmer**: 95% identical benefits by law; compare current own rates, bonus, foreign-language service, regional AOKs; how to choose a fund.
- **351 Expat insurance** (keyword "Expat Health Insurance Germany"): when incoming/expat cover is legally enough and when it is not (§ 257/§ 193 VVG and visa rules), what Mawista and Ottonova really sell (two different products; from their own pages), risks of staying too long in expat cover. Link 255, 549.
- **238 Best health insurance for expats moving to Germany**: route finder by status in the first 90 days: employee, Blue Card, family member, freelancer, student, 55+; what to arrange before departure and after arrival. No overlap with 351 (product type) or 255 (visa document).
- **366 Switching the Krankenkasse**: 12-month rule, special right on a rate rise (deadline), how the new fund cancels for you, no loss of cover, step by step.
- **85 Switching public → private**: conditions, deadline, consequences, how to come back, checklist before signing. Link 222, 548, 372.
- **372 Altersrückstellung**: what it is, 10% surcharge, transfer value when changing insurer, tariff change § 204 VVG, returning or leaving Germany.
- **349 Freelancers**: voluntary public (minimum base = Bezugsgröße/3, rate with or without sick pay, income proof), private, KSK in short (link 370), access rules for newcomers from outside the EU, residence permit § 21 requirements.
- **76 Public insurance for trainees**: who is covered from day one, cost on real training pay, choosing a fund before the start, the membership certificate for employer and visa, dual vs school-based training (school-based trainees often need other cover: verify § 5 SGB V). Link 118, 164.
- **79 Dental care for trainees**: what the public fund pays, bonus booklet (60/70/75%), hardship rule 100% (§ 55 SGB V, 2027 income limits), quote before treatment (HKP), cleaning. Link 374.
- **374 Dental insurance (Zahnzusatz)**: when it is worth it, waiting periods, caps in the first years, treatment already advised, how to compare; no ranking.
- **353 Haftpflicht: why you need it** = explainer: § 823 BGB, what it covers and does not, keys, children under 7, rented flat, who is covered in a family.
- **355 Best private liability insurance** = how to choose: cover sum, clauses checklist, typical price range from a test organisation or insurer page, cancel and claim. The two pages must link to each other and must not repeat each other.
- **362 Five insurances you need**: compulsory vs sensible vs unnecessary for a newcomer; short, with links to the detail pages.
- **357 Hausratversicherung**: what is covered, sum insured (€ per m²: source), under-insurance, bicycles, shared flats, natural hazards, when it is not worth it.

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

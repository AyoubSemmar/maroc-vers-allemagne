# Batch 29 = R7 — upgrade 18 insurance, tax and money articles to GEO v2 (English writers)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. You upgrade existing LIVE articles in place (same id, same URL). Output: `scripts/out/map/r7/<id>/en.json` = `{title, summary, content, faqs:[{q,a}]}` with 6 FAQs, written by a Node script and re-parsed.

## Read first
1. `scripts/out/map/UPGRADE-BRIEF.md` — upgrade rules, verified 2026/27 facts, link rules (follow it fully).
2. `scripts/content/WRITER-BRIEF.md` — the GEO v2 standard.
3. Models of the finished quality: `scripts/out/map/r6/224/en.json` and `scripts/out/map/r6/355/en.json`.
4. The current article: `scripts/out/map/src/<id>.json` (English is in `translations.en`, or in the base columns for 162 and 176).
5. The neighbour pages named under your article: they are already good. Do not repeat them, link to them. Texts: `scripts/out/map/r6/<id>/en.json` if it exists, else `scripts/out/map/live-en/<id>.json`.

The old texts are largely generic 2024–2026 material with wrong or outdated figures. Treat every figure as wrong until you have verified it. Length: 1,300–1,900 words; no filler.

## Verified figures for 2027 (checked December 2026)
- Minimum wage €14.60; Minijob €633 a month; minimum training pay for starts in 2027 €764 / €902 / €1,031 / €1,070; average agreed training pay €1,209 (BIBB, 2025 average).
- Health: 14.6% + average Zusatzbeitrag 2.9% → employee 8.75%; care 1.8% (2.7% childless from 23); pension 9.3%; unemployment 1.3%. Health/care ceiling €6,375 a month, pension ceiling €8,850.
- Tax: the basic tax-free allowance, child allowance, Kindergeld, commuter allowance, employee lump sum, Soli limit, saver's allowance and similar for 2027 are NOT in this list on purpose: read them on gesetze-im-internet.de (EStG, SolzG) or bundesfinanzministerium.de, check from which date they apply, and say for which year each figure is valid. If the 2027 value is not final, give the 2026 value and say so.

## Special rules for this batch (money, tax and insurance)
- We are not advisers: explain rules, criteria and official data. No personal recommendation, no "buy this". For 138 (ETF) and 44 (pension products): educational only, state the risk of loss plainly, no named fund or broker as a recommendation, no promised returns; examples with an assumed return must be labelled as an assumption and show a bad case too.
- Prices, benefits, interest rates and test results of named private providers: only from the provider's own page or a test organisation's own page that you loaded, with the date; otherwise no figure. No comparison portals, no affiliate blogs, no affiliate wording.
- Good neutral sources: verbraucherzentrale.de, bafin.de, bundesfinanzministerium.de, elster.de, bzst.de, finanzamt pages of the states, bundesbank.de, deutsche-rentenversicherung.de, gesetze-im-internet.de (EStG, SolzG, AO, VVG, BGB, KSVG, ZKG), kuenstlersozialkasse.de, versicherungsombudsmann.de, incometax.gov.in, rbi.org.in, tax.gov.ma, oc.gov.ma.
- Write for all newcomers. Drop "for Moroccans" from titles and texts unless the content is really specific to Morocco (only 119 and 21 are).

## Focus per article
- **360 Rechtsschutzversicherung**: what the modules cover (private, work, traffic, housing), waiting period (usually 3 months), what is never covered, immigration law usually excluded or only partly covered (check with a source: matters to our readers), alternatives (Beratungshilfe, Prozesskostenhilfe, trade union, tenants' association), cancellation. Neighbours 353, 362.
- **364 How to file an insurance claim**: obligations under VVG, deadlines, step by step, German sample sentences, what to do if refused: ombudsman (free; decisions bind the insurer up to €10,000, NOT €100,000: verify on versicherungsombudsmann.de), BaFin, court, 3-year limitation. Neighbours 353, 357, 552.
- **370 Künstlersozialkasse**: who is in, minimum income (€3,900 rule, new starters), 2027 rates and Künstlersozialabgabe, application, what counts as publishing/arts, foreign artists and § 21 permit. Neighbours 349, 224, 624.
- **377 Auslandskrankenversicherung**: cover for people LIVING in Germany who travel abroad (EHIC limits, no cover in non-EU home countries such as Morocco, Turkey, India; agreements with some countries: DVKA), 42/56-day trip limit, repatriation, long stays. Not the visa insurance (255), not expat cover (351).
- **379 Dog owner liability**: which federal states require it (table, each from a state source or a consumer organisation), § 833 BGB, listed breeds, dog tax and registration in short, cats and horses, bringing a dog from abroad (rabies rules, short, official source). Neighbour 353.
- **23 Taxes in Germany: beginner's guide** (hub): what is deducted, worked example from gross to net for 2027 or 2026, tax ID, tax class, tax return yes/no, residence, foreign income. Links to 113, 621, 90, 215, 625, 622, 624, 117.
- **113 Tax classes 1–6**: who gets which, what changes on the payslip (example), class change deadlines, spouse abroad (important for our readers: § 1a / § 1(3) EStG, EU/EEA vs non-EU), second job class 6. Neighbours 621 (married couples in detail), 91 (trainees).
- **114 Tax return for trainees**: is it worth it, when compulsory, 4-year deadline, what refund is realistic, first vs second training (loss carry-forward), step by step. Neighbours 215, 115 (ELSTER), 623, 625, 116.
- **116 Werbungskosten for trainees**: the lump sum and when you go above it, commuting allowance 2026/27, school trips, tools, books, second household, German courses (when accepted: source), moving from abroad. Neighbour 114.
- **117 Soli and church tax**: who still pays Soli (limits by year), church tax 8/9%, who is a member, foreigners registered wrongly at the Anmeldung, leaving: where, fee by state, effect on tax. Neutral tone about religion.
- **119 Morocco tax while living in Germany** (Morocco-specific): residence rules in both countries, treaty Germany–Morocco, rent from a flat in Morocco, pension, bank interest, what to declare where; Moroccan authority pages or the treaty text only. Neighbours 622, 416. Hedge what you cannot verify.
- **42 Saving money as a newcomer**: practical budget with official or statistical figures, the fixed costs to cut first, benefits people forget, emergency fund, where to keep it. Neighbours 408, 38, 39, 22, 532–539.
- **44 Riester and Betriebsrente**: rename if needed so that it focuses on the company pension (Betriebsrente: 15% employer top-up, tax and social security, change of job, leaving Germany) and explains briefly what happens to Riester with the new state-supported Altersvorsorgedepot from 2027 (verify the law and its start date on bundesfinanzministerium.de or bundesregierung.de). Neighbour 139 covers Riester vs Altersvorsorgedepot in detail: do not repeat.
- **138 ETF for trainees**: what it is, risk, cost, saver's allowance, Vorabpauschale, taxes, order of priorities (emergency fund, debts, liability insurance first), what happens when you leave Germany, questions of halal investing in one line with link 399. Neighbours 39, 38, 139.
- **162 Send money Germany → India**: 2027 state: how to compare total cost, NRE vs NRO, limits, purpose codes, tax in India (TCS does not apply to inward remittances: verify), documents for large sums, AWV reporting duty for transfers above the threshold (verify the current threshold on bundesbank.de). Neighbours 541, 542, 540, 187.
- **176 NRI tax filing from Germany**: residence test, NRE/NRO/FCNR interest, treaty Germany–India, Form 67 or its successor under the new Income-tax Act 2025 (in force since 1 April 2026: verify new form names and sections), what Germany taxes. Neighbour 622. Hedge hard.
- **21 Digital banks before you land** (Morocco-specific angle: which accounts can really be opened from Morocco, address and ID rules, VideoIdent/PostIdent with a Moroccan passport, Basiskonto after arrival). Neighbours 20, 546, 547.
- **20 How to open a bank account in Germany** (hub, all nationalities): documents, with or without Anmeldung, right to a basic account, steps, costs, refusal. Neighbours 546, 547, 21, 37, 368.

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

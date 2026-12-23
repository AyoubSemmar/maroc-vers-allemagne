# Batches 33 + 34 = R11 — rewrite 40 salary pages to GEO v2 (English writers)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. You upgrade existing LIVE articles in place (same id, same URL). Output: `scripts/out/map/r11/<id>/en.json` = `{title, summary, content, faqs:[{q,a}]}` with exactly 6 FAQs, written by a Node script and re-parsed.

## Read first
1. `scripts/out/map/r11/PAY-DATA.md` — **the only pay and shortage figures you use for your jobs** (read only the sections of your ids plus the header). Official Entgeltatlas medians, quartiles, states, cities, shortage score, net pay. Do not look them up again, do not recalculate, do not mix with portal figures.
2. `scripts/out/map/UPGRADE-BRIEF.md` — upgrade rules, verified 2026/27 facts, link rules.
3. `scripts/content/WRITER-BRIEF.md` — the GEO v2 standard.
4. Model of the finished quality: `scripts/out/map/r9/18/en.json` (same data sources, same tone).
5. The current article: `scripts/out/map/src/<id>.json` (English in `translations.en`). It is generic, without sources, with invented salary ranges, old Blue Card values and old minimum wages. Treat every figure in it as wrong.
6. `scripts/content/apostille-germany.md` if you mention documents from abroad.

## What the reader wants
People type "<job> salary in Germany", often from Morocco, India, Turkey, Egypt, Pakistan, the Philippines, Tunisia, Albania, Ukraine, Brazil. They want: how much gross, how much is left, where it is highest, what they get at the start and later, whether they can come and which paper they need. Answer in this order. The first sentence of the quick answer gives the official median and the net amount.

## Each page must contain
- **Quick answer** (40–60 words) and **Key facts (2027)** with: median gross, middle half, net at the median, shortage status, regulated or not, usual permit.
- **Pay:** the official median and what "middle half" means in one sentence; table by state (all states that have a figure, or the 6–8 most useful plus lowest); cities if there are figures. Name the source with a link to the exact atlas page (URL in PAY-DATA.md) and say "2025 data, the latest available".
- **What makes the difference:** experience, employer, collective agreement (*Tarifvertrag*), shifts, specialisation. Look up the real collective agreement or official pay table for the job where one exists and quote 2–4 current figures with date and link (for example TV-Ärzte, TVöD-P, TVöD SuE, TV-L or civil servant pay for teachers, the agreement for medical assistants, IG Metall ERA pay, painters, hairdressers, bakers, hotels in one state, DB for train drivers, HOAI/architects' chamber survey). Only pages you loaded. If you cannot find one: leave it out, never estimate. Prefer the union, employers' association, ministry or chamber page.
- **Net pay:** use the net figures of PAY-DATA.md, call them an estimate (tax class I, no children, no church tax), and link /tools/brutto-netto-rechner. Do not promise the calculator gives exactly the same number.
- **Training pay** only if the job is an Ausbildung job: from an official or collective source, or the average from article 207; plus a link to the matching Ausbildung page.
- **Recognition:** regulated or not, which office, which German level is really required (check the source; do not write "B2" by habit), costs and time only if sourced.
- **Visa route, honestly:** which route really fits this job, and the calculation median × 12 against the salary limits. See below.
- **Demand:** the BA score exactly as in PAY-DATA.md. **Do not call a job a shortage occupation if the file says otherwise**, even if the old article does. A shortage is not a visa.
- **Worked example** with a named person (use *they* or no pronoun; vary countries), real arithmetic from the figures above.
- 1–2 profession-specific sections that only fit this job (for example on-call duty for doctors, the profession title for architects, Module 95 and driver card for lorry drivers, Meister for opticians, civil servant status for teachers, own salon for hairdressers). This is what makes the page useful and different.
- **Common mistakes**, then the last line `*Reviewed December 2026 by Ayoub Semmar, GoGermany. …*`.

**The 40 pages must not look like one template.** Vary headings, order after the pay part, table columns, example and wording. Never copy sentences from another page of this batch. 1,200–1,700 words, no filler, no "Conclusion".

## Verified legal facts (December 2026)
- Blue Card 2027 (§ 18g AufenthG): €53,100 a year; €48,108.60 for the occupation groups named in the law (doctors, dentists, vets, pharmacists, nurses and midwives **with a degree**, engineers, architects, scientists, IT, teachers and childcare educators with a degree-level job …) and for people whose degree is not older than three years. Source: https://digital.diplo.de/blaue-karte. IT without a degree: Blue Card possible with three years of comparable experience in the last seven (§ 18g (2)); same lower limit. Check the wording in § 18g before you name your occupation group.
- § 18a (vocational training) and § 18b (degree): no fixed salary limit; pay must match local pay. First permit at 45 or older: €58,410 a year in 2027 or proof of an adequate pension.
- § 6 BeschV (experience, job **not regulated**, no recognition needed): two years of experience in the last five, a qualification recognised by the home state, €47,790 a year in 2027 (€3,982.50 a month) or an employer bound by a collective agreement.
- § 24a BeschV: lorry and bus drivers. § 16d: recognition measures and recognition partnership. § 16a: Ausbildung. § 20a: Chancenkarte. § 26 BeschV: Western Balkans.
- "Skilled work" is needed for §§ 18a/18b. Helper jobs do not qualify.
- Minimum wage 2027: €14.60 an hour, about €2,531 a month at 40 hours. Some medians in the atlas are from 2025 (minimum wage then €12.82), so for low-paid jobs say that the legal minimum in 2027 is higher than the lower quartile and use it: nobody working 40 hours may get less than about €2,531.
- Average agreed training pay €1,209 gross in 2025 is explained in article 207.
- Trainee visa: monthly proof amounts and rules are in articles 164 and 409; do not restate them in detail.
- ZAB statement of comparability €208 (check on the KMK page if you use it).
- Apostille: Germany does not accept apostilles from Morocco, Tunisia, India, Pakistan, the Philippines, Vietnam and others.

## Titles
Keep the main keyword at the start: "<Job> Salary in Germany 2027: …" (≤65 characters), with a concrete figure or benefit if it fits, for example "Nurse Salary in Germany 2027: €4,587 Median, Net & by State". Summary 130–155 characters with the median and the net amount.

## Rules
- Facts about law, fees, deadlines, pay tables: verify on the official page (gesetze-im-internet.de, BA, Berufenet, anerkennung-in-deutschland.de, chambers, unions, ministries). If a plain fetch is blocked, use the built-in browser (mcp__Claude_Browser__*: open your OWN tab with tabs_create, pass its tabId, close it when done; other writers share the browser. If no tab is free, wait or do without). Never solve a CAPTCHA, never fake a user agent, no web archives. If a page cannot be read: hedge or leave out.
- Never name a law change as valid if you only found it announced.
- Links: only ids in `scripts/out/map/link-targets.tsv` and the tools listed in UPGRADE-BRIEF. 4–7 internal links that fit; never /cv-builder, /anschreiben-generator, /learn-german. External: 4–7, prefer `scripts/content/official-sources.json`; a new official URL only if you loaded it and it says what you cite. No links to salary portals (StepStone, Kununu, Gehalt.de).
- No unsourced vacancy numbers, no "over 70,000 missing" claims unless you link the page that says it.
- Health insurance, tax or medical advice: general information only.
- German job titles, office names and documents stay in German with an English explanation, each once.
- Scratch: only your own folder given in your task. Never call a paid API, never touch the database or git, never edit other files, no further agents.

## Final report (short)
Per id: title, summary length, word count, collective or pay-table figures used with URL, new external URLs, facts hedged or dropped, the worst wrong claims in the OLD article. Do not edit the files after you have sent the report.

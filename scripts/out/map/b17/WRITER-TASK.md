# Batch 17 writer task (common part): N9 Money

You write NEW English source articles for GoGermany (www.gogermany.ma). Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`.

1. Read these in full:
   - `scripts/content/WRITER-BRIEF.md`: the GEO v2 standard. Follow it exactly.
   - `scripts/out/map/UPGRADE-BRIEF.md`: its "known facts" are verified. Use them and do not contradict them; for example, the Sperrkonto is €992 a month for 2027 unless a newer official figure is confirmed.
   - `scripts/content/apostille-germany.md`, if your article mentions documents.
2. Topics: `scripts/out/map/b17/topics.json`. Find yours by `code` and use its `title` as the working title. You may sharpen it within 65 characters, but keep the main keyword and "2027".
3. These existing pages must NOT be duplicated; link to them instead. All are live; see `scripts/out/map/link-targets.tsv`.
   - **Money transfer:** 22 Germany → Morocco, 162 Germany → India, 187 Germany → Pakistan, 43 ATM fees, 37 Girocard vs Visa/Mastercard, 399 Islamic finance.
   - **Banking:** 20 opening a bank account (pillar, Moroccan angle), 21 digital banks (Moroccan angle), 368 DKB review, 24 credit cards, 41 Dauerauftrag vs Lastschrift, 38 Tagesgeld vs Festgeld, 39 Freistellungsauftrag, 137 SCHUFA, 42 saving, 138 ETF investing.
   - **Blocked account:** 197 Sperrkonto (pillar), 186 for Indian students, 302 from Pakistan, 522 cost of studying, /tools/sperrkonto-calculator.
   - **Pension:** 44 Riester and Betriebsrente, 139 Riester vs Altersvorsorgedepot, 416 German pension in Morocco, 426 German pension in Turkey, 219 retiring in Germany, 118 social-security contributions, 112 payslip explained.
   - **Other:** 408 cost of living, 23 taxes beginner, 215 tax refund, 90 Steuer-ID, 98 Kindergeld.
   - Your article must answer its own question better than any of these, as a global page for anyone from outside the EU, and must link 3–6 of them. Where a Moroccan-angle page exists (20, 21, 22), write the global, broader version and link it as "country detail".
4. Make every article concrete for a non-EU newcomer:
   - German terms, with an explanation
   - real 2027 numbers, with sources
   - a table
   - a worked example with a named person from a typical source country: Morocco, Turkey, India, Pakistan, Egypt, Nigeria, Albania, Ukraine, Indonesia, Viet Nam, Brazil or China (vary them)
   - the visa / residence-permit angle where it matters
   - honest limits
5. Internal links:
   - Use ONLY ids in `scripts/out/map/link-targets.tsv`, in the format `[anchor](/articles/<id>)`, or tool paths already used in existing articles: /tools/brutto-netto-rechner, /tools/eligibility-checker, /tools/anerkennung-wizard, /tools/sperrkonto-calculator, /tools/document-checklist, /tools/ausbildung-salary.
   - Use 3–6 per article.
6. Official citations:
   - Prefer URLs in `scripts/content/official-sources.json`.
   - You MAY use an official page that is not there, but only if you fetched it yourself in this task and it loaded with matching content. List every such URL in your final report. Allowed kinds: (geldtransfair.de is offline as of Dec 2026, do not cite it), remittanceprices.worldbank.org, bundesbank.de, bafin.de, zoll.de (cash declaration), gesetze-im-internet.de (ZKG Zahlungskontengesetz, SGB VI, AWV), deutsche-rentenversicherung.de, auswaertiges-amt.de / diplo.de, the central bank of the receiving country (e.g. cbe.org.eg, cbn.gov.ng, bct.gov.tn, bank-of-algeria.dz, bsp.gov.ph, bb.org.bd, bi.go.id, tcmb.gov.tr), verbraucherzentrale.de, and the provider’s own official pricing/help pages (wise.com, remitly.com, westernunion.com, riamoneytransfer.com, expatrio.com, fintiba.com, coracle.de, n26.com, dkb.de, ing.de, comdirect.de etc.) for the provider’s own facts only.
   - Never invent deep links.
7. Facts:
   - Verify anything time-sensitive with WebSearch/WebFetch on official sources: provider fees and limits (they change and vary by corridor/amount/payment method; quote a fee only if you saw it on the provider’s page or GeldTransFair today, with "as of December 2026", otherwise describe the fee structure and tell readers to check the live calculator), exchange-rate margins, reporting thresholds (Bundesbank AWV reporting for payments above €50,000 since 1 Jan 2025 (was €12,500); cash over €10,000 must be declared to Zoll), pension figures (Regelaltersgrenze, 5-year Wartezeit, Rentenwert from 1 July 2026, contribution rate), Beitragserstattung rules (§210 SGB VI, 24-month wait, social-security-agreement countries), Sperrkonto fees, bank account fees, and the Basiskonto right (§31 ff. ZKG).
   - Money is YMYL: never give personalised investment advice, never promise a "best rate", no affiliate tone; compare honestly with pros/cons and say rankings change.
   - If you cannot confirm a figure, say what to check and where.
   - Do not present invented phone numbers, addresses, fees or university names as fact.
   - Today is 22 Dec 2026; write for 2027.
8. Audience: `global` means anyone moving to Germany from outside the EU. Respect the topic's locales in topics.json. If Hindi or Urdu are listed, include an Indian or Pakistani angle; if Chinese is listed, a Chinese angle (APS China); if Arabic or French, a Maghreb or Egypt angle.
9. Output and checks:
   - Write `scripts/out/map/b17/articles/<slug>/en.json` with `{title, summary, content, faqs:[{q,a}]}`, using a Node script with JSON.stringify. Re-read it to confirm it parses.
   - Check: title ≤ 65 characters; summary 140–155; exactly 6 FAQs of 40–80 words each; at least 1 table; 3–6 official links; 3–6 internal links.
   - The last line must be `*Reviewed December 2026 by Ayoub Semmar, GoGermany.* …`.
10. Rules:
    - NEVER call any paid API (no ANTHROPIC_API_KEY, no Replicate).
    - Do not touch the database, do not commit, and do not edit other files.
    - Use only your own scratch folder, given in your task.

Final report, per article: slug, title, word count, the official URLs used (flag any not in official-sources.json), internal link ids, and any fact you could not verify.

## Batch 17 specifics

- **Country remittance pages (MON-01…08):** each page must be genuinely country-specific, not a template with the name swapped. Cover: receiving options in that country (bank deposit, mobile wallet such as GCash/Maya, bKash/Nagad, M-Pesa-style wallets, OPay/Moniepoint, DANA/OVO/GoPay; cash pickup; home delivery where real), which providers actually serve the corridor (verify on provider pages or GeldTransFair), the exchange-rate margin explained with a worked example (named sender, e.g. €300 a month), the receiving country’s rules (official vs parallel rate where relevant, e.g. Egypt after the 2024 float, Algeria’s parallel market and dinar controls, Tunisia’s non-convertible dinar, Nigeria’s naira and domiciliary accounts, Bangladesh’s 2.5% government remittance incentive — verify current rate, Philippines/Indonesia), German-side rules (ID check/KYC, AWV reporting above €50,000, cash declaration), tax (remittances are not tax-deductible in general; support for relatives abroad may count as außergewöhnliche Belastung under §33a EStG with the Ländergruppeneinteilung reduction — verify and keep it brief, link 23/215), and scams. Turkey: also the Turkish lira volatility, IBAN in TRY vs EUR accounts, PTT. Link 22, 162 or 187 as sister corridors where useful, plus 20, 43.
- **MON-09/10/11 provider pages (Western Union, Ria, Remitly):** what the service is, how it works from Germany (app, website, agent locations — e.g. Western Union at Postbank/ Reisebank, Ria at partner shops), fee structure and FX margin, limits and ID requirements, delivery speed, pros/cons, and an honest comparison table against Wise, Remitly/Ria/Western Union, MoneyGram, bank SEPA/SWIFT transfer. No invented fees. Include ur/hi angle (Pakistan/India corridors) where listed. Link 22, 162, 187, 43.
- **MON-12 blocked account providers:** Expatrio, Fintiba, Coracle (and others still accepted, e.g. Deutsche Bank only if verified it still opens them); set-up fee, monthly fee, combined health-insurance packages, speed of confirmation, refund/payout rules, rejected-visa refunds, which embassies accept which providers (Auswärtiges Amt list — verify), €992/month and €11,904/year for 2027. Indian and Pakistani angles. Link 197, 186, 302, 522, /tools/sperrkonto-calculator.
- **MON-13 German pension explained:** the three pillars, how the gesetzliche Rente is calculated (Entgeltpunkte, Rentenwert — verify value from 1 July 2026), contribution rate, Regelaltersgrenze 67, 5-year Wartezeit, Renteninformation letter, totalisation with social-security-agreement countries, getting the pension paid abroad, and an immigrant worked example (e.g. 15 years in Germany). Link 44, 139, 416, 426, 219.
- **MON-14 pension refund:** §210 SGB VI Beitragserstattung for non-EU nationals who leave: conditions (not insured for 24 months after leaving, no right to voluntary insurance, fewer than 5 years? — verify exact conditions), only the employee half is refunded, which countries are excluded because of agreements (verify; e.g. Turkey, Morocco, Tunisia, USA, Canada, India? — verify each), how to apply (form V0901 or current form — verify), processing time, tax, and when NOT to refund (you lose pension rights). Indian/Pakistani angle. Link 416, 426, 118, 44.
- **MON-17 best online banks:** N26, DKB, ING, comdirect, C24, Tomorrow, bunq, Revolut/Wise (non-German IBAN implications: IBAN discrimination is illegal under SEPA but still happens), free-account conditions (verify current monthly-fee rules), German vs foreign IBAN, video-ident with a non-EU passport, Anmeldung requirements, Einlagensicherung €100,000. Global version of 21; link 20, 21, 368, 37.
- **MON-18 Basiskonto:** the legal right to a basic payment account (§31 ZKG) for anyone legally resident in the EU incl. asylum seekers, tolerated persons and people without a fixed address; no Schufa requirement; what banks may refuse and on what grounds; reasonable fees (BGH ruling 2023 — verify); how to apply (ZKG form), the BaFin complaint/administrative procedure if refused; Pfändungsschutzkonto (P-Konto) mention. Link 20, 137, 21.

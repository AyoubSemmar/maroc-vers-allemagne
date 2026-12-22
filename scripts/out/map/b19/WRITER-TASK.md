# Batch 19 writer task (common part): N11 Housing + phone

You write NEW English source articles for GoGermany (www.gogermany.ma). Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`.

1. Read these in full:
   - `scripts/content/WRITER-BRIEF.md`: the GEO v2 standard. Follow it exactly.
   - `scripts/out/map/UPGRADE-BRIEF.md`: its "known facts" are verified. Use them and do not contradict them.
   - `scripts/content/apostille-germany.md`, if your article mentions documents.
2. Topics: `scripts/out/map/b19/topics.json`. Find yours by `code` and use its `title` as the working title. You may sharpen it within 65 characters, but keep the main keyword and "2027".
3. These existing pages must NOT be duplicated; link to them instead. All are live; see `scripts/out/map/link-targets.tsv`.
   - **Housing:** 404 how to find an apartment as a foreigner (the housing PILLAR — your page goes deeper on one sub-topic and links back to it), 210 furnished apartments / renting from abroad, 57 student housing (Wohnheim vs WG), 483 Azubi housing, 522 cost of studying (rent part), 147 family reunification (housing requirement), 240 moving as a couple.
   - **Admin / money:** 86 Anmeldung step by step (Moroccan angle), 137 SCHUFA, 547 Basiskonto, 546 online banks, 20 opening a bank account, 41 Dauerauftrag vs Lastschrift, 353/355 Haftpflicht, 357 Hausrat, 360 Rechtsschutz, 509 Arbeitslosengeld vs Bürgergeld, 507 fake job offers (scam patterns), 408 cost of living.
   - **Phone:** 2 SIM card guide, 46 network comparison, 47 best prepaid, 48 eSIM, 49 home internet, 50 keeping your number, 52 phone-contract traps, 72 temporary SIM on arrival, 141 prepaid vs contract.
   - Your article must answer its own question better than any of these, as a global page for anyone from outside the EU, and must link 3–6 of them (always including 404 for housing topics).
4. Make every article concrete for a non-EU newcomer:
   - German terms, with an explanation
   - real 2027 numbers, with sources
   - a table
   - a worked example with a named person from a typical source country: Morocco, Turkey, India, Pakistan, Egypt, Nigeria, Albania, Ukraine, Indonesia, Viet Nam, Brazil or China (vary them)
   - the visa / residence-permit angle where it matters (Anmeldung needed for the residence permit, housing size for family reunification, whether Wohngeld counts as public funds)
   - honest limits
5. Internal links:
   - Use ONLY ids in `scripts/out/map/link-targets.tsv`, in the format `[anchor](/articles/<id>)`, or tool paths already used in existing articles: /tools/brutto-netto-rechner, /tools/eligibility-checker, /tools/anerkennung-wizard, /tools/sperrkonto-calculator, /tools/document-checklist, /tools/ausbildung-salary.
   - Use 3–6 per article.
6. Official citations:
   - Prefer URLs in `scripts/content/official-sources.json`.
   - You MAY use an official page that is not there, but only if you fetched it yourself in this task and it loaded with matching content. List every such URL in your final report. Allowed kinds: gesetze-im-internet.de (BGB tenancy law §§535–580a, BMG Bundesmeldegesetz, WoGG Wohngeldgesetz, WoFG, BetrKV Betriebskostenverordnung, HeizkostenV, EnWG, TKG), bmwsb.bund.de (housing ministry), bundesregierung.de, destatis.de, bbsr.bund.de (rent data), city/state official portals (berlin.de, muenchen.de, hamburg.de, service.berlin.de etc.), verbraucherzentrale.de, bundesnetzagentur.de, polizei-beratung.de, mieterbund.de (Deutscher Mieterbund, for tenant-association facts), bundesgerichtshof.de (rulings), make-it-in-germany.com, and a provider's own official pages for that provider's own facts only (wg-gesucht.de, immobilienscout24.de help pages, telekom.de, vodafone.de, o2online.de etc.).
   - Never invent deep links.
7. Facts:
   - Verify anything time-sensitive with WebSearch/WebFetch on official sources: Kaution limit (3 net cold rents, §551 BGB) and interest, Mietpreisbremse status and the cities where it applies (extension beyond 2025 — verify), Wohngeld 2027 amounts/adjustment (verify the next Dynamisierung), WBS income limits (state-specific — give one or two examples with source), Anmeldung deadline (2 weeks, §17 BMG) and the Wohnungsgeberbestätigung (§19 BMG), Nebenkosten averages (Mieterbund Betriebskostenspiegel — latest year), electricity/gas price levels (Bundesnetzagentur/Verivox data with date), notice periods (§573c BGB 3 months for tenants), Schönheitsreparaturen case law (BGH), phone-contract rules (TKG: 24-month max, monthly cancellation after the minimum term).
   - Housing and contracts are YMYL: no legal advice, no affiliate tone; say when a lawyer/Mieterverein is the right next step.
   - Rent figures must carry their source and date; mark ranges as asking rents (Angebotsmieten) vs existing rents where relevant.
   - If you cannot confirm a figure, say what to check and where.
   - Do not present invented phone numbers, addresses, fees or landlords as fact.
   - Today is 23 Dec 2026; write for 2027.
8. Audience: `global` means anyone moving to Germany from outside the EU. Respect the topic's locales in topics.json. If Urdu is listed, include a Pakistani angle; if all locales are listed (HOU-11), keep it globally neutral and very table-driven.
9. Output and checks:
   - Write `scripts/out/map/b19/articles/<slug>/en.json` with `{title, summary, content, faqs:[{q,a}]}`, using a Node script with JSON.stringify. Re-read it to confirm it parses.
   - Check: title ≤ 65 characters; summary 140–155; exactly 6 FAQs of 40–80 words each; at least 1 table; 3–6 official links; 3–6 internal links.
   - The last line must be `*Reviewed December 2026 by Ayoub Semmar, GoGermany.* …`.
10. Rules:
    - NEVER call any paid API (no ANTHROPIC_API_KEY, no Replicate).
    - Do not touch the database, do not commit, and do not edit other files.
    - Use only your own scratch folder, given in your task.
    - Some sites block automated fetches. Do not try to get around a block (no fake browser user agents, no CAPTCHA solving); use another official source instead.

Final report, per article: slug, title, word count, the official URLs used (flag any not in official-sources.json), internal link ids, and any fact you could not verify.

## Batch 19 specifics

- **HOU-02 WG-Gesucht and ImmoScout24:** how each platform works (free vs paid features such as ImmoScout Plus/MieterPlus — verify current names and prices on the provider's page), writing a message that gets replies (template in German with translation), the Bewerbungsmappe (SCHUFA, income proof, Mieterselbstauskunft, Mietschuldenfreiheitsbescheinigung — link 137), viewing etiquette, speed (alerts), other portals (Kleinanzeigen, Immowelt, local cooperatives/Genossenschaften), what to do from abroad. Link 404, 210, 57, 137.
- **HOU-03 rental scams:** the classic patterns (landlord abroad, key by post, Airbnb/booking fake escrow, deposit before viewing, fake ID copies, identity theft with your documents), red flags table, what is legal to ask for (Mieterselbstauskunft limits, never send passport copy before a contract — or redact it), how to pay safely, what to do if scammed (police report, bank recall, Verbraucherzentrale), polizei-beratung.de. Link 404, 210, 507, 547.
- **HOU-04 Kaution:** max 3 net cold rents (§551 BGB), right to pay in 3 instalments, separate account (Mietkautionskonto) and interest, Kautionsbürgschaft/guarantee products (pros/cons, cost), deposits for furnished/WG rooms, when it must be returned (case law: reasonable period, often up to 6 months; Nebenkosten retention), what can be deducted. Link 404, 210, 547, 20.
- **HOU-05 Nebenkosten:** warm vs cold rent, the Betriebskostenverordnung list, typical cost per m² (Mieterbund Betriebskostenspiegel — latest), heating costs and HeizkostenV, the annual Nebenkostenabrechnung (deadline 12 months, checking it, objection 12 months), CO2-Kostenaufteilung, what is NOT allowed, worked example. Link 404, 408, 41.
- **HOU-06 Mietvertrag:** unbefristet vs befristet (Zeitmietvertrag rules), Staffelmiete and Indexmiete, Mietpreisbremse, notice periods (3 months for tenants), Schönheitsreparaturen clauses (BGH: many are invalid), pets, subletting (Untervermietung permission), Hausordnung, Übergabeprotokoll, the clauses to check before signing (table). Link 404, 210, 357.
- **HOU-07 WBS:** what a Wohnberechtigungsschein is, who can get one (legal residence, often minimum permit duration — state rules vary; verify Berlin and one other state), income limits example, how to apply, waiting times, special WBS variants (WBS 140/160/180/220 in Berlin — verify), and honest limits (shortage). Link 404, 408, 147.
- **HOU-08 Wohngeld:** who qualifies (not with Bürgergeld/Grundsicherung), the WoGG formula basics, 2027 amounts/adjustment (verify), Heizkosten/Klima components, how to apply, the residence-permit question (Wohngeld IS a public fund under §2(3) AufenthG — verify — so it can affect permits that require a secured livelihood; Blue Card/permanent residents etc. — hedge carefully, say "ask the Ausländerbehörde"), worked example. Link 404, 509, 156, 98.
- **HOU-09 electricity and gas:** Grundversorgung vs special contracts, switching (Bundesnetzagentur info), comparison sites, price levels per kWh with source and date, bonuses and traps (Vorkasse, long terms), smart meters, Abschläge and the annual bill, what happens when you move in (meter reading), dynamic tariffs (since 2025), worked example. Link 404, 41, 408.
- **HOU-10 moving out:** notice (3 months, written form, timing), Nachmieter myths, Schönheitsreparaturen at move-out (BGH), the Übergabeprotokoll, keys, Abmeldung/Ummeldung (2 weeks), getting the Kaution back (timeline, Nebenkosten retention, interest), disputes and the Mieterverein. Link 404, 86, 357, 547.
- **HOU-11 rent prices by city:** a big table of average asking rents per m² (and a typical 1-room / 2-room / 3-room monthly cold rent) for ~20 cities (Munich, Frankfurt, Stuttgart, Hamburg, Berlin, Cologne, Düsseldorf, Heidelberg, Freiburg, Mainz, Hanover, Nuremberg, Bonn, Leipzig, Dresden, Bremen, Essen, Dortmund, Magdeburg, Chemnitz…) with one consistent dated source (e.g. a city/state statistics office, BBSR, or a clearly named portal index with date — say which), Nebenkosten add-on, how to read the numbers, cheaper alternatives (suburbs, East German cities), student/Azubi angle. Globally neutral; it will be translated into all 15 locales. Link 404, 408, 522, 57, 210.
- **HOU-12 Anmeldung without a permanent apartment:** why Anmeldung matters (tax ID, bank, residence permit), the 2-week rule, temporary options (registering at a WG room, Untermiete with Wohnungsgeberbestätigung, furnished/serviced flats, hostels/hotels — mostly not possible, Airbnb — rarely), the landlord's duty to issue the Wohnungsgeberbestätigung (§19 BMG) and the fine for fake registrations, homeless/"ohne festen Wohnsitz" options, what the Ausländerbehörde needs. Link 86, 404, 210, 547.
- **HOU-13 Mietschuldenfreiheitsbescheinigung:** what it is, why landlords ask, no legal obligation for the previous landlord to issue it (verify BGH 2009 ruling), alternatives (bank statements showing rent payments, Mieterselbstauskunft), what to do when you are new to Germany and have no previous landlord (letter from employer/relocation, Sperrkonto/income proof, guarantor/Bürgschaft), template text. Link 404, 137, 210.
- **HOU-14 tenant rights and the Mieterverein:** core tenant rights (rent reduction for defects — Mietminderung, protection against termination, Eigenbedarf rules, rent increases and the Kappungsgrenze, modernisation), how a Mieterverein works (membership cost range, legal advice, Rechtsschutz included — verify with the Mieterbund), when to use a lawyer, discrimination (AGG and housing), worked example. Link 404, 360, 357.
- **TEL-01 phone contract without Schufa:** why contracts need a SCHUFA check, options without it (prepaid — link 47, SIM-only contracts with monthly cancellation, providers that do soft checks, contract with a deposit, prepaid with monthly bundles), the TKG rules (24-month max, monthly cancellation after the minimum term, 12-month offers), ID needed (passport + Anmeldung/residence card), what to avoid (high-priced hardware bundles, third-party financing), building SCHUFA history (link 137). Pakistani angle. Link 2, 47, 52, 137, 141.

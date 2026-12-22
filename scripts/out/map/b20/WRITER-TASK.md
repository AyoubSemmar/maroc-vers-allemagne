# Batch 20 writer task (common part): N12 Admin + driving

You write NEW English source articles for GoGermany (www.gogermany.ma). Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`.

1. Read these in full:
   - `scripts/content/WRITER-BRIEF.md`: the GEO v2 standard. Follow it exactly.
   - `scripts/out/map/UPGRADE-BRIEF.md`: its "known facts" are verified. Use them and do not contradict them.
   - `scripts/content/apostille-germany.md`, if your article mentions documents.
2. Topics: `scripts/out/map/b20/topics.json`. Find yours by `code` and use its `title` as the working title. You may sharpen it within 65 characters, but keep the main keyword and "2027".
3. These existing pages must NOT be duplicated; link to them instead. All are live; see `scripts/out/map/link-targets.tsv`.
   - **Admin:** 86 Anmeldung step by step, 574 Anmeldung without a permanent apartment, 90 Steuer-ID, 92 Postident, 434 Ausländerbehörde appointments, 161 visa appointments, 158 apostille from India, 412 Moroccan consulates, 423 Turkish consulates, 402 public holidays 2027, 559 baby paperwork, 118 social security contributions in Ausbildung, 416 German pension in Morocco, 544 pension explained, 545 pension refund when leaving, 547 Basiskonto, 20 bank account, 2 SIM card, 49 home internet, 408 cost of living.
   - **Housing (just published):** 564 WG-Gesucht/ImmoScout24, 566 Kaution, 568 Mietvertrag, 570 Wohngeld, 571 electricity/gas, 572 moving out, 404 finding an apartment.
   - **Driving:** 208 driving with a foreign licence (6-month rule, exchange), 166 Indian licence, 414 Moroccan licence, 425 Turkish licence, 128 buying a car, 552 car insurance, 127 Deutschland-Ticket, 130 long-distance travel, 415 buying a used car for Morocco.
   - Your article must answer its own question better than any of these, as a global page for anyone from outside the EU, and must link 3–6 of them.
4. Make every article concrete for a non-EU newcomer:
   - German terms, with an explanation
   - real 2027 numbers (fees, deadlines, prices), with sources
   - a table
   - a worked example with a named person from a typical source country: Morocco, Turkey, India, Pakistan, Egypt, Nigeria, Albania, Ukraine, Indonesia, Viet Nam, Brazil, Iran or China (vary them)
   - the residence-permit angle where it matters
   - honest limits (city-by-city differences, what to check locally)
5. Internal links:
   - Use ONLY ids in `scripts/out/map/link-targets.tsv`, in the format `[anchor](/articles/<id>)`, or tool paths already used in existing articles: /tools/brutto-netto-rechner, /tools/eligibility-checker, /tools/anerkennung-wizard, /tools/sperrkonto-calculator, /tools/document-checklist, /tools/ausbildung-salary.
   - Use 3–6 per article.
6. Official citations:
   - Prefer URLs in `scripts/content/official-sources.json`.
   - You MAY use an official page that is not there, but only if you fetched it yourself in this task and it loaded with matching content. List every such URL in your final report. Allowed kinds: gesetze-im-internet.de (BMG, SGB IV/VI, RBStV via state portals, FeV Fahrerlaubnis-Verordnung, StVG, FZV, KraftStG, PAuswG/PassG, AufenthG, AufenthV, VerpackG, BGB), deutsche-rentenversicherung.de, rundfunkbeitrag.de, bundesregierung.de, bmdv.bund.de, kba.de (Kraftfahrt-Bundesamt), tuev/dekra only for their own fees, bundesnetzagentur.de, deutschepost.de / dhl.de (own services and prices), justiz portals for sworn translators (justiz-dolmetscher.de), city/state official portals (berlin.de, service.berlin.de, muenchen.de, hamburg.de, stadt-koeln.de…), auswaertiges-amt.de, make-it-in-germany.com, verbraucherzentrale.de, umweltbundesamt.de (recycling), bundesfinanzministerium.de / zoll.de (Kfz-Steuer), adac.de (for clearly attributed cost data).
   - Never invent deep links.
7. Facts:
   - Verify anything time-sensitive with WebSearch/WebFetch on official sources:
     - Rundfunkbeitrag amount for 2027 (it was €18.36 — check whether the increase took effect) and exemption rules (Bürgergeld, BAföG not living with parents, Azubi with BAB)
     - Abmeldung deadline (2 weeks, §17(2) BMG) and when it is needed
     - lost passport/eAT: police report, Verlustanzeige, replacement fees, Fiktionsbescheinigung
     - Pfand amounts (€0.25 / €0.15 / €0.08) and the VerpackG scope since 2022/2024
     - letter postage 2027 (Deutsche Post — check whether 2026/2027 prices changed)
     - driving licence costs (typical total range, Grundgebühr, theory/practical exam fees at TÜV/DEKRA, mandatory first aid course, eye test)
     - theory test languages offered (FeV Anlage 7 — the official list of foreign languages; verify whether Arabic is still offered)
     - Kfz-Steuer basics, HU/TÜV interval (every 2 years; 3 years for new cars), registration fees
     - IDP rules (non-EU licence valid 6 months; translation or IDP needed for some licences)
   - Admin and driving are YMYL-adjacent: no legal advice, no affiliate tone; say when the Bürgeramt/Ausländerbehörde/Fahrerlaubnisbehörde is the right next step.
   - If you cannot confirm a figure, say what to check and where.
   - Do not present invented phone numbers, addresses, fees or office names as fact.
   - Today is 23 Dec 2026; write for 2027.
8. Audience: `global` means anyone moving to Germany from outside the EU. Respect the topic's locales in topics.json. If all locales are listed (DRV-01), keep it globally neutral and table-driven. DRV-02 goes into ar, tr, ru, uk, fa: give each of those language communities a practical angle.
9. Output and checks:
   - Write `scripts/out/map/b20/articles/<slug>/en.json` with `{title, summary, content, faqs:[{q,a}]}`, using a Node script with JSON.stringify. Re-read it to confirm it parses.
   - Check: title ≤ 65 characters; summary 140–155; exactly 6 FAQs of 40–80 words each; at least 1 table; 3–6 official links; 3–6 internal links.
   - Write numbers as digits where natural ("3 months", not "three months") — it makes translation checks reliable.
   - The last line must be `*Reviewed December 2026 by Ayoub Semmar, GoGermany.* …`.
10. Rules:
    - NEVER call any paid API (no ANTHROPIC_API_KEY, no Replicate).
    - Do not touch the database, do not commit, and do not edit other files.
    - Use only your own scratch folder, given in your task.
    - Some sites block automated fetches. Do not try to get around a block (no fake browser user agents, no CAPTCHA solving); use another official source instead.

Final report, per article: slug, title, word count, the official URLs used (flag any not in official-sources.json), internal link ids, and any fact you could not verify.

## Batch 20 specifics

- **ADM-01 Sozialversicherungsnummer:** what it is (12 characters, structure), how you get it (automatically after first employment registration, letter from the Deutsche Rentenversicherung; or request it), where to find it (Sozialversicherungsausweis, payslip, health insurer), what to do if your employer needs it on day 1, difference vs Steuer-ID (link 90) and health insurance number, students/minijob/Azubi. Link 90, 118, 544, 86.
- **ADM-02 Rundfunkbeitrag:** one fee per household (not per person), current amount (verify 2027), registration after Anmeldung, WG splitting, exemptions and reductions (Bürgergeld, BAföG/BAB students not living with parents, deafblind, etc.), the form, what happens if you ignore the letters (Festsetzungsbescheid, enforcement), deregistration when leaving. Link 86, 572, 408.
- **ADM-03 Wohnungsgeberbestätigung:** what the form must contain (§19 BMG), who issues it (landlord or main tenant in a sublet), deadlines, refusal (report to the registration office), fines for fake confirmations (§54 BMG), WG/sublet/Airbnb cases, a sample in German with translation. Do not duplicate 574 (registration without a permanent apartment) — go deep on the form itself. Link 86, 574, 564, 404.
- **ADM-04 Bürgeramt appointments:** how booking works in big cities (Berlin service portal, Munich, Hamburg, Cologne — verify each city's system), tips (early-morning releases, cancellations, other districts, walk-in/"Spontantermine" where offered), what you can do online now (eID online services, digital Anmeldung in some cities — verify), what to bring, deadline worries (2-week rule vs no appointment available — what cities say), paid appointment-booking services and why to avoid them. Link 86, 434, 574.
- **ADM-05 Leaving Germany:** Abmeldung (when required, deadline, how), the exit checklist (table): notice on flat (link 572), Rundfunkbeitrag, health insurance, bank account (keep or close), phone/internet contracts (special termination on moving abroad — check TKG rules), pension refund (link 545) or keep contributions (link 544), tax return, Kindergeld stop, car deregistration, residence permit consequences (permits lapse after 6 months abroad, §51 AufenthG; Niederlassungserlaubnis exceptions — hedge). Link 572, 545, 544, 90.
- **ADM-07 Recycling and Pfand:** bin colours and what goes where (Gelbe Tonne/Wertstofftonne, Papier, Bio, Restmüll, Glas containers by colour), Pfand system (Einweg €0.25, Mehrweg €0.08/€0.15, where to return, the 2022/2024 extensions), Sperrmüll and electronics/batteries, fines and Hausordnung, worked example. Link 408, 568, 572, 402.
- **ADM-08 Post and Packstation:** how to address a letter in Germany (format, name on the mailbox — why it matters), postage 2027 (verify), Einschreiben types and when officials expect them, Packstation/DHL account, parcel notification cards, Nachsendeauftrag when moving, receiving official letters (Zustellung), other carriers (Hermes, DPD) and Paketshops. Link 86, 572, 92.
- **ADM-11 Lost passport or residence card:** first steps (police report, block eID if applicable), contacting your embassy/consulate for an emergency or new passport (link 412, 423), the residence card (eAT) replacement at the Ausländerbehörde (fees, timing, Fiktionsbescheinigung/temporary certificate), travelling before the replacement arrives (risky — explain), stolen vs lost, insurance, checklist table. Link 412, 423, 434, 161.
- **ADM-12 Sworn translations:** beeidigte/ermächtigte Übersetzer — what makes a translation "certified" in Germany, when you need one (recognition, visa, marriage, residence), finding one (justiz-dolmetscher.de database), typical prices (per line/page — cite JVEG rates as the official benchmark and say market prices vary), translations done abroad (accepted or not — depends on the authority), apostille/legalisation order (link 158 and apostille-germany.md), worked example. Link 158, 161, 201 (Anerkennung guide), 88.
- **ADM-13 First-week basics:** plugs and voltage (Type F/C, 230 V), country code +49 and how to dial, emergency numbers 110/112 and 116117 (link 554), Sunday closing and Ladenschluss, opening hours of offices and shops, cash vs card, tap water, quiet hours (Ruhezeiten), tipping, public holidays (link 402), a day-1/day-7 checklist table. Link 554, 402, 2, 20, 86.
- **DRV-01 German driving licence from scratch:** the full process for someone with no licence (or a licence that cannot be exchanged): first aid course, eye test, biometric photo, application at the Fahrerlaubnisbehörde, driving school (Grundgebühr, theory lessons, practical lessons, Sonderfahrten: Überland, Autobahn, Nacht), theory exam, practical exam, total cost range in 2027 (cite ADAC/TÜV/official data with date), timeline, BF17, reform plans (the 2025/2026 Fahrschulreform proposals — verify status, hedge). Globally neutral, table-driven; translated into all 15 locales. Link 208, 128, 552, 127.
- **DRV-02 Theory test in other languages:** the official list of languages for the theory test (FeV Anlage 7 — verify current list, including whether Arabic/Turkish/Russian/Persian/Ukrainian are offered), how to book in a foreign language, the official question catalogue and learning apps (name them neutrally, no affiliate tone), exam format (30 questions, error points, pass mark), interpreter rules (not allowed / allowed?), practical exam language, tips for each community. Link 208, 414, 425, 166.
- **DRV-06 Owning a car:** registration (Zulassungsstelle, documents, eVB from insurer — link 552, number plates, costs), Kfz-Steuer (how it is calculated, typical amounts), HU/TÜV and AU (intervals, cost), parking permits (Anwohnerparken), Umweltplakette, winter tyres rule, yearly cost table for a typical small car (insurance + tax + TÜV + maintenance + fuel — sourced ranges, e.g. ADAC Autokosten), selling/deregistering. Link 128, 552, 415, 208.
- **DRV-07 International driving permit:** when a non-EU licence is valid (6 months after taking residence — link 208 for details), when a translation or IDP is required (licences not in German/not conforming to the Vienna/Geneva conventions — verify), which IDP (1949 vs 1968 conventions), where to get one before you leave (issuing authority in your home country), tourists vs residents, rental cars, what happens after 6 months. Do not duplicate 208 — focus on the IDP. Link 208, 414, 425, 166.

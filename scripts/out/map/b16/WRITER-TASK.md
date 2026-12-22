# Batch 16 writer task (common part): N8 Applications + study

You write NEW English source articles for GoGermany (www.gogermany.ma). Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`.

1. Read these in full:
   - `scripts/content/WRITER-BRIEF.md`: the GEO v2 standard. Follow it exactly.
   - `scripts/out/map/UPGRADE-BRIEF.md`: its "known facts" are verified. Use them and do not contradict them; for example, the Sperrkonto is €992 a month for 2027 unless a newer official figure is confirmed.
   - `scripts/content/apostille-germany.md`, if your article mentions documents.
2. Topics: `scripts/out/map/b16/topics.json`. Find yours by `code` and use its `title` as the working title. You may sharpen it within 65 characters, but keep the main keyword and "2027".
3. These existing pages must NOT be duplicated; link to them instead. All are live; see `scripts/out/map/link-targets.tsv`.
   - **Applications:** 406 Bewerbung (pillar), 19 German CV / Lebenslauf, 511 Lebenslauf examples, 27 Anschreiben, 512 Anschreiben for an Ausbildung, 513 Anschreiben for nursing, 514 applying in English, 177 interview questions, 180 Initiativbewerbung, 174 Arbeitszeugnis codes, 179 Zeugnisbewertung (ZAB), 89 Führungszeugnis, 171 LinkedIn vs Xing, 172 job sites, 405 job from abroad, 507 fake job offers.
   - **Study:**
     - 235 student visa pillar, 388 student visa by country (hub)
     - 11 how to apply to a German university, 73 how to apply for a Master's, 515 Motivationsschreiben
     - 12 tuition fees (Moroccan angle), 13 scholarships (Moroccan angle), 10 best universities
     - 55 Studienkolleg, 56 TestDaF/DSH, 211 grade conversion
     - 57 student housing, 58 BAföG, 59 cheapest student cities, 61 and 14 university life
     - 62 part-time work while studying, 29 Werkstudent
     - 197 Sperrkonto, 186 blocked account for Indian students, 302 blocked account from Pakistan
     - 152 APS for India, 178 APS for Pakistan (not needed)
     - 205, 216, 217, 218, 221, 228, 237 student visa from India, Egypt, Turkey, Pakistan, Morocco, China and Vietnam
     - 159 student to work permit, 257 18-month post-study job search, 63 after graduation, 60 PhD supervisor, 124 study after an Ausbildung, 193 dual study
   - Your article must answer its own question better than any of these, as a global page for anyone from outside the EU, and must link 3–6 of them. Where a Moroccan-angle page already exists (12, 13, 73), write the global, broader version and link it as "country detail".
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
   - You MAY use an official page that is not there, but only if you fetched it yourself in this task and it loaded with matching content. List every such URL in your final report. Allowed kinds: daad.de, uni-assist.de, hochschulstart.de, hochschulkompass.de, studienkolleg pages of universities, kmk.org / anabin, aps-india.de or the APS pages of German embassies, gesetze-im-internet.de (AufenthG §16b, §16a, §20; AGG), arbeitsagentur.de, destatis.de, the europass.europa.eu site, and the diplo.de mission pages. Use make-it-in-germany.com only if the URL is already in official-sources.json, because it blocks automated fetches.
   - Never invent deep links.
7. Facts:
   - Verify anything time-sensitive with WebSearch/WebFetch on official sources: fees, deadlines, scholarship amounts, which countries need APS, state tuition fees for non-EU students (Baden-Württemberg €1,500 per semester; TUM and other Bavarian universities charging non-EU students; check others), semester fees, and the medicine admission rules (hochschulstart, TMS, Studienkolleg M course, Approbation).
   - If you cannot confirm a figure, say what to check and where.
   - Do not present invented phone numbers, addresses, fees or university names as fact.
   - Today is 22 Dec 2026; write for 2027.
8. Audience: `global` means anyone moving to Germany from outside the EU. Respect the topic's locales in topics.json. If Hindi or Urdu are listed, include an Indian or Pakistani angle; if Chinese is listed, a Chinese angle (APS China); if Arabic or French, a Maghreb or Egypt angle.
9. Output and checks:
   - Write `scripts/out/map/b16/articles/<slug>/en.json` with `{title, summary, content, faqs:[{q,a}]}`, using a Node script with JSON.stringify. Re-read it to confirm it parses.
   - Check: title ≤ 65 characters; summary 140–155; exactly 6 FAQs of 40–80 words each; at least 1 table; 3–6 official links; 3–6 internal links.
   - The last line must be `*Reviewed December 2026 by Ayoub Semmar, GoGermany.* …`.
10. Rules:
    - NEVER call any paid API (no ANTHROPIC_API_KEY, no Replicate).
    - Do not touch the database, do not commit, and do not edit other files.
    - Use only your own scratch folder, given in your task.

Final report, per article: slug, title, word count, the official URLs used (flag any not in official-sources.json), internal link ids, and any fact you could not verify.

## Batch 16 specifics

- **APP-07 Bewerbungsfoto:** a photo is not legally required (AGG, the anti-discrimination law); when it still helps (DE SMEs, Ausbildung, care) and when to leave it out (international firms, English applications). Cover professional photo rules: size, placement, clothing, cost at a photo studio, and no selfies. Link 19, 406, 514.
- **APP-08 email and online portals:** one PDF versus separate files, file names, size limits, the subject line, the email body text, portals (Personio, SAP SuccessFactors and similar, described generically), and follow-up timing. Link 406, 27, 19.
- **APP-09 video interviews:** the typical German process (HR screen, then the department), time zones, tech check, setting, what Germans expect (punctuality, Sie, structure), common questions, and an Indian applicant example. Link 177, 406, 514.
- **APP-10 rejection letters:**
  - Typical Absage phrases decoded, the AGG (when you can ask for reasons, the 2-month AGG claim deadline), and asking for feedback politely.
  - Re-applying, data deletion under the GDPR, and what silence means.
  - Link 406, 180, 177.
- **APP-11 references:** foreign employment references versus the German Arbeitszeugnis (the right to a qualified one, §109 GewO); how to get usable references from home (content, translation, certified copies; apostille or legalisation only when an authority asks); Arbeitsbescheinigung versus Zeugnis; experience proof for recognition and the §6 BeschV experience route. Link 174, 179, 406.
- **APP-12 Europass versus the German CV:** what Europass is, why German recruiters often dislike its look, when it is fine (EU programmes, some public bodies, applications in English), and how to convert one into a Lebenslauf. Link 19, 511, 514.
- **STU-02 cost of studying:**
  - Tuition: public universities are mostly free, but Baden-Württemberg charges €1,500 per semester for non-EU students, and TUM and Bavaria have their own fee models. Verify both.
  - Semester fee range, living costs by city, and the Sperrkonto at €992 a month.
  - Health insurance for students, the visa fee, APS / uni-assist fees, and a full first-year budget table.
  - An Indian and a Pakistani example. Link 197, 12, 59, 57.
- **STU-03 study for free:** what "free" really means (Semesterbeitrag, which includes the Semesterticket); states and universities that charge non-EU students; private versus public universities; living costs are still needed. Link 12, 197, 11.
- **STU-04 medicine:**
  - Admission for non-EU applicants (quota for foreigners; hochschulstart versus direct university application; TMS; Studienkolleg M course; German C1).
  - Length (6 years plus 3 months), Approbation, and costs. Private options, labelled honestly.
  - Doctors who already hold a degree should be pointed to recognition, not study. Link 55, 56, 184 (Approbation for foreign doctors), 261 (doctor salary).
- **STU-05 Master's:** global requirements (recognised Bachelor's, ECTS, GPA conversion, language), deadlines (typically 15 July / 15 January, but verify that they vary), uni-assist or direct application, APS where needed, and a timeline table. Differentiate from 73, which covers application steps; link 73, 515, 211, 235.
- **STU-06 without IELTS:**
  - Accepted alternatives: TOEFL, PTE, Duolingo where accepted, Medium of Instruction (MOI) certificate, and native-speaker exemptions. Each varies by university and programme, so tell readers to check every programme.
  - Visa implications: the embassy may still ask.
  - German-taught programmes instead. Link 56, 235, 152.
- **STU-07 Bachelor's after 12th / Bac:**
  - When a school certificate gives direct admission (Hochschulzugangsberechtigung, anabin/KMK rules; India 12th usually needs Studienkolleg or 1 year of university; the Moroccan Bac depends on grades and subjects; verify through anabin/uni-assist).
  - Feststellungsprüfung, and the visa for the Studienkolleg. Link 55, 11, 235.
- **STU-08 DAAD scholarships:** the main programmes (EPOS, Study Scholarships for graduates, Helmut-Schmidt, research grants), amounts (verify the 2026/27 monthly rates on daad.de), the DAAD database, deadlines, and what DAAD does NOT fund (most Bachelor's). Also cover other funders (Deutschlandstipendium €300, Stiftungen). Link 13, 58, 60.
- **STU-09 uni-assist:** what it is, member universities, VPD (Vorprüfungsdokumentation), fees (€75 for the first programme, €30 for each further one; verify), processing times, certified copies, the online portal, and common mistakes. Link 11, 73, 515.
- **STU-10 English-taught degrees:** how many exist (DAAD/Hochschulkompass numbers; verify), more Master's than Bachelor's, how to search, language proof, the German you still need for jobs, and Chinese and Indian angles. Link 10, 11, 73.
- **STU-11 APS:** which countries need APS (verify the current list: China, India, Viet Nam, Mongolia and others), what APS checks, fees per country, the timeline, and what to do if your country is not on the list. Link 152, 178, 235.

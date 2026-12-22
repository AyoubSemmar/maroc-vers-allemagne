# Upgrade brief — existing article → GEO v2 (U/R batches)

You upgrade ONE live article at a time. Read fully first:
1. `scripts/content/WRITER-BRIEF.md` — the mandatory standard (structure, citations, FAQs, reviewed line, JSON format).
2. `scripts/content/official-sources.json` — the only external URLs you may cite (status verified / verified-browser).
3. `scripts/out/map/link-targets.tsv` — the ONLY article ids you may link to (`/articles/<id>`). Tools you may link: /tools/anerkennung-wizard, ausbildung-salary, brutto-netto-rechner, chancenkarte-calculator, city-comparator, document-checklist, driving-license-germany, eligibility-checker, furnished-housing, german-grade-calculator, health-insurance-germany, living-cost-calculator, migration-timeline, sperrkonto-calculator, tax-refund-calculator.

Read the current article (repo root):
```
node scripts/content/dump-article.cjs <id>      # writes scripts/out/map/src/<id>.json and prints base language + locales
```
The English text is in `translations.en` if the base columns are Arabic, otherwise in the base columns.

Rules for upgrades (on top of WRITER-BRIEF):
- **Keep the search intent and main keyword** of the current title — this page already ranks (often position 5–10). Improve, don't change topic. Title ≤ 65 chars, use 2027 where a year helps.
- Keep every still-correct, useful fact, example and section of the current article; delete fluff, outdated or wrong claims. If you are not sure a figure is still valid in 2027, hedge it or drop it — never invent numbers, addresses, phone numbers or URLs.
- Known 2026/27 facts to respect: blocked account €11,904/yr (€992/month, may rise during 2027); national visa fee €75, Schengen €90; students may work 140 full / 280 half days; visa **remonstration abolished 1 July 2025** (new application or lawsuit at VG Berlin — link /articles/160); APS exists only for China, India, Vietnam (+ Mongolia); Germany allows dual citizenship since June 2024, naturalisation after 5 years (3-year fast track abolished in 2025). **Apostille:** Germany does NOT accept apostilles from Morocco, Tunisia, Algeria, India, Pakistan, Bangladesh, Philippines, Vietnam and several others (it objected to their accession) — those documents need legalisation/embassy verification. Check `scripts/content/apostille-germany.md` before writing "apostille". More verified facts (Dec 2026): statutory minimum wage €14.60/h from 1 Jan 2027 (€13.90 in 2026); Deutschlandticket €66.80/month from Jan 2027 (€63 in 2026); Rundfunkbeitrag €18.36/month (a rise to €18.64 was recommended, not adopted — say "currently"); Chancenkarte proof of funds €1,091/month net (2026), not the student €992; minimum Ausbildung pay for 2027 starts €764/902/1,031/1,070 (years 1–4); Blue Card 2026 €50,700 / €45,934.20 (2027 values not yet published — hedge); naturalisation fee €255 adult / €51 child; Morocco is NOT on the FeV Anlage 11 licence-exchange list (full theory + practical test, no compulsory lessons).
- Newer pillar articles you should link where relevant (all live): /articles/403 citizenship, 404 apartment search, 405 job from abroad, 406 Bewerbung, 407 Goethe exams, 408 cost of living city table, 409 Ausbildung programmes list, 410 TLScontact Morocco, 411 German embassy Rabat, 412 Moroccan consulates in Germany, 413 dm/Rossmann shopping, 414 Moroccan licence in Germany, 415 car import to Morocco, 416 German pension in Morocco. Regenerate the id list any time with `node scripts/content/build-link-targets.cjs`.
- Audience: many readers are Moroccan/Arab/Turkish/South-Asian newcomers. If the old article says "for Moroccans" in the title, keep that angle only if the content is genuinely Morocco-specific; otherwise make it general and mention Morocco where relevant.
- Output the ENGLISH version only: `scripts/out/map/<batch>/<id>/en.json` = {title, summary, content, faqs} (6 FAQs), written by a script and re-parsed. Translations are done later by other agents.
- Use only your own scratch folder (given in your task) — parallel agents run at the same time.

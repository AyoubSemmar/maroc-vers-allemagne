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
- Known 2026/27 facts to respect: blocked account €11,904/yr (€992/month, may rise during 2027); national visa fee €75, Schengen €90; students may work 140 full / 280 half days; visa **remonstration abolished 1 July 2025** (new application or lawsuit at VG Berlin — link /articles/160); APS exists only for China, India, Vietnam (+ Mongolia); Germany allows dual citizenship since June 2024, naturalisation after 5 years (3-year fast track abolished in 2025). **Apostille:** Germany does NOT accept apostilles from Morocco, Tunisia, Algeria, India, Pakistan, Bangladesh, Philippines, Vietnam and several others (it objected to their accession) — those documents need legalisation/embassy verification. Check `scripts/content/apostille-germany.md` before writing "apostille".
- Audience: many readers are Moroccan/Arab/Turkish/South-Asian newcomers. If the old article says "for Moroccans" in the title, keep that angle only if the content is genuinely Morocco-specific; otherwise make it general and mention Morocco where relevant.
- Output the ENGLISH version only: `scripts/out/map/<batch>/<id>/en.json` = {title, summary, content, faqs} (6 FAQs), written by a script and re-parsed. Translations are done later by other agents.
- Use only your own scratch folder (given in your task) — parallel agents run at the same time.

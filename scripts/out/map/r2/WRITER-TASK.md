# Batch 24 = R2 — deepen "Chancenkarte from <country>" articles, part 2 (English writers)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. You upgrade existing LIVE articles in place (same id, same URL). Output: `scripts/out/map/r2/<id>/en.json` = `{title, summary, content, faqs:[{q,a}]}` with 6 FAQs, written by a Node script and re-parsed.

## Read first
1. `scripts/out/map/UPGRADE-BRIEF.md` — upgrade rules, verified 2026/27 facts, link rules (follow it fully).
2. `scripts/content/WRITER-BRIEF.md` — the GEO v2 standard (Quick answer, Key facts (2027), question H2s, tables, worked example, sources, 6 FAQs, reviewed line).
3. `scripts/content/apostille-germany.md` — apostille vs legalisation per country. Never write "apostille" without checking it.
4. The **model articles** from Batch 23: `scripts/out/map/r1/304/en.json` (Nigeria — non-EU country) and `scripts/out/map/r1/344/en.json` (Spain — EU country reframed). Use their structure and shared Chancenkarte facts (points table, §20a gate, €1,091/month funds = €13,092 for 12 months (2026 figure, may rise), €75 fee, 20 h part-time, 2-week trial work, follow-up card, refusal rules since 1 July 2025). Keep shared facts identical; do not copy country-specific facts.
   - **The English point is only "English C1 (certificate required)"** — § 20b AufenthG gives no native-speaker option, also for native speakers from the USA/UK/Canada/Ireland/Australia.
   - Age rows: "35 or under" = 2, "over 35 and up to 40" = 1, 0 from 41.
5. The current article: `scripts/out/map/src/<id>.json` (English is in the base columns; for base=ar articles #373/#376/#378 it is in `translations.en`).

## What "deepen with country facts" means
The old articles are generic templates with the country name swapped in, and often contain errors (invented points tables, €1,027 funds, wrong age bands, wrong missions, links to tools not in the allowed list). Replace generic text with **checked facts for that country**, from official pages (German mission in that country, digital.diplo.de, make-it-in-germany.com, gesetze-im-internet.de, anabin/ZAB, Goethe-Institut country pages). For each country cover:
- **Which German mission(s)** handle Chancenkarte visas and for which regions; Auslandsportal (digital.diplo.de) and/or an external provider (VFS Global, TLScontact, BLS, iDATA…); how appointments are booked. Only state what the mission's page says.
- **Processing/waiting time** the mission states (hedge if not stated; link /articles/431).
- **Documents** that differ from the model (translations, legalisation vs apostille vs verification, police certificate if asked).
- **Recognition**: how degrees/vocational diplomas from that country are usually checked (ZAB statement €208 ~3 months, anabin "H+", typical qualifications that meet the 2-year gate). Name real local qualification types only if sure.
- **Language exams in the country**: Goethe-Institut / telc / ÖSD presence (cities), English option.
- **Worked example**: 2 realistic local profiles with local first names, points added up correctly against the table.
- **Costs table** with fee in local currency if the mission says so; provider fee as "see provider fee page" unless the page shows a number.

## Special cases (be honest — the old articles are partly misleading)
- **§ 41 AufenthV countries (#339 USA, #341 UK, #343 Canada, #358 Australia):** citizens may enter Germany without a visa and apply for a residence title at the Ausländerbehörde inside Germany (§ 41(1) AufenthV). Verify on gesetze-im-internet.de and whether this applies to the Chancenkarte, then explain both routes honestly (apply at the German mission at home vs enter visa-free and apply in Germany: pros/cons, no work before the permit, Ausländerbehörde waiting times). Native English speakers still need a C1 certificate for the English point.
- **EU citizens (#346 France, #348 Italy, #352 Romania, #356 Ireland):** like model #344 — "No, EU citizens need no Chancenkarte" first, what they do instead, then real guidance for non-EU nationals legally resident there, applying at the German mission responsible for their residence (verify which missions issue national visas, e.g. Paris; Rome/Milan; Bucharest; Dublin).
- **Jordan (#373), Saudi Arabia (#376), UAE (#378):** many readers are expatriate residents (Indian, Pakistani, Egyptian, Filipino…). Explain residence-based responsibility (Amman; Riyadh/Jeddah; Abu Dhabi/Dubai) and what expats need (valid residence permit/iqama), plus nationals. Check apostille-germany.md for each.
- **#154 Chancenkarte for Indians** (keep keyword "Chancenkarte for Indians"): make it the eligibility/explainer page — who qualifies, recognition of Indian degrees/diplomas (B.Tech, polytechnic diploma, ITI — only verified statements, ZAB decides), points with Indian profiles, IT shortage point, realistic job-search advice. Link the procedure page /articles/317 (missions, VFS, costs) and #427/#429 instead of repeating them. Old article has "native speaker" and €1,027 errors.
- **#190 Opportunity Card for Pakistanis** (keep that keyword): Islamabad embassy / Karachi consulate jurisdiction, portal/provider, document verification rules (check apostille-germany.md), exam centres; link /articles/428. Old article has an invented points table and €1,027.
- **#365 Côte d'Ivoire, #354 Argentina, #380 Colombia, #386 Thailand:** standard country deepening (Abidjan, Buenos Aires, Bogotá, Bangkok). Check § 41 AufenthV for each — visa-free short stays are not the same as being allowed to obtain a work-related permit in Germany.

## Writing rules
- Title: keep the current keyword ("Chancenkarte from <Country>", "Chancenkarte for Indians", "Opportunity Card for Pakistanis") and add 2027, e.g. "Chancenkarte from Jordan 2027: Points, Process and Costs" (≤65 chars).
- Summary ≤155 chars with a figure and the mission/provider name.
- Links: only ids in `scripts/out/map/link-targets.tsv`, the tools listed in UPGRADE-BRIEF. Useful: /articles/198 (Chancenkarte pillar), 144 (Blue Card vs Chancenkarte), 549 (health insurance for Chancenkarte holders), 179 (ZAB), 317 (Chancenkarte from India), 405, 417, 418, 427, 428, 429, 431, 160, /tools/chancenkarte-calculator, /tools/sperrkonto-calculator.
- External URLs: prefer `scripts/content/official-sources.json`. New official URLs (mission pages, Goethe country pages) are allowed only if you loaded them and they say what you cite; list every new URL in your final report. diplo.de blocks plain fetches; the built-in browser tools (mcp__Claude_Browser__*: navigate, get_page_text) pass its automatic check by themselves — use them to read mission pages (never solve a CAPTCHA, never fake a user agent). If a page still cannot be read, cite only what a search excerpt clearly shows, or hedge.
- Never invent addresses, phone numbers, fees, waiting times or URLs. If unsure: hedge ("check the mission's page") or leave out.
- Last line: `*Reviewed December 2026 by Ayoub Semmar, GoGermany. …*`
- Scratch: only your own private scratch folder given in your task. Never call a paid API, never touch the database or git, never edit other files.

## Final report
Per id: title, summary length, word count, FAQ count, new external URLs, facts you could not verify (hedged/dropped), and anything in the OLD article that was wrong (for the follow-up log).

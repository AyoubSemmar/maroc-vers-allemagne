# Batch 23 = R1 — deepen "Chancenkarte from <country>" articles (English writers)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. You upgrade existing LIVE articles in place (same id, same URL). Output: `scripts/out/map/r1/<id>/en.json` = `{title, summary, content, faqs:[{q,a}]}` with 6 FAQs, written by a Node script and re-parsed.

## Read first
1. `scripts/out/map/UPGRADE-BRIEF.md` — upgrade rules, verified 2026/27 facts, link rules (follow it fully).
2. `scripts/content/WRITER-BRIEF.md` — the GEO v2 standard (Quick answer, Key facts (2027), question H2s, tables, worked example, sources, 6 FAQs, reviewed line).
3. `scripts/content/apostille-germany.md` — apostille vs legalisation per country. Never write "apostille" without checking it.
4. The **model article** `scripts/out/map/u3/312/en.json` (Chancenkarte from Morocco, already upgraded). Use its structure and its shared Chancenkarte facts (points table, §20a gate, €1,091/month funds = €13,092 for 12 months (2026 figure, may rise), €75 fee, 20 h part-time, 2-week trial work, follow-up card, refusal rules since 1 July 2025). Keep these shared facts identical across countries; do not copy its Morocco-specific facts.
5. The current article: `scripts/out/map/src/<id>.json` (English is in the base columns; for #310 it is in `translations.en`).

## What "deepen with country facts" means
The old articles are generic templates with the country name swapped in. Replace generic text with **checked facts for that country**, from official pages (German mission in that country, digital.diplo.de, make-it-in-germany.com, gesetze-im-internet.de, anabin/ZAB, Goethe-Institut country pages). For each country cover:
- **Which German mission(s)** handle Chancenkarte visas and for which regions; whether applications go through the **Auslandsportal** (digital.diplo.de) and/or an external provider (VFS Global, TLScontact, own appointment system); how appointments are booked and any waiting-list rules. Only state what the mission's page says.
- **Processing/waiting time** the mission states (hedge if not stated; link /articles/431).
- **Documents**: the mission's own Chancenkarte checklist items that differ from the model (translations required, legalisation vs apostille vs document verification, police certificate if asked, etc.).
- **Recognition**: how degrees/vocational diplomas from that country are usually checked (ZAB statement, anabin "H+" institutions, typical vocational diplomas that meet the 2-year gate). Name real local qualification types only if sure.
- **Language exams in the country**: Goethe-Institut / telc / ÖSD presence (cities), English B2 option.
- **Money**: Sperrkonto works the same, but mention real country obstacles only if verifiable (e.g. capital controls, FX limits, bank transfer rules) — hedge or skip if not.
- **Worked example**: 2 realistic local profiles with local first names, points added up correctly against the table.
- **Costs table** with fee paid in local currency if the mission says so; provider service fee as "see provider fee page" unless the page shows a number.

## Special cases (be honest — these old articles are partly misleading)
- **EU citizens (#344 Spain, #350 Poland):** Spanish/Polish citizens do NOT need a Chancenkarte — EU free movement lets them live and work in Germany without any visa. Keep the keyword ("Chancenkarte from Spain/Poland") but reframe: answer that first in the Quick answer, explain what EU citizens do instead (register address, tax ID, recognition only for regulated professions), then give the real Chancenkarte guidance for **non-EU nationals living legally in Spain/Poland** (e.g. Latin Americans in Spain, Ukrainians/Belarusians/Indians in Poland), who apply at the German mission responsible for their place of residence (check the mission's residence rules).
- **Ukraine (#329):** check the current situation: where Ukrainians can apply (German embassy in Kyiv visa section status, or missions in neighbouring countries), and that Ukrainians already in Germany under temporary protection (§ 24 AufenthG) usually have work access already — explain whether/when the Chancenkarte makes sense for them. Only verified statements.
- **APS:** only China, India, Vietnam (+ Mongolia) have APS, and it is a **study** requirement. Check each mission's Chancenkarte page (China #326, India #317, Vietnam #324) for whether APS is required for the Chancenkarte; state what the page says, don't assume.
- **India (#317):** two other India pages exist (#154 "Chancenkarte for Indians", #427 work visa from India, #429 Goethe exams in India). Make #317 the hands-on procedure page (missions, VFS, document verification, costs); link #154/#427/#429; avoid copying their text.
- **Egypt (#310):** link /articles/430 (Cairo embassy appointments). Egypt is not party to the Apostille Convention → legalisation.
- **Visa-free entry:** none of this batch's countries are on § 41 AufenthV, so all need the national D visa from abroad — don't claim otherwise. (South Africa, Mexico, Chile, Brazil have visa-free short stays only.)

## Writing rules
- Title: keep "Chancenkarte from <Country>" and add 2027, e.g. "Chancenkarte from Egypt 2027: Points, Process and Costs" (≤65 chars).
- Summary ≤155 chars with a figure and the mission/provider name.
- Links: only ids in `scripts/out/map/link-targets.tsv`, the tools listed in UPGRADE-BRIEF. Useful: /articles/198 (Chancenkarte pillar), 144 (Blue Card vs Chancenkarte), 549 (health insurance for Chancenkarte holders), 179 (ZAB), 405, 417, 418, 431, 160, /tools/chancenkarte-calculator, /tools/sperrkonto-calculator.
- External URLs: prefer `scripts/content/official-sources.json`. New official URLs (mission pages, Goethe country pages) are allowed only if you loaded them and they say what you cite; list every new URL in your final report. diplo.de may block fetches — then search for the page and cite only what the search excerpt clearly shows, or hedge.
- Never invent addresses, phone numbers, fees, waiting times or URLs. If unsure: hedge ("check the mission's page") or leave out.
- Last line: `*Reviewed December 2026 by Ayoub Semmar, GoGermany. …*`
- Scratch: only your own private scratch folder given in your task. Never call a paid API, never touch the database or git, never edit other files.

## Final report
Per id: title, summary length, word count, FAQ count, new external URLs, facts you could not verify (hedged/dropped), and anything in the OLD article that was wrong (for the follow-up log).

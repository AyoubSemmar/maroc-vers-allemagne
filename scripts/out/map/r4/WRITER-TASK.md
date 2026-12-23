# Batch 26 = R4 — upgrade 17 older articles to GEO v2 (English writers)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. You upgrade existing LIVE articles in place (same id, same URL). Output: `scripts/out/map/r4/<id>/en.json` = `{title, summary, content, faqs:[{q,a}]}` with 6 FAQs, written by a Node script and re-parsed.

## Read first
1. `scripts/out/map/UPGRADE-BRIEF.md` — upgrade rules, verified 2026/27 facts, link rules (follow it fully).
2. `scripts/content/WRITER-BRIEF.md` — the GEO v2 standard.
3. `scripts/content/apostille-germany.md` — which countries' apostilles Germany refuses.
4. Models of the finished quality: `scripts/out/map/r3/260/en.json` and `r3/259/en.json` (student visa from a country), `r3/169/en.json` (India, portal procedure), `r3/183/en.json` (Pakistan degrees), `r3/16/en.json` (law page).
5. The current article: `scripts/out/map/src/<id>.json` (English is in `translations.en` when the base columns are not English).

These articles were written in 2025/26 and are largely generic. Expect wrong or outdated figures. Check every figure, rule and deadline against an official source before keeping it.

## Facts found in Batch 25 (re-check at the source when you use them)
- India: since the missions' page of 10 December 2026 the Consular Services Portal (digital.diplo.de) is obligatory for the visa types it lists (Blue Card, skilled worker, study, spouse); the appointment link comes only after a positive pre-check. The old "book VFS first" is wrong. Source: india.diplo.de/in-en/service/… pages.
- Blocked account €11,904 a year = €992 a month. Student visa fee €75. APS certificate = China, India, Vietnam (and Mongolia) only.
- Blue Card 2026: €50,700, or €45,934.20 for shortage jobs, recent graduates and IT; 2027 values €53,100 / €48,108.60 (see how r3/16 and r3/144 word and source them).
- July 2026 law change: § 18(4) AufenthG permits run for the contract + 6 months; § 18(5): at least 6 months left after a reported job loss (9 if exploited). Remonstration is abolished.
- SCHUFA: new consumer score 100–999 with 12 criteria since 17 March 2026.
- Pakistan: HEC issues a digital E-Attestation since 11 May 2026; Germany does not accept Pakistani apostilles.
- Student work: 140 full / 280 half days. DAAD site is offline after an attack (no DAAD links). make-it-in-germany.com shows a CAPTCHA: link only to pages already in the source lists, take no facts from it.

## Focus per article (link to newer pages instead of repeating them)
- **137 SCHUFA for foreigners** (keep "SCHUFA" + foreigner/newcomer): the 2026 score, the 12 criteria with points where SCHUFA publishes them, no history ≠ bad score, free data copy (Art. 15 GDPR) vs paid Bonitätsauskunft for landlords, how to start clean, how to correct errors, deletion periods. Must agree with `r3/24/en.json`. Link 24, 20.
- **163 Freelance visa (Freiberufler)** § 21(5): who counts as Freiberufler (§ 18 EStG), documents, letters of intent, funds, pension proof from 45, health insurance, Berlin practice, tax registration, small-business limit (§ 19 UStG, current amounts), extension/settlement. #248 (r3) covers the § 21(1) business plan: link it, no overlap.
- **194 Change employer on a Blue Card**: § 18g and the notification rule in the first 12 months, what the authority can do, salary threshold with the new job, job loss (§ 18(5) change), notice periods, effect on settlement permit. Link 142, 144, 16.
- **145 Job seeker visa**: the old § 20 job-seeker visa from abroad was replaced by the Chancenkarte (June 2024). Rework: "Germany job seeker visa 2027" → what replaced it, who can still get a job-search permit inside Germany (§ 20: graduates 18 months, after Ausbildung 12 months, etc.: verify), comparison table. Link 198, 144, 63.
- **209 Am I eligible to move to Germany?**: decision page over all routes (skilled work, Blue Card, Chancenkarte, Ausbildung, study, family, self-employed, EU family, asylum is not a work route); table "your situation → route → main condition → next page"; remove (2026). Link /tools/eligibility-checker only if it is in UPGRADE-BRIEF's allowed tools.
- **153 German visa from India: VFS** (keep "German Visa from India" + VFS appointment): the new order portal → pre-check → appointment, what VFS still does, consular districts, fees in INR, biometrics, passport return, waiting time. Must agree with `r3/169`. Link 427, 169, 205.
- **155 EU Blue Card for Indian IT professionals**: IT without degree (§ 18g(2)), degree check in anabin/ZAB €208, salary 2026/27, portal procedure, family without A1, 21/27 months to settlement. Link 142, 144, 154, 16.
- **186 Blocked account for Indian students**: only the MONEY topic: amount, providers accepted, opening steps from India, transfer (LRS, TCS: verify current rate and threshold at an official/major-bank source or hedge), alternatives (loan? scholarship, Verpflichtungserklärung), getting money back after refusal. **205 Student visa from India**: only the VISA procedure (APS India, portal, documents, waiting time). They link to each other; no repeated sections.
- **302 Blocked account from Pakistan** (MONEY only: State Bank of Pakistan rules, providers) and **218 Student visa from Pakistan** (VISA only: Islamabad/Karachi districts, portal, no APS, IBCC/HEC, waiting time). Link each other, 183, 428.
- **182 Degree attestation in Pakistan**: HEC E-Attestation, IBCC, MOFA: what a German authority really asks for, no embassy legalisation / apostille myth, verification by the mission. Must agree with `r3/183`.
- **216 Egypt, 217 Turkey, 221 Morocco, 228 China, 237 Vietnam** (keep "Student Visa from X"; drop "Interview Guide" unless the mission describes an interview): mission + external provider, portal or not, blocked account in local currency, documents and translation rules, APS where required (China, Vietnam), school certificate access (Studienkolleg), waiting time, fee. #217: keep Turkey facts from iDATA/mission page. #221: must agree with `r3/11` and live #431 (Rabat waiting times). Link 235, 388, 418, 55.

## Rules
- Title: keep the current main keyword, add 2027 where it helps, ≤65 chars. Summary ≤155 chars with a concrete figure.
- Known errors in old texts of this age: 120-day student work rule, 12-month (instead of 18-month) job-search permit, 8-year naturalisation, 3-year fast track, remonstration, apostille for countries whose apostille Germany refuses, €934/€861/€1,027 funds, €49/€58 Deutschlandticket, "native speaker" English point, links to /cv-builder or other pages not in the allowed list.
- Never write facts about law, fees or deadlines from memory: verify on gesetze-im-internet.de, BMI, BAMF, make-it-in-germany.com, DAAD, uni-assist, Studierendenwerke, mission pages. If a plain fetch is blocked, use the built-in browser tools (mcp__Claude_Browser__*: open your OWN tab with tabs_create and pass its tabId on every call; other writers share the browser). Never solve a CAPTCHA or fake a user agent. If a page cannot be read: hedge or leave out.
- Links: only ids in `scripts/out/map/link-targets.tsv` and the tools listed in UPGRADE-BRIEF.
- External URLs: prefer `scripts/content/official-sources.json`; a new official URL only if you loaded it and it says what you cite. List every new URL in the final report.
- Last line: `*Reviewed December 2026 by Ayoub Semmar, GoGermany. …*`
- Scratch: only your own private folder given in your task. Never call a paid API, never touch the database or git, never edit other files.

## Final report (short)
Per id: title, summary length, word count, new external URLs, facts hedged/dropped, wrong claims found in the OLD article.

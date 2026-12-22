# GoGermany Content Plan v2 — 500–600 SEO + GEO articles

_Written 2026-12-22. Supersedes the execution approach in `ARTICLES-300-PLAN.md` (its topic research still stands)._

> **The full article-by-article map (19 clusters, 241 new articles, consolidations, Semrush evidence) is in [`CONTENT-MAP-600.md`](CONTENT-MAP-600.md).** Section 4 below is the earlier summary; the map supersedes its counts.

**Goal:** ~500–600 articles that rank in Google **and** get cited by AI answer engines (ChatGPT, Google AI Overviews, Perplexity) — "GEO" (generative engine optimization). Quality is the constraint, not count: a templated page that Google won't index or AI won't cite doesn't count toward the 600.

---

## 1. Where we actually are (DB census + GSC, 2026-12-22)

| Signal | Value | Read |
|---|---|---|
| Articles | **381** (max id 387) | Created Apr–Aug 2026; **nothing since Sep** (daily runner paused by request, `d3c2d9c`) |
| Length | almost all 1,000–2,000 words | Length is not the problem |
| **External citations** | **329 / 381 cite zero sources** | Biggest GEO gap — AI engines and E-E-A-T reward sourced claims |
| In-body internal links | 251 / 381 have none | Only the auto "Related" block links out |
| Data tables | 118 / 381 | AI answers lift tables and numbers |
| Upgraded (Quick answer / Key facts / FAQ / 2027 titles) | 86 | Live since the 2026-12-22 deploy |
| GSC (3 months) | 678k impressions · 9.7k clicks · **CTR 1.43%** | |
| **Striking distance** (avg pos 4–15, ≥300 impr) | **191 articles** | Most of the upside lives here |
| Country matrix — "Student visa from X" | 53 pages, **only 11 get any impressions** | Templated near-duplicates — the pattern Google's scaled-content policy targets |
| Country matrix — "Chancenkarte from X" | 43 pages, 22 with impressions, **pos ~6–7** | This template works — deepen it |
| "Crawled – not indexed" | 2,927 URLs | ~80% are `/_next/static` JS/CSS (harmless). Real pages there are mostly **translated copies in low-demand locales** (pt, hi, ur, es…) |
| AI crawlers | Allowed (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) | Good. No `llms.txt` yet |

### Demand map (GSC top-1,000 queries, grouped)

| Family | Impr | Avg pos | Status |
|---|---|---|---|
| Salary by profession | 11.1k | 8.0 | Strong — Cluster 1 done; expand professions |
| Ausbildung | 8.2k | 11.1 | Strong — Cluster 2 done; expand professions |
| Insurance | 4.7k | **29.2** | Weak despite upgrade → authority/evidence problem |
| German language (incl. unmapped: *modal particle, genitiv, mein dein sein, orthography, sich*) | ~5k+ | 4–12 | Ranks well, low CTR → grammar pages + FAQ (Cluster 4) |
| Job applications (*anschreiben* 798 @7.8, *lebenslauf* @5) | ~1.3k | 5–8 | **No dedicated cluster yet** |
| Visa / residence | 2.4k | **26.3** | Weak |
| Diaspora money (*geld nach marokko senden*, *app geld nach pakistan*) | ~0.8k | 16–26 | **Commercial intent, under-served** |
| Religion / community | 1.6k | 9.9 | 5 articles carry 17.7k impressions — under-served |
| eSIM / mobile | 1.6k | **32.7** | Weak |
| Blocked account (Sperrkonto) | 0.9k | **28.3** | 0 clicks — high commercial intent, weak |
| Life admin (*notaufnahme, girocard, wohnheim, dm, mobile plans*) | ~1.2k | 7–8 | No cluster yet |

---

## 2. Strategy decisions (and why)

1. **Don't regenerate the 86 upgraded articles.** Their titles went live 2026-12-22; rewriting titles again within days resets Google's CTR evaluation for little gain. Instead, layer the GEO v2 elements the first pass never added (sources, tables, links).
2. **Evidence beats formatting.** The first pass fixed packaging (titles, answer blocks, FAQ). The weak clusters (insurance pos 29, visa 26, Sperrkonto 28, eSIM 33) won't move on packaging — they need to become the most *verifiable* answer: official sources, current figures, comparison tables.
3. **No new templated matrices.** Scale through demand-backed topics, not country × template grids. Consolidate the dead student-visa matrix.
4. **Locales follow demand.** New articles go to the core 6 (ar, fr, en, de, es, tr) + audience language — not all 15 by default. Low-demand translations mostly don't get indexed and cost the same to make.
5. **Pace the additions** (~4–6 new/day over ~6–8 weeks) rather than a dump, and watch indexation as they land.

---

## 3. The GEO v2 article standard

Every kept or new article must have:

1. **Answer-first block** — 40–60-word direct answer + "Key facts (2027)" bullets *(done on 86)*.
2. **3–6 inline citations to primary/official sources**, from a **verified URL whitelist** (HTTP-checked — no invented links): BAMF, Auswärtiges Amt / German missions, Make-it-in-Germany, Bundesagentur für Arbeit (incl. Entgeltatlas for salaries), gesetze-im-internet.de (§ citations), anabin/KMK, GKV-Spitzenverband, Destatis, IHK/HWK, Deutsche Rentenversicherung, BZSt.
3. **At least one data table** — fees, salaries, timelines, or a comparison.
4. **Question-shaped H2s** that mirror how people and AI engines decompose the query.
5. **3–6 in-body contextual internal links** — cluster siblings, the cluster pillar, and the matching `/tools/*` calculator.
6. **German terms defined on first use** (e.g. *Sperrkonto (blocked account)*) — entity clarity.
7. **A worked example with real numbers** (e.g. net pay for a given gross, a 12-month Sperrkonto total).
8. **6–8 FAQs** *(done on 86)* · **visible "Reviewed <month> 2026/27 by Ayoub Semmar"** + accurate `dateModified`.
9. No figure without a year and a source; flag anything recalculated annually.

---

## 4. Target corpus shape (~525–560 quality articles)

| Bucket | Count | Action |
|---|---|---|
| Existing articles with demand / unique value | ~285 | GEO v2 upgrade, striking-distance first |
| Chancenkarte-from-X | 43 | Keep; deepen with genuinely country-specific facts (mission/VFS, appointment waits, recognition specifics, local payment/Sperrkonto options) |
| Student-visa-from-X | 53 | Keep the ~11 with demand + countries with genuinely different rules (APS countries: India, China, Vietnam; distinct missions: Pakistan, Nigeria, Morocco, Egypt, Turkey…). **Merge/noindex the rest (~35–40)** into one strong "Student visa requirements by country" hub |
| **New, demand-backed** | **~220–260** | By cluster below, deduped against the DB and drawn from `scripts/out/article-plan.json` where it matches demand |

### New-article clusters (in priority order)

| # | Cluster | New | Evidence |
|---|---|---|---|
| A | Professions — salary + Ausbildung pages for professions with demand but no page (incl. tailor, mason, retail, bus/truck driver, chef, hotel, warehouse, Elektroniker variants, Pflegefachmann…) | 40–50 | Strongest family (19k impr, pos 8–11) |
| B | Job applications — Anschreiben, Lebenslauf, Bewerbung, Arbeitszeugnis, interviews, salary negotiation, recognition of experience | 12–15 | *anschreiben* 798 impr @7.8, *lebenslauf* @5, no cluster |
| C | Money — diaspora transfers per corridor (Morocco, Pakistan, India, Turkey, Egypt, Nigeria…) with real provider/fee comparison; Girocard, banks, Steuererklärung, Steuer-ID | 20–25 | Commercial intent, pos 16–26 |
| D | Life admin — Anmeldung, Notaufnahme/116117, Rundfunkbeitrag, Schufa, Deutschlandticket, Kita, Kindergeld, Elterngeld, Minijob, Werkstudent, Wohnheim/housing search, dm & everyday shopping | 40–50 | *notaufnahme, wohnheim, girocard, dm* rank 7–8 with no cluster |
| E | Insurance & finance depth | 10–15 | Mostly *strengthen* existing; pos 29 |
| F | German language (practical) — exams by level (Goethe/telc/TestDaF/ÖSD), learning paths, "how long to reach B1", everyday vocabulary — no overlap with grammar pages | 20–30 | ~5k impr; links into `/learn-german` |
| G | Community & religion — mosques, halal food, Ramadan and Eid in Germany, community organisations, by city | 8–10 | 5 articles carry 17.7k impr |
| H | Cities — only the top-demand cities, not a 40×6 matrix | 15–20 | |

**Cluster 4 (grammar pages, ~94 topics)** is separate from the article count: Plan A (FAQ scaffolding, FAQPage JSON-LD, 15-locale heading) is built and uncommitted; Plan B = generate the grammar FAQ content.

---

## 5. Sequencing

| Wave | Work | Why first |
|---|---|---|
| 0 | ✅ Fix #185 English-body regression; harden the apply script for base-English country articles | Live bug |
| 1 | Build + HTTP-verify the official-source whitelist; GEO v2 on the top ~120 striking-distance articles (highest impressions first) | Highest ROI: already ranking pos 4–15 |
| 2 | Consolidate the student-visa matrix (merge/noindex ~35–40) + build the by-country hub | Removes dead weight before adding |
| 3 | New clusters A → B → C (professions, applications, money) | Highest demand + commercial intent |
| 4 | GEO v2 on the remaining kept articles; grammar FAQ (Cluster 4 Plan B) | |
| 5 | New clusters D → F → G → H | |
| — | Cheap extras: `llms.txt`; fix category hygiene (`شرائح الاتصال` → `simcards`; `studium`/`housing` singletons) | |

---

## 6. Decisions needed from the owner

1. **How to produce ~230 new articles** (the heavy part — roughly 230 × ~7 locales ≈ 1,600 texts):
   - **Subagents** (current method, no API spend) — slow: ~15–20 full articles per session.
   - **Re-enable the daily runner** with a GEO v2 prompt + verified-source whitelist — about $0.25–0.40/article (≈ $60–100 total), runs unattended. Needs explicit approval to spend the project API key and to un-pause.
   - **Hybrid** — subagents write the English source; the runner translates.
2. **Approve consolidating ~35–40 dead student-visa pages** (merge + noindex; reversible).

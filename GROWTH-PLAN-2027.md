# GoGermany — Indexation, Ranking, Monetization & Content Plan
_Prepared 2026-12-20. Data: Google Search Console (last 3 months), Semrush (DE/RU/TR databases), live sitemap, affiliate market research._

---

## 0. TL;DR — the one thing that matters most

You have **1,086,215 impressions but only 13,380 clicks in 3 months — a 1.2% CTR at average position 8.**
At position 8 a healthy CTR is 3–5%. **You are leaving ~2–4× your current traffic on the table purely on click-through**, before you rank a single position higher. The single highest-ROI project is **titles/meta on your top pages** — not writing 500 new articles.

The second, slower truth: **your domain authority is the ceiling** (Semrush Authority Score 9, only 60 referring domains). Title fixes convert the impressions you already have; **backlinks are what will push the page-2 giants — like "ausbildung" at position 16.8 — onto page 1.** Do both in parallel.

Monetization: for a high-intent "I'm moving to Germany and about to spend money" audience, **in-context affiliate links will almost certainly out-earn AdSense**. Lead with Wise, Expatrio/Fintiba, Airalo, italki, RushTranslate.

---

## 1. Where you stand (hard numbers)

### Traffic (GSC, last 3 months)
| Metric | Value |
|---|---|
| Clicks | **13,380** |
| Impressions | **1,086,215** |
| Avg CTR | **1.2%** ⚠️ (should be 3–5% at pos 8) |
| Avg position | **8.0** |

### Page inventory (live sitemap)
**6,091 URLs** across **15 locales** (ar, de, en, es, fa, fr, hi, id, pt, ru, sq, tr, uk, ur, zh):
| Section | URLs |
|---|---|
| articles | 3,409 |
| learn-german (lessons + grammar SEO pages) | 1,515 |
| tools (incl. document-checklist country/visa combos) | 897 |
| visa guides | 45 |
| static pages (about, jobs, housing, banking, universities, cv-builder, etc.) | ~255 |

### Indexation (GSC Pages report)
- **~6.1k URLs in sitemap**, roughly **~7k indexed / ~13k "not indexed"** discovered.
- The "not indexed" number is large but **mostly expected**: with 15 locales Google deliberately folds alternate-language duplicates under canonicals ("Alternative page with proper canonical", "Duplicate without user-selected canonical"). **This is not automatically a problem** — but it must be verified (see §2).

### Semrush footprint (live, DE database)
| Metric | Value | Read |
|---|---|---|
| Organic keywords (DE) | **711 (+52%)** | Growing fast |
| Organic keywords (RU / TR) | 236 / 232 | Multilingual traction confirmed |
| Est. organic traffic | **313/mo (+59%)** | Semrush sees only tracked kw; GSC shows real ~4,460/mo |
| **Authority Score** | **9 / 100 (low)** | 🔴 the structural ceiling |
| **Referring domains** | **60** | 🔴 very low |
| **Backlinks** | **66** | 🔴 very low |
| AI Search mentions | 14 (ChatGPT/Gemini/AI Overviews) | Cited alongside goethe.de — good early signal |

**The single biggest structural constraint is authority: AS 9, only 60 referring domains, 66 backlinks.** This is *why* "ausbildung" sits at position 16.8 despite good content — Google won't push a low-authority domain onto page 1 for competitive head terms on titles alone. Keyword counts and traffic are both up ~50%+ YoY, so the trajectory is right; the ceiling is links.

The multilingual strategy is **working** — real ranking footprints in German, Russian and Turkish, plus (from GSC) Arabic, Albanian, Indonesian, Urdu, Chinese, French and Persian query traction.

---

## 2. Indexation — what's indexed, what's not (verified live in GSC, 14/12/2026)

**Indexed: 6.97k · Not indexed: 12.9k (11 reasons). Verdict: structurally healthy; one real actionable bucket + some cleanup.**

### The actual "not indexed" breakdown (read straight from GSC)
| Reason | Count | What it really means |
|---|---|---|
| **Excluded by `noindex` tag** | **6,413** | ✅ **Deliberate & correct.** Confirmed in code: `lib/seo/buildLocaleMetadata.ts` sets `robots: { index: false, follow: true }` for any locale outside a page's `indexLocales` list (untranslated/English-seeded locale copies), canonical → the primary locale. This is your locale policy working, not a bug. |
| **Crawled – currently not indexed** | **2,927** | 🔴 **The one bucket to act on.** Google crawled these and judged them not worth indexing — thin / near-duplicate / low-value pages. |
| **Page with redirect** | 2,370 | ✅ Normal (bare-domain→www, path→/locale, trailing-slash). |
| **Not found (404)** | **425** | 🔴 Worth investigating — internal links or old URLs pointing at dead pages. |
| **Alternative page w/ proper canonical** | 371 | ✅ Healthy hreflang folding. |
| **Discovered – not indexed** | 215 | ⚠️ Crawl-budget queue — small, fine for now. |
| **Blocked by robots.txt** | 111 | ✅ Intentional (login/dashboard/studybuddy). |
| **Indexed despite robots block** | 15 | ⚠️ Minor — add `noindex` or unblock; robots-block alone doesn't deindex. |
| Soft 404 / 5xx | 7 / 2 | Negligible. |

### Corrected interpretation
My first-pass guess ("mostly alternate-locale canonicals") was **wrong on the mechanism** — that bucket is only 371. The real picture: **half the "not indexed" (6,413) is your intentional noindex locale policy** (healthy), **2,370 are normal redirects**, and the genuinely actionable piece is **2,927 "Crawled – currently not indexed"** (thin/duplicate) plus **425 404s**.

### Actions
- [ ] **Two sitemaps are registered** in GSC: `gogermany.ma/sitemap.xml` **and** `www.gogermany.ma/sitemap.xml`. Since www is canonical, **remove/!redirect the non-www sitemap** so Google isn't fed the wrong-host variant.
- [ ] **Attack the 2,927 "Crawled – not indexed":** export the list, find the pattern (likely specific thin article/locale pages or near-duplicate tool-SEO combos like document-checklist country×visa). Either (a) enrich them so they deserve indexing, or (b) `noindex` the genuinely thin ones so they stop dragging site-quality signals and crawl budget.
- [ ] **Fix the 425 404s:** export, find what links to them, redirect or repair.
- [ ] **Real `lastmod`** in the sitemap (many say `2026-11-01`) — accurate dates improve recrawl priority.
- [ ] Keep the canonical-host + noindex-locale discipline — both are correct; don't regress.

---

## 3. Ranking — the opportunities (from your real GSC queries)

### 🎯 The page-2 giants (huge impressions, stuck below the fold, ~1% CTR)
These already rank — they just need a push to page 1 **and** a better title/snippet. _Impressions below are ≈ clicks ÷ CTR._

| Query | Pos | CTR | ~Impressions | Why it matters |
|---|---|---|---|---|
| **ausbildung** | 16.8 | 0.5% | **~191,000** | Flagship head term, stuck on page 2. Getting to page 1 is worth thousands of clicks/month alone |
| **go german** | 6.8 | 0.3% | ~206,000 | Brand-adjacent, enormous impressions, terrible CTR → title/relevance mismatch |
| **anschreiben** | 7.8 | 1.0% | ~80,000 | German cover letter — ties directly to your anschreiben-generator tool |
| **mein dein sein** | 7.0 | 0.5% | ~78,000 | Grammar (possessives) — a learn-german/grammar page |
| **modalverben** | 12.7 | 0.7% | ~64,000 | Grammar, page 2 |
| **اوسبيلدونغ** (ausbildung AR) | 8.4 | 1.0% | ~50,000 | Arabic head term |
| **duales studium** | 7.6 | 0.8% | ~46,000 | Dual study |
| **lebenslauf** | 4.9 | 1.2% | ~27,000 | CV — ties to cv-builder tool |
| **fachinformatiker** | 6.1 | 1.7% | ~24,000 | IT profession |

**Insight:** your CTR is 3–10× below normal for these positions. That is almost never "position" — it's **titles, meta descriptions, and locale/intent mismatch** in the SERP. Fix this first.

### Clusters that are clearly working (double down)
1. **Salary / net-pay** — `حساب الراتب في المانيا` (pos 6.2), Turkish `almanya … maaşları` for makine mühendisi, eczacı, mimar, mobilya ustası, mühendis, sosyal hizmet uzmanı, diş hekimi asistanı. Feeds your **brutto-netto & ausbildung-salary tools**. Big, high-intent, and money-adjacent.
2. **Profession jobs in Germany** — butcher (`جزار` / `kasap`), bus driver (`shofer autobusi` / `пуне шофер`), train driver (`машинист`), architect (`mimar`), dental assistant, pharmacist, caregiver, baker, social worker.
3. **Recognition / Anerkennung** — `anabin`, `anabin.kmk`, `anabin数据库`, `zeugnisbewertung`. You own real positions here.
4. **German grammar (A1/A2)** — modalverben, nominalisierung, akkusativ a1, trennbare verben a1, sich vorstellen a1, mein dein sein. Your grammar SEO pages rank but under-convert.
5. **Visa** — family reunion (`فيزا لم الشمل`), Chancenkarte points (`حساب نقاط بطاقة الفرص`, pos 2.5), Fiktionsbescheinigung travel.
6. **Brand** — go germany / gogermany / go to germany convert at 4–6%. Brand is established.

### Languages with proven traction (your multilingual bet is paying off)
Arabic, German, Turkish, Albanian, Russian, Indonesian, Urdu, Chinese, French — all returning impressions. **Arabic + Turkish + German are your biggest veins.**

---

## 4. The complete improvement guide (prioritized)

### P0 — CTR overhaul (biggest lever, lowest effort)
The 1.2% CTR on 1.09M impressions is the story. Target 3%+ ⇒ ~33k clicks with zero ranking gains.
- [ ] **Rewrite titles & meta for the top ~100 pages by impressions**, in the page's own language. Put the exact query + a number/year + a benefit. e.g. for "ausbildung": _"Ausbildung in Deutschland 2027: Die 24 bestbezahlten Berufe + Gehalt"_.
- [ ] Add the **year (2027)** and concrete figures to titles — you already did this for tools; do it for articles.
- [ ] Ensure the **right-locale page** is the one ranking for a given language query (German query → `/de/…`). Audit a sample in GSC by filtering query + checking the ranking page's locale.
- [ ] Add **FAQ / HowTo / Breadcrumb structured data** to article + tool pages to win SERP real estate (you already emit breadcrumbs per GSC).

### P0.5 — Authority / backlinks (the structural ceiling — slow but decisive)
Semrush: **Authority Score 9, 60 referring domains, 66 backlinks.** This is why page-2 giants stay on page 2. Titles lift CTR; **links lift rankings.** Without this, P1 has a low ceiling.
- [ ] **Digital-PR the data tools.** Your calculators (brutto-netto, Chancenkarte, Sperrkonto, ausbildung-salary) are linkable assets — pitch them to Moroccan/MENA student forums, diaspora Facebook groups, university int'l offices, expat subreddits, and journalists covering migration. "Free Germany salary/visa-points calculator" earns links.
- [ ] **Get listed** in migration/study-abroad directories, Moroccan education portals, and "useful links" pages of universities and Goethe-Institut-adjacent sites.
- [ ] **Guest posts / partnerships** with language schools and relocation services (same ones you'll affiliate with) — natural 2-way links.
- [ ] Target **referring domains 60 → 150+** over 6–12 months. Quality over quantity; one university or news link beats 50 directory links.

### P1 — Push the page-2 giants to page 1
- [ ] For **ausbildung, modalverben, duales studium** (pos 12–17): expand depth, add internal links **from** high-authority pages, refresh content date, add a clear table of contents + schema.
- [ ] Build **internal-linking hubs** (see P4) so link equity concentrates on these head terms.
- [ ] Ceiling note: expect real movement here only as P0.5 raises authority.

### P2 — Indexation hygiene (§2)
- [ ] Audit reason breakdown; trim untranslated locales from sitemap; real `lastmod`.

### P3 — Topic-cluster build-out (see §6 for the article list)
- [ ] Salary-by-profession, profession-jobs, recognition, grammar — these already rank; completeness wins the cluster.

### P4 — Internal linking & hub pages
- [ ] One **hub page per cluster** per language (e.g. "All Ausbildung professions & salaries"), linking to every profession article + the salary tool. Hubs lift the whole cluster and the head term.

### P5 — Technical
- [ ] Core Web Vitals pass (GSC → CWV). Lesson/tool pages are JS-heavy; check LCP/CLS on mobile.
- [ ] Confirm the caching/CDN fix (your recent not-found/dynamic fix) is holding — fast TTFB helps crawl budget and rankings.

---

## 5. Monetization — affiliates matched to your real traffic

**Strategic call: in-context affiliate links > AdSense for this audience.** You have a high-intent, about-to-spend audience and an AdSense-approval headache. Curated, relevance-matched links placed inside the articles/tools that already get traffic will almost certainly out-earn display ads — and they sidestep AdSense entirely. Keep AdSense as a passive floor if/when approved; make affiliates the real engine.

### Map affiliates to the clusters that actually get clicks
| Your traffic cluster | Best affiliate(s) | Placement |
|---|---|---|
| **Salary / net-pay tools & articles** (huge) | **Wise** (money transfer + multi-currency account), N26 | "Getting paid in Germany / sending money home" box in brutto-netto, ausbildung-salary, every salary article |
| **Sperrkonto / visa / studium** | **Expatrio** (~€40–50/bundle, published rates), **Fintiba** (pays non-EU via TransferMate) | Sperrkonto calculator, visa guides, document checklist |
| **Arrival / banking / simcards** | **Airalo** (eSIM, 10%+, easy approval), Wise account | Arrival checklist, simcards page, "first week" articles |
| **Learn German (grammar pages get real impressions)** | **italki** ($10+/student, easy), Lingoda/Babbel | Grammar pages, learn-german hub, A1/A2 lessons |
| **Recognition / Anerkennung / translation** | **RushTranslate** (clean 20%/sale) | anabin, zeugnisbewertung, Anerkennung articles |
| **Insurance (visa needs proof)** | **Feather**, Expatrio insurance leg | Health-insurance tool, visa guides |
| **Flights / arrival travel** | **WayAway / Kiwi** via one Travelpayouts account (also covers Airalo) | Relocation timeline, "booking your move" |

### Ranked shortlist (apply in this order)
1. **Wise** (Partnerize) — perfect fit, global/Morocco-friendly, pays on any cross-currency transfer. #1.
2. **Expatrio** (in-house) — only Sperrkonto+insurance program with published economics (~€40–50/bundle).
3. **Airalo** (Impact) — easiest approval, universal arrival need, pays globally.
4. **Fintiba** (in-house) — top Sperrkonto brand, pays non-EU via TransferMate.
5. **italki** — slots into your learn-german section, easy global payouts.
6. **RushTranslate** — clean 20%/sale, fits Anerkennung "certified translation" content.
7. **Remitly** (FlexOffers) — second remittance brand for MENA, diversifies beyond Wise.
8. **WayAway/Kiwi** (Travelpayouts) — one signup covers flights + reuse for Airalo.

### Don't waste time on
Amazon Associates (Morocco eligibility unclear), official Anerkennung bodies (government, no payouts), TapTapSend / bunq / Vivid / Coracle / Tomedes / HousingAnywhere content-affiliate (no credible public programs found — reach ottonova/DR-WALTER **through Expatrio** instead).

> ⚠️ Operator note: most per-conversion euro figures live behind each program's dashboard/contract — treat the numbers above as indicative until you see the signed rate card. Confirm each program pays to a Morocco-friendly method (PayPal/Payoneer/TransferMate good; SEPA-only is awkward).

---

## 6. Articles to write (prioritized, grounded in your real impressions)

Selection logic: queries where you **already get impressions but lack a strong/dedicated page**, inside clusters that already rank, aligned to an affiliate. Language = where the demand showed up.

### Cluster A — Salary by profession (your strongest money-adjacent vein)
Target the Turkish/Arabic `maaş/راتب/salaire` demand; each links to brutto-netto + ausbildung-salary tools + Wise.
1. **Engineer salary in Germany** (`almanya mühendis/makine mühendisi maaşları`) — TR + AR + FR. _(pos 14–21 now — big headroom)_
2. **Pharmacist salary in Germany** (`almanya eczacı maaşı`, `راتب الصيدلي في المانيا`) — TR + AR.
3. **Architect salary & jobs** (`almanya mimar maaşları / iş ilanları`) — TR.
4. **Dental assistant salary & jobs** (`diş hekimi asistanı`, `ассистент стоматолога`) — TR + RU.
5. **Social worker salary** (`sosyal hizmet uzmanı maaşları`) — TR.
6. **Carpenter/furniture-maker salary** (`mobilya ustası maaşları`) — TR.
7. **Caregiver salary per month** (`caregiver salary in germany per month`) — EN + AR.
8. **Net salary explained** (`حساب الراتب الصافي في المانيا`) — AR, link brutto-netto.

### Cluster B — Profession jobs & Ausbildung (butcher, drivers…)
Each links to ausbildung-jobs + Chancenkarte calculator + Wise.
9. **Butcher jobs/visa in Germany 2027** (`جزار`, `kasap is ilanları`, `تأشيرة جزار`) — AR + TR. _High CTR already — expand._
10. **Bus driver jobs in Germany/Europe 2027** (`shofer autobusi ne gjermani`, `пуне шофер`, `سائق حافلة في أوروبا`) — SQ + AR + RU.
11. **Train driver (machinist) in Germany** (`работа машинистом в германии`, `зарплата машиниста`) — RU.
12. **Truck driver in Germany** (`سائق شاحنة في ألمانيا`) — AR.
13. **Baker in Germany** (`baker in germany`) — EN.
14. **Fachinformatiker / IT Ausbildung** (`fachinformatiker`, `ausbildung informatique en allemagne`) — DE + FR.
15. **Elektroniker Ausbildung** (`elektroniker`) — DE.
16. **Top / best-paid Ausbildung 2027** (`top 10 ausbildung in germany`, `ausbildung les mieux payés`, `most demanding ausbildung`) — EN + FR. _Refresh to 2027._
17. **Ausbildung job sites / where to find** (`مواقع أوسبيلدونغ`, `lowongan ausbildung jerman`, `ausbildung iş ilanları`) — AR + ID + TR.

### Cluster C — Recognition / Anerkennung (you own "anabin")
Link to anerkennung-wizard + RushTranslate.
18. **What is anabin & how to use it (step-by-step)** (`anabin`, `anabin.kmk`, `anabin数据库`) — DE + EN + ZH + AR.
19. **Zeugnisbewertung explained** (`zeugnisbewertung`) — DE + AR.
20. **Certified translation of documents for Germany** (`beglaubigte Übersetzung`) — AR + FR — _prime RushTranslate placement._

### Cluster D — German grammar (pages rank, under-convert — add + optimize)
Link to learn-german PWA + italki.
21. Optimize existing + add: **modalverben, nominalisierung, akkusativ A1, trennbare verben A1, sich vorstellen A1, mein/dein/sein (possessives)** — DE-explained, multilingual intros. These already pull 60–80k impressions combined; **title/snippet fixes** matter more than new pages here.

### Cluster E — Visa & money
Link to Chancenkarte calc, Sperrkonto calc, Expatrio/Fintiba, Feather.
22. **Chancenkarte points — full guide + calculator** (`حساب نقاط بطاقة الفرص` pos 2.5, `فيزا النقاط المانيا`) — AR. _Nearly top-ranked; make it the definitive page._
23. **Family reunion visa (Morocco/Tunisia → Germany)** (`فيزا لم الشمل ألمانيا تونس`) — AR.
24. **Fiktionsbescheinigung: can you travel with it?** (`fiktionsbescheinigung ile seyahat`) — TR + AR.
25. **German health insurance cost** (`assurance maladie allemagne prix`, `mawista sigorta`) — FR + TR — _Feather/Expatrio placement._

### Cluster F — Diaspora / top-of-funnel (cheap wins)
26. **How many Moroccans live in Germany?** (`how many moroccans live in germany`) — EN + AR + FR. Linkbait, feeds brand.
27. **Germany for Moroccans: the complete 2027 guide** — AR + FR, internal-linking hub.

### Build these as **hub pages** too
- "All Ausbildung professions + salaries" (AR, TR, DE) → links Cluster A+B.
- "German grammar A1→B1 index" → links Cluster D.
- "Recognition & documents hub" → links Cluster C + translation affiliate.

---

## 7. Suggested 30-day sequence
1. **Week 1:** CTR project — rewrite titles/meta for top 100 pages by impressions (start with ausbildung, anschreiben, go german, modalverben, duales studium, lebenslauf). Add 2027 + numbers.
2. **Week 1–2:** Apply affiliates to existing high-traffic pages (Wise in salary/tools, Expatrio/Fintiba in Sperrkonto/visa, Airalo in arrival, italki in grammar).
3. **Week 2:** Indexation cleanup — remove the non-www sitemap from GSC; export & triage the 2,927 "Crawled – not indexed" and the 425 404s; real `lastmod`.
4. **Week 2 → ongoing:** **Backlink/digital-PR push (P0.5)** — pitch the calculators as linkable assets to diaspora groups, university int'l offices, directories. This is the slow lever; start now.
5. **Week 3–4:** Build 2–3 cluster hubs + write Cluster A (salary-by-profession) in AR/TR/FR.
6. **Ongoing:** feed the article list in §6, cluster by cluster, each with its affiliate baked in.

---

### Data caveats
- Impressions per query are **estimates** (clicks ÷ CTR) from GSC's rounded CTR — directionally right, not exact.
- **Semrush:** the Domain Overview extracted cleanly (authority, backlinks, keyword counts, traffic, AI mentions — all live). The **organic-positions data-grid froze the automated browser**, so per-keyword volume/KD/URL tables weren't pulled — but GSC already gives the authoritative keyword picture used in §3.
- **Indexation:** reason-level counts in §2 were read **live from GSC** (14/12/2026) via direct DOM extraction, and the noindex cause was confirmed in `lib/seo/buildLocaleMetadata.ts`. These are real, not estimates.

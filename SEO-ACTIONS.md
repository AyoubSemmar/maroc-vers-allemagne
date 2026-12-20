# GoGermany — SEO action tracker
_Companion to GROWTH-PLAN-2027.md. Updated 2026-12-20. Nothing here is deployed yet._

---

## ✅ WS1 — SEO titles done in code (staged, not deployed)
SEO `<title>`/meta only — verified these keys do **not** feed the visible hero (hubs use `heroPre/heroHighlight/subNew`). Fully reversible.

| Page | Key | Before → After (de example) |
|---|---|---|
| Ausbildung hub | `landing.pathHub.ausbildung.title/.sub` | "Alles für deine Ausbildung in Deutschland" → **"Ausbildung in Deutschland 2027: Stellen, Gehalt & Bewerbung \| GoGermany"** |
| Studium hub | `landing.pathHub.studium.title/.sub` | "Alles fürs Studium in Deutschland" → **"Studium in Deutschland 2027: Unis, Zulassung & Visum \| GoGermany"** |

Both updated in **de, ar, fr, en, tr** (your highest-traction languages). All 15 locale JSON validated.

**Deliberately left as-is** (already strong, descriptive, benefit-led, and not high-impression queries): jobs, banking, universities, housing. **Grammar `[slug]` template** (`Modalverben — German A1 grammar | GoGermany`) is already fine — its low CTR is position/authority-driven, not title-driven, so it's a WS-backlink problem, not a title one.

**Next title candidates** (pending your OK on voice + which other languages to cover): extend ausbildung/studium to es/pt/ru; review the anschreiben & lebenslauf ranking pages once we confirm in GSC whether the gated tool or an article is ranking.

---

## WS2 — Indexation cleanup (needs 3 actions from you in GSC)

Code side is clean: sitemap is www-only (`app/sitemap.ts`), the untranslated-locale noindex is deliberate (`lib/seo/buildLocaleMetadata.ts`), and the document-checklist combos are selectively indexed (only visa-required combos in the sitemap, the rest noindex). So the fixes are in GSC + finding the thin-article pattern.

### Action 1 — Remove the stale non-www sitemap (2 min)
GSC → **Indexation → Sitemaps**. You have both `gogermany.ma/sitemap.xml` and `www.gogermany.ma/sitemap.xml`. Delete the **non-www** one (the bare domain 301s to www, so it only confuses Google). Keep `www.gogermany.ma/sitemap.xml`.

### Action 2 — Export the two actionable buckets (5 min) → hand to me
GSC → **Indexation → Pages**, then open each reason and click **Export** (CSV or Google Sheets):
1. **"Crawled – currently not indexed"** (2,927 URLs) — the thin/duplicate bucket.
2. **"Not found (404)"** (425 URLs) — broken URLs.

Drop the two files anywhere in the repo (or paste the lists). **Then I will:**
- Cluster the 2,927 by path pattern (which locales / sections / article slugs dominate) and recommend, per cluster: **enrich** (make them worth indexing) or **noindex** (stop them dragging crawl budget + site-quality signals).
- Trace the 425 404s to their source (internal links, old slugs, bad redirects) and fix in code — redirect or repair.

### Action 3 — `lastmod`: already fine, no change needed ✅
Checked `app/sitemap.ts`: articles already emit their real `date` as `lastModified`; static/tool/grammar pages use a pinned "yesterday" date **on purpose** (documented — avoids telling Google "updated today" on every fetch, which deprioritizes URLs). The `2026-11-01` you'd see in the live file is just a CDN-cached copy that regenerates. Nothing to fix here.

---

## WS3 — Backlink / digital-PR kit (the real ceiling-raiser)

**Why this matters most for ranking:** Semrush Authority Score **9/100**, only **60 referring domains**, 66 backlinks. That ceiling is why "ausbildung" sits at position 16.8 no matter how good the page is. Target: **60 → 150+ referring domains over 6–12 months.** Quality > quantity — one university or news link beats 50 directory links.

### Your unfair advantage: the calculators are linkable assets
People link to **free tools**, not to blog posts. Lead every pitch with a tool, not an article:
- **Chancenkarte points calculator** — the single most linkable (unique, high-interest, visa-decision).
- **Brutto-Netto / salary calculator**, **Sperrkonto calculator**, **Ausbildung salary explorer**, **Living-cost calculator**.

### Target list (ranked by ease × authority)
| Tier | Target type | Examples / where | The ask |
|---|---|---|---|
| 1 (easy) | **Diaspora & student Facebook groups / Telegram / Reddit** | "Marocains en Allemagne", "Ausbildung للمغاربة", r/germany, r/Ausbildung, country-expat groups | Share the Chancenkarte/salary calculator as a helpful free tool (not spammy — answer a real question with it) |
| 1 | **Study-abroad & migration directories** | make-it-in-germany-adjacent listings, study-in-Germany portals, Moroccan bac/orientation sites | Get the site + tools listed |
| 2 (medium) | **University international offices & student unions** (Morocco + Germany) | "useful links / resources for international applicants" pages | Offer the calculators + visa guides as a student resource to link |
| 2 | **Language schools & relocation services** (your future affiliates) | Lingoda/italki-adjacent blogs, relocation agencies | Guest post / mutual resource link — natural 2-way |
| 2 | **Goethe-Institut-adjacent & German-learning communities** | forums, Discords, blog roundups | Link the grammar hub + learn-german PWA |
| 3 (high value) | **Journalists / bloggers covering MENA→EU migration** | migration news, "how to move to Germany" explainer writers | Pitch the data: "free tool that calculates your Chancenkarte points / German net salary" |
| 3 | **HARO-style / data angle** | respond to journalist requests about migration, salaries, student costs | Provide a stat + link the calculator |

### Pitch templates (copy-paste)

**EN — resource/tool pitch (universities, directories, bloggers):**
> Subject: A free tool for your international-students resources page
> Hi [name], I run GoGermany, a free guide for people moving to Germany. We built a free [Chancenkarte points / German net-salary] calculator that your readers/applicants might find useful — no signup, works in [EN/FR/AR/DE]. If it's a fit for your resources page, here's the link: [URL]. Happy to add a link back to you as well. Thanks!

**FR — groupes & forums diaspora:**
> Bonjour ! Pour ceux qui préparent leur départ en Allemagne, on a mis en ligne un calculateur gratuit [des points de la Chancenkarte / du salaire net] — sans inscription, en français/arabe/allemand : [URL]. J'espère que ça aide 🙏

**AR — مجموعات ومنتديات:**
> مرحباً! لمن يحضّر للانتقال إلى ألمانيا، أنشأنا حاسبة مجانية [لنقاط بطاقة الفرص / للراتب الصافي] بدون تسجيل وبالعربية والفرنسية والألمانية: [الرابط]. أتمنى أن تكون مفيدة 🙏

### Tracking table (fill as you go)
| Date | Target | Type | Asset pitched | Status | Link live? |
|---|---|---|---|---|---|
| | | | | | |

### Rules
- Lead with the tool, add value first, ask for the link second. Never mass-spam — a few genuine, relevant placements beat 100 flagged ones.
- Keep links in-context and relevant (Google ignores/penalizes irrelevant link dumps).
- Re-use these same relationships for the **affiliate** partnerships (language schools, relocation services) — one conversation, two wins.

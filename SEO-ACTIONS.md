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

## WS2 — Indexation cleanup (done — exports pulled & analyzed)

Code side was already clean (www-only sitemap, deliberate noindex locale policy, selective checklist indexing). I pulled both GSC exports and analyzed them; findings below.

### Action 1 — Remove the stale non-www sitemap ✅ DONE
Removed `gogermany.ma/sitemap.xml` in GSC; only `www.gogermany.ma/sitemap.xml` (6,091 URLs) remains.

### Action 2 — "Crawled – currently not indexed" (2,927) — analyzed ✅
Exported & clustered (1,000-row sample). **The scary number is mostly noise:**
- **~80% are `/_next/static/chunks/*.js|.css?dpl=…`** — Next.js build assets. Google crawling and not-indexing these is **normal and harmless**. ⚠️ Do **NOT** block `/_next/` in robots — Google needs the JS/CSS to render (and rank) your pages.
- The real *content* in this bucket is a smaller set: **secondary-locale lesson pages** (`/pt|sq|ru|es|zh|de…/learn-german/aX-NN`), a few **articles**, and some checklist combos — thin/duplicate translated content Google doesn't rate highly enough to index.
- **Verdict:** not urgent. These are genuinely-offered translations Google chose not to index — expected for a large multilingual site. Improve depth for priority locales over time; no mass-noindex needed.

### Action 3 — "Not found (404)" (425) — root cause found & FIXED ✅ (needs deploy)
Exported & clustered. Of the 425: **177 are stale `/_next/` asset URLs** (benign, self-resolve), and of the **248 real 404s, 220 are `/nl/` URLs — the Dutch locale you removed** (replaced by zh, 2026-07).
- **Fix applied in `next.config.ts`:** 308-redirect `/nl` and `/nl/:path*` → `/en/:path*` (same path, English). Clears ~220 404s and keeps their link equity. **Takes effect on next deploy.**
- Remaining ~28 are one-off garbled/old slugs (`/ausbildung-0`, `/cv-builder-1`, hashed OG-image URLs) — negligible, no action.

### `lastmod` — already fine, no change needed ✅
Articles emit their real `date`; static/tool/grammar pages use a pinned "yesterday" date on purpose (documented in `app/sitemap.ts`). Nothing to fix.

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

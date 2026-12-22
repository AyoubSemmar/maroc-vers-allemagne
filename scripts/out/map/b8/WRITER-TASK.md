# Batch 8 writer task (common part)

You write NEW English source articles for GoGermany (www.gogermany.ma). Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`.

1. Read fully: `scripts/content/WRITER-BRIEF.md` (the GEO v2 standard — follow it exactly), `scripts/out/map/UPGRADE-BRIEF.md` (the "known facts" there are verified — use them, do not contradict them), and `scripts/content/apostille-germany.md` if your article mentions documents.
2. Topics: `scripts/out/map/b8/topics.json` (find yours by `code`; use its `title` as the working title — you may sharpen it within 65 chars).
3. Internal links: use ONLY ids in `scripts/out/map/link-targets.tsv` (live articles), format `[anchor](/articles/<id>)`, or tool paths already used in existing articles (e.g. `/tools/sperrkonto-calculator`). 3–6 per article, genuinely relevant.
4. Official citations: prefer URLs in `scripts/content/official-sources.json` (status verified / verified-browser). If your topic needs an official page that is not there (e.g. kairo.diplo.de, bamf.de pages, state naturalisation offices), you MAY use it only if you fetched it yourself in this task and it loaded with matching content; list every such URL in your final report so it can be checked. Never invent deep links.
5. Facts: verify anything time-sensitive (fees, appointment systems, agreements, law changes, exam prices) with WebSearch/WebFetch on official sources before writing. If you cannot confirm a figure, say what to check and where instead of stating it. No invented phone numbers, addresses or prices. Today is 22 Dec 2026; write for 2027.
6. Audience: the topic's `audience` field. `egypt` = readers in Egypt (Arabic-speaking); `albania` = readers in Albania, Kosovo and the other Western Balkan states (sq locale); `global` = anyone moving to Germany from outside the EU (use examples from several countries: Morocco, Turkey, India, Pakistan, Egypt, Nigeria…).
7. Output: `scripts/out/map/b8/articles/<slug>/en.json` with `{title, summary, content, faqs:[{q,a}]}` — write it with a Node script using JSON.stringify, then re-read it to confirm it parses. Check: title ≤ 65 chars, summary 140–155, exactly 6 FAQs (40–80 words each), ≥1 table, 3–6 official links, 3–6 internal links, last line `*Reviewed December 2026 by Ayoub Semmar, GoGermany.* …`.
8. NEVER call any paid API (no ANTHROPIC_API_KEY, no Replicate). Do not touch the database, do not commit, do not edit other files.

Final report: per article — slug, title, word count, the official URLs used (flag any not in official-sources.json), internal link ids, and any fact you could not verify.

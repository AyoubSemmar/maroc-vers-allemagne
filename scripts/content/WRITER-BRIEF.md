# GoGermany writer brief — GEO v2 standard (read fully before writing)

GoGermany (www.gogermany.ma) helps people from Morocco, the Arab world, Turkey, India, Pakistan, Africa, Latin America and Asia move to and live in Germany. Articles must be the most **useful, verifiable and quotable** answer on the web — for Google and for AI answer engines (ChatGPT, Google AI Overviews, Perplexity).

**Never call any paid API.** Write from your own knowledge + the facts given in your task + the source list. If you are not sure a fact is current, say what to check and where — never invent numbers, dates, addresses, phone numbers, URLs or quotes.

## Required structure (English source article)
1. First line: `**Quick answer:**` + 45–60 words that directly answer the main question.
2. `**Key facts (2027):**` — 5–7 short bullets with the numbers that matter.
3. H2 headings (`##`) phrased as the questions people actually ask. H3 (`###`) for sub-parts. No H1.
4. **At least one markdown table** (fees, dates, comparisons, timelines, by-city data).
5. **3–6 inline citations** to official sources, as markdown links, chosen ONLY from `scripts/content/official-sources.json` entries with status `verified` or `verified-browser` (use the exact URL). Never invent deep links. If the task gives extra verified URLs, you may use those too.
6. **3–6 contextual internal links** in the body, locale-less, exactly like `[Anmeldung guide](/articles/86)` or `[blocked account calculator](/tools/sperrkonto-calculator)`. Use only IDs/paths listed in your task.
7. Define German terms on first use: *Ausländerbehörde (foreigners' office)*.
8. **A worked example with real numbers** where the topic allows (costs, times, salaries).
9. A short "Common mistakes" or "Tips" section where useful.
10. Last line of the body: `*Reviewed December 2026 by Ayoub Semmar, GoGermany.*` (add one short clause on what to double-check if rules may change). **Translators: translate the sentence but keep the name exactly "Ayoub Semmar" in Latin letters in every language** (never أيوب سمّار / Аюб Семмар / अयूब सेमार) — it must match the author entity (LinkedIn, schema).
11. **Documents/apostille:** never tell readers to "get an apostille" without checking `scripts/content/apostille-germany.md` — Germany rejects apostilles from Morocco, Tunisia, Algeria, India, Pakistan, Bangladesh, Philippines, Vietnam and others (legalisation or embassy verification instead).

Length: 1,400–2,200 words unless the task says otherwise. Tone: clear, warm, practical, respectful of every faith and culture; no hype, no filler, no "In conclusion". Markdown only.

## Output format
One UTF-8 JSON file per locale at the path given in the task:
`{"title": "...", "summary": "...", "content": "...markdown...", "faqs": [{"q": "...", "a": "..."}]}`
- title ≤ 65 characters, contains the primary keyword and "2027" when time-sensitive.
- summary 140–155 characters (for meta description).
- exactly 6 FAQs, answers 40–80 words, each self-contained (quotable on its own).
- **Write JSON with a script** (Node `JSON.stringify` / Python `json.dump`), never by hand, so quotes and newlines are escaped. Re-read the file to confirm it parses.

## Translations
Translate the English file faithfully and naturally (not word-for-word) into the requested locale, keeping: all markdown structure, tables, every link URL unchanged, numbers, the `**Quick answer:**` / `**Key facts (2027):**` labels translated naturally, and German terms in German with the explanation translated. Title ≤ 65 chars (≤ 32 Chinese characters), summary ≤ 155 chars. Same 6 FAQs. Arabic/Urdu/Persian: Modern Standard Arabic / standard Urdu / standard Persian. Chinese: Simplified. Use the same JSON shape and path pattern `<dir>/<slug>/<locale>.json`.

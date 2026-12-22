# Batch 20 translator task (common part)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. Read the "Translations" section of `scripts/content/WRITER-BRIEF.md`.

Source: `scripts/out/map/b20/articles/<slug>/en.json` → write `scripts/out/map/b20/articles/<slug>/<locale>.json` with the same shape `{title, summary, content, faqs:[{q,a}]}`.

Rules:
- Translate faithfully and naturally, complete — every section, table row, bullet and all 6 FAQs. Do not shorten or summarise.
- Keep unchanged: markdown structure (same number of `##` H2 and table lines), every link URL (same list, same order), numbers and € amounts (local decimal/thousand formatting is fine; values identical), brand names, and German terms (keep the German term, translate the explanation).
- Translate the labels `**Quick answer:**` and `**Key facts (2027):**` naturally.
- Last line: translate it, but keep the name exactly `Ayoub Semmar` in Latin letters.
- Arabic = Modern Standard Arabic; Urdu = standard Urdu; Persian = standard Persian; Albanian (sq) = standard Albanian; Ukrainian (uk) = standard Ukrainian; Russian = standard Russian; Hindi = standard Hindi (Devanagari); all with Western digits 0-9. German = formal "Sie". Indonesian (id) = standard Indonesian. Chinese (zh) = Simplified Chinese, no 万 notation for amounts; title ≤ 32 characters, summary ≤ 80. Portuguese = Brazilian. Turkish, Spanish, French: standard, natural.
- title ≤ 65 characters; summary ≤ 155 characters.
- Write each file with a Node script (`JSON.stringify`), never by hand; re-read it to confirm it parses.
- Check per file against en.json before finishing: same H2 count, same table-line count, identical ordered link-URL list, 6 FAQs, "Ayoub Semmar" present, title/summary limits, content length ≥ 85% of English characters (ar/ur/hi/fa) or ≥ 90% (others).
- NEVER call any paid API. Do not touch the database, do not commit, do not edit en.json or other files. Keep scratch scripts ONLY in your own private subfolder `<session scratchpad>/<your task label>/` with unique file names — other translators run in parallel; never run a script you did not just write.

Final report: per file — path, title, content ratio, and anything you changed or could not keep.

## Extra rules (learned in Batch 19)

- Never write a German term followed by the same term as a bracketed gloss, e.g. "Hauptmieter (*Hauptmieter*)". In the German locale just write the term once; in other locales write "Term (translation)".
- German templates (letters, messages) stay in German in every locale, with a translated gloss underneath. In **de.json**, do NOT add a gloss or "Übersetzung" under a German template — it would just repeat the template.
- Numbers written as words in English ("three months", "two children", "fifteenth month") become digits in every locale ("3 months", "2 children", "month 15").
- Count summary length with `[...s].length` and keep it ≤155; titles ≤65.

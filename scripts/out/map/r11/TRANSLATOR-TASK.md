# R11 translator task (common part)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne`. Read the "Translations" section of `scripts/content/WRITER-BRIEF.md`.

Source: `scripts/out/map/r11/<id>/en.json` → write `scripts/out/map/r11/<id>/<locale>.json` with the same shape `{title, summary, content, faqs:[{q,a}]}`.

Rules:
- Translate faithfully and naturally, complete — every section, table row, bullet and all 6 FAQs. Do not shorten or summarise.
- Keep unchanged: markdown structure (same number of `##` H2 and table lines), every link URL (same list, same order), numbers and € amounts (local decimal/thousand formatting is fine; values identical), brand names, and German terms (keep the German term, translate the explanation).
- Translate the labels `**Quick answer:**` and `**Key facts (2027):**` naturally.
- Last line: translate it, but keep the name exactly `Ayoub Semmar` in Latin letters.
- Arabic = Modern Standard Arabic; Urdu = standard Urdu; Persian = standard Persian; Hindi = standard Hindi; all with Western digits 0-9. Chinese = Simplified. German = formal "Sie". French = "vous". Spanish = formal "usted" (not "tú"). Russian amounts use a space for thousands (€1 031), never a dot. Others standard and natural. Portuguese = Brazilian.
- title ≤ 65 characters (Chinese ≤ 32); summary ≤ 155 characters (Chinese ≤ 80).
- Write each file with a Node script (`JSON.stringify`), never by hand; re-read it to confirm it parses.
- **Scratch files: use ONLY your own private subfolder `<session scratchpad>/<your task label>/` with unique file names** — other translators run in parallel and share the scratchpad root. Never run a script you did not just write.
- Check per file against en.json before finishing: same H2 count, same table-line count, identical ordered link-URL list, 6 FAQs, "Ayoub Semmar" present, title/summary limits, content length ≥ 85% of English characters (ar/ur/hi/fa), ≥ 90% (latin/cyrillic), any (zh).
- NEVER call any paid API. Do not touch the database, do not commit, do not edit en.json or other files.

Final report: per file — path, title, content ratio, and anything you changed or could not keep.

Extra rules (learned in Batches 19–22):
- Never re-calculate or "correct" numbers. If an English figure looks wrong, translate it as written and report it.
- German: no "Term (*Term*)" self-glosses; each German term once. Arabic: dual forms where natural (شهرين، سنتين), Western digits.
- Names of missions, visa service providers (VFS Global, TLScontact, iDATA…), German authorities and legal references (§ 20a AufenthG, ZAB, Auslandsportal) stay as in the English.
- Keep the main search keyword of the English title in the translated title, in the words people really search for in that language.
- Where a German term is used as the keyword (Studienkolleg, Blue Card, Chancenkarte, Kita), keep it; in Arabic write البطاقة الزرقاء and بطاقة الفرصة.
- German city and state names: in Persian, Hindi, Urdu, Arabic, Russian and Chinese write them in the local script; institution/brand names may stay in Latin letters.
- In Chinese, put a space before/after a bold span if the bold would not render next to a Chinese punctuation mark.
- In every language: bold text that starts with a symbol (€, §, bracket, quotation mark) and directly follows a letter does not render. Put a space before `**`, or start the bold with the letter.

Batch 28–29 additions
- Ukrainian amounts use a space for thousands, like Russian (€1 031). Never use a comma or dot for thousands in ru/uk.
- Insurance terms: keep the German term where the English has it (Krankenkasse, Zusatzbeitrag, Haftpflicht, Hausrat …), with the explanation in your language. "Public health insurance" = the state system (GKV), "private" = PKV: use one fixed pair of words per language.
- Worked examples: keep the persons' names; write them in the local script in ar, fa, ur, hi, ru, uk, zh where natural.

Batch 32 additions
- Dates are always written in your language (hi: 23 दिसंबर 2026, ur: 23 دسمبر 2026, zh: 2026年12月23日), never in English.
- Large numbers: "2.57 million" becomes the normal local form (hi/ur: lakh/crore, zh: 万). The value must stay the same.
- Religious terms (Suhoor, Iftar, Ramadan): use the normal word of your language.

Batches 33–34 additions (salary pages)
- Title: keep the words people type in your language for "<job> salary in Germany" + 2027. Use the normal job title of your language plus the German title where the English gives it.
- "Median", "middle half" (the middle 50 %), "gross", "net": one fixed word per language for the whole text; explain the median once as in the English.
- fr, de, es, pt, ru, uk, tr, id, sq: normal local position of the euro sign (fr/de/es/ru/uk: 4.587 € or 4 587 €). ar, fa, ur, hi, zh: €4,587 as in the English.
- "Trainee" in Turkish is "çırak" or "meslek eğitimi öğrencisi", never "stajyer". "Shortage occupation" = the usual official term of your language with *Engpassberuf* once.
- If the English uses *they* for a named person, choose the natural solution of your language without guessing a gender where that is possible.
- State names: local script or the usual exonym of your language (Bavière, Baviera …), always the same form.

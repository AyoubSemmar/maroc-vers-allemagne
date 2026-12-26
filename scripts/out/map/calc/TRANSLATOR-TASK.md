# Batch calc translator task (common part)

Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne\.claude\worktrees\deploy-check` (a git worktree: never cd to the original repository root). Read the "Translations" section of `scripts/content/WRITER-BRIEF.md`.

Source: `scripts/out/map/calc/articles/<slug>/en.json` → write `scripts/out/map/calc/articles/<slug>/<locale>.json` with the same shape `{title, summary, content, faqs:[{q,a}]}`.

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

## Extra rules (learned in Batch 20)
- Arabic: digits only for counts, BUT where Arabic uses the dual (exactly 2 weeks, 2 copies, 2 times…), write the natural dual word ("أسبوعين", "نسختين", "مرتين") instead of "2 أسبوع". Never add a redundant "(1)" or "(2)" after a word.
- Do not substitute a home-country institution for a German one (e.g. never call the German health card "carte vitale").
- No abbreviations to save characters in titles or summaries (no "rdv", "z.B." in titles); rephrase instead.
- German exam and module names stay German: Hören, Lesen, Schreiben, Sprechen, Goethe-Zertifikat, Start Deutsch 1, telc Deutsch B1-B2 Pflege, DTZ, Integrationskurs, Orientierungskurs, Fachsprachprüfung, Kenntnisprüfung, Approbation — keep them, translate the explanation once.
- German example sentences inside the article (sample exam answers, phrases) stay in German in every locale, including de.json; translate only the surrounding explanation (and, in non-German locales, a translation column or line if en.json has one).

## Extra rules (learned in Batch 21)
- When you shorten a title to fit 65 characters, keep the search keywords (city name, "2027", "rent", "tax", "free", the tax-class numbers). Drop filler words instead.
- City names: use the usual name in your language (Munich → München in de, Múnich in es, Münih in tr, ميونخ in ar). German office and authority names stay German with a translated explanation once: Bürgeramt, Ausländerbehörde, Landesamt für Einwanderung (LEA), KVR, Finanzamt, ELSTER, Lohnsteuerhilfeverein, Steuerberater, Mietspiegel, Mietpreisbremse, Warmmiete/Kaltmiete, WG.
- Tax terms stay German with the explanation once: Steuerklasse, Faktorverfahren, Grundfreibetrag, Werbungskosten, Kleinunternehmerregelung, Verspätungszuschlag, Doppelbesteuerungsabkommen (DBA), Ansässigkeitsbescheinigung, Anlage N.
- Do not "correct" or re-calculate numbers in the article. If you think an English number or sentence is wrong, translate it faithfully and say so in your final report.

Search phrases: if `scripts/out/map/calc/phrases/<slug>.txt` has phrases in your language, use the biggest one naturally in the title and the first sentence, and others in headings or questions.

## Extra rules for this batch
- Links like `/articles/NEW:<slug>` stay exactly as they are; a script puts the numbers in later.
- Checklists `- [ ]` stay checklists.
- German sentences to say at a counter, and model letters, stay German; translate the explanation next to them.
- German locale: these guides are written for people who search in German, so use the German search word in title, first sentence and headings (phrases file, and `scripts/content/calc/keywords.md`). Leave out glosses that a German reader does not need.
- Halal guides: never say that a place "is halal" in our own words. Keep "the website says", "calls itself" and so on, exactly as in English. Never add a religious judgement.
- Money guides: no advice and no promise. Keep every warning.

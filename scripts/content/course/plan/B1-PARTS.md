# B1: translating part by part

Read TRANSLATE-LEVEL.md first and follow it exactly (no git commands, no other agents, no paid APIs, helper files only in `tmp-<loc>-b1-<part>/`, deleted at the end). This file adds what is special to B1.
Work: `lib/german-data/deep/<id>.en.json` → `<id>.<loc>.json`.

Parts:
- 1: b1-20 b1-21 b1-18 b1-08 b1-05 b1-22 b1-19 b1-23
- 2: b1-04 b1-14 b1-09 b1-24 b1-15 b1-03 b1-25 b1-01
- 3: b1-17 b1-02 b1-16 b1-26 b1-27 b1-28 b1-29 b1-06
- 4: b1-30 b1-31 b1-32 b1-33 b1-34 b1-10 b1-11 b1-35
- 5: b1-07 b1-36 b1-13 b1-12 b1-37 b1-38 b1-39 (37 to 39 are about exams: use the exam terms of a2-30.<loc>.json; rules and numbers exactly as in the original)

Models of style: the finished b1-20.<loc>.json, a2-14 and a2-23. Read terms-<loc>.md before every lesson, add new grammar terms at once, marked "B1".

Mistakes that were found again and again in other languages:
- bis Freitag as a deadline = not later than Friday; erst um zehn = not before ten; erst am Freitag; nicht müssen = not necessary; nicht dürfen = forbidden; sollte = advice; sollen = somebody else's wish, not "must"; nicht jeder = not everybody (not "nobody").
- Sie / du / ihr must match the forms of address of your language. Sentences of the learner must suit women and men.
- Whose daughter, whose job, who speaks: look at the dialogue.
- lassen: "Ich lasse mein Auto reparieren" = somebody else repairs it.
- Präteritum, Perfekt, Plusquamperfekt: name them as in the terms file, never with a wrong tense of your language.
- Halle = big room, not a corridor; Klinik = hospital; Gymnastik = exercises, not a sport on apparatus; hochladen = upload; Arbeitstage = days a person works; ab dem 1. = from the 1st on; daran denken = remember it; kündigen = end a contract; Dolmetscher interprets, Übersetzer translates.
- Double negation around a German quote ("doesn't have no book").
- Every "why wrong" text belongs to its own option. A hint must not contain the answer or a word of the same family.
- Table heads and small helper words must not stay English. Notes that compare with your language must be true.
- The German sentence decides, not the English one.

Read every lesson completely once more after writing it. Checker: `node scripts/content/course/plan/check-lesson.mjs --loc=<loc> <ids>` = no errors. Final message max 6 lines.

# B1: strict check of finished parts

Read CHECK-LANG.md first and do the same task for level B1 and only your language. You are a native speaker who teaches German. Read the lessons completely, `<id>.<loc>.json` next to `<id>.json` and `<id>.en.json`, and correct directly. Look for all the mistakes listed above, and for: a "why wrong" text on the wrong option, tasks that can be misunderstood or give the answer away, word-for-word sentences, wrong agreement of gender, number or case, table heads left in English, notes about your language that are not true, exam rules and numbers that differ from the original, thousands and decimals as in your language, German quotes in „…“.
Colleagues may be translating or checking other parts at the same time: a term that must change in all lessons goes as one line into terms-<loc>.md. Don't change A1 or A2 files; report what should change there. No git commands, no other agents, no paid APIs, helper files only in `tmp-check-<loc>-b1-<part>/`, deleted at the end. Checker = no errors. Final message max 10 lines, with the number of real mistakes per lesson.

# B1: strict check of the homework

You are a native speaker who teaches German. Read "Homework" in TRANSLATE.md and terms-<loc>.md, then all 39 files scripts/content/course/homework/B1/<id>.<loc>.json completely, next to <id>.en.json and <id>.json (German text, options, answers). Look for: wrong meaning ("take" the exam against "pass" it, "by 20 August" against "before", nicht müssen), a wrong person, questions that mislead or give the answer away, reasons that don't fit the right option, word-for-word sentences, terms that differ from the lessons, agreement, sentences only for men, du/Sie, Herr/Frau as in the terms file, writing tasks that lost a point, German quotes not in „…“. Correct directly; keep keys, structure and German quotes. Checker: node scripts/content/course/plan/check-homework.mjs B1 --loc=<loc> = 0 errors. No git commands, no other agents, no paid APIs, helper files only in tmp-hwcheck-<loc>/, deleted at the end. Final message max 5 lines per language: number of real mistakes, the worst ones, mistakes in the English or German original.

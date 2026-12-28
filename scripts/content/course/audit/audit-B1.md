# Audit B1: completeness and depth

Basis: all 18 lessons in `B1.md`, all 52 homework tasks in `homework-B1.md`, text searches in `A1/A2/B2/C1.md` before calling anything missing.
Lesson order in the course: 01, 17, 02, 16, 03, 15, 04, 05, 06, 07, 08, 18, 09, 10, 11, 12, 13, 14.

Two limits of the files, so nobody draws a wrong conclusion:
- `homework-B1.md` shows the 19 writing tasks **without their text** (only word limits). The task texts exist in the database field `instructions`; the export dropped them. I read them in `scripts/content/course/word-limits-undo.json` (repo), which was saved before the last change of the word limits. The other levels' exports have the same gap.
- The website also has, outside the lessons: a daily AI reading text, a daily AI-corrected writing task (10 B1 themes) and two practice tests (one built like telc B1, one DTZ). They are considered in parts 6 and 8, but they test; they don't teach.

---

## 1. Missing topics

### Grammar

| Topic | Why needed | Prio | Where |
|---|---|---|---|
| **Infinitive with zu** (Ich habe vergessen, den Wecker zu stellen; Es ist wichtig, ... zu ...; Ich habe keine Zeit/Lust, ... zu ...; anfangen/versuchen/hoffen/vorhaben; position in separable verbs: anzurufen; when no zu: modal verbs, lassen, gehen, sehen, hören) | Core B1 grammar in every textbook. **Taught nowhere from A1 to C1**: only um...zu (a2-17, b2-03), anstatt/ohne...zu (b2-08) and sein + zu (b2-05, c1-03). The B1 homework already uses it untaught (b1-08 Hören "Ich hatte vergessen, den Wecker zu stellen", b1-06 Lesen "mich vorzubereiten") | 1 | new lesson after b1-04 |
| **Präteritum of all verbs** (machte, arbeitete; strong list ging, kam, fand, blieb, gab, nahm, schrieb...; mixed: brachte, dachte, wusste) | Newspaper texts, stories, CVs. a2-08 conjugates only sein, haben and modal verbs and calls "Ich aß" "literary only". b1-08 then demands "Nachdem er gekommen war, aßen wir", and b1-12 lists "stem + -te + ending (machte) or changed stem (ging)" as a *summary* of something never taught | 1 | new lesson before b1-08 |
| **als / wenn / bis / sobald / solange / seit** as a time system | als/wenn gets one sentence and one rule in a2-06; b1-18 leaves out als, wenn, bis, sobald and solange completely; bis as a conjunction appears nowhere in A1–C1. Needed in every story and in cloze tests | 1 | inside b1-18 |
| **lassen** (Ich lasse mein Auto reparieren; Lass mich in Ruhe; Perfekt with double infinitive) | Daily life: doctor, garage, office. Only *sich lassen* = "can be done" exists (b2-05, c1-03) | 1 | with the zu lesson |
| **nicht/nur brauchen + zu** (Sie brauchen nicht zu kommen) and müssen / nicht dürfen contrast | Office and work letters; exam favourite | 2 | with the zu lesson |
| **Adjectives and participles used as nouns** (der/die Angestellte, Bekannte, Verwandte, Deutsche, Arbeitslose; etwas Neues, nichts Besonderes) | On every form and in every exam text; learners confuse them with n-Deklination | 1 | after b1-09 |
| **Relative clauses with wo, was, wer** (alles, was; das Einzige, was; die Stadt, wo) | b1-04 stops at der/die/das. The homework already uses it ("Wer sich ... vorbereitet, dem rate ich", b1-12 Lesen) | 2 | in b1-04 |
| **Impersonal passive, passive with dative verbs, state passive** (Hier wird gearbeitet; Mir wurde geholfen; Das Geschäft ist geschlossen) | Signs, house rules, notices. b1-02 quotes "Hier wird nicht geraucht" but explains the passive only as "object becomes subject", which this sentence contradicts | 1 | in b1-02 |
| **je ... desto, sodass / so ... dass, ohne ... zu, (an)statt ... zu, indem** | Standard at B1 (indem late B1); here only b2-08 / b2-17 | 2 | short first pass after b1-05 |
| **Two-part connectors with rules** (sowohl–als auch, entweder–oder, weder–noch, nicht nur–sondern auch) | Only in the word list of b1-05, one example sentence (sowohl) and zwar–aber; rules only in b2-20 | 2 | own part after b1-05 |
| **Order of pronouns and objects** (Ich gebe es ihm; Ich habe es mir gekauft) and **position of nicht** | a2-03 says only "Dativ pronoun usually comes before Akkusativ", which fails with two pronouns. Position of nicht is explained nowhere | 2 | before b1-05 |
| **Indefinites and pronouns** (jemand, niemand, irgend-, man/einen/einem, einer/keiner/meiner, welche, einander, derselbe) | irgend-, einander, derselbe, was für ein: 0 hits A1–B2. Standard in telc Sprachbausteine | 2 | after b1-14 |
| **Comparison before nouns** (ein besserer Job, mit einem größeren Auto, die höchsten Kosten) | a2-05 postpones it ("you'll explore further later"); nothing follows | 2 | in b1-09 |
| **Prepositions**: time/cause/place group (ab, bis, innerhalb von, außer, wegen, ohne, gegen, um...herum, entlang) and hin/her (raus, rein, runter) | b1-10 hides four time prepositions in the environment lesson; hin/her taught nowhere | 2 | own lesson after b1-03 |
| **Word formation** (-ung, -heit/-keit, -los, -bar, un-, compounds and their gender) | Reading strategy: guessing words. Only b2-15 | 2 | after b1-15 |
| **Punctuation and spelling for letters** (comma before Nebensatz and zu-group, Sie/Ihnen, capital letters, dass/das) | Points in the writing exam; Kommasetzung comes only at c1-15 | 2 | with the letters lesson |
| Modal particles, first pass (doch, mal, ja, eigentlich, denn) | Listening tone; only b2-14 | 3 | after b1-14 |

### Communication, exams, daily life

| Topic | Why needed | Prio | Where |
|---|---|---|---|
| **Letters and e-mails as a skill**: a real lesson. Greeting/closing by relationship (Sehr geehrte Frau X / Liebe Frau X / Liebe..., LG), first letter small after the comma, Betreff, reason sentence, structure by four points, closing request, du/Sie consistency, two full model texts, a corrected bad text. Types: complaint, request for information, cancel/move an appointment, apology, thanks, invitation, sick note, notice of termination, repair to landlord, school/Kita, application | The course has **no model letter at all**. "Sehr geehrte Damen und Herren" and "Mit freundlichen Grüßen" stand only in b1-06, for applications. At least 8 of the 19 writing tasks are complaints or problem mails (b1-02, 16, 03, 05, 08, 18 twice, 14), yet no lesson teaches how to complain. The word Beschwerde is in no word list | 1 | new lesson after b1-06 (two parts: private, formal) |
| **Forum post / opinion text** (Goethe Schreiben 2) | 40 of the 100 Goethe writing points; no model, no structure, no phrases | 1 | after b1-10 |
| **Opinion and discussion toolkit**: agree, partly agree, disagree, interrupt, ask back, give an example, weigh up; Vorteil/Nachteil | "Vorteil" and "Nachteil" occur **0 times** in A1–B1 lessons, but the b1-10 and b1-15 writing tasks demand them. b1-10 delivers 5 phrases | 1 | rebuild b1-10 |
| **Planning together** (Vorschlag – Reaktion – Gegenvorschlag – Einigung) | Speaking part in Goethe (Teil 1), telc (Teil 3), DTZ (Teil 3). Not taught anywhere, only mentioned in b1-12 | 1 | new speaking lesson |
| **Presentation in five steps with phrases and a full model** | b1-11 names the five slides, gives no phrase for any of them | 1 | same |
| **DTZ, telc and ÖSD explained** (parts, time, points, what counts as B1, which paper for which purpose) | B1 is the level for the settlement permit and naturalisation; most Integrationskurse end with the DTZ. "DTZ", "ÖSD", "Einbürgerung", "Niederlassung", "Leben in Deutschland": **0 hits** in all five levels; telc one half-sentence (b1-10) | 1 | split b1-12 in Goethe/ÖSD, telc, DTZ |
| **Exam technique**: which words are traps, matching ads, opinions yes/no, notices, managing time | Nothing beyond "speak every day, even 15 minutes" (b1-12) | 1 | same |
| **Offices** (Ausländerbehörde, Bürgeramt, Jobcenter, Agentur für Arbeit, Familienkasse; asking, spelling, appointment, missing paper, deadline, Widerspruch) | Daily life of the target group and DTZ theme. 0 hits for every one of these offices in lessons A1–C1 | 1 | new lesson after b1-16 |
| **Working life after the application**: sick note, holidays, shift swap, overtime, payslip, safety, talk with the boss, telling a colleague about a problem, reading a contract | b1-06 ends with the application. Ausbildung and care staff need this at B1 | 1 | new lesson after b1-06 |
| **Job interview dialogue** (Stärken/Schwächen, warum wir, gaps, salary, own questions) | Only the word Vorstellungsgespräch | 2 | same |
| **Phone skills** (connect, leave a message, ask to repeat, confirm numbers) | 17 of 19 listening texts are voicemails; the learner never learns to leave one | 2 | after b1-06 |
| **Health system** (symptoms in detail, Überweisung, Krankenkasse, emergency 112) | a1-10 / a2-11 stay at basics; care staff and DTZ | 2 | new |
| **Housing problems and contract** (Kaution, Nebenkosten, Hausordnung, Kündigungsfrist, Mängel) | House rules are Goethe Lesen Teil 5; a1-06 is the only housing lesson | 2 | new |
| **School and Kita, Ausbildung system, recognition of diplomas** | Families, trainees; frequent DTZ theme | 2 | new |
| Consumer life (return, warranty, contract, cancellation, bank) | DTZ and telc letters | 2 | new |
| Media, news, statistics ("die Hälfte", "etwa ein Drittel", "steigen/sinken") | Reading, presentation | 2 | in b1-10 |
| Politics, history and law basics | Leben in Deutschland test | 3 | optional extra |

### Pronunciation

| Topic | Why needed | Prio | Where |
|---|---|---|---|
| Word stress (separable verbs, compounds, foreign words), sentence melody, linking, reductions (hab', 'ne, geh'n), ü/ö, ch, long/short vowels, -er/-e | Pronunciation is graded in all three speaking exams. After the alphabet lesson a1-00 there is no pronunciation teaching up to C1 | 2 | one small block in every second lesson |

---

## 2. Thin lessons

- **b1-01 Konjunktiv II**: no common full-verb forms: käme, ginge, gäbe, wüsste, bräuchte; wollen (wollte) missing in the modal table; könnte etc. shown for one person only. Four uses are only touched: advice (An deiner Stelle, du solltest) and suggestions (Wir könnten..., Wie wäre es, wenn...) have no explanation; "wenn nur" stands in the word list, but wishes (Wenn ich nur Zeit hätte! / Hätte ich nur Zeit!) are not explained here. No contrast real/unreal (Wenn ich Zeit habe / hätte). No table of politeness levels.
- **b1-17 Konjunktiv II past**: good explanation, 8 exercises only. Missing: word order with modals in a wenn-clause, mixed conditions (Wenn ich gelernt hätte, hätte ich jetzt...), fast/beinahe + hätte, negative (Das hättest du nicht tun sollen).
- **b1-02 Passive**: no impersonal passive, no dative verbs, no state passive, no Plusquamperfekt, no "man" as alternative, no verb-final example. Exercise 15 tests "Passiv Futur = wird gebaut werden", which the lesson never shows. No comparison werden = become / future / passive, the classic confusion.
- **b1-16 Passive with modals**: solid. Missing: Präteritum (musste ausgefüllt werden), könnte/sollte. The table called "Conjugation of Modal Verbs" gives one example per verb, no conjugation.
- **b1-03 Genitive**: rule for -s or -es missing (when each); dieser/jeder; adjective endings; names (only in a2-19); no-article nouns (von + Dativ obligatory: der Import von Autos); innerhalb von; wegen + Dativ in speech; preposition + noun turned into a clause (wegen des Regens = weil es regnet; trotz = obwohl), a typical exam transformation. angesichts, aufgrund, mithilfe, gemäß stand in the word list without a word of explanation.
- **b1-15 n-Deklination**: plural column missing; no nationalities (der Türke, Pole, Franzose) although the text names the group; no animals; der Mensch, der Nachbar, der Architekt, der Philosoph are in the word list but fit none of the given groups; das Herz missing; no warning about der Deutsche, der Angestellte (adjective endings).
- **b1-04 Relative clauses**: table and logic good. Only one rule line for prepositions; missing: wo/was/wer, position of the clause in the middle, joining two sentences step by step, genitive practised twice only. First half repeats a2-18.
- **b1-05 Connectors**: promises "deshalb, trotzdem, nämlich, zwar...aber" and lists 43 connectors; the text explains five of them (deshalb, trotzdem, außerdem, nämlich, zwar...aber). nämlich and zwar...aber share one sentence, and nämlich has no example in the lesson. da is only in a table. No rule for connectors in the middle (Ich bleibe deshalb zu Hause). No obwohl/trotzdem/aber transformation, although it is the main error.
- **b1-06 Work and application**: no model Anschreiben, no Lebenslauf, no job advertisement, no interview, no word on what an Arbeitszeugnis is, no "Hiermit bewerbe ich mich", no Ausbildung application. "Two grammar points" are both two-line items.
- **b1-07 Indirect speech**: Konjunktiv I shown for er/sie/es of four verbs only; past (er habe gesagt) not explained; no change of pronoun and time words (morgen → am nächsten Tag); commands (Er sagt, ich soll...) missing, which is what learners really need. For B1, dass/ob/W-word + Indikativ should be the active goal and Konjunktiv I recognition only; the lesson does the opposite.
- **b1-08 Plusquamperfekt**: complete for form and use, except bevor/als + order pairs and modal verbs (hatte ... müssen). Depends on Präteritum forms nobody has taught.
- **b1-18 Time and concession clauses**: als, wenn, bis, sobald, solange, trotz/trotzdem missing; während = contrast missing; noun forms (vor dem Essen = bevor) missing. Overlaps b1-08 (nachdem) and a2-06 (all of them except seit and während).
- **b1-09 Adjective endings**: no table for endings without article (one rule line, "großer Mann"), no genitive in the ein-table, nothing on viele/einige/alle + ending, comparatives before nouns, teuer→teure, dunkel→dunkle, hoch→hohe, two adjectives in a row. 43 adjectives, most from A1/A2.
- **b1-10 Environment and society**: the "discussion language" is Einerseits–andererseits, two dass-phrases, sollten, man. No agreement, disagreement, weighing up, example, conclusion. The preposition table (seit, vor, nach, während) has nothing to do with the lesson.
- **b1-11 Travel**: story tools named, not taught. Prepositions: no masculine countries (der Iran, der Irak, der Libanon: in den / im), no plural dative (in den USA), no bei/zu/von, no coming from (aus der Türkei). No complaint at hotel or station, no delay announcement.
- **b1-12 Review**: a letter of encouragement instead of a review. Exam section names four parts and gives no times, tasks, points or examples. Summary covers tenses only: no connectors, cases or endings.
- **b1-13 Future**: complete; too much Futur II (4 of 20 questions: 4, 12, 13, 15) after the tip "Don't bother with Futur II in B1".
- **b1-14 Verbs with prepositions**: 18 verbs in the tables, about 20 more in the word list **without their case** (bestehen auf, warnen vor, profitieren von...). teilnehmen an and sich beschweren über are in neither table. wo(r)- questions are tested (17, 20) but not explained here (a2-16). darauf, dass / daran, ... zu missing. No nouns and adjectives with prepositions (Angst vor, zufrieden mit; the latter only b2-07).

---

## 3. Order problems

1. **b1-12 "Wiederholung B1" comes before b1-13 and b1-14.** It says "You're close to the end of B1"; two full lessons follow. Move it last.
2. **b1-08 before any Präteritum lesson**; b1-05 already uses "ging er schlafen" and b1-03 "blieben wir zu Hause" (exercise 17).
3. **b1-05 (connectors) uses the Plusquamperfekt** (Nachdem er gegessen hatte) before b1-08, and b1-10 uses "seit/vor" as new after b1-18.
4. **First lesson is Konjunktiv II, second its past form.** Hard start directly after A2. Better: stories first (Präteritum, als/wenn, Plusquamperfekt), then connectors, zu, relative clauses, Konjunktiv II, passive.
5. **Lessons written as if A2 didn't exist**: b1-03 "Now you'll meet the fourth and final case" (a2-19: "you now reach the fourth and final German case"); b1-13 introduces Futur I as new (a2-09 taught it, same examples type); b1-04 repeats a2-18; b1-09 repeats a2-13. Each needs a two-line "you know / new today" opening and new content.
6. **Same topic again higher up with little gain**: b1-16 = b2-05; b1-14 = b2-06; b1-17 = c1-01; b1-15 = c1-02; b1-07 ≈ b2-13. Not a B1 fault, but the learner who pays for all levels will notice. Keep B1, turn the later ones into a real second pass.
7. **Homework numbers collide**: b1-15 is "Devoir 6" like b1-06, b1-16 "Devoir 4", b1-17 "Devoir 2", b1-18 "Devoir 12". b1-18 has two almost identical listening tasks (same school trip to Heidelberg) and two writing tasks; b1-15 to b1-18 have no reading.

Suggested order: Präteritum (new) → als/wenn/bis (b1-18a) → b1-08 → b1-05 → two-part connectors → b1-18b → Infinitiv mit zu + lassen (new) → b1-04 → b1-14 → b1-09 → adjectives as nouns (new) → b1-15 → b1-03 → b1-01 → b1-17 → b1-02 → b1-16 → offices (new) → b1-06 → working life (new) → letters (new, two parts) → b1-10 opinion and forum → b1-11 → speaking exam (new) → b1-07 → b1-13 → b1-12 as three exam lessons.

---

## 4. Words

Numbers: 688 entries, 593 different; **232 of these are already in the A1/A2 lists** (groß, klein, rot, Mann, Frau, Tag, Wetter...), so B1 adds about 360 new words. Different words A1–B1 together: about 1,620. The Goethe/ÖSD B1 list has about 2,400. **About 800 are missing**, and the missing ones are the ones for daily life.

- **Good**: job application (b1-06), environment (b1-10), reporting verbs (b1-07), holiday (b1-11), exam talk (b1-12).
- **Thin**: housing/contract (b1-03, mixed with inheritance law), society, forms and deadlines (b1-16, 22 words).
- **Absent**: offices and residence, working life after hiring, health system, school/Kita/training, consumer problems, insurance and bank, media and digital, politics, feelings and relationships, traffic problems, advantages/disadvantages.
- **Don't belong here**: der Gläubiger, die Hypothek, die Leihgabe, der Ursprung (b1-03); obendrein, indessen, dementsprechend, infolgedessen, insofern (b1-05, B2+); der Philosoph, der Diplomat, der Biologe (b1-15). Not vocabulary at all: worden, wurden, erfunden, von, durch (b1-02), hätte, wäre, das Partizip (b1-17), "Glückwunsch!" (b1-12). Basic A1 words fill whole lists: b1-04 (44 words, almost all A1/A2) and b1-09 (colours).
- b1-15 to b1-18 have only 21–22 words each.

**Most important absent words** (checked: not in any A1–B1 word list):
1. Offices: die Behörde, die Ausländerbehörde, der Aufenthaltstitel, das Bürgeramt, das Jobcenter, die Vollmacht, die Meldebescheinigung
2. Work: die Überstunde, die Krankmeldung, die Besprechung, der Mitarbeiter, die Lohnabrechnung, die Steuer, die Sozialversicherung, der Betriebsrat, der Arbeitsschutz, die Werkstatt, das Werkzeug
3. Training: die Weiterbildung, die Umschulung, die Anerkennung, der Schulabschluss, die Zusage / die Absage
4. Health: die Krankenkasse, die Krankenversicherung, die Überweisung, die Notaufnahme, die Allergie, die Operation
5. Home: die Kaution, die Hausordnung, der Handwerker, die Kündigungsfrist
6. Family: die Kita, der Elternabend
7. Consumer: die Beschwerde, reklamieren, die Garantie, die Mahnung, der Widerruf, die Ratenzahlung
8. Opinion: der Vorteil, der Nachteil, zustimmen, ablehnen, überzeugt sein, zunehmen, der Durchschnitt
9. Media/traffic: die Medien, das Passwort, der Datenschutz, herunterladen, der Unfall, der Führerschein, die Umleitung, der Anschluss
10. Public life: die Politik, die Partei, das Ehrenamt, die Nachbarschaft

Every noun also needs its plural and every verb its past forms; the lists give neither.

---

## 5. Exercises

312 questions: 92 multiple choice, 66 gaps, 58 word order, 32 matching, 32 speaking, 32 listening. b1-15 to b1-18 have 8 each, the other 14 lessons 20.

Questions that really practise the lesson's grammar:

| Lesson | Of | Grammar | Remark |
|---|---|---|---|
| b1-17 | 8 | 8 | only 2 gaps/listening items where the learner supplies hätte/wäre; the participle is never a gap |
| b1-09 | 20 | 19 | almost only Nominativ/Akkusativ; dative 4 (7 in part, 8, 11, 20), genitive 0, plural dative 0, no-article 3 |
| b1-06 | 20 | 4 (3, 5, 11, 13) | the polite Konjunktiv II called "the more important" point: 0 questions |
| b1-10 | 20 | 4 (5, 11, 14, 19) + 1 phrase (8) | the preposition table: 0; no opinion ever formed |

- **Answer given away**: in about 24 of 66 gaps the solution stands in the question ("Ich ___ gern mitkommen. (würde)", "Das Buch, ___ ich lese, ist gut. (das)").
- **Copied**: about 39 of 122 word-order, speaking and listening items use a sentence the learner has just read in the same lesson.
- **Difficulty** doesn't grow: b1-01 question 11 (wäre) is as easy as question 1; second half repeats the first with other words (b1-04: question 8 and 11 are the same sentence with "denen").
- **Free production: 0 of 312.** "Speaking" means translating one fixed sentence.
- **Missing kinds**: transformation (weil → deshalb, active → passive, wegen → weil), joining two sentences, correcting an error, cloze with a whole text (telc Sprachbausteine 1 and 2: 20 questions, 30 points), endings in a running text, question-and-answer dialogue, building a letter from parts, mixed review across lessons.

---

## 6. Listening, reading, writing, speaking

**Listening** (19 texts, 112–187 words). 17 are private or office voicemails, 2 radio pieces (b1-10, b1-12). The same few people keep calling (Lena, Markus, Jonas, Mia).
- No dialogue at all, no announcement at station/airport/shop, no guided tour or talk, no discussion with several speakers, no weather/traffic, no interview.
- Against Goethe: Teil 1 partly; Teil 2 (talk), 3 (conversation), 4 (discussion: who says what) not at all. telc: none of the three true/false formats. DTZ: Teil 1 yes, 2 slightly, 3 (conversations) and 4 (opinions) no.
- Only four-option questions, never richtig/falsch or matching.

**Reading** (14 texts, 131–233 words). Nearly all are friendly posts or mails ("Hallo zusammen").
- Missing: press article, small ads with situations, readers' opinions (for/against), house rules or instructions, signs and directories, forms, official letters, contracts, job ads, headings to match. That is Goethe Teil 2–5, telc Teil 1–3 and DTZ Teil 1, 2, 3 (partly) and 5.
- No text above 235 words; no work with unknown words.

**Writing** (19 tasks, four points each). The tasks themselves are good and close to telc/DTZ: 18 e-mails and 1 reader's letter.
- Missing: Goethe forum post (about 80 words), Goethe short formal message (about 40 words, e.g. excuse to the teacher), notice of termination, sick note, form.
- No model solution, no phrase bank, no "how it is graded" beside any task.
- Tasks run ahead of teaching: Vorteil/Nachteil (b1-15, b1-10), complaint (from b1-02), "bis Ende des Jahres erreicht haben" (b1-13).

**Speaking.** No task of any exam: no introducing yourself at B1 length, no picture description (DTZ Teil 2), no planning, no presentation, no reaction to a partner, no telc topic talk. The two practice tests on the site do contain telc and DTZ speaking cards, but no lesson prepares for them, and I found no link to them in the course pages.

**Practice tests**: telc-style B1 and DTZ exist; **Goethe/ÖSD B1, the only exam the lessons talk about, has none.**

---

## 7. Real errors found

| Lesson | Quote | Correction |
|---|---|---|
| b1-13 | "exactly like the modal verbs (Modalverben) from A2" | from A1 (a1-10, a1-13) |
| b1-03 | "You've already learned three grammatical cases ... Now you'll meet the fourth and final case" | Genitive was taught in a2-19: say "You know the basics" |
| b1-03 | gemäß in the word list among the genitive prepositions, no note | gemäß + **Dativ** (correct in c1-18); mark it or remove it |
| b1-09 | rule "After ein/kein/mein → -er/-e/-es in the Nominativ (feminine and neuter also in the Akkusativ), otherwise -en" | add "in the singular"; in the plural always -en (keine großen Kinder), as the lesson's own table shows |
| b1-15 | "nationalities like der Student and der Kollege" | neither is a nationality: der Türke, der Pole, der Franzose |
| b1-02 | "converting a sentence from active to passive turns the original direct object into the new subject", beside "Hier wird nicht geraucht" | add: verbs without an object form a passive without a subject |
| b1-02 | exercise 15 "Passiv Futur = wird gebaut werden" | form not in the lesson: teach it or take it out |
| b1-05 | "This three-way split doesn't exist when a connector is grammatically neutral and never moves the verb." | sentence has no meaning here; delete |
| b1-05 | table title "The Difference Between denn and weil" | the table also contains deshalb and trotzdem: "Verb position after four connectors" |
| b1-16 | table title "Conjugation of Modal Verbs in the Passive Voice" | no conjugation in it: "Modal verbs in the passive: one example each" |
| b1-17 | exercise 1 prompt "If he had studied more, he would have passed the exam." | answers contain only the second half; prompt should be "He would have passed the exam." |
| b1-11 | exercise 13 "Ich habe viele Fotos ___." (Partizip II) → gemacht | no verb given; geschossen, aufgenommen fit too: add "(machen)" |
| homework b1-06 Hören | "Nach der Probezeit wird ein fester Arbeitsvertrag angeboten" | misleading: the probation period is part of a contract signed before the first day. Better: "Der Vertrag ist unbefristet, mit sechs Monaten Probezeit." |

Language quality of the German sentences is otherwise good.

---

## 8. Verdict

| | Score | Why |
|---|---|---|
| Completeness | **5/10** | The listed grammar is there, but infinitive with zu, full Präteritum, als/wenn/bis, lassen and adjectives as nouns are missing, and so is most of daily life |
| Depth of explanation | **6/10** | Clear, friendly texts with the main error named each time, but often one idea in many words, few exceptions, tables without all forms |
| Practice | **3.5/10** | 312 short items, many give the answer away, none asks for an own sentence |
| Exam readiness | **3/10** | Good writing tasks and two separate practice tests; no lesson teaches a single exam part, a letter or a discussion |

**Best three**: b1-17 (clear, modal pattern, wish), b1-16 (word order main/subordinate clause), b1-04 (gender versus case).
**Weakest three**: b1-12 (review and exam lesson without review or exam), b1-10 (discussion lesson without discussion language), b1-06 (application lesson without a letter or CV).

**Study hours** (my estimate): 18 lessons × about 1.5 h = 27 h, 52 homework tasks about 20 h, so **45–50 h**. Going from A2 to B1 normally takes about **150–250 lessons of 45 minutes** plus homework. The level gives about a quarter to a third of that.

**To make it worth paying for**, in this order: (1) infinitive with zu + lassen, Präteritum, als/wenn/bis; (2) letters in two lessons with models; (3) three exam lessons (Goethe/ÖSD, telc, DTZ), speaking with phrases, a Goethe practice test; (4) offices, working life, health, housing/school; (5) every lesson to 30+ questions with transformation, text cloze and one free task; (6) about 800 words; (7) dialogues and announcements instead of the tenth voicemail.

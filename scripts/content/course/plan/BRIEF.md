# How to write a lesson (read completely before writing)

The course: German for people who come to Germany (partners, trainees, nurses, workers, students) from Morocco, Ukraine, India, Turkey, Iran, Latin America and many other countries. Adults. Many learned little grammar at school. They learn alone, on a phone. The course must be so complete that nobody needs a second book, and good enough that people would pay for it.

## Files
Each lesson has two files in `lib/german-data/deep/`:
- `<id>.json`: ALL German and nothing else. It is stored once for 15 languages.
- `<id>.en.json`: all explanations and translations in English, in exactly the same order.
Model to copy in structure and quality: `lib/german-data/deep/b1-19.json` and `b1-19.en.json`. Read both first. The frame for your level is `scripts/content/course/plan/<LEVEL>.txt`: your lesson must teach everything in its G line, prepare its E line and give a card to every word in its W and X lines. Also read the part about your topic in `scripts/content/course/audit/audit-<LEVEL>.md` (gaps and real errors of the old lesson; never repeat an old error).

Check with `node scripts/content/course/plan/check-lesson.mjs <id> [<id> ...]`. Zero ERRORs before you finish; look at each WARN.

## Base file (`<id>.json`)
- `id, level, titleDe`, `"draft": true`
- `dialogue`: `titleDe`, `lines` [[speaker, German, how to say it only if different (spelled letters)]] 6 to 10 short lines, `checks` 3 questions `{options: 3 German options, answer}`
- `steps`: 5 to 8. Each: `table` (optional) `{rows, say}`, `examples` 3 to 5 sentences, `checks` 2 or 3 `{show?, say?, options (3), answer}` (`say` = German that is heard, not shown: listening checks). `say` = number of the column that gets a sound button per row (0 = first), or a list with one German text per row, or leave it out.
- `reading` (optional, use it whenever the E line names reading or writing): 1 to 3 short real-life texts: `{kind: "sign"|"ad"|"mail"|"chat"|"note"|"form", titleDe?, de, checks}`
- `mistakes`: 5 to 7 `[wrong, right]`: mistakes real learners make
- `cloze`: text with `{0} {1} ...` and `gaps` [[options], answer], 5 to 7 gaps, a real message or story
- `produce`: `starts` 4 to 6 [[German beginning or question/card, a sample answer]], `min`, `max` (words), `model`
- `words`: [German with article, kind (noun/verb/adjective/adverb/phrase/expression), example sentence, plural or "", forms or ""]. Verbs that are irregular: forms like "fährt, ist gefahren" (at A1 give the er-form if it changes, and the past form only from lesson a1-26 on); case like "+ Dativ". Countable nouns always with plural "die Tische".
- `also`: other right answers for exercises, key = number of the exercise (from 1)
- `practice`: 26 to 32 items, see below

## Text file (`<id>.en.json`)
Same order, same number. `title` ("English — Deutsch"), `intro` (2 to 4 sentences, why this matters), `goals` (4 to 5, "say ...", "ask ..."), `dialogue {scene, lines, checks}`, `steps [{title, text, note?, head?, tableCells?, examples, checks}]`, `reading [{task, checks}]`, `mistakes [why]`, `cloze {task, why[]}`, `produce {startsTask, startsText[], task, points[], check[]}`, `words [[meaning, example translated]]`, `practice [[task, why]]`.
- Every check is `[task, why it is right, why wrong option 1, why wrong option 2]`, wrong options in the order of the base file.
- `tableCells`: one entry per column, `null` or a list with one text per row; the text is added after what stands in the base cell. A column with only translations has "" in the base. `head`: one header per column.
- `note`: ONLY place for a comparison with English. The rest must work when translated into Arabic, Turkish, Hindi or Chinese: no "as in English", no English word play, no idioms.

## Exercise kinds (`practice`)
["choice",[3 options],answer] · ["hear",audio text,[3 options],answer] (listens, then chooses: sounds, numbers, times, meaning) · ["gap","sentence with ___ . (base word)","answer"] · ["listen",audio,"sentence with ___",missing word] · ["match",[[left,right] x4 or 5]] each left has exactly one possible right · ["order","words in the right order, with commas, without full stop"] 4 to 8 words, only one correct order or the others in `also` · ["rewrite","prompt … ","whole right sentence"] · ["speak","sentence"]
Mix: at least 3 hear/listen, 3 order/rewrite, 2 speak, at most 10 choice. Order: first recognise, then form, then whole sentences; the last 6 mix the lesson with earlier lessons of the level. At least 80 % train the grammar or phrases of this lesson, the rest its words.

## Rules that decide about quality
1. **Only known German.** Sentences use words and grammar of this lesson and earlier ones in the frame (order of the file). Something unavoidable gets a word card or stands in the dialogue with translation. No subordinate clauses, past tense, dative etc. before the lesson that teaches them, except fixed phrases that the frame allows.
2. **One small idea per step.** Example first, then the rule, then the table. Short sentences. Explain each grammar word at its first use in simple words. A1/A2: 60 to 160 words per step; B1 and up: 90 to 220.
3. **True rules.** No "always/never" that is false. Name the exceptions a learner meets at this level. The lesson must not break its own rule.
4. **One right answer.** The other two options must be wrong for a reason you can state, plausible, and typical learner mistakes. Two options must not both be possible. The answer must not be visible in the task, and a practice sentence must not already stand word for word in the lesson (dialogue, table, examples, word cards).
5. **Typed answers:** think of every other correct answer and put it into `also` (capitals, punctuation and ae/oe/ue/ss are ignored automatically).
6. **Natural German** as people really speak and write it in Germany today. Correct spelling and commas (rules of 2024/2025). „Quotation marks" German style inside German, “English” in English.
7. **Real life.** Adults in Germany: work, office, course, neighbours, doctor, shop, children. No school children as main persons. Respectful; no clichés about countries or religions. No real companies, no real phone numbers (use 0221 000000-style numbers), no real addresses.
8. **The people of the course** (use them, keep the facts): **Amina** Haddad, 27, from Morocco, trains as a nurse in Cologne, speaks Arabic and French. **Oleh** Koval, 34, from Ukraine, driver, married to **Iryna**, daughter **Sofia** (6). **Priya** Nair, 29, from India, came to her husband **Arjun** (software developer), looks for work, vegetarian. **Diego** Rojas, 22, from Colombia, trainee cook. **Frau Berger**, teacher of the German course. **Herr Keller**, landlord. **Jonas** Weber, 30, from Cologne, Amina's colleague; his sister is **Lena**, her son is **Ben**. New persons are allowed where needed, but first look here.
   New in A2 (keep the facts): **Leila**, in the course with Diego, from Iran, one year in Cologne, was a doctor there and wants to work in a hospital; husband, one son, one daughter; practises German with a retired neighbour (a woman). **Tim**, Diego's flatmate (never Ben). **Petra Sommer** (Frau Sommer), Oleh's boss: do not use the name for anybody else. **Marek Nowak**, driver, Oleh's colleague and friend. **Elif** Aydin, friend of Iryna; an Elif is also the experienced nurse who works with Amina (came to Germany at 25, wanted to be a police officer as a child): do not add more facts that make two people of her. **Frau Lindner**, Sofia's class teacher. **Herr Schmitt**, Priya's neighbour in the house. **Herr Yilmaz**, sports club and neighbourhood. **Herr Winter**, head teacher of Jonas's old primary school. Small facts: Priya went to a girls' school in Kochi; Diego was born in Bogotá and was a child in a village; Oleh lived in Bonn for two years before Cologne.
9. Never put an answer key or explanation that gives away the answer in `show`.
10. Explanations sound like a friendly teacher: plain, concrete, no filler, no praise, no exclamation chains, no "Let's dive in". Never call something easy.
11. Bold with **...** only for the German form or word that matters. New paragraph = \n\n, list lines start with "• " or "1. ".
12. JSON must be valid UTF-8; no BOM. Write files with the Write tool or a Python heredoc; use „ “ inside German strings, not straight quotes.

Before you hand in: read every German sentence once more as a native speaker, solve every exercise yourself from the text, and compare each answer with the explanation.

## What the strict reviewers corrected most in A1: avoid it from the start
- **Order exercises with a second right order** (time first, adverb moved, nicht/gern in another place). Give the first word in the task or list every right order in `also`.
- **"Wrong" options that people really say** (Ich bin 34 Jahre; wie viel Personen; nicht gern am Abend). A wrong option must be a clear mistake for every native speaker.
- **The answer is visible**: in the cloze text, the step title, the table directly above, or it is the only option of its kind.
- **Rules without their limits** ("the only verb", "always", "never"): name the exceptions the learner meets soon, or write "almost always".
- **Words and forms used before they are taught** (cases on word cards, weil in options). Check every example against the order in the frame.
- Two options (richtig/falsch, a/b) are not mixed on the page: always richtig first; spread the right answers. The statement stands in `show`.
- Step checks can be listening checks: `{say: "German heard", options, answer}`. Use one or two per lesson where hearing matters.
- No internal names (a1-07) in the texts: say "the lesson about nicht and kein".
- Nothing English in the base file, no English comparison outside `note`.
- Dates must fit the calendar of 2027 if weekday and date stand together.

## What the reviewers corrected most in A2, and what is new in B1
- **Two right answers in the gap or cloze**: ob/wann, war/ist gekommen, deine/eure, wenn/weil. Put in the word that makes only one possible, or list the others in `also`.
- **The answer stands directly above** (check after a table with the same verb). Use a verb or noun that the step did not show.
- **"Wrong" options that are real German** in another sense (sich freuen an, bedanken bei). Look it up before you call it wrong.
- **Reasons that don't fit** their option, or a wrong case name in the reason (der längste Fluss is nominative).
- **Facts about people**: check the persons list and the A1/A2 lessons; an only child has no brothers and sisters. In B1 several months have passed: Sofia goes to school, Amina is in the second year of training, Priya still looks for work (she applies in b1-06 and works in an office from b1-30 on), Leila waits for the recognition of her profession as a doctor. Keep to it; where the frame says that Sofia starts school, take a child of another family.
- **New small facts in B1** (keep them): a cousin of Diego marries a German woman in Cologne; Diego's grandfather has died; a niece of Marek married in Poland; Diego and Tim once had a quarrel and made up. Tim has a job offer from Hamburg. Herr Schmitt is called Gerhard; he had a small kitchen fire and Priya helped. Two different women are called Lena: Jonas's sister (house with garden, son Ben) and Diego's flatmate; always say which one. Mateus (Brazil, works in a bakery, two years in Cologne) joins the B1 course. Carla is a colleague of Amina, her husband is Mehmet. Familie Vogt: neighbours of Priya and Herr Schmitt. Ben is a small boy. Nadja and Sara work with Diego in the kitchen (Sara is new). Karin Wolf leads a repair project. The Kovals' car was stolen once and found again. Ines is in the B1 course (allergic to nuts). Frau Aksoy: another neighbour of Priya. Tim doesn't like pork. Amina starts climbing in Jonas's club. Mateus took the train to Vienna in autumn. Oleh, Iryna and Sofia went camping last summer. Leila's neighbour can't walk far and needs a car. Monika, a colleague of Amina and Jonas, retires. In the B1 course: Olga (may not eat nuts) and Karim (has a broken leg). From b1-31 to b1-34: Herr Ahrens (patient), Paulo, Rosa and Rafael Duarte (family), Julia Peters (class teacher), Salma Idrissi (teacher from Morocco), Carla and Paolo (Iryna's friends in Freiburg). Diego burned his hand at work last year; Marek hurt a knee on the stairs; Priya has her certificate evaluated; Leila attends a Tuesday seminar and waits for a Bescheid; Priya and Arjun visited Münster; Iryna's gym contract ends 31 August 2027. From b1-36, b1-13 and b1-12: Nadja (works in the kitchen with Diego, six years here, has a settlement permit, wants to become German); Mateus is offered an apprenticeship from 1 August; Frau Sommer's firm gets three electric lorries in March and looks for a driver; Leila, Mateus, Oleh and Priya keep meeting after the course. From b1-28, 29, 06, 30: Priya's permit is valid until 20 August 2027, Bachelor in Wirtschaft in Kochi 2016 to 2019, customer service in a furniture firm July 2019 to March 2025 (led three people), German courses in Cologne since May 2025, applied on 9 June 2027 to Möbelwerkstatt Holm (boss Karin Holm, 30 hours, from September), interview 6 July; Oleh rents from Herr Keller (heating broken in January, damp wall); patient Herr Vogel. From b1-37 to 39: Mateus takes the Goethe exam (needs B1 for a training place), Oleh takes telc B1 and practises with Leila, Iryna takes the DTZ with a new partner, Yusuf Demirel (Turkey, tiler, works in a warehouse, one son, Cologne); listening is Priya's weak part.
- **Facts about law, offices, money, exams**: only what the frame names, compared with an official page (gesetze-im-internet.de, bamf.de, arbeitsagentur.de, verbraucherzentrale.de) on the day of writing. No amounts that change every year. Exam facts only from ../audit/official.md.
- **B1 texts must carry the level**: from b1-28 on a real text of 120 to 220 words (letter, notice, mail, article, phone call) in the lesson, with questions about meaning, not about finding the same word again. Model texts for writing: about 80 words, with greeting and closing where the exam wants them.
- **Listening**: 4 to 7 hear/listen items per lesson; longer listening texts are heard as a whole, so the question must be answerable from meaning.
- **Spoken German next to written German**: name it where people speak differently (weil with the verb second, wegen dem, Präteritum in the north); mark it as spoken, never as the exam form.
- B1 explanations stay in plain English; the learner reads them in the mother tongue. Difficult grammar gets one more example instead of one more term.

Helper scripts and notes only in your own folder scripts/content/course/plan/tmp-<your first lesson id>/ (never directly in a shared scratch folder: others use the same names). Delete only this folder when you are done.

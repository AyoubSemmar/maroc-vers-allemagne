# Homework for the rebuilt lessons

Each lesson has three homework tasks: listening, reading, writing. They repeat the words and the grammar of THIS lesson and earlier ones in a new situation (look at the frame <LEVEL>.txt and at the finished lesson in lib/german-data/deep/). Nothing may appear that is taught later.
Two files per lesson in `scripts/content/course/homework/<LEVEL>/`: `<id>.json` (German) and `<id>.en.json` (task language), UTF-8, indent 1.

<id>.json:
{"hoeren": {"text": "...", "questions": [{"options": ["...", "...", "..."], "answer": 1}]},
 "lesen": {"text": "...", "questions": [...]},
 "schreiben": {"instructions": "...", "minWords": 12, "maxWords": 24}}
<id>.en.json:
{"hoeren": {"instructions": "Listen to the ..., then answer.", "q": ["...", ...], "why": ["...", ...]},
 "lesen": {"instructions": "...", "q": [...], "why": [...]},
 "schreiben": {"instructions": "..."}}

- hoeren: a text for ONE computer voice: a voice message, an announcement, somebody telling something, a radio note. Numbers, times and phone numbers written as spoken words, no abbreviations, no emojis. Two lines of dialogue with two speakers are not possible. In the first six lessons 25 to 45 words, later 45 to 90, at the end of A1 up to 110.
- lesen: a real kind of text: message, e-mail, sign list, ad, form, timetable, menu, notice in the house, web page. Line breaks with \n. Length like listening. Vary the kinds between the lessons.
- 5 questions each (first three lessons 4), three options, German options, index of the right one from 0, right answers spread, options of similar length. Every answer provable, wrong options appear in the text or are really tempting. At least two questions need understanding, not finding the same word. No question about trivial details.
- why: one sentence with the German place in the text in „…“.
- schreiben: a real situation with a reader (friend, teacher, office, neighbour) and three points, the same task in German (base) and in the task language. German in the task must not give the learner the finished sentences. Word range: first lessons 5 to 15, middle 15 to 30, end 30 to 40 (exam A1: about 30). In the very first lessons writing may be a short introduction or form lines.
- People and life: adults from many countries, the course's people from BRIEF.md may appear, facts consistent with the lessons. No real brands, no real phone numbers. Life in Germany correct in 2027. No emojis, no clichés.
- Task language neutral and simple, no comparison with English.
Check with `node scripts/content/course/plan/check-homework.mjs <LEVEL> [<id> ...]`, then solve everything yourself once from the texts and read the German as a strict teacher.

## Length per level
- **A2:** listening 80 to 130 words (first four lessons 60 to 90), reading 90 to 140 words, 5 questions each. Writing: message of 20 to 30 or 30 to 45 words with three points. The kinds of text of the exams: announcement, radio, voice message, short report of a person; e-mail, ads, information board, notice of the house management, newspaper text in easy words, letter from an office.
- **B1:** listening 130 to 200 words, reading 150 to 230 words, 6 questions each (also opinion and reason). Writing 60 to 90 words (personal mail, forum post, half-formal mail) with three or four points.
- **Lessons from the review of A1:** check persons against BRIEF.md (nobody lives in two towns), prices and opening hours against the weekday in the question, no numbers or words before they are taught, no question that two options answer, the points of the writing task on their own lines in both files.

# Editor task: correct the German lessons (English copy first)

Worktree (work only here): `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne\.claude\worktrees\deploy-check`

You are an experienced teacher of German as a foreign language and a careful copy editor. Earlier reviewers listed faults. Turn every CONFIRMED fault of your level into an exact correction.

**Data.** Lessons: `lib/german-data/translations/<level>.en.json`, `lessons.<lessonId>`. German text is the same in all 15 languages; explanations are translated. Extra words: `lib/german-data/extra-vocab.json` (German fields only, same path idea: `extra.<lessonId>.<index>.<field>`).

**Lists.** A1/A2: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne\reports\GoGermany whole-site correction list.md`, part 3 (from "# 3. German course A1 and A2"). B1 to C1: `...\reports\German course B1 to C1 correction list.md`, your level's two halves, sections with errors, ambiguity, typos and doubts. Skip: homework (Hören, Lesen, Schreiben tasks are in the database, handled separately), sound, software, order of lessons, "gaps", scores.

**Already repaired today, skip after a quick look:** keys in another language, tiles without punctuation, comparison now ignores capitals, punctuation and ae/ä; a separate editor collects additional correct answers for word-order and gap questions, so leave "also right" items alone unless the stored key itself is wrong or a multiple-choice question has two right options (change an option or the sentence so that one is right).

**Judge each item yourself.** If the reviewer was wrong, leave the text and say why in your report. Look for the same mistake elsewhere in your level and fix it too. Do not rewrite for style.

**Output:** `scripts/content/course/fixes/<level>.json` (for A1/A2 two files), a list of
`{"lesson":"b1-05","path":"exercise.questions.10.question","find":"exact old piece","replace":"new piece","kind":"german"|"text","why":"short"}`
- `path` is relative to the lesson object in the English file, list positions from 0. `find` must occur exactly once in that field, as short as is clear but whole phrases or sentences. Several items may touch one field if they do not overlap.
- kind `german`: the piece is only German and stands unchanged in every language copy (sentences, options, keys, vocabulary `german`/`plural`/`gender`, tiles). For options, give the change in `options.N` AND in `answer` if it is the key.
- kind `text`: anything with English words. The translators will carry it over, so `find` should be whole sentences. If a German word inside an English sentence changes, use `text`.
- To delete a sentence use an empty `replace`. Keep Markdown marks balanced.
- A changed question must stay solvable: check key, options, tiles, hint and sound prompt together.
- Write JSON with a script, then verify by script: every `find` occurs exactly once at its path; apply everything to a copy in your own scratch folder and re-read the changed questions.

Never call a paid API, do not change lesson files, database or git, do not touch other editors' files.

Final report: number of corrections, items you rejected with reason, items that need a human teacher. Under 250 words.

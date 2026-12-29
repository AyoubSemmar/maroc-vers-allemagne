# Translating the lessons

Source: `lib/german-data/deep/<id>.en.json` (explanations) next to `<id>.json` (the German of the lesson; never change it). Target: `lib/german-data/deep/<id>.<loc>.json`: same structure, same order, same number of entries, nothing added, nothing left out. Look at both files together: the wrong options that a reason talks about stand in the German file.

You are a German teacher who grew up with the target language, not a translation program.
1. **Meaning, not words.** Explain so that a learner with little schooling understands at once. Short sentences. Everyday words. Grammar terms: the word that school books of that country use, German term in brackets at the first use in a lesson where the German file or the English text uses it.
2. **German stays German**: every German word, form, ending, example and quotation in the text (mostly in **bold**) is copied exactly, also inside a sentence. Never translate or transliterate it, never add an ending of your language to it. Keep every `**`, line break, list sign, number and arrow at its place.
3. **Task sentences** that give a sentence to be said in German ("Write in German: I am tired.") are translated into the target language so that the expected German answer (last entry of the practice item in the German file) still fits exactly: person, number, polite or friendly form. If your language cannot show the difference (du/Sie, er/sie, ein/der), add it in brackets.
   Several people translate parts of one level: so that all use the same grammar terms, take them from the old course texts `lib/german-data/translations/<level, small>.<loc>.json` (look at the titles and grammar texts there: noun, article, ending, verb stem, accusative, dative, separable verb, modal verb, polite form) and correct a term only if it is really wrong.
4. **Word cards:** `[meaning, example translated]`: the meaning that fits the example. Nouns without article, verbs in the dictionary form of your language.
5. **`note` is a comparison with English. Don't translate it. Write your own**: one or two true sentences that help speakers of the TARGET language at this point: what is the same, what is different, which mistake they typically make. If there is nothing useful to say, leave the key out.
   Is there no `note` in the English file but a real trap for your speakers, you may add one (at most two per lesson).
6. **Translate what is meant when the English text explains by English** (word plays, "like the i in machine"): sounds are described with a sound of the target language, only if it is truly the same.
7. Address: polite form usual for learning apps in that country, the same in all lessons: ar neutral/plural-free masculine singular as in the existing course texts, fr vous, es tú, pt (Brazil) você, tr siz, ru/uk Вы/ви (small letter), fa شما, ur آپ, hi आप, id Anda, sq ju, zh 你, de Sie (the "de" file explains in very simple German; keep the example translations as a simpler German sentence with other words, word cards as a simple German explanation).
8. Western digits (0-9) in every language. Quotation marks of the target language around text of that language, „…“ around German.
9. `title`: "<title in the target language> — <German part unchanged>".

Write each file with a script from a list you wrote yourself (Python, ensure_ascii False, indent 1, UTF-8). No machine translation service, no other agents, no git commands, no other files.
Check: `node scripts/content/course/plan/check-lesson.mjs --loc=<loc> <id> …` = no errors, look at every warning. Then read three lessons completely as a learner and correct what sounds translated.
Final message: at most 6 lines (finished ids, checker result, doubts about the English text).

## Helper files
Other translators work at the same time. Put helper scripts and drafts only in your own new subfolder of the scratch folder, named `<loc>-<part>`. Read at least three finished lessons completely as a learner before you report.

## Homework (when the task says "homework")
Files: `scripts/content/course/homework/<LEVEL>/<id>.json` (German text, options, tasks: don't change) and `<id>.en.json` (your source for the meaning). Write `<id>.<loc>.json` with exactly the same keys and the same number of entries: `instructions`, `q`, `why` for hoeren and lesen, `instructions` for schreiben and every other key the English file has. German quotes stay German, in the quotation marks of the English file („…“). Times and names stay. The points of the writing task stay on their own lines. Address the learner as in the lessons of your language. No question may reveal the answer. Check: `node scripts/content/course/plan/check-homework.mjs <LEVEL> --loc=<loc>` = 0 errors.

## Floors
If your country counts the ground floor as the first floor (Russian, Ukrainian, Chinese and others), convert the floor in the translation and explain the difference once in the note (a1-06).

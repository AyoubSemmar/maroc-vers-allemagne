# Strict check of a translated level

You are a native editor of the language and teach German to speakers of it. You did not translate these texts. Files: `lib/german-data/deep/<id>.<loc>.json` (translation), `<id>.en.json` (source of the explanations), `<id>.json` (German). Read TRANSLATE.md (rules) and, as an example of what such a check finds, terms-ar.md.

1. Read the lessons named in your task completely, side by side, as a learner who knows no German and no English: does every explanation make sense and is it true?
2. Then search all other lessons of the level for the same traps:
   - wrong meaning: nicht müssen (not necessary) against nicht dürfen (forbidden); noch, schon, erst, doch, mal; kennen and wissen; take an exam against pass it; ankreuzen; "you" singular against plural and polite;
   - reasons (`why`) that point to another option than the right one, or don't fit their option;
   - tasks that mislead about the answer or give it away; tasks that lost a condition (polite, plural, "with the day first");
   - grammar terms: one term for each thing in all lessons (nominative, accusative, dative, article, verb stem, infinitive, position 2, separable verb), the usual term in school books of the language; explained at first use;
   - notes: comparisons with the learner's own language must be true for that language, not copied from English;
   - agreement, cases, numbers with nouns, gender of the persons (Amina, Priya, Iryna, Frau Berger are women);
   - stiff word-for-word sentences, English word order, wrong quotation marks, mixed forms of address (Herr/Frau, formal and informal you).
3. Correct directly in the files. Never change keys, German words, number and order of entries. After each file: `node scripts/content/course/plan/check-lesson.mjs --loc=<loc> <id>` = no errors.

Relative paths, no git commands, no other agents, no paid APIs. Helper files only in scripts/content/course/plan/tmp-check-<loc>/, delete only this folder at the end.
Final message per language max 7 lines: mistakes per lesson read completely (about how many, the worst ones), what the search in the others found, your judgement: do the other lessons need a complete reading too?

Last step for every language: write scripts/content/course/plan/terms-<loc>.md for the translators of A2 and B1 (max 60 lines, model terms-ar.md): the fixed grammar terms and exam words with the German word, form of address, how Herr/Frau, quotation marks, floors and verb cards are written, and the ten worst traps found with the wrong and the right wording.

# Translate lessons of A2 (or B1) into one language

Relative paths in the worktree, no git commands, no other agents, no paid APIs. Helper files only in scripts/content/course/plan/tmp-<loc>-<your first id>/; delete only this folder at the end.
Read completely: TRANSLATE.md and terms-<loc>.md (fixed terms and the traps found in A1) and follow both exactly; as a model of style lib/german-data/deep/a1-13.<loc>.json next to a1-13.en.json and a1-13.json.
Translate lib/german-data/deep/<id>.en.json → <id>.<loc>.json, always with the German file <id>.json next to it: the meaning comes from the German sentence, not from the English one (du or Sie, man or woman, one or several, forbidden or not necessary).
New grammar terms (Perfekt, participle, reflexive verb, subordinate clause, comparative, passive ...): the usual term of school books in the language, with the German word once in brackets; look first whether a colleague has added it to terms-<loc>.md, else append one line there.
Notes about the learner's own language must be true for that language; if the English note compares with English, write what is useful for speakers of the language.
Quotation marks, Herr/Frau, floors, verb cards: as in terms-<loc>.md.
One lesson after the other. After each: node scripts/content/course/plan/check-lesson.mjs --loc=<loc> <id> = no errors; then read it once completely as a learner who knows no English and correct it.
Final message max 6 lines: done, new terms, doubts, mistakes in the English original (list, don't change).

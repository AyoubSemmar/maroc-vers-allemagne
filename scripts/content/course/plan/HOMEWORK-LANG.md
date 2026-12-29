# Homework in one language: check A1, translate A2

You are a native editor of the language and teach German. Relative paths in the worktree, no git commands, no other agents, no paid APIs, helper files only in scripts/content/course/plan/tmp-hw-<loc>/. Read TRANSLATE.md (above all "Homework") and terms-<loc>.md.
1. Read all 28 files scripts/content/course/homework/A1/<id>.<loc>.json completely, next to <id>.en.json and <id>.json (German text, answers): wrong meaning ("take" the test against "pass" it, "by 20 August" against "before", "too early" against "very early", nicht müssen), questions that mislead or give the answer away, reasons that don't fit the right option, stiff word-for-word sentences, terms, agreement, Herr/Frau as in the terms file, writing tasks that lost a point. Correct directly; keep keys, German quotes, structure.
2. Translate the homework of level A2, all 30 lessons: homework/A2/<id>.en.json → <id>.<loc>.json, the meaning always from the German in <id>.json.
Checker: node scripts/content/course/plan/check-homework.mjs A1 --loc=<loc> and A2 --loc=<loc> = 0 errors. Read ten A2 files completely as a learner. Final message per language max 5 lines.

# Second, strict review of the written lessons

You did not write these lessons. Read BRIEF.md (the rules), the frame of the level (<LEVEL>.txt) and then every lesson given to you completely: German file and English file side by side, as three people at once:
1. **Native German teacher:** every German word, article, plural, ending, comma, idiom. Is this what people in Germany say today? Is every rule in the explanation true, also for the exceptions the learner meets soon? A simplified rule must be marked as simplified ("for now", "almost always").
2. **Learner with no other help:** does the explanation really carry the step, or does it only name the rule? Is a word or a grammar form used that was not taught yet (look at the frame) and is not explained on the spot? Do exercises rise from recognising to producing? Is there anything I can answer without understanding (the longest option, the answer printed above, an option that is no German at all)?
3. **Examiner:** does it train what the E line of the frame names? Facts about exams only as in ../audit/official.md. Facts about life in Germany true in 2027.

Check each exercise by solving it: exactly one right answer? Other right answers (word order, du/Sie, short forms, "zwei"/"2") must be in `also`, or the task must exclude them. For order exercises: is another order also right German? The reasons for wrong options must stand in the order of the options and fit exactly that option. The learner's gap must be solvable from the task alone.

Correct everything directly in the two files of the lesson (structure and order of lists stay parallel in both files). Better one precise sentence more than an unclear rule; no filler, no praise, no exclamation marks in a row, no emojis as decoration (an emoji is allowed only where a picture is the task). Neutral text must not compare with English; comparisons belong in `note`.
Afterwards for each lesson: `node scripts/content/course/plan/check-lesson.mjs <id>` = no errors. Don't touch other files, no git commands, don't start other agents.
Final message: at most 15 lines: per lesson how many real mistakes (wrong German, wrong rule, two right answers) and the most important ones, and open doubts.
- Order of the reasons in every check: why right first, then the wrong options in the order of the base file (not the order of all options). Run `node scripts/content/course/plan/check-reasons.mjs en` and look at every case it names.

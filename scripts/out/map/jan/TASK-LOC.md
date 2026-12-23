# January sweep: the same small edits in the other languages (find → replace)

The 2027 salary limits are now OFFICIAL, valid from 1 January 2027: EU Blue Card €53,100 (general) and €48,108.60 (shortage occupations, recent graduates, IT); experienced workers (§ 6 BeschV) €47,790; first skilled-worker permit from age 45 €58,410. The ZAB Statement of Comparability costs exactly €208.

Your input file: { "<id>": { "<key>": { "en_old": "…", "en_new": "…", "<locale>": "<live text in that language>" } } }.
"en_old" is the English passage before the correction, "en_new" after it. Make the SAME correction in each language given, with the smallest edit that reads naturally in that language:
- Remove the words for "expected", "about", "not yet published", "our calculation", "once the Interior Ministry publishes them", "check the official figure", exactly where the English removed them.
- If the language already lacks the wording that the English removed (translations were sometimes shortened), and the passage is already correct, leave it out and list it in your report.
- Keep the number format already used in that text (53.100 €, 53 100 €, €53,100, 5.31万 …). Keep all other figures, links, names, bold markers and wording. No style edits.
- ZAB fee: the local form of "around €200 (check ZAB's current fee)" → the local form of "€208".
- Do not write "now", "new" or "currently" about these limits.
- Check grammar after the edit: agreement, case endings, verb at the end, commas, leftover brackets or conjunctions. In zh keep full-width punctuation. In ar keep a space between a letter and an opening bold marker.
- Titles stay at 65 characters or fewer, summaries at 155 or fewer.

Output: a JSON array [{ "id": 142, "key": "c12", "loc": "fr", "find": "<exact text copied from the passage>", "replace": "<new text>" }]. "find" must occur exactly once in the passage; copy it character for character (non-breaking spaces included). Several edits per passage are fine if they do not overlap.
The input can be long: work through it in parts and write the output file in parts if needed (then join them).
Check: node scripts/out/map/jan/check.cjs loc <your input file> <your output file>  → must print OK; look at every "digits", "spacing?" and "NOT EDITED" line.

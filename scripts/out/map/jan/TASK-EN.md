# January sweep: English edits (find → replace)

The 2027 salary limits are now OFFICIAL (Federal Foreign Office, digital.diplo.de/blaue-karte), valid from 1 January 2027:
- EU Blue Card: €53,100 (general), €48,108.60 (shortage occupations, recent graduates, IT specialists)
- Experienced workers (§ 6 BeschV / § 19c (2)): €47,790
- First skilled-worker permit from age 45: €58,410
The ZAB Statement of Comparability costs exactly €208 (zab.kmk.org, checked 23 December 2026).

Your input file lists passages of live articles: { "<id>": { "<key>": "<text>" } }. The articles still call these figures "expected", "about", "not yet published", "our calculation", "once the Interior Ministry publishes them", or say the ZAB fee is "around €200".

Write the smallest edit that makes each passage correct and natural:
- "expected €53,100 / €48,108.60 in 2027" → "€53,100 / €48,108.60 in 2027"; "the expected 2027 threshold" → "the 2027 threshold"; "about €47,790 expected for 2027" → "€47,790 in 2027"; "about €48,109" → "€48,108.60".
- Drop "once the Interior Ministry publishes them", "official notice pending", "check the official notice" and similar. Drop explanations that only justified the estimate (for example "the pension ceiling is confirmed at €8,850 a month, so …") or shorten them to a plain fact ("The limits follow the pension contribution ceiling, €8,850 a month in 2027").
- A passage that says "2027 figures were not yet published" gets the real figure for that case instead.
- Review lines in italics ("*Reviewed December 2026 …*"): remove only the part about unpublished or expected salary limits; keep the date, the name and everything else. If nothing else is left after the name, end the sentence there.
- ZAB: "around €200 (check ZAB's current fee)", "about €200", "about €200–210", "about €200–208 in 2026, according to state portals" → "€208".
- Keep 2026 values where they stand. The text must read well both before and after 1 January 2027, so do not write "now", "new" or "currently" about these limits.
- Do not change anything else: no other figures, no links, no names, no style edits. Do not add bold or remove needed bold. If a passage needs no change (a false hit), leave it out.
- If the correction changes a conclusion in the passage (for example an offer that is now clearly above or below the limit), say so in your report and adjust only the words that are wrong.
- Titles stay at 65 characters or fewer, summaries at 155 or fewer.

Output file: a JSON array [{ "id": 142, "key": "c12", "find": "<exact text from the passage>", "replace": "<new text>" }]. "find" must occur exactly once in the passage (include enough words). Several edits per passage are fine if they do not overlap. An empty "replace" is allowed.
Check your file with: node scripts/out/map/jan/check.cjs en <your input file> <your output file>

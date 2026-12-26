# Task: carry verified English corrections into the other languages

Input
- `scripts/out/map/r12/edits-r12.json`: per article id, a list of `{field, old, new}` for the English text.
- `scripts/out/map/src/<id>.json`: the live row. English is in `translations.en`; other languages in `translations.<loc>`; Arabic is the base row (`title`, `summary`, `content`, `faqs`) unless `translations.ar` exists.

For each article and locale you are given, find the passage that corresponds to each English `old` and write the corrected passage in that language.

Output: one file per article and locale, `scripts/out/map/r12/edits/<id>.<loc>.json`:
`[{"n": <index of the English edit, from 0>, "field": "content"|"faqs", "old": "<exact text copied from the live translation>", "new": "<corrected text>"}]`

Rules
1. `old` must be copied exactly from the src file and occur exactly once in that field (for faqs: in one question or answer). Make it longer if it is not unique. Check this with a Node script.
2. Change only what the English edit changes. Keep the surrounding wording, links, table columns and line structure.
3. Do not skip an edit. If the translation has no matching passage, or already says the right thing, add `{"n": …, "skip": "<reason>"}`.
4. Same facts, amounts, links and hedges as the English `new`; use the number format the translation already uses. Western digits in every language.
5. Follow the "Translations" section of `scripts/content/WRITER-BRIEF.md` for terms and style. Persian and Arabic write city names in their own script.
6. If you notice another error next to an edit, report it; do not change it.
7. Finish with a Node check: apply all edits in memory, then confirm that link count, table lines and H2 count are the same as after the English edits compared with the English original.

No database, git or paid API. Do not edit any other file.

Extra rules for this set (new passages for more searches, December 2026)
- Most edits insert a new section before an existing heading (`old` = the heading line, `new` = new section + the same heading). Translate the whole new section, with tables and links. Use the heading exactly as it is in your language's live text.
- "field" may also be "summary": at most 160 characters, count with [...s].length.
- German letter lines, office names, addresses, form names and German search words stay in German. In the German version of article 160 the table's second column becomes a short hint what to write there instead of a translation.
- Headings and questions should use the words people in your language really type (for example "Anerkennung ausländischer Schulabschlüsse" in German, "diploma denkliği" in Turkish).
- Article 440, "10 years" section: strictly neutral, exactly the facts of the English text.
- Bold that starts with €, § or a bracket directly after an Arabic or Chinese letter does not render: put a space before the **.
- English is the base row for article 439 (translations are es, pt, de).

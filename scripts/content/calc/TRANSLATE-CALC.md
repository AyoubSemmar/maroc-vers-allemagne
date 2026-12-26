# Translating the ten calculators

Work in this git worktree root. Don't commit, no paid APIs, don't edit lib/, app/ or messages/. Write the translations yourself, no translation service.
First read `scripts/content/tool-i18n/TRANSLATE.md` (style, form of address: hi आप, zh 你, the rest as listed there) and, if it exists, two blocks of `lib/tool-i18n/<lang>.json`.

Source: `scripts/content/calc/todo-<lang>.json` = tool -> list of English texts. Every one is a key, copy it exactly.
Output 1: `scripts/content/calc/out-<lang>.json` = {"<tool>": {"<English>": "<translation>"}}, UTF-8, indent 1, written with a script.
Output 2: `scripts/content/calc/names-<lang>.json`, same keys as `names-en.json`: "name" is the short name of the tool as people search for it (max 40 characters), "desc" at most 90 characters.

Rules for these texts
- This is how readers find the page: use the words people of this language really type. German is searched most of all, so in the titles keep the German word in brackets when the reader is likely to know it (Abfindung, Krankengeld, Minijob, Brutto), with the own word first.
- Page titles here have NO " | GoGermany" ending, don't add one. Titles (the first text of each tool): at most 60 characters. The second text of each tool is the description: at most 155 characters.
- Numbers keep their value, digits 0-9. Write numbers the way the language does (1.234,56 in German, Spanish, Turkish, Portuguese, Indonesian, Albanian; 1 234,56 in French, Russian, Ukrainian; 1,234.56 in Hindi, Chinese, Urdu). Arabic: 1,234.56. The number of digits must stay the same.
- "x" in formulas becomes ×, "/" may become ÷ or : if that is usual. "to the power of" as people say it in school.
- Law names and paragraph signs stay German. Official German words get a short explanation once per tool.
- "you" is the reader. Short sentences. No machine-like word order. Yes/no buttons and field names short: they stand above input fields on a phone.
- `{n}`, `{min}`, `{max}`, `{rate}`, `{year}`, `{list}`, `{date}` stay, no endings attached. "{n} month(s)", "{n} weeks", "{n} days", "from {n} years" must sound right with 1, 2, 5 and 12: use a short form if needed (мес., нед.).

At the end check with a script: every key there, none extra, placeholders and digits the same, titles and descriptions within length. Then read everything once as a native speaker and fix it. Report in under 120 words: number of texts, doubts, English texts that are wrong or unclear.

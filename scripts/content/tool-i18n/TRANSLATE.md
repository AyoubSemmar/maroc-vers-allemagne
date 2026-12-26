# Translating tool texts

Work in this git worktree root. Don't commit, no paid APIs, don't edit lib/ or app/.
Source: `node scripts/content/tool-i18n/extract.mjs` prints JSON: tool -> list of English texts (the keys).
Style: read a few blocks of `lib/tool-i18n/<lang>.json` first (minimum-wage-calculator, prayer-times).

- Every English text is a key, exactly unchanged (curly apostrophes too). The value is a natural, simple translation, what a local would write on a website. Short sentences, no stiff or bureaucratic wording.
- Form of address: de du, es tú, sq ti, fr vous, tr siz, ru вы, uk ви, pt você, id Anda, ar/fa/ur polite.
- Keep every {placeholder}, URL and " | GoGermany". Numbers, dates and € amounts keep their value; Western digits 0-9 in every language.
- Never attach a case ending to a {placeholder}: rephrase ("Ferien: {state}").
- German official words (Kindergeld, Familienkasse, Kinderzuschlag) stay, add a short explanation once where a newcomer needs it.
- Page titles (texts ending in " | GoGermany"): at most 65 characters before that ending, with the phrase people really search. Descriptions at most 160 characters.
- Table headings and buttons: as short as the English.

Output: `scripts/content/tool-i18n/<prefix>-<lang>.json`, shape {"<tool>": {"<English>": "<translation>"}}, UTF-8, indent 1, written with a script.
Then check with a script: all keys there, none extra, placeholders identical, digits identical. Read everything once more as a native reader and fix it.

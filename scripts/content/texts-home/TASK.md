# Task: short interface texts for the menu, the search and the home page

Translate `en.json` into your languages. Write one file per language next to it: `<loc>.json`, same keys, all keys, valid UTF-8 JSON, nothing else in the folder.

Site: gogermany.ma, free guides, tools and German lessons for people moving to Germany. Readers are often not used to websites: use short everyday words, friendly and clear.

- Read first how the site already speaks in your language (address form, terms): look at `messages/<loc>.json`, the parts `nav`, `search`, `language`, `landing.hero`, `landing.tools`, `landing.paths`, `footer`. Keep the same address form (tu/vous, tú/usted, sen/siz, ты/вы ...) and terms ("Ausbildung" stays as the site writes it).
- `nav.*` are words in a menu bar: 1 word if possible, at most 2.
- `search.placeholder`: must fit a phone, at most 32 characters. Use an example that people really type in your language (nurse salary, visa ...).
- `search.count`: ICU plural. Give all plural forms your language needs (ar: zero/one/two/few/many/other; ru, uk: one/few/many/other; zh, id: only other). Keep `#`.
- `{n}` stays.
- `landing.home.ask` and `goals.*.t`: they read as question and answers ("What do you want to do?" / "Study at a university"): the grammar must fit.
- "Ayoub Semmar" always in Latin letters.
- No machine-sounding sentences, no exclamation marks, no dashes as punctuation.

Do not change any other file, do not commit. At the end check your JSON with a script (all keys, no empty text) and report in two lines.

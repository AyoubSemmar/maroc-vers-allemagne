# Own German practice tests (B1, B2, DTZ A2-B1)

Work in this git worktree root. Don't commit, no paid APIs, no database. Output: `lib/exams/<id>.json` (UTF-8, indent 1), written with a script.
Everything is OUR OWN text. Never copy or paraphrase official or commercial model tests; only the public exam format (number and type of tasks, minutes, points) is the same. No real brands, no real people, no phone numbers of real places (use 0123 456...), no telc or BAMF logos or claims.
Language: natural, correct, modern German at exactly the level of the exam, topics from daily life in Germany in 2027 (work, home, health, offices, travel, media, environment). Mixed names from many countries. Every correct answer must be provable from the text, every wrong option must be clearly wrong but tempting. Spread the correct letters evenly and randomly. Texts have realistic exam length.

## JSON
{
 "id": "b1", "level": "B1", "title": "Übungstest Deutsch B1",
 "pass": "<one simple German sentence: when is it passed in the real exam>",
 "parts": [ part, ... ]
}
part = {
 "skill": "lesen" | "sprachbausteine" | "hoeren" | "schreiben" | "sprechen",
 "nr": 1, "title": "Lesen, Teil 1", "minutes": 15, "points": 5,      // points per correct answer
 "instruction": "<German, one or two sentences, like in an exam>",
 "kind": "match" | "choice" | "gap" | "bank" | "write" | "speak",
 ...
}
- match: "texts": [{"n": 1, "text": "..."}], "options": [{"k": "a", "text": "..."}], "none": true if "x" (no option fits) is allowed, "answers": {"1": {"k": "f", "why": "..."}}
- choice: optional "text" (long text, paragraphs separated by \n\n), "items": [{"n": 6, "q": "...", "options": ["...", "...", "..."], "answer": 1, "why": "..."}] (answer = index from 0; for true/false the options are ["richtig", "falsch"])
- gap: "text" with markers [[21]], "items": [{"n": 21, "options": ["...", "...", "..."], "answer": 0, "why": "..."}]
- bank: "text" with markers [[31]], "options": [{"k": "a", "text": "WEIL"}], "answers": {"31": {"k": "d", "why": "..."}}
- form (A1): "task": the situation with all facts, "formTitle", "fields": [{"label": "Familienname", "value": "Nair"} for lines already filled in, {"label": "Beruf", "n": 31, "answers": ["Krankenschwester", ...every accepted spelling], "why": "..."} for gaps the learner types]
- write: "task": "...", "points4": ["...", "...", "..."], "sample": "<full model answer>", "tips": ["...", ...]
- speak: "task": "...", "cards": ["...", "..."], "sample": "<short model dialogue>", "tips": [...]
Listening parts have in addition "audio": [{"n": "41" or "41-45", "twice": true|false, "lines": [{"s": "f1", "text": "..."}]}] where s is f1, f2, m1 or m2 (different voices). The lines are read aloud by the browser: write numbers, times and abbreviations the way they are spoken ("acht Uhr dreißig", "zum Beispiel"), no stage directions.
"why": one short sentence in very simple German that names the place in the text.
Numbers "n" run through the whole test without gaps in lesen, sprachbausteine and hoeren.

## Check before you finish (with a script)
JSON valid, all n unique and consecutive, every marker has an item and the other way round, every answer key exists in the options, counts and points add up to the official totals given in your prompt, correct answers evenly spread. Then solve your own test once from the texts only, without looking at the key, and correct every task where a second answer is possible. Read all German once more as a strict teacher.
Report in under 120 words.

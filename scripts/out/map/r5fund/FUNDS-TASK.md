# Task: correct the funds amount for training visas in live articles

Many live pages say a trainee must show €992 a month. That is the amount for students. The Foreign Office gives other amounts for training.

## Verified facts (Consular Services Portal, https://digital.diplo.de/aus-und-weiterbildung, read 23 December 2026, amounts "from 01.09.2025")
- Company-based (dual) training: **€1,048 gross or €822 net** a month.
- School-based training: **€959** a month (€11,508 for 12 months).
- School-based *advanced* training (Weiterbildung): €992. Company-based advanced training: €1,090 gross or €855 net.
- Search for a training place (§ 17): €1,091 a month.
- Training pay counts. If it is not enough, a blocked account or a declaration of commitment (Verpflichtungserklärung) covers the rest. A part-time job of up to 20 hours a week can also cover living costs.
- University students: €992 a month, €11,904 a year. This is unchanged: leave student passages alone.
- New amounts for 2027 are not announced on the portal. Keep a short "check the current amount" hedge where the text has one. Remove claims that the €992 for trainees comes from the BAföG rate, and "BAföG reform would raise €992" next to trainee funds; a plain "the amounts can change during 2027" is enough.

## How to work out a gap
Use the gross pay in the contract against €1,048, as in our article 164: €900 gross → gap about €148 a month. If the pay is €1,048 gross or more, no top-up is needed. If the text only gives net pay, compare with €822. Recalculate every worked example, total and blocked-account figure that depended on €992. Say "about", and that the mission decides, where the text already does. When a conclusion changes (for example "she needs a blocked account" becomes "she needs none"), rewrite that sentence so it is true.

Erzieher (498): the social assistant years are school-based training (€959). The Fachschule part is advanced training, so €992 can stay there if the text clearly means that part; say which amount belongs to which part.

## Input
- `scripts/out/map/r5fund/candidates.md`: lines found by a rough search. Some are fine (student or salary passages). Other lines may be missed, so read the full English text.
- `scripts/out/map/src/<id>.json`: the live row (`translations.en`). If the file is missing or you are unsure it is current, run `node scripts/content/dump-article.cjs <ids separated by spaces>` (it only reads).
- Example of the format: `scripts/out/map/r4fix/edits-en.json`.

## Output
`scripts/out/map/r5fund/edits-<your label>.json`:
`{ "<id>": [ {"field": "content"|"faqs"|"summary", "old": "...", "new": "...", "why": "...", "source": "https://digital.diplo.de/aus-und-weiterbildung"} ] }`

Rules
1. `old` is copied exactly from the live English and occurs exactly once in that field (for faqs: in one question or answer). Keep `old` short but whole-sentence, so translators can find it.
2. Change only what is wrong because of the funds amount. Keep links, headings, table columns and line structure. Do not merge or split lines. FAQ answers stay between 40 and 75 words.
3. Where the page has a sources list or a link next to the claim, you may link the portal page once per article.
4. Plain English, short sentences, no em dashes, no hype.
5. Finish with a Node check: every `old` matches exactly once; after applying all edits, print every remaining line with 992, 11,904, 934 or 959 and confirm each is right; link count, table lines and H2 count unchanged (apart from the added portal link).
6. If you notice another error, report it; do not change it.

No database writes, no git, no paid API, no other agents. Do not edit any other file.

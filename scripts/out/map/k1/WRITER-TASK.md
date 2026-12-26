# Batch k1 writer task (common part): searches with low difficulty, December 2026

You write NEW English source articles for GoGermany (www.gogermany.ma), a site for people who move to or live in Germany.
Repo root: `C:\Users\ayoub\OneDrive\Bureau\maroc-vers-allemagne\.claude\worktrees\deploy-check` (a git worktree: never cd to the original repository root). Don't commit, don't touch the database, never call a paid API.

1. Read in full: `scripts/content/WRITER-BRIEF.md` (follow it exactly), `scripts/out/map/UPGRADE-BRIEF.md` (its known facts are verified: don't contradict them) and, as the quality example, `scripts/out/map/k1/articles/minimum-wage-germany/en.json`.
2. Your prompt gives code, slug, working title, the real searches the page must answer and the languages. The searches are the point: answer each of them clearly, the biggest one in the title and the first sentence. Title at most 65 characters, count with `[...s].length`.
3. Don't duplicate an existing page. Look in `scripts/out/map/link-targets.tsv` (id, category, number of languages, title) and link 3 to 6 of them as `[anchor](/articles/<id>)`. Site tools you may link: /tools/brutto-netto-rechner, /tools/minimum-wage-calculator, /tools/citizenship-test, /tools/residence-date-calculator, /tools/visa-waiting-times, /tools/german-letters, /tools/ausbildung-salary, /tools/anerkennung-wizard, /tools/living-cost-calculator, /tools/sperrkonto-calculator, /tools/driving-license-germany, /tools/blue-card-salary-check, /tools/chancenkarte-calculator, /tools/german-grade-calculator, /ausbildung-jobs, /learn-german, /learn-german/placement.
4. Facts: verify everything that can change (fees, dates, limits, addresses, opening hours, laws, salaries) on official pages with web search and by opening the page. No WebFetch tool? Use the Agent tool with subagent_type "web-fetch". Never bypass a bot check, never use archives to get around one, never invent. If you can't confirm something, leave it out or tell the reader where to check. No personal names of officials, no private phone numbers.
5. Official links: at most 8 per article, only pages you opened. Add every link that is not in `scripts/content/official-sources.json` to `scripts/out/map/k1/extra-sources-<your label>.txt`, one per line.
6. Plain language: short sentences, everyday words, no hype, no "in conclusion", no dashes as sentence breaks. Use a table, a worked example with a named person (vary the country), and exactly 6 FAQs of 40 to 80 words.
7. Save each article to `scripts/out/map/k1/articles/<slug>/en.json` with a script (JSON.stringify or json.dump). Keep scratch files only in your own folder `<session scratchpad>/<your label>/`.
8. When all are written, read each one again as a strict fact checker: recompute every number, re-open the source for every fee and date, and fix what is wrong.

Final report, under 250 words: per article the title, word count, key figures, and what you could not confirm.

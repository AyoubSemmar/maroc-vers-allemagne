# Content programme — progress tracker

Source of truth for the 29-batch schedule in `CONTENT-MAP-600.md`. Update after every step.
Rules: **no paid APIs** (no ANTHROPIC_API_KEY, no Replicate — Pexels images only; subagents write all text). Commit locally freely; **push/deploy only with the owner's explicit OK**.

Pipeline: `scripts/content/` (topics → subagent-written JSON per locale in `scripts/out/map/<batch>/articles/<slug>/<loc>.json` → `GEN_DIR=scripts/out/map/<batch> node scripts/gen20-validate.mjs` → `GEN_DIR=… node scripts/gen20-insert.mjs`).

## Status

| # | Batch | Status | Notes |
|---|---|---|---|
| 1 | Setup + merges | in progress | |
| 2 | N-Diaspora (Ramadan deadline: live by mid-Jan 2027) | todo | |
| 3 | U1 striking-distance 1–20 | todo | |
| 4 | N1 Pillars + Morocco | todo | |
| 5 | U2 | todo | |
| 6 | N2 Turkey + India + core visa | todo | |
| 7 | U3 | todo | |
| 8 | N3 Visa + citizenship | todo | |
| 9 | U4 | todo | |
| 10 | N4 Professions A | todo | |
| 11 | U5 | todo | |
| 12 | N5 Professions B | todo | |
| 13 | U6 | todo | |
| 14 | N6 Ausbildung | todo | |
| 15 | N7 Jobs + applications | todo | |
| 16 | N8 Applications + study | todo | |
| 17 | N9 Money | todo | |
| 18 | N10 Insurance, health, family | todo | |
| 19 | N11 Housing + phone | todo | |
| 20 | N12 Admin + driving | todo | |
| 21 | N13 Language | todo | |
| 22 | N14 Cities + tax | todo | |
| 23–24 | R1–R2 Chancenkarte-from-X | todo | |
| 25–29 | R3–R7 remaining upgrades | todo | |

## Batch 1 steps
- [ ] Official-source whitelist, HTTP-verified → `scripts/content/official-sources.json`
- [ ] Hardened apply script (base-English articles) → `scripts/content/apply-upgrade.cjs`
- [ ] 14 duplicate merges (FAQs folded into winner; loser hidden via `_meta.locales=[]` + `_meta.merged_into`; backups in `scripts/out/map/b1/backups/`)
- [ ] Redirect map `lib/merged-articles.json` wired into `next.config.ts`
- [ ] STU-01 student-visa hub written + inserted; 35 dead student-visa pages hidden + redirected

## Deploy log
| Date | Commit | What went live |
|---|---|---|

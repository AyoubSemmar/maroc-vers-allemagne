# The 45 improvements

Order agreed with the owner on 2026-12-25 ("do them all in order"). Every publication needs their yes.
Status: ✅ live · 🟡 done, not live · ⬜ open · 👤 needs the owner

## A. Urgent
| # | What | Status | Notes |
|---|---|---|---|
| 1 | Uploaded documents private | ✅ | Listing by strangers stopped 2026-12-25. Links are now signed (5 min). Storage made private 2026-12-25 after the release; an old public address now answers 400 |
| 2 | Job board | ✅ | Now a form that opens arbeitsagentur.de. Their terms forbid using the interface without a written agreement |
| 3 | Wrong tool answers | ✅ | Licence, Chancenkarte, blocked account, checklist, grade, insurance, living cost |
| 4 | Eligibility: €1,048 for trainees | ✅ | |
| 5 | "Recognised by German embassies" removed | ✅ | |
| 6 | False promises removed | ✅ | 64 texts in 15 languages, source in `scripts/content/texts-a` |
| 7 | Daily AI limits | ✅ | `lib/ai-limits.ts`: reading 10, writing 10, homework 15 a day |
| 8 | Next.js 16.5.3 | ✅ | From 16.2.4, closes several critical security holes |
| 9 | Ausbildung and study pages list articles | ✅ | |

## B. Speed and Google
| # | What | Status |
|---|---|---|
| 10 | Delete the loading screen (`app/[locale]/loading.tsx`) | ✅ |
| 11 | Ad code only near an ad; phone-size photos (222 KB to about 30 KB) | ✅ |
| 12 | Wrong language signals (hreflang header) | ✅ |
| 13 | Lessons visible to Google: links in the page and 1 sitemap entry per language | ✅ |
| 14 | Preview picture for shared links | ✅ |
| 15 | Alerts when a page breaks (every 3 hours), second backup outside Supabase with a restore test (`scripts/backup-content.mjs`, `scripts/backup-restore-test.mjs`) | ✅ |

## C. Tools
| # | What | Status |
|---|---|---|
| 16 | Rebuild tax refund and net salary | ✅ |
| 17 | Translate 11 tools: tr, then fa, ru, es | ✅ |
| 18 | Measure tool use, one clear next step. Counting starts once `db/migrations/2026-12-25_c_tool-events.sql` has been run in Supabase (needs the owner to sign in) | 🟡 👤 sign-in |
| 19 | CV PDF from real text | ✅ |
| 20 | Merge city comparison + living cost, eligibility + timeline | ✅ |
| 21 | Blue Card salary check | ✅ |
| 22 | Residence and citizenship date calculator | ✅ |
| 23 | Visa interview practice | ✅ |
| 24 | Six printable letters | ✅ |
| 25 | Later: citizenship test, visa waiting times | ⬜ |

## D. Articles
| # | What | Status |
|---|---|---|
| 26 | Right tool in every article, salary first | ✅ |
| 27 | Correct 16 errors | ✅ |
| 28 | Link to 99 orphan articles | ✅ |
| 29 | 7 overlapping pages merged into 6, old addresses forward. Chancenkarte pages stay: only the points table repeats and each is read 28 to 170 times in 60 days | ✅ |
| 30 | Fill a few gaps, then stop general articles. 9 articles added 2026-12-25 (ids 626 to 634, 100 pages). 626 (Ukraine): check the new Bundesrat ordinance again in February 2027 | ✅ |

## E. German course
| # | What | Status |
|---|---|---|
| 31 | Repair unwinnable exercises, cut audio, wrong answers | ✅ 👤 teacher's check |
| 32 | New first lesson with sound, shorter lessons 3 to 7 | ✅ |
| 33 | Daily review of old words (weekly email left out: no mail account) | ✅ |
| 34 | 318 missing Goethe A1 words in 15 languages | ✅ |
| 35 | Exercises and sound on grammar pages, stray stars | ✅ |

## F. Languages
| # | What | Status |
|---|---|---|
| 36 | "Scholarship" → trainee pay | ✅ |
| 37 | Stop treating all readers as Moroccan: country picked from language and clock, Arabic dialect texts in Standard Arabic | ✅ |
| 38 | Repair sq, id, uk; no new hi/ur translations | ✅ |

## G. Design and trust
| # | What | Status |
|---|---|---|
| 39 | Search in the menu: tools, guides, lessons, 15 languages | ✅ |
| 40 | One cookie window. In the EU, UK and Switzerland only Google's window opens; Clarity, Analytics and Meta stay off there unless switched on in the footer | ✅ |
| 41 | Legal notice, privacy policy, About page | ⬜ 👤 lawyer |
| 42 | Simpler phone menu, shorter home page, topic pages with current guides | ✅ |

## H. Money
| # | What | Status |
|---|---|---|
| 43 | Prepare for affiliate links (after 3, 5, 18, 41) | ⬜ 👤 sign-ups |
| 44 | Collect emails in tools and top articles. Waits for 41 and a mail account: Germany needs a confirmation email before anyone is added | ⬜ 👤 mail account, lawyer |
| 45 | Sell exam practice (after course repairs) | ⬜ 👤 teacher's check |

## Checked
- 2026-12-25: users cannot make themselves admin or premium. A database trigger keeps those fields, and every account gets its profile at sign-up.

## To raise with the owner
- Any signed-in user can overwrite any profile picture (storage rule "avatars update own").
- Deleting an account keeps the user's uploaded files. The privacy policy must say so, or the files must go too.
- `public/cost-report.html`, `mockup-b.html` and `social-launch-templates.html` are internal pages that anyone can open on the live site. Remove them from `public/`?

# Keyword plan 2027

Asked for by the owner on 2026-12-26: "yes build all the subject you found with difficulty under 25".
Source: Semrush research of the same day (`reports/Keyword opportunities December 2026.xlsx`, not in git).
Rules: no paid APIs, subagents write (default model) and translate (Sonnet), check with
`scripts/content/tool-i18n/check.mjs`, tsc, build and `scripts/site-check.mjs` before every release.

Legend: [ ] open, [~] in work, [x] done.

## Release 1: dated subjects (live by mid January 2027)
- [x] Tool `/tools/prayer-times` + one page per city (today, month, Ramadan 2027). en de ar tr fa fr es ru
- [x] Tool `/tools/ramadan-calendar` (city, print, calendar file)
- [x] Tool `/tools/minimum-wage-calculator`
- [x] New article: minimum wage in Germany 2027 (15 languages)
- [x] Refresh 389 Ramadan, 390 Eid al-Fitr, 391 Eid al-Adha, 392 prayer times: link the tools, add fr fa sq

## Release 2: tools for people living in Germany
- [x] Tool `/tools/kindergeld-dates` (payment dates 2027 by last digit); article 98 + uk sq id
- [x] Tool `/tools/holidays-germany` (public + school holidays by state, is today a holiday) and `/tools/time-in-germany` (time now, clock change, time difference)
- [x] Tool `/tools/gold-price-germany` (gold-api.com, free, commercial use allowed)
- [x] Tool `/tools/wohngeld-calculator`; article 570 updated (law published)
- [x] New article: citizenship test dates, registration, results by city
- [x] Practice tests B1, B2, DTZ written by us

## Release 3: residence, offices, exams
- [x] New: telc B1, telc B2, DTB (DTZ = article 594)
- [x] New: Zusatzblatt and eAT card explained
- [x] New city guides Auslaenderbehoerde: Frankfurt, Essen, Dortmund, Herne, Ludwigshafen, Mettmann, Dietzenbach (Kreis Offenbach), Elmshorn (Kreis Pinneberg)
- [x] New: settlement permit in Stuttgart and Munich
- [x] Upgrade 435 extension, 137 Schufa with a residence permit, 442 settlement permit (city offices, application form)
- [x] Upgrade 440 (Frankfurt, Leipzig, Moenchengladbach), 439 citizenship by descent (USA), new: by marriage, lawyer (both done)
- [x] Upgrade 201 recognition in German (88/148/179 are covered by 201 and the new 655)
- [x] New: exchange a foreign driving licence (general, Munich, Berlin, Ukrainian licence); upgrade 425
- [x] New: address an envelope and write a German letter (ru uk de)

## Release 4: by country
- [~] India: transit visa, visa fees, VFS tracking, consulate Kerala, MS, computer science, finance, mechanical, management, MBBS cost, jobs after 12th, nursing jobs, nursing Ausbildung (all done); German courses and books (open, optional)
- [x] Turkey: visa fee and documents, pension, rent and house prices, car prices
- [x] Pakistan: visit visa, fees. Indonesia: visa refusal (160)
- [x] Russian/Ukrainian: work, care jobs, buying a car, average salary, pension, moving, cities, Ukrainian embassy
- [x] Spanish: jobs. French: buying a car, fuel and cigarette prices. Portuguese: minimum wage, time
- [x] USA: moving to Germany, pros and cons
- [~] German: Ausbildung pay per job (52 pages under `/tools/ausbildung-salary/`) (Elektroniker, Friseur, Kfz, Tischler, Automobilkaufmann, MFA, Fluglotse, Immobilien-, Industriekaufmann), teacher net pay
- [x] Albanian: work contract

## Notes
- Difficulty 25 and more is left out on purpose.
- Office guides: only facts checked on the city's own website, no private addresses or guessed phone numbers.
- Article files: `scripts/out/map/k1/` (Release 1 and 2), `scripts/out/map/k2/` and `k3/` (Release 3 and 4).
- After 19 January 2027: reword the 2002-2004 licence deadline in article 425 as over.
- To check later: Wohngeld against the ministry's calculator in January 2027; gold page when the EU cash limit starts on 10 July 2027; school holidays and clock changes for 2028/29 in autumn 2027.

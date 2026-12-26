# Guides around the ten calculators: writer task (common part), December 2026

Read `scripts/out/map/k3/WRITER-TASK.md` and follow it, with these changes:

- Save to `scripts/out/map/calc/articles/<slug>/en.json`. New official links go to `scripts/out/map/calc/extra-sources-<label>.txt`. Search phrases per language (at least German) go to `scripts/out/map/calc/phrases/<slug>.txt`.
- Facts already checked on 26 December 2026: `scripts/content/calc/facts-labour.md` and `scripts/content/calc/facts-money.md`. Use them, keep to them, and never present a line marked UNCONFIRMED, "planned" or "not law" as valid law. Search volumes: `scripts/content/calc/keywords.md`.
- Most searches for these topics are in GERMAN. Put the German term in the English title and in the first sentence, and explain it. The German version is a main version, so the English source must answer the German searches too.
- New calculators you can link (they go live together with your guide): /tools/kuendigungsfrist-rechner (notice period, job and flat), /tools/krankengeld-rechner (sick pay), /tools/abfindungsrechner (severance and tax), /tools/urlaubsanspruch-rechner (vacation days), /tools/arbeitszeitrechner (hours, breaks), /tools/stundenlohnrechner (hourly and monthly pay), /tools/mwst-rechner (VAT), /tools/zinseszinsrechner (compound interest), /tools/etf-sparplan-rechner (ETF plan), /tools/spritrechner (fuel cost). Link the matching one in the first third of the text and again where the reader has to calculate.
- Clusters: the guides of one cluster link to each other. They have no number yet, so write the link as `[anchor](/articles/NEW:<slug>)`; the script puts in the number. Give each guide 1 to 3 such links plus 3 to 5 links to existing articles from `link-targets.tsv`.
  - Leaving a job: severance-pay-germany, krankengeld-germany, vacation-days-germany, hourly-wages-germany-by-job + existing 34, 508, 509, 510, 17
  - Flat: end-rental-contract-germany, untermietvertrag-germany + existing 568, 580, 574, 404
  - Visiting family: verpflichtungserklaerung-germany + existing 419, 149, 147, 157
  - Money: vat-germany-19-7-percent, etf-savings-plan-germany-foreigners + existing 23, 138, 139, 38, 39
  - Halal by city: halal-food-berlin, halal-food-hamburg, halal-food-cologne + existing 131, 399
- Every worked example must give the same result as the formulas in the facts files. Say clearly what is an estimate.
- No legal, tax or investment advice for a single case. No product or broker recommendations.

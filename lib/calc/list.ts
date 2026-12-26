// The calculators on pay, work and money, in the order of the cross-links.
// Names: landing.tools.<key>. Keys and addresses also stand in lib/toolList.ts.
export const CALCULATORS = [
  ['workingHours', '/tools/arbeitszeitrechner'],
  ['hourlyWage', '/tools/stundenlohnrechner'],
  ['bruttoNetto', '/tools/brutto-netto-rechner'],
  ['minimumWage', '/tools/minimum-wage-calculator'],
  ['vacationDays', '/tools/urlaubsanspruch-rechner'],
  ['sickPay', '/tools/krankengeld-rechner'],
  ['noticePeriod', '/tools/kuendigungsfrist-rechner'],
  ['severance', '/tools/abfindungsrechner'],
  ['vat', '/tools/mwst-rechner'],
  ['compoundInterest', '/tools/zinseszinsrechner'],
  ['etfPlan', '/tools/etf-sparplan-rechner'],
  ['fuelCost', '/tools/spritrechner'],
] as const
/** Day on which the rules and numbers of the calculators were last checked. */
export const CHECKED = '2026-12-27'
/** Guides written for the calculators (scripts/out/map/calc/topics.json). A page shows them once they are published. */
export const GUIDE = { endLease: 680, severance: 682, sickPay: 683, vacation: 684, wages: 685, vat: 686, etf: 687 }
export const guideIds = (...ids: number[]) => ids

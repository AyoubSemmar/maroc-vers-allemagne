// Statutory minimum wage in Germany (§ 1 MiLoG). Next change: the commission
// recommends the rate for 2028 by mid 2027; add it here with its date.
export const MINIMUM_WAGES: { from: string; rate: number }[] = [
  { from: '2027-01-01', rate: 14.6 },
  { from: '2026-01-01', rate: 13.9 },
  { from: '2025-01-01', rate: 12.82 },
  { from: '2024-01-01', rate: 12.41 },
  { from: '2022-10-01', rate: 12 },
  { from: '2022-07-01', rate: 10.45 },
  { from: '2022-01-01', rate: 9.82 },
  { from: '2021-07-01', rate: 9.6 },
  { from: '2021-01-01', rate: 9.5 },
  { from: '2020-01-01', rate: 9.35 },
  { from: '2019-01-01', rate: 9.19 },
  { from: '2017-01-01', rate: 8.84 },
  { from: '2015-01-01', rate: 8.5 },
]
export const MINIMUM_WAGE = 14.6

/** Hours per month for a number of hours per week. */
export const monthHours = (week: number) => (week * 52) / 12
/** Gross pay per month in euros, rounded to cents. */
export const monthGross = (week: number, rate = MINIMUM_WAGE) => Math.round(monthHours(week) * rate * 100) / 100

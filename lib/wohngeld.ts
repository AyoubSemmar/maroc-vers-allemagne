// Wohngeld (§§ 11, 12, 16, 17, 19, 21 WoGG) with the values in force since
// 1 January 2025; the 2027 law (BGBl. 2026 I Nr. 423) keeps them, new are the
// Mietenstufen (lib/wohngeldTowns.json) and the smallest payment of 15 euros.
// Checked against the 11 official examples of the ministry.
const A = [0.04, 0.03, 0.02, 0.01, 0, -0.01, -0.02, -0.03, -0.04, -0.06, -0.09, -0.12]
const B = [4.797, 3.571, 2.917, 2.163, 1.907, 1.722, 1.592, 1.583, 1.376, 1.249, 1.141, 1.107]
const C = [4.08, 3.04, 2.45, 1.76, 1.72, 1.66, 1.65, 1.65, 1.66, 1.66, 1.96, 2.21]
const MIN_RENT = [54, 67, 79, 92, 103, 103, 115, 128, 140, 152, 187, 298]
const MIN_INCOME = [396, 679, 906, 1132, 1358, 1585, 1811, 2037, 2264, 2490, 2717, 2943]
const CAPS = [[361, 408, 456, 511, 562, 615, 677], [437, 493, 551, 619, 680, 745, 820], [521, 587, 657, 737, 809, 887, 975], [608, 686, 766, 858, 946, 1035, 1139], [694, 782, 875, 982, 1080, 1183, 1302]]
const CAP_MORE = [82, 94, 106, 119, 129, 149, 163]
const HEATING = [110.4, 142.6, 170.2, 197.8, 225.4], CLIMATE = [19.2, 24.8, 29.6, 34.4, 39.2]

const step = (list: number[], more: number, n: number) => list[Math.min(n, 5) - 1] + more * Math.max(0, n - 5)
/** Highest rent without heating that counts, including the climate part. */
export const rentCap = (people: number, level: number) => CAPS[Math.min(people, 5) - 1][level - 1] + CAP_MORE[level - 1] * Math.max(0, people - 5) + step(CLIMATE, 4.8, people)
const r10 = (x: number) => Math.round(x * 1e10) / 1e10

/** Monthly Wohngeld in euros. `rent` = without heating, `income` = Gesamteinkommen per month. */
export function wohngeld(rent: number, income: number, people: number, level: number): number {
  const counted = Math.min(rent, rentCap(people, level)) + step(HEATING, 27.6, people)
  const k = Math.min(people, 12) - 1, M = Math.max(counted, MIN_RENT[k]), Y = Math.max(income, MIN_INCOME[k])
  const z = r10(1.15 * r10(M - r10(r10(A[k] + (B[k] / 1e4) * M + (C[k] / 1e5) * Y) * Y)))
  const w = Math.min(Math.floor(z + 0.5 + 1e-9) + 65 * Math.max(0, people - 12), counted)
  return w >= 15 ? w : 0
}

export type IncomeKind = 'job' | 'mini' | 'pension' | 'benefit'
/** What counts of one monthly gross income after the flat work costs and the 10/20/30 percent. */
export function countedIncome(gross: number, kind: IncomeKind): number {
  if (kind === 'job') return Math.max(0, gross - 102.5) * 0.7
  if (kind === 'pension') return Math.max(0, gross - 8.5) * 0.9
  return gross
}
/** Per month: single parent; person with a full disability (GdB 100) or care level 3 and higher. */
export const SINGLE_PARENT = 110, DISABILITY = 150

/** Highest income (after deductions) that still brings Wohngeld if the rent is at the cap. */
export function incomeLimit(people: number, level: number): number {
  let lo = 0, hi = 20000
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (wohngeld(1e6, mid, people, level) > 0) lo = mid; else hi = mid }
  return lo
}

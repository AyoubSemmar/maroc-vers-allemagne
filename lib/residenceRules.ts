// Rules for the Blue Card salary check and the residence date calculator.
// Read in the law on 25 December 2026: AufenthG §§ 9, 18 (2) No. 5, 18c, 18g,
// 28 (2) and StAG §§ 9, 10 (gesetze-im-internet.de).

/** Yearly ceiling of the pension insurance for 2027; all amounts follow from it. */
export const PENSION_CEILING_2027 = 106200
export const BLUE_CARD_2027 = PENSION_CEILING_2027 * 0.5 // 53,100
export const BLUE_CARD_LOW_2027 = Math.round(PENSION_CEILING_2027 * 0.453 * 100) / 100 // 48,108.60
export const OVER_45_2027 = Math.round(PENSION_CEILING_2027 * 0.55) // 58,410

export type Job = 'shortage' | 'it' | 'other'
export type BlueCardInput = {
  grossYear: number
  job: Job
  degree: boolean
  /** Degree completed no more than three years ago. */
  recent: boolean
  /** Three years of IT work at degree level within the last seven years. */
  itExperience: boolean
  /** Job offer for at least six months. */
  sixMonths: boolean
}
export type BlueCardResult = {
  /** Minimum yearly salary for this person, or null if no salary is enough. */
  threshold: number | null
  ok: boolean
  /** The lower amount needs the approval of the Federal Employment Agency. */
  approval: boolean
  missingYear: number
}

export function checkBlueCard(p: BlueCardInput): BlueCardResult {
  const low = p.degree ? p.job !== 'other' || p.recent : p.job === 'it' && p.itExperience
  const threshold = low ? BLUE_CARD_LOW_2027 : p.degree ? BLUE_CARD_2027 : null
  const enough = threshold !== null && p.grossYear >= threshold
  return {
    threshold,
    ok: enough && p.sixMonths,
    approval: low && (p.grossYear < BLUE_CARD_2027 || !p.degree),
    missingYear: threshold === null ? 0 : Math.max(0, threshold - p.grossYear),
  }
}

export type Permit = 'blue' | 'skilled' | 'spouse' | 'other' | 'study' | 'protection'
export type DatesInput = {
  permit: Permit
  /** First day of legal residence in Germany. */
  arrival: Date
  /** First day of the present permit (or of the skilled job). */
  permitStart: Date
  /** Ausbildung or degree completed in Germany. */
  germanTraining: boolean
  marriage?: Date
}
export type Dates = {
  /** Permanent residence: with B1, and the later date with A1 if there is one. */
  settlement: Date | null
  settlementA1: Date | null
  settlementMonths: number | null
  citizenship: Date
  /** Citizenship needs another permit first. */
  switchFirst: boolean
}

export function addMonths(d: Date, months: number): Date {
  const r = new Date(d.getFullYear(), d.getMonth() + months, 1)
  const last = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate()
  r.setDate(Math.min(d.getDate(), last))
  return r
}
const later = (a: Date, b: Date) => (a > b ? a : b)

export function residenceDates(p: DatesInput): Dates {
  const months = { blue: 21, skilled: p.germanTraining ? 24 : 36, spouse: 36, other: 60, study: null, protection: null }[p.permit]
  const five = addMonths(p.arrival, 60)
  return {
    settlement: months === null ? null : addMonths(p.permitStart, months),
    settlementA1: p.permit === 'blue' ? addMonths(p.permitStart, 27) : null,
    settlementMonths: months,
    citizenship: p.permit === 'spouse' && p.marriage
      ? later(addMonths(p.arrival, 36), addMonths(p.marriage, 24))
      : five,
    switchFirst: p.permit === 'study' || p.permit === 'protection',
  }
}

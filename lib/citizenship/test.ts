// The German citizenship test ("Einbürgerungstest" / "Leben in Deutschland").
// Questions: official catalogue of the BAMF, version of 7 May 2025, the same
// list as annex 1 of the Einbürgerungstestverordnung. The catalogue has no
// answer key: ours was made twice independently and compared.
// Questions with `photo` show a press photo in the test, which we do not own.
export type Question = {
  id: string
  q: string
  a: string[]
  /** Index of the right answer. */
  c: number
  /** State slug, for the ten questions of each state. */
  s?: string
  /** Size of public/citizenship-test/<id>.webp */
  img?: [number, number]
  photo?: 1
}

/** One translated question: [question, answer 1, answer 2, answer 3, answer 4]. */
export type Translations = Record<string, string[]>

export const STATES: Record<string, string> = {
  'baden-wuerttemberg': 'Baden-Württemberg',
  bayern: 'Bayern',
  berlin: 'Berlin',
  brandenburg: 'Brandenburg',
  bremen: 'Bremen',
  hamburg: 'Hamburg',
  hessen: 'Hessen',
  'mecklenburg-vorpommern': 'Mecklenburg-Vorpommern',
  niedersachsen: 'Niedersachsen',
  'nordrhein-westfalen': 'Nordrhein-Westfalen',
  'rheinland-pfalz': 'Rheinland-Pfalz',
  saarland: 'Saarland',
  sachsen: 'Sachsen',
  'sachsen-anhalt': 'Sachsen-Anhalt',
  'schleswig-holstein': 'Schleswig-Holstein',
  thueringen: 'Thüringen',
}

export const EXAM = { general: 30, state: 3, minutes: 60, pass: 17, passCourse: 15 }

function pick<T>(list: T[], n: number, random: () => number): T[] {
  const rest = [...list]
  return Array.from({ length: Math.min(n, rest.length) }, () => rest.splice(Math.floor(random() * rest.length), 1)[0])
}

/** 30 general questions and 3 of the state, as in the real test. */
export function drawExam(all: Question[], state: string, random: () => number = Math.random): Question[] {
  return [
    ...pick(all.filter((q) => !q.s), EXAM.general, random),
    ...pick(all.filter((q) => q.s === state), EXAM.state, random),
  ]
}

/**
 * Answers that are just as correct as the one in the exercise: another word
 * order or another word that fits the gap. German, so the same in every
 * language. Exercises: lib/german-data; check: scripts/check-course.mjs.
 */
const ALSO_RIGHT: Record<string, string[]> = {
  'a1-01-q2': ['bin'],
  'a1-04-q3': ['Ein'],
  'a1-04-q7': ['Ich möchte bitte einen Kaffee'],
  'a1-04-q13': ['einen'],
  'a1-02-q19': ['einer', 'meiner'],
  'a1-07-q7': ['Ich habe keine Zeit heute', 'Heute habe ich keine Zeit'],
  'a1-12-q15': ['Ich übe Deutsch jeden Tag', 'Jeden Tag übe ich Deutsch'],
  'a1-15-q7': ['Komm schnell bitte', 'Bitte komm schnell'],
  'a1-15-q15': ['Mach bitte das Fenster auf', 'Bitte mach das Fenster auf', 'Mach das Fenster auf bitte'],
  'a1-17-q4': ['ich habe eine Prüfung, denn ich lerne Deutsch'],
  'a1-18-q4': ['Sehr gut', 'Es geht', 'Super', 'Prima', 'Ganz gut', 'Mir geht es gut', 'Es geht mir gut'],
  'a2-01-q16': ['Ich habe meiner Mutter gestern geholfen', 'Gestern habe ich meiner Mutter geholfen'],
  'a2-03-q6': ['Gib mir das Buch bitte', 'Bitte gib mir das Buch'],
  'a2-03-q13': ['Ihnen', 'euch'],
  'a2-03-q16': ['Ich habe ihr Blumen zum Geburtstag geschickt', 'Zum Geburtstag habe ich ihr Blumen geschickt'],
  'a2-06-q12': ['darum', 'deswegen', 'daher'],
  'a2-08-q11': ['wohnten'],
  'a2-09-q14': ['reise', 'fliege'],
  'a2-09-q16': ['Ich möchte in München ein Hotel buchen', 'In München möchte ich ein Hotel buchen'],
  'a2-12-q3': ['froh'],
  'a2-14-q3': ['können', 'wollen', 'sollen', 'dürfen'],
  'a2-15-q3': ['möchte'],
  'a2-15-q19': ['möchten'],
  'a2-17-q4': ['Sie spricht laut, damit alle sie hören'],
}

type Checkable = { id: string; type?: string; answer: string }

/**
 * Two answers are the same when only capitals, punctuation, spaces or the way
 * umlauts are typed differ (ae for ä, ss for ß: many phones have no German keys).
 */
export function norm(s: string): string {
  const plain = s
    .normalize('NFC')
    .toLowerCase()
    .replace(/['’`´]/g, '')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
  const words = plain.replace(/[^\p{L}\p{M}\p{N}+%€]+/gu, ' ').trim()
  // Exercises about punctuation have nothing but signs as their answer.
  return words || plain.replace(/\s+/g, '')
}

/** Punctuation is the subject here, so it has to be right. */
const punctuationMatters = (answer: string) => /^[\s,;.:!?–-]/.test(answer)

export function isRight(given: string, q: Checkable): boolean {
  if (!given.trim()) return false
  if (punctuationMatters(q.answer)) return given.replace(/\s+/g, '').toLowerCase() === q.answer.replace(/\s+/g, '').toLowerCase()
  // Choices are compared as written first: two options may differ only in a comma or an umlaut.
  if (q.type === 'multiple-choice') return given === q.answer
  const g = norm(given)
  return g === norm(q.answer) || (ALSO_RIGHT[q.id] ?? []).some((a) => norm(a) === g)
}

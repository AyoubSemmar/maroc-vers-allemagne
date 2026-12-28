import alsoRight from './alsoRight.json' with { type: 'json' }

/**
 * Answers that are just as correct as the one in the exercise: another word
 * order or another word that fits the gap. German, so the same in every
 * language. Exercises: lib/german-data; check: scripts/check-course.mjs.
 */
const ALSO_RIGHT: Record<string, string[]> = alsoRight

type Checkable = { id: string; type?: string; answer: string; also?: string[] }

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
  return g === norm(q.answer) || [...(ALSO_RIGHT[q.id] ?? []), ...(q.also ?? [])].some((a) => norm(a) === g)
}

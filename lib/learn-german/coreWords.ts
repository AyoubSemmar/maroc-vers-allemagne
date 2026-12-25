import type { Lesson, VocabItem } from '@/lib/german-data/types'

const CORE = 14
const bare = (s: string) => s.replace(/^(der|die|das|sich)\s+/i, '').replace(/\(.*?\)/g, '').trim().toLowerCase()

/** The words a lesson really works with: those in its exercises and examples first. */
export function coreWords(lesson: Lesson): VocabItem[] {
  const words = lesson.vocabulary
  if (words.length <= CORE + 4) return words
  const text = JSON.stringify([lesson.exercise.questions, lesson.grammar.examples, lesson.grammar.rules]).toLowerCase()
  const used = words.filter((w) => bare(w.german) && text.includes(bare(w.german)))
  const core = new Set([...used, ...words].slice(0, CORE + used.length).filter((w, i, all) => all.indexOf(w) === i).slice(0, CORE))
  return words.filter((w) => core.has(w))
}

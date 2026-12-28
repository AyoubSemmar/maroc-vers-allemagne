import { mixOptions } from './mixOptions'
import { levels } from '@/lib/german-data'
import { localizeLesson } from '@/lib/german-data/localize'
import type { AppLocale } from '@/i18n/routing'
import type { Lesson } from '@/lib/german-data/types'

/** Lessons back: yesterday's, then ever older ones. */
const BACK = [1, 2, 3, 5, 8, 12]

export type WarmUpQuestion = { key: string; task: string; say?: string; options: string[]; answer: string }

/** The questions of a lesson that can be answered by tapping one answer. */
export function tapQuestions(lesson: Lesson): WarmUpQuestion[] {
  return lesson.exercise.questions
    .filter((q) => q.type === 'multiple-choice' && q.options && new Set(q.options).size >= 3 && q.options.includes(q.answer))
    .map((q) => ({ key: q.id, task: q.question, say: q.audioPrompt, options: mixOptions(q.options!, q.id), answer: q.answer }))
}

/** One tap question each from up to six earlier lessons, also across the border between two levels. */
export function warmUpFor(lessonId: string, locale: AppLocale): WarmUpQuestion[] {
  const all = levels.flatMap((lv) => lv.lessons.map((lesson) => ({ lesson, level: lv.id })))
  const here = all.findIndex((x) => x.lesson.id === lessonId)
  const out: WarmUpQuestion[] = []
  BACK.forEach((back, i) => {
    const from = all[here - back]
    if (!from) return
    const choices = tapQuestions(localizeLesson(from.lesson, from.level, locale))
    // Another question of the same lesson each time it comes back.
    const q = choices[(here + i) % Math.max(1, choices.length)]
    if (q) out.push(q)
  })
  return out.length >= 3 ? out : []
}

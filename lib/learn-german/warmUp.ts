import { levels } from '@/lib/german-data'
import { localizeLesson } from '@/lib/german-data/localize'
import type { AppLocale } from '@/i18n/routing'

/** Lessons back: yesterday's, then ever older ones. */
const BACK = [1, 2, 3, 5, 8, 12]

export type WarmUpQuestion = { key: string; task: string; say?: string; options: string[]; answer: string }

/** One tap question each from up to six earlier lessons, also across the border between two levels. */
export function warmUpFor(lessonId: string, locale: AppLocale): WarmUpQuestion[] {
  const all = levels.flatMap((lv) => lv.lessons.map((lesson) => ({ lesson, level: lv.id })))
  const here = all.findIndex((x) => x.lesson.id === lessonId)
  const out: WarmUpQuestion[] = []
  BACK.forEach((back, i) => {
    const from = all[here - back]
    if (!from) return
    const choices = localizeLesson(from.lesson, from.level, locale).exercise.questions
      .filter((q) => q.type === 'multiple-choice' && q.options && new Set(q.options).size >= 3 && q.options.includes(q.answer))
    // Another question of the same lesson each time it comes back.
    const q = choices[(here + i) % Math.max(1, choices.length)]
    if (q) out.push({ key: q.id, task: q.question, say: q.audioPrompt, options: q.options!, answer: q.answer })
  })
  return out.length >= 3 ? out : []
}

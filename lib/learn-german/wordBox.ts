import { setMark, WORDS_KEY } from '@/lib/pageMarks'

/**
 * The learner's word box, kept in the browser: no account needed.
 * A known word comes back after 1, 2, 4, 8, 16 and 35 days, a missed one tomorrow.
 */
const KEY = WORDS_KEY
const WAIT = [1, 2, 4, 8, 16, 35]
export const DAILY = 8

export type Word = { lesson: string; de: string; tr: string }
type Box = {
  /** German word → [box number, day it is due] */
  words: Record<string, [number, number]>
  /** Lessons the learner has worked on. */
  lessons: string[]
  doneOn: number
  streak: number
}

export const today = () => {
  const d = new Date()
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000)
}

export function readBox(): Box {
  const empty: Box = { words: {}, lessons: [], doneOn: 0, streak: 0 }
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || '{}') }
  } catch {
    return empty
  }
}

function save(box: Box) {
  try { localStorage.setItem(KEY, JSON.stringify(box)) } catch { /* private mode */ }
}

/** From now on this lesson's words belong to the daily words. */
export function addLesson(id: string) {
  const box = readBox()
  if (!box.lessons.includes(id)) save({ ...box, lessons: [...box.lessons, id] })
  setMark('learner', true)
}

export function answerWord(de: string, right: boolean) {
  const box = readBox()
  const level = right ? Math.min((box.words[de]?.[0] ?? -1) + 1, WAIT.length - 1) : 0
  save({ ...box, words: { ...box.words, [de]: [level, today() + WAIT[level]] } })
}

export function finishDay(): number {
  const box = readBox()
  const now = today()
  if (box.doneOn === now) return box.streak
  const streak = box.doneOn === now - 1 ? box.streak + 1 : 1
  save({ ...box, doneOn: now, streak })
  return streak
}

/** Lessons worked on: from the word box and from the course progress, newest last. */
export function knownLessons(): string[] {
  const done = ['A1', 'A2', 'B1', 'B2', 'C1'].flatMap((lv) => {
    try { return (JSON.parse(localStorage.getItem(`german_progress_${lv}`) || '{}').completedLessons ?? []) as string[] } catch { return [] }
  })
  return [...new Set([...done, ...readBox().lessons])]
}

/** Due words first, the longest overdue at the front, then new ones. */
export function pickWords(all: Word[], box: Box, now = today()): Word[] {
  const due = all.filter((w) => box.words[w.de] && box.words[w.de][1] <= now).sort((a, b) => box.words[a.de][1] - box.words[b.de][1])
  const fresh = all.filter((w) => !box.words[w.de])
  return [...due, ...fresh].slice(0, DAILY)
}

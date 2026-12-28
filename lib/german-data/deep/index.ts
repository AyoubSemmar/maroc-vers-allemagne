import type { Lesson, Question, VocabItem, VocabType, Gender, DeepLesson, StepCheck } from '../types'
import order from './order.json'

/**
 * Lessons in the detailed format. The German is stored once (<id>.json); each
 * language only adds its explanations (<id>.<locale>.json), in the same order.
 * A correction in the German therefore needs one change, not fifteen.
 */
type Practice =
  | ['choice', string[], string]
  | ['hear', string, string[], string]
  | ['gap' | 'rewrite', string, string]
  | ['match', [string, string][]]
  | ['order' | 'speak', string]
  | ['listen', string, string, string]
/** say: German to be heard, not shown. */
type Check = { options: string[]; show?: string; say?: string; answer: string }
export type DeepBase = {
  id: string; level: string; insertAfter: number
  /** Not published yet: only shown by the development server. */
  draft?: boolean
  titleDe: string
  /** Lines: speaker, German, and how to read it aloud when that differs (spelled names). */
  dialogue: { titleDe: string; lines: string[][]; checks: Check[] }
  /** say: number of the column with a sound button, or one German text per row. */
  steps: { table?: { rows: string[][]; say?: number | string[] }; examples: string[]; checks: Check[] }[]
  reading?: { kind: string; titleDe?: string; de: string; checks: Check[] }[]
  mistakes: string[][]
  cloze?: { text: string; gaps: [string[], string][] }
  produce?: { min: number; max: number; model: string; starts?: string[][] }
  /** word, kind, example, plural, forms */
  words: string[][]
  /** Other right answers, by exercise number. */
  also?: Record<string, string[]>
  practice: Practice[]
}
export type DeepText = {
  title: string; intro: string; goals: string[]
  /** Checks: task, why it is right, then one reason per wrong option in their order. */
  dialogue: { scene: string; lines: string[]; checks: string[][] }
  steps: { title: string; text: string; note?: string; head?: string[]; /** Per column: null or one text per row, put after what stands in the cell. */
    tableCells?: (string[] | null)[]; examples: string[]; checks: string[][] }[]
  reading?: { task: string; checks: string[][] }[]
  mistakes: string[]
  cloze?: { task: string; why: string[] }
  produce?: { startsTask?: string; startsText?: string[]; task: string; points: string[]; check: string[] }
  words: string[][]
  practice: string[][]
}

/** Read when needed: a page only opens the files of its own lesson and language. */
function base(id: string): DeepBase | undefined {
  try { return require(`./${id}.json`) } catch { return undefined }
}
function text(id: string, locale: string): DeepText | undefined {
  try { return require(`./${id}.${locale}.json`) } catch { return undefined }
}

/** A level that is not live yet is only shown by the development server. */
const visible = (live: boolean) => live || process.env.NODE_ENV === 'development'

/** The lessons of a level in their new order; undefined = the level keeps its old lessons. */
export function deepOrder(level: string): string[] | undefined {
  const o = (order as Record<string, { live: boolean; ids: string[] } | undefined>)[level]
  return o && visible(o.live) ? o.ids : undefined
}

/** Words of a sentence in a fixed mixed order, never the right one. */
function scramble(sentence: string): string[] {
  const words = sentence.split(' ')
  const mixed = words.map((w, i) => ({ w, k: (i * 7 + w.length * 3) % 11 })).sort((a, b) => a.k - b.k || a.w.localeCompare(b.w)).map((x) => x.w)
  return mixed.join(' ') === sentence ? mixed.reverse() : mixed
}

function question(p: Practice, id: string, task: string, why: string): Question {
  const q = { id, why: why || undefined }
  if (p[0] === 'choice') return { ...q, type: 'multiple-choice', question: task, options: p[1], answer: p[2] }
  if (p[0] === 'hear') return { ...q, type: 'multiple-choice', question: task, audioPrompt: p[1], options: p[2], answer: p[3] }
  if (p[0] === 'gap') return { ...q, type: 'fill-blank', question: task, german: p[1], answer: p[2] }
  if (p[0] === 'rewrite') {
    // "Ich habe vor, …": the whole sentence is right, and so is only the missing part.
    const start = p[1].split(/[.→]\s+/).pop()!.replace('…', '').trim()
    return { ...q, type: 'fill-blank', question: task, german: p[1], answer: p[2], also: p[2].startsWith(start) ? [p[2].slice(start.length)] : undefined }
  }
  if (p[0] === 'match') return { ...q, type: 'matching', question: task, pairs: p[1].map(([left, right]) => ({ left, right })), answer: 'matched' }
  if (p[0] === 'order') return { ...q, type: 'drag-drop', question: task, words: scramble(p[1]), answer: p[1] }
  if (p[0] === 'speak') return { ...q, type: 'speaking', question: task, answer: p[1] }
  const [, said, shown, answer] = p as Extract<Practice, ['listen', ...unknown[]]>
  return { ...q, type: 'fill-blank', question: task, german: shown, audioPrompt: said, answer }
}

function checks(list: Check[], texts: string[][], key: string): StepCheck[] {
  return list.map((c, i) => {
    const [task, why, ...no] = texts[i]
    const wrong = c.options.filter((o) => o !== c.answer)
    return { ...c, key: `${key}-${i + 1}`, task, why, no: Object.fromEntries(wrong.map((o, k) => [o, no[k] ?? ''])) }
  })
}

function compose(base: DeepBase, text: DeepText): Lesson {
  const deep: DeepLesson = {
    intro: text.intro,
    goals: text.goals,
    dialogue: { titleDe: base.dialogue.titleDe, scene: text.dialogue.scene, lines: base.dialogue.lines.map(([who, de, say], i) => ({ who, de, say, text: text.dialogue.lines[i] })), checks: checks(base.dialogue.checks, text.dialogue.checks, `${base.id}-d`) },
    steps: base.steps.map((s, i) => {
      const t = text.steps[i]
      return {
        title: t.title, text: t.text, note: t.note,
        table: s.table && { headers: t.head ?? [], rows: s.table.rows.map((r, ri) => ({ cells: r.map((cell, ci) => [cell, t.tableCells?.[ci]?.[ri]].filter(Boolean).join(' ')) })) },
        sound: s.table?.say === undefined ? undefined : Array.isArray(s.table.say) ? s.table.say : s.table.rows.map((r) => r[s.table!.say as number]),
        examples: s.examples.map((de, ei) => ({ de, text: t.examples[ei] })),
        checks: checks(s.checks, t.checks, `${base.id}-s${i + 1}`),
      }
    }),
    reading: base.reading?.map((r, i) => ({ kind: r.kind, titleDe: r.titleDe, de: r.de, task: text.reading![i].task, checks: checks(r.checks, text.reading![i].checks, `${base.id}-r${i + 1}`) })),
    mistakes: base.mistakes.map(([wrong, right], i) => ({ wrong, right, why: text.mistakes[i] })),
    cloze: base.cloze && text.cloze && { text: base.cloze.text, task: text.cloze.task, gaps: base.cloze.gaps.map(([options, answer], i) => ({ options, answer, why: text.cloze!.why[i] })) },
    produce: base.produce && text.produce && {
      ...base.produce, ...text.produce,
      starts: (base.produce.starts ?? []).map(([de, sample], i) => ({ de, sample, text: text.produce?.startsText?.[i] ?? '' })),
    },
  }
  return {
    id: base.id,
    title: text.title,
    order: 0,
    deep,
    grammar: {
      title: text.title,
      content: [text.intro, ...text.steps.map((s) => s.text)].join('\n\n'),
      tables: deep.steps.flatMap((s) => (s.table ? [{ title: s.title, ...s.table }] : [])),
      rules: [],
      examples: deep.steps.flatMap((s) => s.examples.map((e) => `${e.de} — ${e.text}`)),
    },
    vocabulary: base.words.map(([german, type, example, plural, forms], i): VocabItem => ({
      german, type: type as VocabType, example, plural: plural || undefined, forms,
      gender: /^(der|die|das) /.test(german) ? (german.slice(0, 3) as Gender) : undefined,
      arabic: text.words[i][0], exampleArabic: text.words[i][1],
    })),
    exercise: { questions: base.practice.map((p, i) => {
      const q = question(p, `${base.id}-x${i + 1}`, text.practice[i][0], text.practice[i][1])
      const also = base.also?.[i + 1]
      return also ? { ...q, also: [...(q.also ?? []), ...also] } : q
    }) },
  }
}

export function deepLesson(id: string, locale: string): Lesson | undefined {
  const b = base(id)
  const t = b && (text(id, locale) ?? text(id, 'en'))
  return b && t && compose(b, t)
}

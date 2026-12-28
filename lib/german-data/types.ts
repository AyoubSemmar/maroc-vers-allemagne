export type LevelId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1'

export type Gender = 'der' | 'die' | 'das' | 'pl'

export type VocabType = 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'preposition' | 'conjunction' | 'pronoun' | 'number'

export type VocabItem = {
  german: string
  arabic: string
  example?: string
  exampleArabic?: string
  gender?: Gender
  plural?: string
  /** Case and past forms: "+ Dativ; rät, hat geraten". */
  forms?: string
  type?: VocabType
}

export type GrammarTableRow = {
  cells: string[]
  highlight?: boolean  // bold/colored row
}

export type GrammarTable = {
  title?: string
  headers: string[]
  rows: GrammarTableRow[]
  note?: string
  theme?: 'cases' | 'conjugation' | 'default'
}

export type GrammarRule = {
  rule: string
  example: string
  translation: string
}

export type Question = {
  id: string
  type: 'multiple-choice' | 'fill-blank' | 'drag-drop' | 'matching' | 'speaking'
  question: string
  // multiple-choice
  options?: string[]
  // drag-drop: scrambled words to reorder
  words?: string[]
  // matching: pairs to connect
  pairs?: { left: string; right: string }[]
  // correct answer (string; for drag-drop, the correctly ordered sentence)
  answer: string
  hint?: string
  // for listening exercises: text to speak before user answers
  audioPrompt?: string
  /** German text that belongs to the task, shown on its own line. */
  german?: string
  /** Why the answer is right, shown after the correction. */
  why?: string
  /** Other answers that count as right. */
  also?: string[]
}

/** One question inside a step: `why` explains the right answer, `no` each wrong one. */
export type StepCheck = { key: string; task: string; show?: string; say?: string; options: string[]; answer: string; why: string; no: Record<string, string> }

/** A lesson in the detailed format: small steps with a check after each. */
export type DeepLesson = {
  intro: string
  goals: string[]
  dialogue: { titleDe: string; scene: string; lines: { who: string; de: string; say?: string; text: string }[]; checks: StepCheck[] }
  steps: {
    title: string
    text: string
    /** Comparison with the reader's own language. */
    note?: string
    table?: GrammarTable
    /** What to read aloud for each row of the table. */
    sound?: string[]
    examples: { de: string; text: string }[]
    checks: StepCheck[]
  }[]
  reading?: { kind: string; titleDe?: string; de: string; task: string; checks: StepCheck[] }[]
  mistakes: { wrong: string; right: string; why: string }[]
  cloze?: { task: string; text: string; gaps: { options: string[]; answer: string; why: string }[] }
  produce?: { startsTask?: string; starts: { de: string; sample: string; text: string }[]; task: string; points: string[]; check: string[]; model: string; min: number; max: number }
}

export type Exercise = {
  title?: string
  questions: Question[]
}

export type Lesson = {
  id: string
  title: string
  order: number
  grammar: {
    title: string
    content: string          // main explanation in Arabic
    tables?: GrammarTable[]  // color-coded paradigm tables
    rules?: GrammarRule[]    // concise rule cards
    examples: string[]       // example sentences
    tip?: string             // golden tip box
  }
  vocabulary: VocabItem[]
  exercise: Exercise
  deep?: DeepLesson
}

export type Level = {
  id: LevelId
  title: string
  description: string
  color: string    // tailwind bg color class
  emoji: string    // legacy — kept for compat, no longer rendered
  iconName?: 'sprout' | 'book' | 'rocket' | 'target' | 'trophy'
  lessons: Lesson[]
}

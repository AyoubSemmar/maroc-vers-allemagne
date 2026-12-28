import { norm } from '../learn-german/checkAnswer'

export type Line = { s: 'f1' | 'f2' | 'm1' | 'm2'; text: string }
export type Audio = { n: string; twice?: boolean; lines: Line[] }
type Key = { k: string; why: string }
type Option = { k: string; text: string }
type Item = { n: number; q?: string; options: string[]; answer: number; why: string }
/** A line of a form: already filled in (value) or to be written by the learner (n, answers: every accepted spelling, the best one first). */
type Field = { label: string; value?: string; n?: number; answers?: string[]; why?: string }
type Base = { skill: 'lesen' | 'sprachbausteine' | 'hoeren' | 'schreiben' | 'sprechen'; nr: number; title: string; minutes?: number; points?: number; instruction: string; audio?: Audio[] }
export type Part = Base & (
  | { kind: 'match'; texts: { n: number; text: string }[]; options: Option[]; none?: boolean; answers: Record<string, Key> }
  | { kind: 'choice'; text?: string; items: Item[] }
  | { kind: 'gap'; text: string; items: Item[] }
  | { kind: 'bank'; text: string; options: Option[]; answers: Record<string, Key> }
  | { kind: 'form'; task: string; formTitle: string; fields: Field[] }
  | { kind: 'write'; task: string; points4: string[]; sample: string; tips: string[] }
  | { kind: 'speak'; task: string; cards: string[]; sample: string; tips: string[] }
)
export type Exam = { id: string; level: string; title: string; pass: string; parts: Part[] }

/** All closed tasks of a part: number, letters to choose from, right letter, reason. */
export function closed(part: Part): { n: number; right: string; why: string }[] {
  if (part.kind === 'choice' || part.kind === 'gap') return part.items.map((i) => ({ n: i.n, right: String(i.answer), why: i.why }))
  if (part.kind === 'match' || part.kind === 'bank') return Object.entries(part.answers).map(([n, a]) => ({ n: Number(n), right: a.k, why: a.why }))
  if (part.kind === 'form') return part.fields.flatMap((f) => f.n ? [{ n: f.n, right: f.answers![0], why: f.why ?? '' }] : [])
  return []
}

/** Is the given answer right? Capitals, spaces and full stops in a form don't matter. */
export function correct(part: Part, n: number, given: string | undefined): boolean {
  if (!given) return false
  if (part.kind !== 'form') return closed(part).some((c) => c.n === n && c.right === given)
  return !!part.fields.find((f) => f.n === n)?.answers?.some((a) => norm(a) === norm(given))
}

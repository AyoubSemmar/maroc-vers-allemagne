import { Fragment, type ReactNode } from 'react'
import { useLocale } from 'next-intl'

// German words and sentences inside Arabic, Persian or Urdu text. The marks
// for **strong** and *emphasis* are read first and the German is looked for in
// the clean text: "n**i**mmst" is one word, and "du machst → **Mach!**" is one
// piece that runs from left to right.
const MARKS = /\*\*(.+?)\*\*|(?<![*\w])\*([^*\n]+?)\*(?![*\w])/g
const L = 'A-Za-zÀ-ÖØ-öø-ÿẞ'
const LATIN_RUN = new RegExp(
  `„[^“”"\\n]+[“”"]|"[^"\\n]+"|«[^»\\n]+»|(?<![${L}\\d])[-–]?[${L}\\d_][${L}\\d ,.\\-–—!?'’:;()/+=_…→]*[${L}\\d.!?…_]-?|[-–]?[${L}]`,
  'g',
)
const RTL = new Set(['ar', 'fa', 'ur'])

type Style = 0 | 1 | 2 // plain, strong, emphasis
type Piece = { text: string; ltr: boolean; from: number }

function readMarks(text: string): { plain: string; styles: Style[] } {
  let plain = ''
  const styles: Style[] = []
  const add = (part: string, style: Style) => {
    plain += part
    for (let i = 0; i < part.length; i++) styles.push(style)
  }
  let last = 0
  for (const m of text.matchAll(MARKS)) {
    add(text.slice(last, m.index), 0)
    add(m[1] ?? m[2], m[1] ? 1 : 2)
    last = m.index + m[0].length
  }
  add(text.slice(last), 0)
  return { plain, styles }
}

export function splitDirections(plain: string): Piece[] {
  const pieces: Piece[] = []
  let last = 0
  for (const m of plain.matchAll(LATIN_RUN)) {
    let run = m[0]
    if (!new RegExp(`[${L}_]`).test(run)) continue // only a number
    // The full stop belongs to the sentence around it, unless the German is a sentence itself.
    if (/[^.]\.$/.test(run) && !/^[„"A-ZÄÖÜ].* /.test(run)) run = run.slice(0, -1)
    // "die Tür (the door" + ")"
    const next = plain[m.index + run.length]
    const open = run.split('(').length - run.split(')').length
    if (open === 1 && next === ')') run += ')'
    if (open < 0) run = run.slice(0, run.lastIndexOf(')'))
    if (m.index > last) pieces.push({ text: plain.slice(last, m.index), ltr: false, from: last })
    pieces.push({ text: run, ltr: true, from: m.index })
    last = m.index + run.length
  }
  if (last < plain.length) pieces.push({ text: plain.slice(last), ltr: false, from: last })
  return pieces
}

function styled(text: string, styles: Style[], from: number): ReactNode[] {
  const out: ReactNode[] = []
  for (let i = 0; i < text.length; ) {
    let j = i + 1
    while (j < text.length && styles[from + j] === styles[from + i]) j++
    const part = text.slice(i, j)
    const style = styles[from + i]
    out.push(style === 1 ? <strong key={i}>{part}</strong> : style === 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>)
    i = j
  }
  return out
}

export default function BidiText({ text, className }: { text: string; className?: string }) {
  const rtl = RTL.has(useLocale())
  const { plain, styles } = readMarks(text)
  if (!rtl) return <span className={className}>{styled(plain, styles, 0)}</span>
  return (
    <span className={className}>
      {splitDirections(plain).map((p) =>
        p.ltr ? (
          <bdi key={p.from} dir="ltr" style={{ unicodeBidi: 'isolate' }}>
            {styled(p.text, styles, p.from)}
          </bdi>
        ) : (
          // An arrow between Arabic words points the way the text runs.
          <Fragment key={p.from}>{styled(p.text.replace(/→/g, '←'), styles, p.from)}</Fragment>
        ),
      )}
    </span>
  )
}

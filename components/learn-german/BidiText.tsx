import type { ReactNode } from 'react'

// Auto-detects Latin-script runs (German words/phrases) inside Arabic prose
// and isolates their direction so punctuation doesn't scramble; ** markers
// (the data's inline-emphasis convention, e.g. "arbeit**e**st") are parsed
// into real <strong> — the data was never passed through a markdown
// renderer, so without this every "**" showed up as literal asterisks.
const LATIN_RUN = /"[^"]+"|„[^"]+(?:"|")|«[^»]+»|'[^']+'|[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9 ,.\-!?':;()]*[A-Za-zÄÖÜäöüß.!?]/g
// **strong** and *emphasis*
const BOLD_SPAN = /\*\*(.+?)\*\*|(?<![*\w])\*([^*\n]+?)\*(?![*\w])/g

function wrapLatinRuns(segment: string, keyPrefix: string): ReactNode[] {
  const parts: ReactNode[] = []
  let lastIndex = 0
  let match
  let key = 0
  LATIN_RUN.lastIndex = 0
  while ((match = LATIN_RUN.exec(segment)) !== null) {
    if (match.index > lastIndex) {
      parts.push(<span key={`${keyPrefix}-t${key++}`}>{segment.slice(lastIndex, match.index)}</span>)
    }
    parts.push(
      <bdi key={`${keyPrefix}-b${key++}`} dir="ltr" style={{ unicodeBidi: 'isolate' }}>
        {match[0]}
      </bdi>
    )
    lastIndex = LATIN_RUN.lastIndex
  }
  if (lastIndex < segment.length) {
    parts.push(<span key={`${keyPrefix}-t${key++}`}>{segment.slice(lastIndex)}</span>)
  }
  return parts
}

export default function BidiText({ text, className }: { text: string; className?: string }) {
  const out: ReactNode[] = []
  let lastIndex = 0
  let match
  let key = 0
  BOLD_SPAN.lastIndex = 0
  while ((match = BOLD_SPAN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      out.push(...wrapLatinRuns(text.slice(lastIndex, match.index), `p${key++}`))
    }
    const inner = wrapLatinRuns(match[1] ?? match[2], `s${key}`)
    out.push(match[1] ? <strong key={`s${key++}`}>{inner}</strong> : <em key={`s${key++}`}>{inner}</em>)
    lastIndex = BOLD_SPAN.lastIndex
  }
  if (lastIndex < text.length) {
    out.push(...wrapLatinRuns(text.slice(lastIndex), `p${key++}`))
  }
  return <span className={className}>{out}</span>
}

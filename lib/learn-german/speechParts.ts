export type SpeechPart = { text: string; speaker: 0 | 1 }

/**
 * Cuts a text into sentences for the browser voice. In a dialogue (turns that
 * start with a dash, or lines like "Anna: ...") the speakers get two voices.
 * A dash inside a sentence is only a pause.
 */
export function speechParts(raw: string, dialogue = false): SpeechPart[] {
  const text = raw.replace(/\\n/g, '\n')
  const parts: SpeechPart[] = []
  const names: string[] = []
  const dashes = dialogue && /^\s*[—–]\s/.test(text)
  const lines = text.split(/\n+/).flatMap((line) => (dashes ? line.split(/(?:^|\s+)[—–]\s+/) : [line]))
  let turn = 0
  for (const line of lines) {
    if (!/[\p{L}\p{N}]/u.test(line)) continue
    const name = dialogue ? /^\s*\**(\p{Lu}[\p{L}.]*(?: \p{Lu}[\p{L}.]*)?)\**:\s*\**/u.exec(line) : null
    let speaker: 0 | 1 = 0
    if (name) {
      if (!names.includes(name[1])) names.push(name[1])
      speaker = (names.indexOf(name[1]) % 2) as 0 | 1
    } else if (dashes) speaker = (turn++ % 2) as 0 | 1
    const spoken = name ? line.slice(name[0].length) : line
    for (const sentence of spoken.split(/(?<=[.!?…]["”“»)]?)(?<!(?:^|[\s.(])\p{L}\.|\d\.|(?:Dr|Nr|Str|Tel|Uhr bzw|bzw|ca|usw)\.)\s+(?=[\p{Lu}„"«(])/u)) {
      if (/[\p{L}\p{N}]/u.test(sentence)) parts.push({ text: sentence.trim(), speaker })
    }
  }
  return parts
}

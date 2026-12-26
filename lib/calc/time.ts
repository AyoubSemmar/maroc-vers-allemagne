// Working hours: shifts, breaks, decimal hours.
export type Shift = { start: string; end: string; pause: number }

/** "7:30", "0730", "7.30" or "7" as minutes after midnight; null if it is no time. */
export function toMinutes(text: string): number | null {
  const m = text.trim().match(/^(\d{1,2})(?:[:.,h ]?(\d{2}))?$/)
  if (!m) return null
  const h = Number(m[1]), min = Number(m[2] ?? 0)
  return h > 24 || min > 59 || (h === 24 && min > 0) ? null : h * 60 + min
}
/** Break the law asks for (§ 4 ArbZG) when somebody is present this long. */
export function legalBreak(present: number): number {
  // The limits count working time without the break: over 6 hours 30 minutes, over 9 hours 45 minutes.
  if (present <= 360) return 0
  if (present - 30 <= 540) return Math.min(30, present - 360)
  return Math.min(45, present - 540)
}
/** Minutes between start and end; an end before the start is on the next day. */
export function presence(s: Pick<Shift, 'start' | 'end'>): number | null {
  const a = toMinutes(s.start), b = toMinutes(s.end)
  if (a === null || b === null) return null
  return a === b ? 0 : (b - a + 1440) % 1440 || 1440
}
export function worked(s: Shift, autoBreak: boolean): { present: number; pause: number; work: number } | null {
  const present = presence(s)
  if (present === null) return null
  const pause = Math.min(present, autoBreak ? legalBreak(present) : Math.max(0, s.pause || 0))
  return { present, pause, work: present - pause }
}
/** 465 -> "7:45" */
export const clock = (min: number) => `${min < 0 ? '-' : ''}${Math.floor(Math.abs(Math.round(min)) / 60)}:${String(Math.abs(Math.round(min)) % 60).padStart(2, '0')}`
/** Minutes as decimal hours, two digits. */
export const decimal = (min: number) => Math.round((min / 60) * 100) / 100
/** Adds up "7:45 + 8:15 - 0:30" or a list with line breaks. "7,5" is 7.5 hours. */
export function addTimes(text: string): { minutes: number; count: number; wrong: string[] } {
  let minutes = 0, count = 0
  const wrong: string[] = []
  for (const part of text.replace(/[−–]/g, '-').replace(/([+-])\s+/g, '$1').split(/[\s;]+|(?=[+-])/).filter((p) => p && p !== '+' && p !== '-')) {
    const m = part.match(/^([+-]?)(\d+)(?:(:)(\d{1,2})|[.,](\d+))?$/)
    if (!m || (m[4] && Number(m[4]) > 59)) { wrong.push(part); continue }
    const value = m[3] ? Number(m[2]) * 60 + Number(m[4]) : Number(`${m[2]}.${m[5] ?? 0}`) * 60
    minutes += (m[1] === '-' ? -1 : 1) * value
    count++
  }
  return { minutes, count, wrong }
}

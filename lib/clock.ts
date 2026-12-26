/** Next clock changes in Germany (EU rule: last Sunday of March and October, 01:00 UTC). */
export function clockChanges(from: number): { at: number; summer: boolean }[] {
  const y = new Date(from).getUTCFullYear()
  const last = (year: number, month: number) => { const d = new Date(Date.UTC(year, month + 1, 0, 1)); return d.getTime() - d.getUTCDay() * 86400000 }
  return [y, y + 1, y + 2].flatMap((n) => [{ at: last(n, 2), summer: true }, { at: last(n, 9), summer: false }]).filter((c) => c.at > from).slice(0, 4)
}
/** Minutes that a time zone is ahead of UTC at a moment. */
export function zoneOffset(ms: number, timeZone: string): number {
  // Morocco is on GMT for good since 20 September 2026; servers and older phones don't know it yet.
  if (timeZone === 'Africa/Casablanca' && ms >= Date.UTC(2026, 8, 20, 2)) return 0
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date(ms)).map((x) => [x.type, Number(x.value)]))
  return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(ms / 60000) * 60000) / 60000)
}

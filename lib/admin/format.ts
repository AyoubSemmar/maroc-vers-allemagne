/** Chart colours in a colour-blind-checked order. A series keeps its slot. */
export const SERIES_COLORS = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647']

export type Unit = 'int' | 'usd' | 'eur' | 'pct'

export function fmt(n: number, unit: Unit = 'int'): string {
  if (unit === 'pct') return `${Math.round(n)}%`
  if (unit === 'int') return Math.round(n).toLocaleString('en-US')
  const sign = n < 0 ? '-' : ''
  const a = Math.abs(n)
  const digits = a === 0 ? 0 : a < 0.1 ? 3 : 2
  return `${sign}${unit === 'usd' ? '$' : '€'}${a.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`
}

/** Axis ticks: 0 plus three or four round steps that cover max. */
export function ticks(max: number, whole: boolean): number[] {
  if (max <= 0) return [0, 1]
  const raw = max / 4
  const mag = 10 ** Math.floor(Math.log10(raw))
  let step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw
  if (whole) step = Math.max(1, Math.ceil(step))
  const out = [0]
  while (out[out.length - 1] < max) out.push(Number((out[out.length - 1] + step).toPrecision(12)))
  return out
}

export function axisLabel(n: number, unit: Unit, compact: boolean): string {
  const sym = unit === 'usd' ? '$' : unit === 'eur' ? '€' : ''
  const body = compact && n >= 1000 ? `${Number((n / 1000).toFixed(1))}K` : n.toLocaleString('en-US', { maximumFractionDigits: 3 })
  return `${sym}${body}${unit === 'pct' ? '%' : ''}`
}

/** Spreadsheet-safe CSV: quotes everything, and stops cells that start with
 *  = + - @ from running as formulas when the file is opened. */
export function toCsv(rows: (string | number | null)[][]): string {
  const cell = (v: string | number | null) => {
    const s = v == null ? '' : String(v)
    return `"${(typeof v === 'string' && /^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`
  }
  return `\uFEFF${rows.map((r) => r.map(cell).join(',')).join('\r\n')}`
}

import 'server-only'
import { cache } from 'react'
import { readAll } from './db'
import { loadAi } from './ai'

export const CATEGORIES = {
  income: ['Affiliates', 'Advertising', 'Premium', 'Digital products', 'Partnerships', 'Other income'],
  expense: ['AI services', 'Hosting', 'Database', 'Domain', 'Marketing', 'Software', 'Freelancers', 'Legal and accounting', 'Taxes and fees', 'Other expense'],
} as const
export const AI_CATEGORY = 'AI services'

/** Rates offered in the form (ECB reference and market close of 18 Dec 2026).
 *  Each entry keeps the rate it was saved with. */
export const DEFAULT_RATES = { EUR: 1, USD: 0.934, MAD: 0.0906 } as const
export type Currency = keyof typeof DEFAULT_RATES

export type Entry = {
  id: string; kind: 'income' | 'expense'; title: string; category: string
  amount: number; currency: Currency; rate_to_eur: number
  entry_date: string; repeat: 'none' | 'monthly' | 'yearly'; ends_on: string | null; note: string | null
}

/** Months (YYYY-MM) in which an entry counts, up to and including `until`. */
export function monthsOf(e: Pick<Entry, 'entry_date' | 'repeat' | 'ends_on'>, until: string): string[] {
  const start = e.entry_date.slice(0, 7)
  if (e.repeat === 'none') return start <= until ? [start] : []
  const day = Number(e.entry_date.slice(8, 10))
  const out: string[] = []
  let [y, m] = start.split('-').map(Number)
  for (let i = 0; i < 600; i++) {
    const key = `${y}-${String(m).padStart(2, '0')}`
    if (key > until) break
    const dueDay = Math.min(day, new Date(Date.UTC(y, m, 0)).getUTCDate())
    if (e.ends_on && `${key}-${String(dueDay).padStart(2, '0')}` > e.ends_on) break
    out.push(key)
    if (e.repeat === 'yearly') y++
    else if (++m > 12) { m = 1; y++ }
  }
  return out
}

export type MonthLine = { month: string; kind: 'income' | 'expense'; category: string; eur: number }

/** Entries spread over their months, plus the measured AI cost. In a month
 *  with an "AI services" expense of your own, your figure replaces the measured one. */
export const loadMoney = cache(async () => {
  const [entries, ai] = await Promise.all([
    readAll<Entry>('finance_entries', 'id,kind,title,category,amount,currency,rate_to_eur,entry_date,repeat,ends_on,note', 'entry_date,created_at,id'),
    loadAi(),
  ])
  const rows = entries.rows.map((e) => ({ ...e, amount: Number(e.amount), rate_to_eur: Number(e.rate_to_eur) }))
  const thisMonth = new Date().toISOString().slice(0, 7)
  const lines: MonthLine[] = []
  const billed = new Set<string>()
  for (const e of rows) for (const month of monthsOf(e, thisMonth)) {
    lines.push({ month, kind: e.kind, category: e.category, eur: e.amount * e.rate_to_eur })
    if (e.kind === 'expense' && e.category === AI_CATEGORY) billed.add(month)
  }
  const measured = new Map<string, number>()
  for (const c of ai.cells) {
    const m = c.day.slice(0, 7)
    if (!billed.has(m)) measured.set(m, (measured.get(m) ?? 0) + c.cost * DEFAULT_RATES.USD)
  }
  for (const [month, eur] of measured) if (eur > 0) lines.push({ month, kind: 'expense', category: AI_CATEGORY, eur })
  return { entries: rows, lines, measured, ready: !entries.missing, thisMonth }
})

export const totalOf = (lines: MonthLine[], kind: 'income' | 'expense') =>
  lines.reduce((s, l) => s + (l.kind === kind ? l.eur : 0), 0)

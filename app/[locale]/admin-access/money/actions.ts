'use server'

import { revalidatePath } from 'next/cache'
import { hasAdminAccess } from '@/lib/admin-gate'
import { adminDb } from '@/lib/admin/db'
import { CATEGORIES, DEFAULT_RATES, type Currency } from '@/lib/admin/money'

export type SaveResult = { ok: true } | { ok: false; error: string }

const PAGE = '/[locale]/admin-access/money'
const DATE = /^\d{4}-\d{2}-\d{2}$/
const isDate = (s: string) => DATE.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s)
const isId = (s: string) => /^[0-9a-f-]{36}$/i.test(s)
const fail = (error: string): SaveResult => ({ ok: false, error })

export async function saveEntry(form: FormData): Promise<SaveResult> {
  if (!(await hasAdminAccess())) return fail('Your admin session has ended. Sign in again.')
  const get = (k: string) => String(form.get(k) ?? '').trim()

  const kind = get('kind') as 'income' | 'expense'
  if (kind !== 'income' && kind !== 'expense') return fail('Choose money in or money out.')
  const title = get('title')
  if (!title || title.length > 200) return fail('Add a short description.')
  const category = get('category')
  if (!(CATEGORIES[kind] as readonly string[]).includes(category)) return fail('Choose a category.')
  const amount = Math.round(Number(get('amount').replace(',', '.')) * 100) / 100
  if (!Number.isFinite(amount) || amount <= 0 || amount >= 1e9) return fail('The amount must be more than 0.')
  const currency = get('currency') as Currency
  if (!(currency in DEFAULT_RATES)) return fail('Choose a currency.')
  const rate = currency === 'EUR' ? 1 : Number(get('rate').replace(',', '.'))
  if (!Number.isFinite(rate) || rate <= 0 || rate > 100) return fail('Check the exchange rate.')
  const entry_date = get('entry_date')
  if (!isDate(entry_date)) return fail('Choose a date.')
  const repeat = get('repeat')
  if (!['none', 'monthly', 'yearly'].includes(repeat)) return fail('Choose how often it repeats.')
  const ends_on = repeat === 'none' ? '' : get('ends_on')
  if (ends_on && (!isDate(ends_on) || ends_on < entry_date)) return fail('The end date must be after the start date.')

  const row = { kind, title, category, amount, currency, rate_to_eur: rate, entry_date, repeat, ends_on: ends_on || null, note: get('note').slice(0, 1000) || null }
  const id = get('id')
  if (id && !isId(id)) return fail('Unknown entry.')
  const table = adminDb().from('finance_entries')
  const { error } = id ? await table.update({ ...row, updated_at: new Date().toISOString() }).eq('id', id) : await table.insert(row)
  if (error) return fail(`Not saved: ${error.message}`)
  revalidatePath(PAGE, 'page')
  return { ok: true }
}

export async function deleteEntry(id: string): Promise<SaveResult> {
  if (!(await hasAdminAccess())) return fail('Your admin session has ended. Sign in again.')
  if (!isId(String(id))) return fail('Unknown entry.')
  const { error } = await adminDb().from('finance_entries').delete().eq('id', id)
  if (error) return fail(`Not deleted: ${error.message}`)
  revalidatePath(PAGE, 'page')
  return { ok: true }
}

'use server'

import crypto from 'crypto'
import { revalidatePath } from 'next/cache'
import { hasAdminAccess } from '@/lib/admin-gate'
import { adminDb } from '@/lib/admin/db'
import { STATUSES } from '@/lib/admin/affiliates'
import { DEFAULT_RATES, type Currency } from '@/lib/admin/money'
import { open, seal } from '@/lib/admin/secret-box'

export type SaveResult = { ok: true } | { ok: false; error: string }

const SIGNED_OUT = 'Your admin session has ended. Sign in again.'
const isId = (s: string) => /^[0-9a-f-]{36}$/i.test(s)
const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s)
const fail = (error: string): { ok: false; error: string } => ({ ok: false, error })

function refresh() {
  revalidatePath('/[locale]/admin-access/affiliates', 'page')
  revalidatePath('/[locale]/admin-access/affiliates/earnings', 'page')
  revalidatePath('/[locale]/admin-access/money', 'page')
}

export async function saveAccount(form: FormData): Promise<SaveResult> {
  if (!(await hasAdminAccess())) return fail(SIGNED_OUT)
  const get = (k: string) => String(form.get(k) ?? '').trim()

  const name = get('name')
  if (!name || name.length > 120) return fail('Add the name of the affiliate.')
  const status = get('status')
  if (!(status in STATUSES)) return fail('Choose a status.')
  let website: string | null = null
  if (get('website')) {
    const raw = get('website')
    try {
      const u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`)
      if (!/^https?:$/.test(u.protocol) || !u.hostname.includes('.')) throw new Error()
      website = u.href.slice(0, 500)
    } catch { return fail('Check the website address.') }
  }
  const given = get('id')
  if (given && !isId(given)) return fail('Unknown account.')
  const id = given || crypto.randomUUID()
  // The password is kept exactly as typed: spaces may belong to it.
  const password = String(form.get('password') ?? '')
  if (password.length > 500) return fail('This password is too long.')

  const row: Record<string, string | null> = {
    name, status, website,
    network: get('network').slice(0, 120) || null,
    login: get('login').slice(0, 300) || null,
    pays: get('pays').slice(0, 300) || null,
    note: get('note').slice(0, 1000) || null,
  }
  if (password) row.secret = seal(password, id)
  else if (form.get('clear_password') === 'on') row.secret = null

  const table = adminDb().from('affiliate_accounts')
  const { error } = given
    ? await table.update({ ...row, updated_at: new Date().toISOString() }).eq('id', id)
    : await table.insert({ id, ...row })
  if (error) return fail(error.code === '23505' ? `"${name}" is already in your list for this network. Edit that one.` : `Not saved: ${error.message}`)
  refresh()
  return { ok: true }
}

export async function deleteAccount(id: string): Promise<SaveResult> {
  if (!(await hasAdminAccess())) return fail(SIGNED_OUT)
  if (!isId(String(id))) return fail('Unknown account.')
  const { error } = await adminDb().from('affiliate_accounts').delete().eq('id', id)
  if (error) return fail(`Not deleted: ${error.message}`)
  refresh()
  return { ok: true }
}

/** Sends one password to the browser, only after a click. */
export async function readPassword(id: string): Promise<{ ok: true; password: string } | { ok: false; error: string }> {
  if (!(await hasAdminAccess())) return fail(SIGNED_OUT)
  if (!isId(String(id))) return fail('Unknown account.')
  const { data, error } = await adminDb().from('affiliate_accounts').select('secret').eq('id', id).maybeSingle()
  if (error) return fail(`Not loaded: ${error.message}`)
  if (!data?.secret) return fail('No password is saved for this account.')
  const password = open(data.secret, id)
  return password == null ? fail('This password can no longer be read. Edit the account and type it in again.') : { ok: true, password }
}

export async function addEarning(form: FormData): Promise<SaveResult> {
  if (!(await hasAdminAccess())) return fail(SIGNED_OUT)
  const get = (k: string) => String(form.get(k) ?? '').trim()

  const affiliate_id = get('affiliate_id')
  if (!isId(affiliate_id)) return fail('Choose an affiliate.')
  const amount = Math.round(Number(get('amount').replace(',', '.')) * 100) / 100
  if (!Number.isFinite(amount) || amount <= 0 || amount >= 1e9) return fail('The amount must be more than 0.')
  const currency = get('currency') as Currency
  if (!(currency in DEFAULT_RATES)) return fail('Choose a currency.')
  const rate = currency === 'EUR' ? 1 : Number(get('rate').replace(',', '.'))
  if (!Number.isFinite(rate) || rate <= 0 || rate > 100) return fail('Check the exchange rate.')
  const entry_date = get('entry_date')
  if (!isDate(entry_date)) return fail('Choose a date.')

  const { data: account } = await adminDb().from('affiliate_accounts').select('name').eq('id', affiliate_id).maybeSingle()
  if (!account) return fail('This affiliate no longer exists.')
  const { error } = await adminDb().from('finance_entries').insert({
    kind: 'income', category: 'Affiliates', title: account.name, affiliate_id, amount, currency, rate_to_eur: rate,
    entry_date, repeat: 'none', ends_on: null, note: get('note').slice(0, 1000) || null,
  })
  if (error) return fail(`Not saved: ${error.message}`)
  refresh()
  return { ok: true }
}

export async function deleteEarning(id: string): Promise<SaveResult> {
  if (!(await hasAdminAccess())) return fail(SIGNED_OUT)
  if (!isId(String(id))) return fail('Unknown payment.')
  const { error } = await adminDb().from('finance_entries').delete().eq('id', id).eq('category', 'Affiliates').eq('kind', 'income')
  if (error) return fail(`Not deleted: ${error.message}`)
  refresh()
  return { ok: true }
}

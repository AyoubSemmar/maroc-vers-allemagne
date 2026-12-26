import 'server-only'
import { cache } from 'react'
import { createClient, type User } from '@supabase/supabase-js'

/** Service-role client: bypasses RLS. Only for pages and actions that have
 *  already passed hasAdminAccess(). */
export const adminDb = cache(() => createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false, autoRefreshToken: false } },
))

const PAGE = 1000

export type Loaded<T> = { rows: T[]; missing: boolean }

/**
 * Read a whole small table in pages of 1000 (Supabase silently cuts longer
 * answers). Name light columns only: never `*`, never articles.translations.
 * `missing` is true when the table does not exist yet (migration not run).
 */
export async function readAll<T>(
  table: string, columns: string, order: string,
  opts: { since?: { column: string; value: string }; eq?: Record<string, string>; max?: number } = {},
): Promise<Loaded<T>> {
  const max = opts.max ?? 20_000
  const rows: T[] = []
  for (let from = 0; from < max; from += PAGE) {
    let q = adminDb().from(table).select(columns)
    if (opts.since) q = q.gte(opts.since.column, opts.since.value)
    for (const [k, v] of Object.entries(opts.eq ?? {})) q = q.eq(k, v)
    for (const col of order.split(',')) q = q.order(col, { ascending: false })
    const { data, error } = await q.range(from, from + PAGE - 1)
    if (error) {
      // 42P01 / PGRST205: the table is not there. 42703: a column is not there yet.
      if (['42P01', 'PGRST205', '42703'].includes(error.code)) return { rows: [], missing: true }
      throw new Error(`${table}: ${error.message}`)
    }
    rows.push(...(data as unknown as T[]))
    if (data.length < PAGE) break
  }
  return { rows, missing: false }
}

export const authUsers = cache(async (): Promise<User[]> => {
  const out: User[] = []
  for (let page = 1; page <= 50; page++) {
    const { data, error } = await adminDb().auth.admin.listUsers({ page, perPage: PAGE })
    if (error) throw new Error(`accounts: ${error.message}`)
    out.push(...data.users)
    if (data.users.length < PAGE) break
  }
  return out
})

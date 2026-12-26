import 'server-only'
import { cache } from 'react'
import { readAll } from './db'
import { monthsOf, type Currency, type Entry } from './money'

export const STATUSES = { todo: 'To apply', applied: 'Applied, waiting', active: 'Active', refused: 'Refused', closed: 'Closed' } as const
export type Status = keyof typeof STATUSES
export const NETWORKS = ['Own programme', 'Awin', 'Travelpayouts', 'impact.com', 'financeAds', 'communicationAds', 'ADCELL', 'Tradedoubler', 'Daisycon', 'Partnerize', 'CJ', 'Digistore24', 'TARIFFUXX']

/** What the page may see. The password itself is only fetched on demand. */
export type Account = {
  id: string; name: string; network: string | null; website: string | null; status: Status
  login: string | null; hasPassword: boolean; pays: string | null; note: string | null; created_at: string
}
type Row = Omit<Account, 'hasPassword'> & { secret: string | null }

export const loadAccounts = cache(async (): Promise<{ accounts: Account[]; ready: boolean }> => {
  const { rows, missing } = await readAll<Row>('affiliate_accounts', 'id,name,network,website,status,login,secret,pays,note,created_at', 'created_at,id')
  return { accounts: rows.map(({ secret, ...r }) => ({ ...r, hasPassword: !!secret })), ready: !missing }
})

export type Earning = {
  id: string; affiliate_id: string | null; title: string; amount: number; currency: Currency; rate_to_eur: number
  entry_date: string; repeat: Entry['repeat']; ends_on: string | null; note: string | null
}
export type EarningLine = { month: string; affiliate_id: string | null; eur: number }

/** All income of the category "Affiliates", including entries added on the money page. */
export const loadEarnings = cache(async () => {
  const { rows, missing } = await readAll<Earning>(
    'finance_entries', 'id,affiliate_id,title,amount,currency,rate_to_eur,entry_date,repeat,ends_on,note', 'entry_date,created_at,id',
    { eq: { kind: 'income', category: 'Affiliates' } },
  )
  const earnings = rows.map((e) => ({ ...e, amount: Number(e.amount), rate_to_eur: Number(e.rate_to_eur) }))
  const thisMonth = new Date().toISOString().slice(0, 7)
  const lines: EarningLine[] = earnings.flatMap((e) => monthsOf(e, thisMonth).map((month) => ({ month, affiliate_id: e.affiliate_id, eur: e.amount * e.rate_to_eur })))
  return { earnings, lines, thisMonth, ready: !missing }
})

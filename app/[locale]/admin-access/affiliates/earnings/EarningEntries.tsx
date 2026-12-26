'use client'

import { useState, useTransition } from 'react'
import type { Earning } from '@/lib/admin/affiliates'
import type { Currency } from '@/lib/admin/money'
import { longDay, today } from '@/lib/admin/dates'
import { fmt } from '@/lib/admin/format'
import { addEarning, deleteEarning } from '../actions'

export default function EarningEntries({ accounts, earnings, rates, ready }: {
  accounts: { id: string; name: string }[]; earnings: Earning[]; rates: Record<Currency, number>; ready: boolean
}) {
  const [currency, setCurrency] = useState<Currency>('EUR')
  const [version, setVersion] = useState(0)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [pending, start] = useTransition()
  const nameOf = new Map(accounts.map((a) => [a.id, a.name]))
  const sorted = [...accounts].sort((a, b) => a.name.localeCompare(b.name))

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    start(async () => {
      const r = await addEarning(data)
      setMsg(r.ok ? { ok: true, text: 'Payment saved.' } : { ok: false, text: r.error })
      if (r.ok) { setVersion((v) => v + 1); setCurrency('EUR') }
    })
  }
  function remove(e: Earning) {
    if (!confirm(`Delete this payment of ${fmt(e.amount * e.rate_to_eur, 'eur')}? It also disappears from Expenses and gains.`)) return
    start(async () => {
      const r = await deleteEarning(e.id)
      setMsg(r.ok ? { ok: true, text: 'Payment deleted.' } : { ok: false, text: r.error })
    })
  }

  return (
    <>
      <section className="adm-card">
        <div className="adm-card-head"><h2 className="adm-card-title">Add a payment</h2></div>
        {msg && <div role="status" className={`adm-banner ${msg.ok ? 'adm-banner--good' : 'adm-banner--warn'}`}>{msg.text}</div>}
        <form onSubmit={submit} key={version}>
          <fieldset disabled={!ready || pending || accounts.length === 0} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
            <div className="adm-form-grid">
              <label><span className="adm-label">Affiliate</span><select name="affiliate_id" className="adm-select" required defaultValue=""><option value="" disabled>Choose</option>{sorted.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
              <label><span className="adm-label">Amount</span><input name="amount" className="adm-input" type="number" step="0.01" min="0.01" inputMode="decimal" required /></label>
              <label><span className="adm-label">Currency</span><select name="currency" className="adm-select" value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}><option value="EUR">Euro</option><option value="USD">US dollar</option><option value="MAD">Moroccan dirham</option></select></label>
              {currency !== 'EUR' && <label><span className="adm-label">1 {currency} in euros</span><input name="rate" className="adm-input" type="number" step="0.000001" min="0.000001" required key={currency} defaultValue={rates[currency]} /></label>}
              <label><span className="adm-label">Date</span><input name="entry_date" className="adm-input" type="date" required defaultValue={today()} /></label>
              <label className="is-wide"><span className="adm-label">Note (optional)</span><input name="note" className="adm-input" maxLength={1000} placeholder="Period, number of sales" /></label>
            </div>
            <button type="submit" className="adm-btn" style={{ marginTop: 14 }}>Add payment</button>
          </fieldset>
          {ready && accounts.length === 0 && <p className="adm-empty">Add an affiliate account first.</p>}
        </form>
      </section>

      <section className="adm-card">
        <div className="adm-card-head"><h2 className="adm-card-title">Payments</h2></div>
        {earnings.length === 0 ? <p className="adm-empty">No payments yet.</p> : (
          <div className="adm-scroll">
            <table className="adm-table">
              <thead><tr><th>Date</th><th>Affiliate</th><th className="num">Amount</th><th className="num">In euros</th><th /></tr></thead>
              <tbody>
                {earnings.map((e) => (
                  <tr key={e.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{longDay(e.entry_date)}</td>
                    <td>{nameOf.get(e.affiliate_id ?? '') ?? e.title}{(e.note || e.repeat !== 'none') && <small>{[e.repeat === 'monthly' ? 'Every month' : e.repeat === 'yearly' ? 'Every year' : '', e.note].filter(Boolean).join(' · ')}</small>}</td>
                    <td className="num">{e.currency === 'EUR' ? '–' : `${e.currency} ${e.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}</td>
                    <td className="num"><span className="adm-pill adm-pill--good">+{fmt(e.amount * e.rate_to_eur, 'eur')}</span></td>
                    <td className="num"><button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={() => remove(e)} disabled={pending}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}

'use client'

import { useRef, useState, useTransition } from 'react'
import type { Currency, Entry } from '@/lib/admin/money'
import { dayKey, longDay, today } from '@/lib/admin/dates'
import { fmt, toCsv } from '@/lib/admin/format'
import { deleteEntry, saveEntry } from './actions'

type Kind = Entry['kind']
const REPEAT = { none: 'Once', monthly: 'Every month', yearly: 'Every year' } as const
const SYMBOL: Record<Currency, string> = { EUR: '€', USD: '$', MAD: 'MAD ' }

export default function MoneyEntries({ entries, categories, rates, ready }: {
  entries: Entry[]; categories: Record<Kind, string[]>; rates: Record<Currency, number>; ready: boolean
}) {
  const [editing, setEditing] = useState<Entry | null>(null)
  const [version, setVersion] = useState(0)
  const [show, setShow] = useState<'all' | Kind>('all')
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [pending, start] = useTransition()
  const formCard = useRef<HTMLElement>(null)
  const rows = entries.filter((e) => show === 'all' || e.kind === show)

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    start(async () => {
      const r = await saveEntry(data)
      setMsg(r.ok ? { ok: true, text: editing ? 'Entry updated.' : 'Entry saved.' } : { ok: false, text: r.error })
      if (r.ok) { setEditing(null); setVersion((v) => v + 1) }
    })
  }
  function remove(e: Entry) {
    if (!confirm(`Delete "${e.title}"?${e.repeat !== 'none' ? ' It is removed from all months. To stop it from now on, edit it and set an end date.' : ''}`)) return
    start(async () => {
      const r = await deleteEntry(e.id)
      setMsg(r.ok ? { ok: true, text: 'Entry deleted.' } : { ok: false, text: r.error })
      if (r.ok && editing?.id === e.id) setEditing(null)
    })
  }
  function edit(e: Entry) {
    setEditing(e); setMsg(null)
    formCard.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  function download() {
    const csv = toCsv([
      ['Date', 'Type', 'Description', 'Category', 'Amount', 'Currency', 'Rate to EUR', 'Amount EUR', 'Repeats', 'Ends', 'Note'],
      ...rows.map((e) => [e.entry_date, e.kind === 'income' ? 'In' : 'Out', e.title, e.category, e.amount, e.currency, e.rate_to_eur, Number((e.amount * e.rate_to_eur).toFixed(2)), REPEAT[e.repeat], e.ends_on, e.note]),
    ])
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    Object.assign(document.createElement('a'), { href: url, download: `money-${dayKey(Date.now())}.csv` }).click()
    setTimeout(() => URL.revokeObjectURL(url), 5000)
  }

  return (
    <>
      <section className="adm-card" ref={formCard}>
        <div className="adm-card-head"><h2 className="adm-card-title">{editing ? `Edit "${editing.title}"` : 'Add an entry'}</h2></div>
        {msg && <div role="status" className={`adm-banner ${msg.ok ? 'adm-banner--good' : 'adm-banner--warn'}`}>{msg.text}</div>}
        <EntryForm key={`${editing?.id ?? 'new'}-${version}`} entry={editing} categories={categories} rates={rates} disabled={!ready || pending} onSubmit={submit} onCancel={editing ? () => setEditing(null) : undefined} />
      </section>

      <section className="adm-card adm-card--flush">
        <div className="adm-filters">
          <div className="adm-seg">
            {([['all', 'All entries'], ['income', 'Money in'], ['expense', 'Money out']] as const).map(([k, label]) => <button key={k} type="button" aria-pressed={show === k} onClick={() => setShow(k)}>{label}</button>)}
          </div>
          <button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={download} disabled={rows.length === 0} style={{ marginLeft: 'auto' }}>Download CSV</button>
        </div>
        {rows.length === 0 ? <p className="adm-empty" style={{ padding: 20 }}>No entries yet. Start with what you pay every month, such as hosting and the database.</p> : (
          <div className="adm-scroll">
            <table className="adm-table">
              <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Repeats</th><th className="num">Amount</th><th className="num">In euros</th><th /></tr></thead>
              <tbody>
                {rows.map((e) => (
                  <tr key={e.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{longDay(e.entry_date)}</td>
                    <td>{e.title}{e.note && <small>{e.note}</small>}</td>
                    <td>{e.category}</td>
                    <td>{REPEAT[e.repeat]}{e.ends_on && <small>until {longDay(e.ends_on)}</small>}</td>
                    <td className="num">{e.currency === 'EUR' ? '–' : `${SYMBOL[e.currency]}${e.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}</td>
                    <td className="num"><span className={`adm-pill ${e.kind === 'income' ? 'adm-pill--good' : ''}`}>{e.kind === 'income' ? '+' : '-'}{fmt(e.amount * e.rate_to_eur, 'eur')}</span></td>
                    <td className="num" style={{ whiteSpace: 'nowrap' }}>
                      <button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={() => edit(e)} disabled={pending}>Edit</button>{' '}
                      <button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={() => remove(e)} disabled={pending}>Delete</button>
                    </td>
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

function EntryForm({ entry, categories, rates, disabled, onSubmit, onCancel }: {
  entry: Entry | null; categories: Record<Kind, string[]>; rates: Record<Currency, number>; disabled: boolean
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void; onCancel?: () => void
}) {
  const [kind, setKind] = useState<Kind>(entry?.kind ?? 'expense')
  const [currency, setCurrency] = useState<Currency>(entry?.currency ?? 'EUR')
  const [repeat, setRepeat] = useState(entry?.repeat ?? 'none')
  return (
    <form onSubmit={onSubmit}>
      <input type="hidden" name="id" value={entry?.id ?? ''} />
      <input type="hidden" name="kind" value={kind} />
      <fieldset disabled={disabled} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
        <div className="adm-seg" style={{ marginBottom: 14 }}>
          <button type="button" aria-pressed={kind === 'expense'} onClick={() => setKind('expense')}>Money out</button>
          <button type="button" aria-pressed={kind === 'income'} onClick={() => setKind('income')}>Money in</button>
        </div>
        <div className="adm-form-grid">
          <label className="is-wide"><span className="adm-label">Description</span><input name="title" className="adm-input" required maxLength={200} defaultValue={entry?.title} placeholder={kind === 'expense' ? 'Vercel Pro plan' : 'Affiliate payout'} /></label>
          <label><span className="adm-label">Category</span><select name="category" className="adm-select" required key={kind} defaultValue={entry?.kind === kind ? entry.category : ''}><option value="" disabled>Choose</option>{categories[kind].map((c) => <option key={c}>{c}</option>)}</select></label>
          <label><span className="adm-label">Amount</span><input name="amount" className="adm-input" type="number" step="0.01" min="0.01" inputMode="decimal" required defaultValue={entry?.amount} /></label>
          <label><span className="adm-label">Currency</span><select name="currency" className="adm-select" value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}><option value="EUR">Euro</option><option value="USD">US dollar</option><option value="MAD">Moroccan dirham</option></select></label>
          {currency !== 'EUR' && <label><span className="adm-label">1 {currency} in euros</span><input name="rate" className="adm-input" type="number" step="0.000001" min="0.000001" required key={currency} defaultValue={entry?.currency === currency ? entry.rate_to_eur : rates[currency]} /></label>}
          <label><span className="adm-label">{repeat === 'none' ? 'Date' : 'First payment'}</span><input name="entry_date" className="adm-input" type="date" required defaultValue={entry?.entry_date ?? today()} /></label>
          <label><span className="adm-label">Repeats</span><select name="repeat" className="adm-select" value={repeat} onChange={(e) => setRepeat(e.target.value as Entry['repeat'])}>{Object.entries(REPEAT).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          {repeat !== 'none' && <label><span className="adm-label">Ends (optional)</span><input name="ends_on" className="adm-input" type="date" defaultValue={entry?.ends_on ?? ''} /></label>}
          <label className="is-wide"><span className="adm-label">Note (optional)</span><input name="note" className="adm-input" maxLength={1000} defaultValue={entry?.note ?? ''} /></label>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <button type="submit" className="adm-btn">{entry ? 'Save changes' : 'Add entry'}</button>
          {onCancel && <button type="button" className="adm-btn adm-btn--ghost" onClick={onCancel}>Cancel</button>}
        </div>
      </fieldset>
    </form>
  )
}

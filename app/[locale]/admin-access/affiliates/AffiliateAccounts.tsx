'use client'

import { useRef, useState, useTransition } from 'react'
import type { Account, Status } from '@/lib/admin/affiliates'
import { deleteAccount, readPassword, saveAccount } from './actions'

/** One line of the researched list: name, website, where to join, what it pays. */
export type Programme = { n: string; w: string; j: string; p: string }
const TONE: Record<Status, string> = { todo: '', applied: 'adm-pill--warn', active: 'adm-pill--good', refused: 'adm-pill--bad', closed: 'adm-pill--bad' }

export default function AffiliateAccounts({ accounts, statuses, networks, programmes, ready }: {
  accounts: Account[]; statuses: Record<Status, string>; networks: string[]; programmes: Programme[]; ready: boolean
}) {
  const [editing, setEditing] = useState<Account | null>(null)
  const [version, setVersion] = useState(0)
  const [show, setShow] = useState<'all' | Status>('all')
  const [find, setFind] = useState('')
  const [shown, setShown] = useState<Record<string, string>>({})
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [pending, start] = useTransition()
  const formCard = useRef<HTMLElement>(null)

  const word = find.trim().toLowerCase()
  const rows = accounts.filter((a) => (show === 'all' || a.status === show)
    && (!word || [a.name, a.network, a.login, a.note].some((t) => t?.toLowerCase().includes(word))))

  const hide = (id: string) => setShown((s) => { const next = { ...s }; delete next[id]; return next })

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    start(async () => {
      const r = await saveAccount(data)
      setMsg(r.ok ? { ok: true, text: editing ? 'Account updated.' : 'Account saved.' } : { ok: false, text: r.error })
      if (r.ok) { if (editing) hide(editing.id); setEditing(null); setVersion((v) => v + 1) }
    })
  }
  function remove(a: Account) {
    if (!confirm(`Delete "${a.name}" with its login and password? Money you already recorded stays in your numbers.`)) return
    start(async () => {
      const r = await deleteAccount(a.id)
      setMsg(r.ok ? { ok: true, text: 'Account deleted.' } : { ok: false, text: r.error })
      if (r.ok && editing?.id === a.id) setEditing(null)
    })
  }
  function toggle(a: Account) {
    if (shown[a.id] != null) return hide(a.id)
    start(async () => {
      const r = await readPassword(a.id)
      if (!r.ok) return setMsg({ ok: false, text: r.error })
      setShown((s) => ({ ...s, [a.id]: r.password }))
      setTimeout(() => hide(a.id), 30_000)
    })
  }
  async function copy(text: string, what: string) {
    try {
      await navigator.clipboard.writeText(text)
      setMsg({ ok: true, text: `${what} copied.` })
    } catch { setMsg({ ok: false, text: 'Your browser did not allow copying. Select the text by hand.' }) }
  }
  function edit(a: Account) {
    setEditing(a); setMsg(null)
    formCard.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <section className="adm-card" ref={formCard}>
        <div className="adm-card-head"><h2 className="adm-card-title">{editing ? `Edit "${editing.name}"` : 'Add an affiliate'}</h2></div>
        {msg && <div role="status" className={`adm-banner ${msg.ok ? 'adm-banner--good' : 'adm-banner--warn'}`}>{msg.text}</div>}
        <AccountForm key={`${editing?.id ?? 'new'}-${version}`} account={editing} statuses={statuses} networks={networks} programmes={programmes}
          disabled={!ready || pending} onSubmit={submit} onCancel={editing ? () => setEditing(null) : undefined} />
      </section>

      <section className="adm-card adm-card--flush">
        <div className="adm-filters">
          <input className="adm-input" type="search" placeholder="Search your accounts" aria-label="Search your accounts" value={find} onChange={(e) => setFind(e.target.value)} style={{ maxWidth: 260 }} />
          <select className="adm-select" aria-label="Status" value={show} onChange={(e) => setShow(e.target.value as 'all' | Status)} style={{ maxWidth: 190 }}>
            <option value="all">All statuses</option>
            {Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        {rows.length === 0 ? <p className="adm-empty" style={{ padding: 20 }}>{accounts.length === 0 ? 'No accounts yet. Add the first one above.' : 'Nothing matches your search.'}</p> : (
          <div className="adm-scroll">
            <table className="adm-table">
              <thead><tr><th>Affiliate</th><th>Joined through</th><th>Status</th><th>Login</th><th>Password</th><th /></tr></thead>
              <tbody>
                {rows.map((a) => (
                  <tr key={a.id}>
                    <td>{a.website ? <a className="adm-link" href={a.website} target="_blank" rel="noreferrer noopener">{a.name}</a> : a.name}{(a.pays || a.note) && <small>{[a.pays, a.note].filter(Boolean).join(' · ')}</small>}</td>
                    <td>{a.network ?? '–'}</td>
                    <td><span className={`adm-pill ${TONE[a.status]}`}>{statuses[a.status]}</span></td>
                    <td>{a.login ? <>{a.login}{' '}<button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={() => copy(a.login!, 'Login')}>Copy</button></> : '–'}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {!a.hasPassword ? '–' : (
                        <>
                          <code>{shown[a.id] ?? '••••••••'}</code>{' '}
                          <button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={() => toggle(a)} disabled={pending} aria-label={`${shown[a.id] != null ? 'Hide' : 'Show'} the password of ${a.name}`}>{shown[a.id] != null ? 'Hide' : 'Show'}</button>
                          {shown[a.id] != null && <>{' '}<button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={() => copy(shown[a.id], 'Password')}>Copy</button></>}
                        </>
                      )}
                    </td>
                    <td className="num" style={{ whiteSpace: 'nowrap' }}>
                      <button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={() => edit(a)} disabled={pending}>Edit</button>{' '}
                      <button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={() => remove(a)} disabled={pending}>Delete</button>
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

function AccountForm({ account, statuses, networks, programmes, disabled, onSubmit, onCancel }: {
  account: Account | null; statuses: Record<Status, string>; networks: string[]; programmes: Programme[]; disabled: boolean
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void; onCancel?: () => void
}) {
  const [f, setF] = useState({ name: account?.name ?? '', website: account?.website ?? '', network: account?.network ?? '', pays: account?.pays ?? '' })
  const [visible, setVisible] = useState(false)
  const picked = useRef<Programme | null>(null)
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF((v) => ({ ...v, [k]: e.target.value }))
  /** Choosing a name from the researched list fills the fields that are empty or still hold the previous choice. */
  function pickName(e: React.ChangeEvent<HTMLInputElement>) {
    const name = e.target.value
    const p = programmes.find((x) => x.n === name)
    const old = picked.current
    if (p) picked.current = p
    setF((v) => {
      const fill = (now: string, before?: string, next?: string) => (p && (!now || now === before) ? next ?? '' : now)
      return { name, website: fill(v.website, old?.w, p?.w), network: fill(v.network, old?.j, p?.j), pays: fill(v.pays, old?.p, p?.p) }
    })
  }
  return (
    <form onSubmit={onSubmit} autoComplete="off">
      <input type="hidden" name="id" value={account?.id ?? ''} />
      <fieldset disabled={disabled} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
        <div className="adm-form-grid">
          <label className="is-wide"><span className="adm-label">Name (type a few letters to choose from the list)</span><input name="name" className="adm-input" required maxLength={120} list="affiliate-names" value={f.name} onChange={pickName} placeholder="Awin" autoComplete="off" /></label>
          <label><span className="adm-label">Status</span><select name="status" className="adm-select" defaultValue={account?.status ?? 'applied'}>{Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label><span className="adm-label">Joined through</span><input name="network" className="adm-input" maxLength={120} list="affiliate-networks" value={f.network} onChange={set('network')} placeholder="Own programme or a network" /></label>
          <label><span className="adm-label">Login (email or user name)</span><input name="login" className="adm-input" maxLength={300} defaultValue={account?.login ?? ''} autoComplete="off" data-1p-ignore data-lpignore="true" /></label>
          <label>
            <span className="adm-label">{account?.hasPassword ? 'New password (empty = keep)' : 'Password'}</span>
            <span style={{ display: 'flex', gap: 8 }}>
              <input name="password" className="adm-input" type={visible ? 'text' : 'password'} maxLength={500} autoComplete="new-password" data-1p-ignore data-lpignore="true" />
              <button type="button" className="adm-btn adm-btn--ghost adm-btn--small" onClick={() => setVisible((v) => !v)}>{visible ? 'Hide' : 'Show'}</button>
            </span>
          </label>
          <label><span className="adm-label">Website or login page</span><input name="website" className="adm-input" maxLength={500} value={f.website} onChange={set('website')} placeholder="https://" inputMode="url" /></label>
          <label><span className="adm-label">What it pays (optional)</span><input name="pays" className="adm-input" maxLength={300} value={f.pays} onChange={set('pays')} /></label>
          <label className="is-wide"><span className="adm-label">Note (optional)</span><input name="note" className="adm-input" maxLength={1000} defaultValue={account?.note ?? ''} placeholder="Publisher number, contact person, minimum payout" /></label>
        </div>
        <datalist id="affiliate-names">{programmes.map((p) => <option key={p.n} value={p.n} />)}</datalist>
        <datalist id="affiliate-networks">{networks.map((n) => <option key={n} value={n} />)}</datalist>
        {account?.hasPassword && <label style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12 }}><input type="checkbox" name="clear_password" /> Delete the saved password</label>}
        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <button type="submit" className="adm-btn">{account ? 'Save changes' : 'Save account'}</button>
          {onCancel && <button type="button" className="adm-btn adm-btn--ghost" onClick={onCancel}>Cancel</button>}
        </div>
      </fieldset>
    </form>
  )
}

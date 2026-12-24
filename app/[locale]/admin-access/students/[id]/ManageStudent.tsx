'use client'

import { useState } from 'react'
import { Link, useRouter } from '@/i18n/navigation'
import { DAY_MS, dayKey, longDay } from '@/lib/admin/dates'

const TEMPLATES = ['classic', 'elegant-pro', 'modern-pro', 'minimal-pro']
const CREDITS = [['photo', 'Photo'], ['cv', 'CV'], ['motivation', 'Letter']] as const

function Btn({ children, danger, busy, onClick }: { children: React.ReactNode; danger?: boolean; busy: boolean; onClick: () => void }) {
  return <button type="button" className={`adm-btn adm-btn--small ${danger ? 'adm-btn--danger' : 'adm-btn--ghost'}`} disabled={busy} onClick={onClick}>{children}</button>
}

export default function ManageStudent({ email, canManage, admin, banned, premium, premiumUntil, credits, templates }: {
  email: string; canManage: boolean; admin: boolean; banned: boolean; premium: boolean; premiumUntil: string | null
  credits: { photo: number; cv: number; motivation: number }; templates: string[]
}) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  if (!canManage) {
    return (
      <p className="adm-card-note">
        You signed in with the admin password, which can view students but not change accounts. <Link href="/login" className="adm-link">Log in with your admin account</Link> to give premium, credits or block someone.
      </p>
    )
  }

  async function run(action: string, payload: Record<string, unknown>, done: string) {
    setBusy(true); setMsg(null)
    try {
      const res = await fetch('/api/admin/grant', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, email, ...payload }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || `Error ${res.status}`)
      if (data.deleted) { router.push('/admin-access/students'); return }
      setMsg({ ok: true, text: done })
      router.refresh()
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : 'Something went wrong.' })
    } finally {
      setBusy(false)
    }
  }

  function add30Days() {
    // Extending adds to the time left, it does not cut it short.
    const from = premium && premiumUntil ? Math.max(Date.parse(premiumUntil), Date.now()) : Date.now()
    return run('setPremium', { isPremium: true, until: new Date(from + 30 * DAY_MS).toISOString() }, '30 days of premium added.')
  }

  return (
    <div>
      {msg && <div role="status" className={`adm-banner ${msg.ok ? 'adm-banner--good' : 'adm-banner--warn'}`}>{msg.text}</div>}
      <div className="adm-manage">
        <strong>Premium</strong>
        <span className={`adm-pill ${premium ? 'adm-pill--good' : ''}`}>{premium ? (premiumUntil ? `Until ${longDay(dayKey(premiumUntil))}` : 'No end date') : 'Off'}</span>
        {(!premium || premiumUntil) && <Btn busy={busy} onClick={add30Days}>Add 30 days</Btn>}
        {(!premium || premiumUntil) && <Btn busy={busy} onClick={() => run('setPremium', { isPremium: true }, 'Premium without end date.')}>No end date</Btn>}
        {premium && <Btn busy={busy} danger onClick={() => run('setPremium', { isPremium: false }, 'Premium removed.')}>Remove</Btn>}
      </div>
      {CREDITS.map(([k, label]) => (
        <div key={k} className="adm-manage">
          <strong>{label} credits</strong>
          <span className="adm-pill">{credits[k]}</span>
          <Btn busy={busy} onClick={() => run('addCredits', { feature: k, amount: 1 }, '1 credit added.')}>Add 1</Btn>
          <Btn busy={busy} onClick={() => run('addCredits', { feature: k, amount: 5 }, '5 credits added.')}>Add 5</Btn>
          {credits[k] > 0 && <Btn busy={busy} danger onClick={() => run('addCredits', { feature: k, amount: -credits[k] }, 'Credits set to 0.')}>Set to 0</Btn>}
        </div>
      ))}
      <div className="adm-manage">
        <strong>CV templates</strong>
        {TEMPLATES.map((t) => {
          const on = templates.includes(t)
          return <Btn busy={busy} key={t} onClick={() => run(on ? 'revokeUnlock' : 'grantUnlock', { kind: 'template', key: t }, on ? `${t} locked.` : `${t} unlocked.`)}>{on ? '✓ ' : ''}{t}</Btn>
        })}
      </div>
      {!admin && (
        <div className="adm-manage">
          <strong>Access</strong>
          <span className={`adm-pill ${banned ? 'adm-pill--bad' : 'adm-pill--good'}`}>{banned ? 'Blocked' : 'Can sign in'}</span>
          {banned
            ? <Btn busy={busy} onClick={() => run('ban', { duration: 0 }, 'Unblocked.')}>Unblock</Btn>
            : <>
                <Btn busy={busy} onClick={() => run('ban', { duration: 24 }, 'Blocked for 24 hours.')}>Block 24 hours</Btn>
                <Btn busy={busy} onClick={() => run('ban', { duration: 168 }, 'Blocked for 7 days.')}>Block 7 days</Btn>
                <Btn busy={busy} danger onClick={() => confirm(`Block ${email} for good?`) && run('ban', { duration: 'forever' }, 'Blocked.')}>Block for good</Btn>
              </>}
          <Btn busy={busy} danger onClick={() => confirm(`Delete ${email} and everything they saved? This cannot be undone.`) && run('deleteUser', {}, 'Deleted.')}>Delete account</Btn>
        </div>
      )}
    </div>
  )
}

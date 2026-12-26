'use client'

import { useState } from 'react'
import { Link, usePathname } from '@/i18n/navigation'
import { logout } from '@/app/[locale]/admin-access/actions.js'
import './admin.css'

type Section = {
  href: string
  label: string
  icon: React.ReactNode
}

const I = {
  overview: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  users: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3"/><path d="M2 21a7 7 0 0 1 14 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15 21a5 5 0 0 1 7 0"/></svg>,
  content: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>,
  jobs: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>,
  unis: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 1 8l11 6 9-4.9V16"/><path d="M5 11v6a7 7 0 0 0 14 0v-6"/></svg>,
  ai: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="4"/></svg>,
  uni: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10 12 4l9 6"/><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/></svg>,
  settings: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  signOut: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  money: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  affiliates: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>,
  comments: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  listings: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  analytics: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
}

const GROUPS: { label?: string; items: Section[] }[] = [
  { items: [{ href: '/admin-access', label: 'Overview', icon: I.overview }] },
  { label: 'Students', items: [
    { href: '/admin-access/students', label: 'Students', icon: I.users },
    { href: '/admin-access/exercises', label: 'Lessons and exercises', icon: I.unis },
  ] },
  { label: 'Numbers', items: [
    { href: '/admin-access/statistics', label: 'Statistics', icon: I.analytics },
    { href: '/admin-access/ai', label: 'AI usage', icon: I.ai },
    { href: '/admin-access/money', label: 'Expenses and gains', icon: I.money },
  ] },
  { label: 'Affiliates', items: [
    { href: '/admin-access/affiliates', label: 'Affiliate accounts', icon: I.affiliates },
    { href: '/admin-access/affiliates/earnings', label: 'Affiliate earnings', icon: I.money },
  ] },
  { label: 'Content', items: [
    { href: '/admin-access/articles', label: 'Articles', icon: I.content },
    { href: '/admin-access/jobs', label: 'Ausbildung jobs', icon: I.jobs },
    { href: '/admin-access/unis', label: 'Universities', icon: I.uni },
    { href: '/admin-access/listings', label: 'Listings', icon: I.listings },
    { href: '/admin-access/comments', label: 'Comments', icon: I.comments },
    { href: '/admin-access/visa-waits', label: 'Visa waiting times', icon: I.listings },
  ] },
  { label: 'System', items: [{ href: '/admin-access/settings', label: 'Settings', icon: I.settings }] },
]

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? ''
  const [mobileOpen, setMobileOpen] = useState(false)

  function isActive(href: string) {
    if (href === '/admin-access') return pathname === '/admin-access'
    // The deepest matching menu entry wins (accounts and earnings share a path).
    const best = GROUPS.flatMap((g) => g.items).filter((s) => pathname === s.href || pathname.startsWith(s.href + '/')).sort((a, b) => b.href.length - a.href.length)[0]
    return best?.href === href
  }

  return (
    <div className={`adm-shell ${mobileOpen ? 'is-mobile-open' : ''}`}>
      <aside className="adm-sidebar">
        <div className="adm-brand">
          <div className="adm-brand-mark"><span>G</span></div>
          <div>
            <strong>GoGermany</strong>
            <small>Admin</small>
          </div>
        </div>

        <nav className="adm-nav">
          {GROUPS.map((g, n) => (
            <div key={g.label ?? n}>
              {g.label && <div className="adm-nav-label">{g.label}</div>}
              <ul>
                {g.items.map(s => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className={`adm-nav-item ${isActive(s.href) ? 'is-active' : ''}`}
                      aria-current={isActive(s.href) ? 'page' : undefined}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="adm-nav-icon">{s.icon}</span>
                      <span>{s.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="adm-foot">
          <Link href="/" className="adm-foot-link">View site</Link>
          <form action={logout}>
            <button type="submit" className="adm-foot-link adm-foot-logout">
              {I.signOut} Sign out
            </button>
          </form>
        </div>
      </aside>

      {mobileOpen && <button type="button" className="adm-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close" />}

      <div className="adm-main">
        <header className="adm-topbar">
          <button
            type="button"
            className="adm-menu-btn"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle navigation"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
          <div className="adm-topbar-title">{GROUPS.flatMap(g => g.items).findLast(s => isActive(s.href))?.label ?? 'Admin'}</div>
        </header>
        <div className="adm-content">{children}</div>
      </div>
    </div>
  )
}

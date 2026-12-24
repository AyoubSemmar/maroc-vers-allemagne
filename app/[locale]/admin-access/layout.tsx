// Admin shell layout — wraps every page under /admin/* with the unified
// dashboard chrome. Login is gated by the ADMIN_PASSWORD cookie set by
// app/[locale]/admin/actions.js → login(). Children render inside the
// shell content area only when the cookie is present; otherwise the
// login screen is shown directly (without the shell).
import { Link } from '@/i18n/navigation'
import AdminShell from '@/components/admin/AdminShell'
import LoginNotice from '@/components/admin/LoginNotice'
import { login } from './actions.js'
import { hasAdminAccess } from '@/lib/admin-gate'
import '@/components/admin/admin.css'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

// The panel is written in English, so it always reads left to right, also
// under /ar (where the bare /admin-access address lands).
export default async function AdminLayout({ children }: Props) {
  // Signed cookie or is_admin account; see lib/admin-gate.ts. Every page below
  // repeats this check, so the layout only decides what to show.
  const isAuthenticated = await hasAdminAccess()

  if (!isAuthenticated) {
    return (
      <div className="adm-login-wrap" dir="ltr" lang="en">
        <div className="adm-login-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
            <div style={{
              width: 44, height: 44,
              borderRadius: 11,
              background: 'linear-gradient(135deg, #F08A2E 0%, #F4C842 100%)',
              display: 'grid', placeItems: 'center',
              color: 'white', fontWeight: 900, fontSize: 24,
              boxShadow: '0 8px 22px -8px rgba(232,124,55,0.5)',
            }}>G</div>
            <div>
              <strong style={{ fontSize: 17, fontWeight: 800 }}>GoGermany</strong>
              <div style={{ fontSize: 12, color: '#7d8398', letterSpacing: '0.04em' }}>Admin</div>
            </div>
          </div>
          <h1>Welcome back</h1>
          <p>Enter your admin password to continue. The session lasts 4&nbsp;hours.</p>
          <LoginNotice />
          <form action={login}>
            <input
              type="password"
              name="password"
              placeholder="Admin password"
              className="adm-input"
              required
              autoFocus
            />
            <button type="submit" className="adm-btn">Sign in →</button>
          </form>
          <p style={{ marginTop: 16, fontSize: 13, color: '#7d8398' }}>
            Or <Link href="/login" style={{ color: '#F08A2E', fontWeight: 600 }}>log in with your admin account</Link> — admins skip the password.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div dir="ltr" lang="en">
      <AdminShell>{children}</AdminShell>
    </div>
  )
}

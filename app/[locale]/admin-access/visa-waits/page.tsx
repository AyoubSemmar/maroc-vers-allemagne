// Admin: waiting times reported on /tools/visa-waiting-times. A wrong or
// invented report can be hidden; it then no longer counts on the public page.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import { createClient } from '@supabase/supabase-js'
import { setVisaWaitHidden } from '../actions'

export const dynamic = 'force-dynamic'

const sbAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false, autoRefreshToken: false } },
)

export default async function AdminVisaWaitsPage() {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const { data, error } = await sbAdmin
    .from('visa_wait_reports')
    .select('id,created_at,country,mission,visa,weeks_appointment,weeks_decision,hidden')
    .order('created_at', { ascending: false })
    .limit(200)
  const cell = { padding: '10px 12px' }
  return (
    <>
      <header className="adm-page-head">
        <div>
          <h1 className="adm-page-title">Visa waiting times</h1>
          <p className="adm-page-sub">Latest {data?.length ?? 0} reports from visitors. A number appears on the public page from 3 reports for the same embassy and visa. Hide a report that looks wrong or invented.</p>
        </div>
      </header>
      {error && <p style={{ color: '#b42318', fontSize: 13 }}>Could not load the reports: {error.message}</p>}
      {data?.length === 0 && <p style={{ color: 'var(--adm-ink-mute)', fontSize: 13 }}>No reports yet.</p>}
      {!!data?.length && (
        <div className="adm-card" style={{ padding: 0, overflowX: 'auto' }}>
          <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
            <thead><tr style={{ textAlign: 'start' }}>{['Sent', 'Embassy', 'Visa', 'Weeks to appointment', 'Weeks to decision', ''].map((h) => <th key={h} style={{ ...cell, textAlign: 'start' }}>{h}</th>)}</tr></thead>
            <tbody>
              {data.map((r) => (
                <tr key={r.id} style={{ borderTop: '1px solid #eef0f4', opacity: r.hidden ? 0.5 : 1 }}>
                  <td style={cell}>{String(r.created_at).slice(0, 10)}</td>
                  <td style={cell}>{r.mission} ({r.country})</td>
                  <td style={cell}>{r.visa}</td>
                  <td style={cell}>{r.weeks_appointment}</td>
                  <td style={cell}>{r.weeks_decision ?? '-'}</td>
                  <td style={cell}>
                    <form action={setVisaWaitHidden}>
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="hidden" value={r.hidden ? '0' : '1'} />
                      <button type="submit" className="adm-btn adm-btn--ghost adm-btn--small">{r.hidden ? 'Show again' : 'Hide'}</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}

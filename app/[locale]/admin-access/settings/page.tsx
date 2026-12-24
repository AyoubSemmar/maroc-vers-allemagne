// Settings: what is connected, and where to change it. Read-only.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import { Card, PageHead } from '@/components/admin/ui'
import { adminDb } from '@/lib/admin/db'

export const dynamic = 'force-dynamic'

const KEYS = [
  ['ANTHROPIC_API_KEY', 'Claude', 'CV, letters, reading and writing correction'],
  ['REPLICATE_API_TOKEN', 'Replicate', 'Images for the admin article generator'],
  ['PEXELS_API_KEY', 'Pexels', 'Free article photos'],
  ['SUPABASE_SERVICE_ROLE_KEY', 'Supabase server key', 'Saving and reading data'],
] as const
const TABLES = [
  ['ai_usage_log', 'AI usage log'],
  ['student_activity', 'Student activity log'],
  ['finance_entries', 'Expenses and gains'],
] as const

export default async function AdminSettingsPage() {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const tables = await Promise.all(TABLES.map(async ([table, label]) => {
    const { count, error } = await adminDb().from(table).select('*', { count: 'exact', head: true })
    return { table, label, ok: !error && count != null, count }
  }))
  const Pill = ({ ok }: { ok: boolean }) => <span className={`adm-pill ${ok ? 'adm-pill--good' : 'adm-pill--warn'}`}>{ok ? '✓ Ready' : '! Missing'}</span>
  const short = !process.env.ADMIN_TOKEN_SECRET && (process.env.ADMIN_PASSWORD?.length ?? 0) < 16

  return (
    <>
      <PageHead title="Settings" sub="What the site is connected to. Keys and passwords are changed in Vercel, under Settings, Environment Variables." />
      <div className="adm-stack">
        {short && <div className="adm-banner adm-banner--warn"><div><strong>Your admin password is short.</strong> Use 20 random characters or more. Change ADMIN_PASSWORD in Vercel, then redeploy.</div></div>}
        <div className="adm-grid-2">
          <Card title="Services">
            <div className="adm-scroll"><table className="adm-table"><tbody>
              {KEYS.map(([key, name, use]) => <tr key={key}><td>{name}<small>{use}</small></td><td className="num"><Pill ok={!!process.env[key]} /></td></tr>)}
            </tbody></table></div>
          </Card>
          <Card title="Panel data" note="Created once by db/migrations/2026-12-24_admin_panel.sql.">
            <div className="adm-scroll"><table className="adm-table"><tbody>
              {tables.map((t) => <tr key={t.table}><td>{t.label}<small>{t.ok ? `${t.count!.toLocaleString('en-US')} rows` : 'Not created yet'}</small></td><td className="num"><Pill ok={t.ok} /></td></tr>)}
            </tbody></table></div>
          </Card>
        </div>
        <Card title="Links">
          <div className="adm-page-tools">
            {[['https://vercel.com/dashboard', 'Vercel'], ['https://supabase.com/dashboard', 'Supabase'], ['https://platform.claude.com', 'Claude'], ['https://replicate.com/account/billing', 'Replicate'], ['https://search.google.com/search-console', 'Search Console'], ['https://clarity.microsoft.com', 'Clarity'], ['https://github.com/AyoubSemmar/maroc-vers-allemagne', 'GitHub']].map(([href, name]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="adm-btn adm-btn--ghost adm-btn--small">{name}</a>
            ))}
          </div>
        </Card>
      </div>
    </>
  )
}

// Affiliate accounts: every programme with its login, password and status.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import { PageHead, SetupNotice, Stat } from '@/components/admin/ui'
import { loadAccounts, loadEarnings, NETWORKS, STATUSES } from '@/lib/admin/affiliates'
import { fmt } from '@/lib/admin/format'
import programmes from '@/lib/admin/affiliate-programmes.json'
import AffiliateAccounts, { type Programme } from './AffiliateAccounts'

export const dynamic = 'force-dynamic'

export default async function AffiliatesPage() {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const [{ accounts, ready }, { lines }] = await Promise.all([loadAccounts(), loadEarnings()])
  const count = (s: string) => accounts.filter((a) => a.status === s).length
  const earned = lines.reduce((s, l) => s + l.eur, 0)

  return (
    <>
      <PageHead title="Affiliate accounts" sub="Save every programme you join, with its login and password. Passwords are stored encrypted and are only shown when you click." />
      <div className="adm-stack">
        {!ready && <SetupNotice file="2026-12-26_affiliates.sql">Until then, accounts cannot be saved.</SetupNotice>}
        <div className="adm-stats">
          <Stat label="Saved" value={String(accounts.length)} sub="All programmes in your list" />
          <Stat label="Active" value={String(count('active'))} sub="You can use their links" />
          <Stat label="Waiting" value={String(count('applied'))} sub={`${count('todo')} still to apply`} />
          <Stat label="Earned so far" value={fmt(earned, 'eur')} sub="See affiliate earnings" href="/admin-access/affiliates/earnings" />
        </div>
        <AffiliateAccounts accounts={accounts} statuses={STATUSES} networks={NETWORKS} programmes={programmes as Programme[]} ready={ready} />
      </div>
    </>
  )
}

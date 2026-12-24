// Articles and listings were split into their own pages. Keep this route as a
// redirect so old bookmarks / links land on the new Articles page.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import { redirect } from 'next/navigation'
import type { AppLocale } from '@/i18n/routing'

export default async function AdminContentRedirect({
  params,
}: { params: Promise<{ locale: AppLocale }> }) {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const { locale } = await params
  redirect(`/${locale}/admin-access/articles`)
}

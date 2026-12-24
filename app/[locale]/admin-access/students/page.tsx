// Every account, with what each person does on the site.
import { hasAdminAccess } from '@/lib/admin-gate'
import AdminSignedOut from '@/components/admin/AdminSignedOut'
import { PageHead, Stat } from '@/components/admin/ui'
import { LEVEL_IDS, loadStudents } from '@/lib/admin/students'
import { isWithin } from '@/lib/admin/dates'
import { fmt } from '@/lib/admin/format'
import StudentsTable from './StudentsTable'

export const dynamic = 'force-dynamic'

export default async function StudentsPage({ searchParams }: { searchParams: Promise<{ show?: string; sort?: string }> }) {
  if (!(await hasAdminAccess())) return <AdminSignedOut />
  const [{ show, sort }, students] = await Promise.all([searchParams, loadStudents()])

  const count = (f: (s: (typeof students)[number]) => boolean) => students.filter(f).length
  const learning = count((s) => s.state === 'learning')
  const active = learning + count((s) => s.state === 'active')
  const started = count((s) => !!s.lastLearned)
  const share = (n: number) => `${Math.round((n / Math.max(1, students.length)) * 100)}% of accounts`

  return (
    <>
      <PageHead title="Students" sub="Everyone with an account. Click a name to see lessons, scores, texts and AI use." />
      <div className="adm-stack">
        <div className="adm-stats">
          <Stat label="Accounts" value={fmt(students.length)} sub={`${count((s) => isWithin(s.joined, 30))} new in 30 days`} />
          <Stat label="Active in 30 days" value={fmt(active)} sub="Signed in, learned or used an AI tool" />
          <Stat label="Learning in 30 days" value={fmt(learning)} sub="Did lessons, exercises or words" />
          <Stat label="Ever started the course" value={fmt(started)} sub={share(started)} />
          <Stat label="Handed in an exercise" value={fmt(count((s) => s.exercises > 0))} sub={share(count((s) => s.exercises > 0))} />
        </div>
        <StudentsTable students={students} levels={LEVEL_IDS} initialShow={show} initialSort={sort} />
      </div>
    </>
  )
}

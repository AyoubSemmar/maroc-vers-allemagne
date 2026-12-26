import { Link } from '@/i18n/navigation'
import { fmt, type Unit } from '@/lib/admin/format'

export function PageHead({ title, sub, children }: { title: string; sub?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="adm-page-head">
      <div>
        <h1 className="adm-page-title">{title}</h1>
        {sub && <p className="adm-page-sub">{sub}</p>}
      </div>
      {children && <div className="adm-page-tools">{children}</div>}
    </header>
  )
}

/** Date range links. They scope everything on the page. */
export function RangeTabs({ base, value, options, param = 'days' }: {
  base: string; value: string | number; param?: string; options: [string | number, string][]
}) {
  return (
    <nav className="adm-seg" aria-label="Date range">
      {options.map(([v, label]) => (
        <Link key={v} href={`${base}?${param}=${v}`} aria-current={String(v) === String(value) ? 'true' : undefined} scroll={false}>{label}</Link>
      ))}
    </nav>
  )
}

export function Stat({ label, value, sub, now, before, upIsGood = true, href }: {
  label: string; value: string; sub?: React.ReactNode
  /** pass both to show the change against the period before */
  now?: number; before?: number; upIsGood?: boolean; href?: string
}) {
  let delta: React.ReactNode = null
  if (now != null && before != null && before > 0) {
    const pct = Math.round(((now - before) / before) * 100)
    const tone = pct === 0 ? '' : (pct > 0) === upIsGood ? 'is-good' : 'is-bad'
    delta = <span className={`adm-delta ${tone}`}>{pct > 0 ? '▲' : pct < 0 ? '▼' : ''} {Math.abs(pct)}%</span>
  }
  const body = (
    <>
      <div className="adm-stat-label">{label}</div>
      <div className="adm-stat-value">{value}{delta}</div>
      {sub && <div className="adm-stat-sub">{sub}</div>}
    </>
  )
  return href ? <Link href={href} className="adm-stat adm-stat--link">{body}</Link> : <div className="adm-stat">{body}</div>
}

export function Card({ title, note, link, children, flush }: {
  title?: string; note?: React.ReactNode; link?: { href: string; label: string }; children: React.ReactNode; flush?: boolean
}) {
  return (
    <section className={`adm-card ${flush ? 'adm-card--flush' : ''}`}>
      {title && (
        <div className="adm-card-head">
          <div>
            <h2 className="adm-card-title">{title}</h2>
            {note && <p className="adm-card-note">{note}</p>}
          </div>
          {link && <Link href={link.href} className="adm-card-link">{link.label}</Link>}
        </div>
      )}
      {children}
    </section>
  )
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="adm-empty">{children}</p>
}

/** Ranked horizontal bars: one measure, one colour, value at the end. */
export function BarList({ rows, unit = 'int', empty = 'Nothing recorded in this period.' }: {
  rows: { key: string; label: string; value: number; hint?: string; href?: string }[]; unit?: Unit; empty?: string
}) {
  if (rows.length === 0) return <Empty>{empty}</Empty>
  const max = Math.max(...rows.map((r) => r.value), 1e-9)
  return (
    <ol className="adm-bars">
      {rows.map((r) => (
        <li key={r.key} title={r.hint}>
          <span className="adm-bars-label" dir="auto">
            {r.href ? <a href={r.href} target="_blank" rel="noreferrer">{r.label}</a> : r.label}
          </span>
          <span className="adm-bars-track"><i style={{ width: `${Math.max(r.value > 0 ? 1 : 0, (r.value / max) * 100)}%` }} /></span>
          <span className="adm-bars-value">{fmt(r.value, unit)}</span>
        </li>
      ))}
    </ol>
  )
}

export function Score({ value }: { value: number | null }) {
  if (value == null) return <span className="adm-mute">–</span>
  const tone = value >= 70 ? 'good' : value >= 50 ? 'warn' : 'bad'
  return <span className={`adm-pill adm-pill--${tone}`}>{value}%</span>
}

/** Shown while a table from a file in db/migrations is missing. */
export function SetupNotice({ children, file = '2026-12-24_admin_panel.sql' }: { children: React.ReactNode; file?: string }) {
  return (
    <div className="adm-banner adm-banner--warn">
      <div><strong>One setup step left.</strong> {children} Run <code>db/migrations/{file}</code> once in the Supabase SQL editor.</div>
    </div>
  )
}

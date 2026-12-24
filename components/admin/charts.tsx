'use client'

import { useState } from 'react'
import { SERIES_COLORS, axisLabel, fmt, ticks, type Unit } from '@/lib/admin/format'

export type Point = { label: string; full?: string; values: number[] }
type Props = {
  title: string
  points: Point[]
  series: { name: string; color?: string }[]
  unit?: Unit
  /** 'stack' piles series up, 'group' sets them side by side, 'line' draws the first one as a trend */
  kind?: 'stack' | 'group' | 'line'
  height?: number
  empty?: string
}

export default function Chart({ title, points, series, unit = 'int', kind = 'stack', height = 200, empty = 'Nothing recorded in this period.' }: Props) {
  const [at, setAt] = useState<number | null>(null)
  const colors = series.map((s, i) => s.color ?? SERIES_COLORS[i])
  const total = (p: Point) => p.values.reduce((a, b) => a + b, 0)
  const top = Math.max(0, ...points.map((p) => (kind === 'group' ? Math.max(...p.values) : total(p))))
  if (points.length === 0 || top === 0) return <p className="adm-empty">{empty}</p>

  const marks = ticks(top, unit === 'int')
  const max = marks[marks.length - 1]
  const pct = (v: number) => (v / max) * 100
  const n = points.length
  const every = Math.max(1, Math.ceil(n / 7))
  const cur = at == null ? null : points[at]
  const x = (i: number) => ((i + 0.5) / n) * 100
  const line = kind === 'line' ? points.map((p, i) => `${x(i)},${100 - pct(p.values[0])}`) : []

  function onKey(e: React.KeyboardEvent) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    setAt((v) => Math.min(n - 1, Math.max(0, v == null ? (step > 0 ? 0 : n - 1) : v + step)))
  }

  return (
    <figure className="adm-chart">
      {series.length > 1 && (
        <ul className="adm-legend">
          {series.map((s, i) => <li key={s.name}><i style={{ background: colors[i] }} />{s.name}</li>)}
        </ul>
      )}
      <div className="adm-plot-row">
        <div className="adm-yaxis" style={{ height }} aria-hidden>
          {marks.map((m) => <span key={m} style={{ bottom: `${pct(m)}%` }}>{axisLabel(m, unit, max >= 10_000)}</span>)}
        </div>
        <div className="adm-plot-col">
          <div
            className="adm-plot" style={{ height }} role="img" tabIndex={0}
            aria-label={`${title}. ${n} points, highest ${fmt(top, unit)}. Use the arrow keys to read values, or open the table below.`}
            onKeyDown={onKey} onBlur={() => setAt(null)} onPointerLeave={() => setAt(null)}
          >
            {marks.map((m) => <i key={m} className="adm-grid-line" style={{ bottom: `${pct(m)}%` }} />)}
            {kind === 'line' && (
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                <polygon points={`${x(0)},100 ${line.join(' ')} ${x(n - 1)},100`} fill={colors[0]} opacity="0.1" />
                <polyline points={line.join(' ')} fill="none" stroke={colors[0]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <div className="adm-cols">
              {points.map((p, i) => (
                <div key={i} className={`adm-col adm-col--${kind} ${at === i ? 'is-on' : ''}`} onPointerEnter={() => setAt(i)} onPointerDown={() => setAt(i)}>
                  {kind !== 'line' && p.values.map((v, s) => v > 0 && (
                    <i key={s} style={{ height: `${pct(v)}%`, background: colors[s] }} />
                  ))}
                </div>
              ))}
            </div>
            {kind === 'line' && at != null && (
              <>
                <i className="adm-cross" style={{ left: `${x(at)}%` }} />
                <i className="adm-dot" style={{ left: `${x(at)}%`, bottom: `${pct(points[at].values[0])}%`, background: colors[0] }} />
              </>
            )}
            {cur && at != null && (
              <div className={`adm-tip ${x(at) > 55 ? 'is-left' : ''}`} style={{ left: `${x(at)}%` }} role="status">
                <div className="adm-tip-head">{cur.full ?? cur.label}</div>
                {series.map((s, i) => (series.length === 1 || cur.values[i] > 0) && (
                  <div key={s.name} className="adm-tip-row">
                    <i style={{ background: colors[i] }} /><b>{fmt(cur.values[i], unit)}</b><span>{s.name}</span>
                  </div>
                ))}
                {series.length > 1 && kind === 'stack' && <div className="adm-tip-row"><i /><b>{fmt(total(cur), unit)}</b><span>Total</span></div>}
              </div>
            )}
          </div>
          <div className="adm-xaxis" aria-hidden>
            {points.map((p, i) => <span key={i}>{i % every === 0 ? <em>{p.label}</em> : null}</span>)}
          </div>
        </div>
      </div>
      <details className="adm-chart-table">
        <summary>Show as table</summary>
        <div className="adm-scroll">
          <table className="adm-table">
            <thead><tr><th>Period</th>{series.map((s) => <th key={s.name} className="num">{s.name}</th>)}</tr></thead>
            <tbody>
              {points.map((p, i) => <tr key={i}><td>{p.full ?? p.label}</td>{p.values.map((v, s) => <td key={s} className="num">{fmt(v, unit)}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  )
}

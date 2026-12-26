'use client'
// Small building blocks shared by the calculators under /tools.
import { useSyncExternalStore } from 'react'

const box = 'w-full mt-1 border-2 border-gray-200 rounded-xl px-4 py-3 text-base font-bold bg-white text-gray-900 focus:outline-none focus:border-green-500'
const label = 'block text-sm font-semibold text-gray-700'

/** "1.234,5", "1,234.5" and "1234.5" as a number of at least 0. */
export function num(s: string): number {
  let t = s.replace(/[^\d.,]/g, '')
  const dot = t.lastIndexOf('.'), comma = t.lastIndexOf(',')
  if (dot >= 0 && comma >= 0) t = dot > comma ? t.replace(/,/g, '') : t.replace(/\./g, '').replace(',', '.')
  else if (comma >= 0) t = t.indexOf(',') === comma && !/^\d{1,3},\d{3}$/.test(t) ? t.replace(',', '.') : t.replace(/,/g, '')
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '')
  return Number(t) || 0
}

/** Today as 2027-01-31 in the browser, empty on the server. */
const noChange = () => () => {}
const localDay = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
export const useToday = () => useSyncExternalStore(noChange, localDay, () => '')

type Base = { name: string; hint?: string; wide?: boolean }
const wrap = (wide?: boolean) => `${label} ${wide ? 'sm:col-span-2' : ''}`

export function NumberField({ name, hint, wide, value, onChange, unit }: Base & { value: string; onChange: (v: string) => void; unit?: string }) {
  return (
    <label className={wrap(wide)}>{name}
      <span className="relative block" dir="ltr">
        <input inputMode="decimal" autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} className={`${box} ${unit ? 'pr-16' : ''}`} />
        {unit && <span className="absolute right-4 top-1/2 -translate-y-1/2 mt-0.5 text-sm text-gray-500 font-normal pointer-events-none">{unit}</span>}
      </span>
      {hint && <span className="block mt-1 text-xs font-normal text-gray-500">{hint}</span>}
    </label>
  )
}
export function DateField({ name, hint, wide, value, onChange }: Base & { value: string; onChange: (v: string) => void }) {
  return (
    <label className={wrap(wide)}>{name}
      <input type="date" value={value} min="1960-01-01" max="2060-12-31" onChange={(e) => onChange(e.target.value)} className={box} />
      {hint && <span className="block mt-1 text-xs font-normal text-gray-500">{hint}</span>}
    </label>
  )
}
export function SelectField<T extends string | number>({ name, hint, wide, value, onChange, options }: Base & { value: T; onChange: (v: T) => void; options: { v: T; label: string }[] }) {
  return (
    <label className={wrap(wide)}>{name}
      <select value={value} onChange={(e) => { const o = options.find((x) => String(x.v) === e.target.value); if (o) onChange(o.v) }} className={`${box} font-normal text-sm`}>
        {options.map((o) => <option key={o.v} value={o.v}>{o.label}</option>)}
      </select>
      {hint && <span className="block mt-1 text-xs font-normal text-gray-500">{hint}</span>}
    </label>
  )
}
export function CheckField({ name, checked, onChange }: { name: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-start gap-3 text-sm text-gray-800 sm:col-span-2 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 w-5 h-5 accent-green-700 shrink-0" />
      <span>{name}</span>
    </label>
  )
}
export function Tabs<T extends string>({ value, onChange, tabs }: { value: T; onChange: (v: T) => void; tabs: { v: T; label: string }[] }) {
  return (
    <div className={`grid gap-2 mb-5 ${tabs.length > 2 ? 'sm:grid-cols-3' : 'grid-cols-2'}`}>
      {tabs.map((x) => (
        <button key={x.v} type="button" aria-pressed={value === x.v} onClick={() => onChange(x.v)}
          className={`rounded-xl border-2 px-4 py-2.5 text-sm font-semibold ${value === x.v ? 'border-green-500 bg-green-50 text-green-800' : 'border-gray-200 bg-white text-gray-700'}`}>{x.label}</button>
      ))}
    </div>
  )
}
export const Fields = ({ children }: { children: React.ReactNode }) => <div className="grid sm:grid-cols-2 gap-3">{children}</div>

/** The main number, with smaller lines below. */
export function Result({ title, value, note, children, ltr = true }: { title: string; value: string; note?: string; children?: React.ReactNode; ltr?: boolean }) {
  return (
    <div className="mt-6 rounded-2xl border-2 border-green-300 bg-white p-6" aria-live="polite">
      <p className="text-sm text-gray-600 text-center">{title}</p>
      <p className="text-3xl sm:text-4xl font-black text-green-700 mt-1 text-center" dir={ltr ? 'ltr' : undefined}>{value}</p>
      {note && <p className="text-sm text-gray-700 mt-2 text-center">{note}</p>}
      {children && <dl className="mt-5 text-sm divide-y divide-gray-100">{children}</dl>}
    </div>
  )
}
export function Line({ name, value, strong, ltr = true }: { name: string; value: string; strong?: boolean; ltr?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2">
      <dt className="text-gray-600">{name}</dt>
      <dd className={`text-end whitespace-nowrap ${strong ? 'font-black text-gray-900' : 'font-semibold text-gray-900'}`} dir={ltr ? 'ltr' : undefined}>{value}</dd>
    </div>
  )
}
export const Note = ({ children, tone = 'info' }: { children: React.ReactNode; tone?: 'info' | 'warn' }) => (
  <p className={`mt-4 rounded-xl border px-4 py-3 text-sm leading-relaxed ${tone === 'warn' ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-gray-200 bg-white text-gray-700'}`}>{children}</p>
)

export type Bar = { year: number; paid: number; end: number }
/** Bars per year: money paid in and the growth on top. */
export function GrowthChart({ rows, paid, growth, money, year }: { rows: Bar[]; paid: string; growth: string; money: (n: number) => string; year: string }) {
  const max = Math.max(1, ...rows.map((r) => r.end))
  const step = Math.ceil(rows.length / 40)
  const shown = rows.filter((r) => r.year % step === 0 || r.year === rows.length)
  return (
    <figure className="mt-6 rounded-2xl border border-gray-200 bg-white p-4">
      <figcaption className="flex flex-wrap gap-4 text-xs text-gray-700 mb-3">
        <span className="inline-flex items-center gap-1.5"><i className="w-3 h-3 rounded-sm" style={{ background: '#2a78d6' }} aria-hidden />{paid}</span>
        <span className="inline-flex items-center gap-1.5"><i className="w-3 h-3 rounded-sm" style={{ background: '#1baf7a' }} aria-hidden />{growth}</span>
      </figcaption>
      <div className="flex items-end gap-[2px] h-44" dir="ltr">
        {shown.map((r) => {
          const own = Math.min(r.paid, r.end)
          return (
            <div key={r.year} className="flex-1 flex flex-col justify-end h-full min-w-0" title={`${year} ${r.year}: ${money(r.end)}`}>
              <div className="rounded-t" style={{ height: `${((r.end - own) / max) * 100}%`, background: '#1baf7a', marginBottom: r.end > own ? 2 : 0 }} />
              <div style={{ height: `${(own / max) * 100}%`, background: '#2a78d6' }} />
            </div>
          )
        })}
      </div>
      <div className="flex justify-between text-xs text-gray-500 mt-1" dir="ltr"><span>1</span><span>{rows.length}</span></div>
    </figure>
  )
}

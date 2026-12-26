'use client'
import { useState } from 'react'
import { addTimes, clock, decimal, worked, type Shift } from '@/lib/calc/time'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import { CheckField, Line, Note, num, NumberField, Result, Tabs } from '@/components/tools/calc/fields'
import { formats } from '@/components/tools/calc/format'

const S = {
  shifts: { en: 'Start and end' } as L3,
  sum: { en: 'Add up hours' } as L3,
  start: { en: 'Start' } as L3,
  end: { en: 'End' } as L3,
  pause: { en: 'Break (min)' } as L3,
  day: { en: 'Day {n}' } as L3,
  addDay: { en: 'Add a day' } as L3,
  remove: { en: 'Remove day {n}' } as L3,
  legal: { en: 'Take off the legal minimum break automatically' } as L3,
  target: { en: 'Agreed hours for these days (optional)' } as L3,
  wage: { en: 'Hourly wage before tax (optional)' } as L3,
  hours: { en: 'h' } as L3,
  total: { en: 'Working time' } as L3,
  dec: { en: '{n} decimal hours' } as L3,
  present: { en: 'Time between start and end' } as L3,
  breaks: { en: 'Breaks' } as L3,
  over: { en: 'Overtime' } as L3,
  under: { en: 'Hours missing' } as L3,
  pay: { en: 'Pay before tax' } as L3,
  long: { en: 'One of these days has more than 10 hours of work. German law normally allows 10 hours a day at most.' } as L3,
  short: { en: 'One of the breaks is shorter than the law asks for: 30 minutes for more than 6 hours of work, 45 minutes for more than 9 hours.' } as L3,
  list: { en: 'Your times, for example 7:45 + 8:15 - 0:30' } as L3,
  listHint: { en: 'One time per line or with plus and minus. 7:30 means 7 hours 30 minutes, 7.5 means the same in decimal hours.' } as L3,
  wrong: { en: 'Not understood: {list}' } as L3,
  count: { en: 'Times added up' } as L3,
}
const NEW: Shift = { start: '08:00', end: '16:30', pause: 30 }
const box = 'w-full mt-1 border-2 border-gray-200 rounded-xl px-2.5 py-2.5 text-base font-bold bg-white text-gray-900 focus:outline-none focus:border-green-500'

export default function Calc({ locale }: { locale: string }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  const [mode, setMode] = useState<'shifts' | 'sum'>('shifts')
  const [days, setDays] = useState<Shift[]>([NEW])
  const [auto, setAuto] = useState(false)
  const [target, setTarget] = useState('')
  const [wage, setWage] = useState('')
  const [list, setList] = useState('7:45\n8:15\n7:30')
  const set = (i: number, part: Partial<Shift>) => setDays(days.map((d, k) => (k === i ? { ...d, ...part } : d)))

  const rows = days.map((d) => worked(d, auto))
  const sum = (key: 'present' | 'pause' | 'work') => rows.reduce((a, r) => a + (r?.[key] ?? 0), 0)
  const work = sum('work'), diff = work - num(target) * 60
  const added = addTimes(list)
  const minutes = mode === 'shifts' ? work : added.minutes
  const tooShort = !auto && rows.some((r) => r && ((r.work > 540 && r.pause < 45) || (r.work > 360 && r.pause < 30)))

  return (
    <div>
      <Tabs value={mode} onChange={setMode} tabs={[{ v: 'shifts', label: t(S.shifts) }, { v: 'sum', label: t(S.sum) }]} />
      {mode === 'shifts' ? (
        <>
          <div className="space-y-3">
            {days.map((d, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 bg-white p-3">
                <div className="flex items-center justify-between text-sm font-semibold text-gray-800">
                  <span className="flex gap-3"><span>{fill(t(S.day), { n: i + 1 })}</span>{rows[i] && <span className="text-green-700" dir="ltr">{clock(rows[i]!.work)}</span>}</span>
                  {days.length > 1 && <button type="button" aria-label={fill(t(S.remove), { n: i + 1 })} onClick={() => setDays(days.filter((_, k) => k !== i))} className="px-2.5 py-1 text-lg leading-none text-gray-500 hover:text-red-600"><span aria-hidden>×</span></button>}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
                  <label className="text-xs text-gray-600">{t(S.start)}<input type="time" value={d.start} onChange={(e) => set(i, { start: e.target.value })} className={box} /></label>
                  <label className="text-xs text-gray-600">{t(S.end)}<input type="time" value={d.end} onChange={(e) => set(i, { end: e.target.value })} className={box} /></label>
                  <label className="text-xs text-gray-600 col-span-2 sm:col-span-1">{t(S.pause)}<input inputMode="numeric" dir="ltr" disabled={auto} value={auto ? String(rows[i]?.pause ?? 0) : String(d.pause)} onChange={(e) => set(i, { pause: Math.min(1440, num(e.target.value)) })} className={`${box} disabled:bg-gray-100`} /></label>
                </div>
              </div>
            ))}
          </div>
          {days.length < 31 && <button type="button" onClick={() => setDays([...days, { ...days[days.length - 1] }])} className="mt-3 inline-flex items-center gap-1.5 rounded-xl border-2 border-green-500 px-4 py-2 text-sm font-bold text-green-700"><span aria-hidden>+</span>{t(S.addDay)}</button>}
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            <CheckField name={t(S.legal)} checked={auto} onChange={setAuto} />
            <NumberField name={t(S.target)} value={target} onChange={setTarget} unit={t(S.hours)} />
            <NumberField name={t(S.wage)} value={wage} onChange={setWage} unit="€" />
          </div>
        </>
      ) : (
        <>
          <label className="block text-sm font-semibold text-gray-700">{t(S.list)}
            <textarea dir="ltr" rows={5} value={list} onChange={(e) => setList(e.target.value)} className={`${box} px-4`} />
            <span className="block mt-1 text-xs font-normal text-gray-500">{t(S.listHint)}</span>
          </label>
          <div className="mt-3"><NumberField name={t(S.wage)} value={wage} onChange={setWage} unit="€" /></div>
        </>
      )}
      <Result title={t(S.total)} value={`${clock(minutes)} ${t(S.hours)}`} note={fill(t(S.dec), { n: f.n(decimal(minutes)) })}>
        {mode === 'shifts' ? (
          <>
            <Line name={t(S.present)} value={clock(sum('present'))} />
            <Line name={t(S.breaks)} value={clock(sum('pause'))} />
            {num(target) > 0 && <Line name={t(diff >= 0 ? S.over : S.under)} value={clock(Math.abs(diff))} strong />}
          </>
        ) : <Line name={t(S.count)} value={String(added.count)} />}
        {num(wage) > 0 && <Line name={t(S.pay)} value={f.eur((minutes / 60) * num(wage))} strong />}
      </Result>
      {mode === 'shifts' && rows.some((r) => r && r.work > 600) && <Note tone="warn">{t(S.long)}</Note>}
      {mode === 'shifts' && tooShort && <Note tone="warn">{t(S.short)}</Note>}
      {mode === 'sum' && added.wrong.length > 0 && <Note tone="warn">{fill(t(S.wrong), { list: added.wrong.slice(0, 5).join(', ') })}</Note>}
    </div>
  )
}

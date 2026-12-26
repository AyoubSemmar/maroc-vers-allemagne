'use client'

import { useState, useSyncExternalStore } from 'react'
import type { AppLocale } from '@/i18n/routing'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { berlinToday } from '@/lib/prayerTimes'
import DATES from '@/lib/kindergeldDates.json'

const S = {
  pick: { en: 'Last digit of your Kindergeld number' } as L3,
  help: { en: 'You find the number (Kindergeldnummer) on letters from the Familienkasse and on your bank statement. Example: 115FK123456 ends with 6.' } as L3,
  next: { en: 'Your next payment' } as L3,
  today: { en: 'Your money is sent today.' } as L3,
  days: { en: 'in {n} days' } as L3,
  tomorrow: { en: 'tomorrow' } as L3,
  bank: { en: 'The Familienkasse sends the money on this day. It is usually in your account during the same day.' } as L3,
  all: { en: 'All payment dates in 2027 for the last digit {n}' } as L3,
  save: { en: 'Save the dates to my calendar' } as L3,
  event: { en: 'Kindergeld payment day' } as L3,
}

const noUpdates = () => () => {}

export default function KindergeldDates({ locale, day }: { locale: AppLocale; day: number }) {
  const t = (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
  const [digit, setDigit] = useState(0)
  const today = useSyncExternalStore(noUpdates, berlinToday, () => day)
  const base = { timeZone: 'UTC', calendar: 'gregory' } as const
  const long = new Intl.DateTimeFormat(toolIntl(locale), { ...base, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const short = new Intl.DateTimeFormat(toolIntl(locale), { ...base, weekday: 'short', day: 'numeric', month: 'long' })
  const mine = Object.values(DATES).map((d) => Date.parse(d[digit]))
  const next = mine.find((d) => d >= today), left = next === undefined ? 0 : Math.round((next - today) / 86400000)

  const save = () => {
    const stamp = (ms: number) => new Date(ms).toISOString().slice(0, 10).replace(/-/g, '')
    const lines = mine.filter((d) => d >= today).flatMap((d) => ['BEGIN:VEVENT', `UID:kindergeld-${stamp(d)}-${digit}@gogermany.ma`, `DTSTAMP:${stamp(d)}T000000Z`, `DTSTART;VALUE=DATE:${stamp(d)}`, `SUMMARY:${t(S.event)}`, 'END:VEVENT'])
    const url = URL.createObjectURL(new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GoGermany//Kindergeld//EN', ...lines, 'END:VCALENDAR', ''].join('\r\n')], { type: 'text/calendar;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `kindergeld-2027-${digit}.ics`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 5000)
  }

  return (
    <>
      <section className="rounded-2xl border-2 border-green-300 bg-white p-5">
        <h2 id="digit" className="text-base font-bold text-gray-900">{t(S.pick)}</h2>
        <div role="group" aria-labelledby="digit" className="grid grid-cols-5 sm:grid-cols-10 gap-2 mt-3" dir="ltr">
          {Array.from({ length: 10 }, (_, n) => (
            <button key={n} type="button" aria-pressed={digit === n} onClick={() => setDigit(n)} className={`rounded-lg border-2 py-2.5 text-lg font-bold ${digit === n ? 'border-green-600 bg-green-600 text-white' : 'border-gray-200 bg-white text-gray-900 hover:border-green-500'}`}>{n}</button>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">{t(S.help)}</p>
        {next !== undefined && (
          <div className="mt-5" aria-live="polite">
            <p className="text-sm text-gray-600">{t(S.next)}</p>
            <p className="text-2xl font-black text-gray-900">{long.format(next)}</p>
            <p className="text-sm font-semibold text-green-700">{left === 0 ? t(S.today) : left === 1 ? t(S.tomorrow) : t(S.days, { n: left })}</p>
            <p className="text-xs text-gray-500 mt-2">{t(S.bank)}</p>
          </div>
        )}
      </section>
      <h2 className="text-lg font-bold text-gray-900 mt-8">{t(S.all, { n: digit })}</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
        {mine.filter((d) => new Date(d).getUTCFullYear() === 2027).map((d) => <li key={d} className={`rounded-lg border bg-white px-3 py-2 text-sm ${d === next ? 'border-green-600 font-bold' : 'border-gray-200'} ${d < today ? 'text-gray-400' : 'text-gray-900'}`}>{short.format(d)}</li>)}
      </ul>
      <button type="button" onClick={save} className="mt-4 rounded-lg border border-green-600 bg-white text-green-700 text-sm font-semibold px-4 py-2">{t(S.save)}</button>
    </>
  )
}

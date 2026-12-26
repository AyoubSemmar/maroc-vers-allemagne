'use client'

import { useState } from 'react'
import type { AppLocale } from '@/i18n/routing'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { clock, prayerTimes, RAMADAN, type Method, type Place } from '@/lib/prayerTimes'

const DAY = 86400000
const S = {
  title: { en: 'Ramadan calendar 2027 for {city}' } as L3,
  city: { en: 'City' } as L3,
  method: { en: 'Calculation method' } as L3,
  diyanet: { en: 'Diyanet (DITIB)' } as L3,
  mwl: { en: 'Muslim World League (18° / 17°)' } as L3,
  deg15: { en: '15° / 15°' } as L3,
  day: { en: 'Day' } as L3,
  date: { en: 'Date' } as L3,
  fajr: { en: 'Fast begins (Fajr)' } as L3,
  iftar: { en: 'Iftar (Maghrib)' } as L3,
  length: { en: 'Fast' } as L3,
  hm: { en: '{h} h {m} min' } as L3,
  print: { en: 'Print' } as L3,
  save: { en: 'Save to my calendar' } as L3,
  note: { en: 'First day by calculation: Monday, 8 February 2027. Some communities begin on 9 February after sighting the moon. Your mosque decides.' } as L3,
  event: { en: 'Iftar in {city}, Ramadan day {n}' } as L3,
}
const METHODS: Method[] = ['diyanet', 'mwl', 'deg15']
type City = { slug: string; name: string } & Place

export default function RamadanTable({ locale, cities, start }: { locale: AppLocale; cities: City[]; start: string }) {
  const t = (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
  const [slug, setSlug] = useState(start)
  const [method, setMethod] = useState<Method>('diyanet')
  const city = cities.find((c) => c.slug === slug) ?? cities[0]
  const intl = toolIntl(locale)
  const fmt = new Intl.DateTimeFormat(intl, { timeZone: 'UTC', calendar: 'gregory', weekday: 'short', day: 'numeric', month: 'short' })
  const days = Array.from({ length: RAMADAN.days }, (_, i) => {
    const ms = RAMADAN.start + i * DAY, x = prayerTimes(ms, city, method, 1)
    const min = Math.round((x.maghrib - x.fajr) / 60000)
    return { ms, fajr: x.fajr, maghrib: x.maghrib, h: Math.floor(min / 60), m: min % 60 }
  })

  /** One entry per iftar, 15 minutes long, in UTC so every calendar app shows the right time. */
  const save = () => {
    const stamp = (ms: number) => new Date(Math.round(ms / 60000) * 60000).toISOString().replace(/[-:]|\.\d+/g, '')
    const lines = days.flatMap((d, i) => ['BEGIN:VEVENT', `UID:ramadan-2027-${city.slug}-${i + 1}@gogermany.ma`, `DTSTAMP:${stamp(RAMADAN.start)}`, `DTSTART:${stamp(d.maghrib)}`, `DTEND:${stamp(d.maghrib + 900000)}`, `SUMMARY:${t(S.event, { city: city.name, n: i + 1 }).replace(/([,;\\])/g, '\\$1')}`, 'END:VEVENT'])
    const file = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GoGermany//Ramadan//EN', ...lines, 'END:VCALENDAR', ''].join('\r\n')
    const url = URL.createObjectURL(new Blob([file], { type: 'text/calendar;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `ramadan-2027-${city.slug}.ics`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 5000)
  }
  const select = 'w-full mt-1 border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white text-gray-900'
  const button = 'rounded-lg border border-green-600 bg-white text-green-700 text-sm font-semibold px-4 py-2'

  return (
    <section id="ramadan" className="scroll-mt-20">
      <h2 className="text-lg font-bold text-gray-900">{t(S.title, { city: city.name })}</h2>
      <p className="text-sm text-gray-600 mt-1">{t(S.note)}</p>
      <div className="grid sm:grid-cols-2 gap-3 mt-4 print:hidden">
        {cities.length > 1 && (
          <label className="block text-sm font-semibold text-gray-700">{t(S.city)}
            <select value={slug} onChange={(e) => setSlug(e.target.value)} className={select}>
              {cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </label>
        )}
        <label className="block text-sm font-semibold text-gray-700">{t(S.method)}
          <select value={method} onChange={(e) => setMethod(e.target.value as Method)} className={select}>
            {METHODS.map((m) => <option key={m} value={m}>{t(S[m])}</option>)}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-2 mt-4 print:hidden">
        <button type="button" onClick={() => window.print()} className={button}>{t(S.print)}</button>
        <button type="button" onClick={save} className={button}>{t(S.save)}</button>
      </div>
      <div className="overflow-x-auto mt-4 rounded-2xl border border-gray-200 bg-white">
        <table className="w-full text-sm text-gray-800 tabular-nums">
          <thead className="bg-gray-50"><tr>{[S.day, S.date, S.fajr, S.iftar, S.length].map((h, i) => <th key={i} className="text-start font-semibold px-3 py-2">{t(h)}</th>)}</tr></thead>
          <tbody>
            {days.map((d, i) => (
              <tr key={d.ms} className="border-t border-gray-100">
                <td className="px-3 py-1.5">{i + 1}</td>
                <th scope="row" className="text-start font-medium px-3 py-1.5 whitespace-nowrap" suppressHydrationWarning>{fmt.format(d.ms)}</th>
                <td className="px-3 py-1.5"><span dir="ltr">{clock(d.fajr)}</span></td>
                <td className="px-3 py-1.5 font-bold"><span dir="ltr">{clock(d.maghrib)}</span></td>
                <td className="px-3 py-1.5 whitespace-nowrap">{t(S.hm, { h: d.h, m: d.m })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

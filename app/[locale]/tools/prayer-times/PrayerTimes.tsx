'use client'

import { useEffect, useState } from 'react'
import { useRouter } from '@/i18n/navigation'
import type { AppLocale } from '@/i18n/routing'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { berlinToday, clock, inGermany, prayerTimes, PRAYERS, type Method, type Place } from '@/lib/prayerTimes'
import { METHOD_NAMES, NAMES, T } from './texts'

const DAY = 86400000
type Props = { locale: AppLocale; cities: { slug: string; name: string }[]; slug: string; place: Place; name: string; day: number; /** Without the month table. */ short?: boolean }

/** Today and the whole month for one place. `day` is the day the page was built; the browser corrects it. */
export default function PrayerTimes({ locale, cities, slug, place: cityPlace, name: cityName, day, short }: Props) {
  const router = useRouter()
  const t = (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
  const [method, setMethod] = useState<Method>('diyanet')
  const [shadow, setShadow] = useState<1 | 2>(1)
  const [today, setToday] = useState(day)
  const [now, setNow] = useState<number | null>(null)
  const [shift, setShift] = useState(0)
  const [near, setNear] = useState<Place | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const tick = () => { setNow(Date.now()); setToday(berlinToday()) }
    tick()
    const id = setInterval(tick, 20000)
    return () => clearInterval(id)
  }, [])

  const place = near ?? cityPlace, name = near ? t(T.nearName) : cityName
  const intl = toolIntl(locale)
  const fmt = (o: Intl.DateTimeFormatOptions, ms: number) => new Intl.DateTimeFormat(intl, { timeZone: 'UTC', calendar: 'gregory', ...o }).format(ms)
  const times = prayerTimes(today, place, method, shadow)
  const list = PRAYERS.filter((p) => p !== 'sunrise')
  const upcoming = now === null ? undefined
    : list.map((p) => ({ p, at: times[p] })).find((x) => x.at > now) ?? { p: 'fajr' as const, at: prayerTimes(today + DAY, place, method, shadow).fajr }
  const minutes = upcoming && now ? Math.max(0, Math.ceil((upcoming.at - now) / 60000)) : 0

  const d = new Date(today)
  const first = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + shift, 1)
  const count = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + shift + 1, 0)).getUTCDate()
  const hijri = new Intl.DateTimeFormat(intl, { timeZone: 'UTC', calendar: 'islamic-umalqura', day: 'numeric', month: 'long', year: 'numeric' }).format(today)
  const select = 'w-full mt-1 border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white text-gray-900'

  return (
    <>
      <div className="grid grid-cols-2 gap-3 print:hidden">
        <label className="block text-sm font-semibold text-gray-700">{t(T.city)}
          <select value={near ? '' : slug} onChange={(e) => { setNear(null); router.push(`/tools/prayer-times/${e.target.value}`) }} className={select}>
            {near && <option value="">{t(T.nearName)}</option>}
            {cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <div className="flex flex-col justify-end">
          <button type="button" className="rounded-xl border-2 border-green-600 bg-white text-green-700 text-sm font-semibold px-3 py-2.5"
            onClick={() => navigator.geolocation?.getCurrentPosition(({ coords }) => { const p = { lat: coords.latitude, lon: coords.longitude }; setFailed(!inGermany(p)); if (inGermany(p)) setNear(p) }, () => setFailed(true), { maximumAge: 600000 })}>
            📍 {t(T.near)}
          </button>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-2 print:hidden">{failed ? t(T.nearNo) : t(T.nearNote)}</p>

      <section className="mt-4 rounded-2xl border-2 border-green-300 bg-white p-5">
        <h2 className="text-lg font-bold text-gray-900">{t(T.today, { city: name })}</h2>
        <p className="text-sm text-gray-600 mt-1" suppressHydrationWarning>{fmt({ dateStyle: 'full' }, today)}</p>
        <p className="text-xs text-gray-500" suppressHydrationWarning>{t(T.hijri)}: {hijri} ({t(T.hijriNote)})</p>
        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4">
          {PRAYERS.map((p) => (
            <div key={p} className={`rounded-xl border px-3 py-2.5 ${upcoming?.p === p ? 'border-green-600 bg-green-50' : 'border-gray-200'}`}>
              <dt className="text-sm text-gray-600">{t(NAMES[p])}</dt>
              <dd className="text-2xl font-black text-gray-900 tabular-nums" dir="ltr">{clock(times[p])}</dd>
            </div>
          ))}
        </dl>
        {upcoming && <p className="text-sm font-semibold text-green-800 mt-4">{t(T.next, { prayer: t(NAMES[upcoming.p]), time: clock(upcoming.at), left: t(T.left, { h: Math.floor(minutes / 60), m: minutes % 60 }) })}</p>}
        <p className="text-xs text-gray-500 mt-3">{t(T.mosque)}</p>
      </section>

      <div className="grid sm:grid-cols-2 gap-3 mt-4 print:hidden">
        <label className="block text-sm font-semibold text-gray-700">{t(T.method)}
          <select value={method} onChange={(e) => setMethod(e.target.value as Method)} className={select}>
            {(Object.keys(METHOD_NAMES) as Method[]).map((m) => <option key={m} value={m}>{t(METHOD_NAMES[m])}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-gray-700">{t(T.asrRule)}
          <select value={shadow} onChange={(e) => setShadow(Number(e.target.value) as 1 | 2)} className={select}>
            <option value={1}>{t(T.asr1)}</option>
            <option value={2}>{t(T.asr2)}</option>
          </select>
        </label>
      </div>

      {(!short || near) && <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-gray-900">{t(T.month, { city: name, month: fmt({ month: 'long', year: 'numeric' }, first) })}</h2>
          <div className="flex gap-2 text-sm print:hidden">
            <button type="button" onClick={() => setShift(shift - 1)} className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-800">{t(T.prev)}</button>
            <button type="button" onClick={() => setShift(shift + 1)} className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-800">{t(T.nextMonth)}</button>
            <button type="button" onClick={() => window.print()} className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-gray-800">{t(T.print)}</button>
          </div>
        </div>
        <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
          <table className="w-full text-sm text-gray-800 tabular-nums">
            <thead className="bg-gray-50"><tr>
              <th className="text-start font-semibold px-2.5 py-2">{t(T.date)}</th>
              {PRAYERS.map((p) => <th key={p} className="text-start font-semibold px-2 py-2">{t(NAMES[p])}</th>)}
            </tr></thead>
            <tbody>
              {Array.from({ length: count }, (_, i) => first + i * DAY).map((ms) => {
                const x = prayerTimes(ms, place, method, shadow)
                return (
                  <tr key={ms} className={`border-t border-gray-100 ${ms === today ? 'bg-green-50 font-bold' : ''}`}>
                    <th scope="row" className="text-start font-medium px-2.5 py-1.5 whitespace-nowrap" suppressHydrationWarning>{fmt({ weekday: 'short', day: 'numeric', month: 'numeric' }, ms)}</th>
                    {PRAYERS.map((p) => <td key={p} className="px-2 py-1.5"><span dir="ltr">{clock(x[p])}</span></td>)}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>}
    </>
  )
}

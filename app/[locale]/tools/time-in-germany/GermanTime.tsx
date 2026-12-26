'use client'

import { useEffect, useState } from 'react'
import type { AppLocale } from '@/i18n/routing'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { zoneOffset } from '@/lib/clock'

const S = {
  now: { en: 'Time now in Germany' } as L3,
  summer: { en: 'Summer time (CEST, UTC+2)' } as L3,
  winter: { en: 'Winter time (CET, UTC+1)' } as L3,
  same: { en: 'The same time as in Germany' } as L3,
  ahead: { en: '{n} hours ahead of Germany' } as L3,
  behind: { en: '{n} hours behind Germany' } as L3,
  one: { en: '1 hour ahead of Germany' } as L3,
  oneBehind: { en: '1 hour behind Germany' } as L3,
  here: { en: 'Your device shows {time}.' } as L3,
  call: { en: 'When can I call?' } as L3,
  callSub: { en: 'Choose a time in Germany and see what time it is in other countries.' } as L3,
  german: { en: 'Time in Germany' } as L3,
  list: { en: 'Time in other countries' } as L3,
}
export type Zone = { zone: string; name: string }
const DE = 'Europe/Berlin'

export default function GermanTime({ locale, zones, start }: { locale: AppLocale; zones: Zone[]; start: number }) {
  const t = (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
  const [now, setNow] = useState(start)
  const [live, setLive] = useState(false)
  const [plan, setPlan] = useState('')
  useEffect(() => {
    const tick = () => { setNow(Date.now()); setLive(true) }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  const intl = toolIntl(locale)
  const time = (ms: number, zone: string, seconds = false) => new Date(ms + zoneOffset(ms, zone) * 60000).toISOString().slice(11, seconds ? 19 : 16)
  const date = new Intl.DateTimeFormat(intl, { timeZone: DE, calendar: 'gregory', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now)
  const de = zoneOffset(now, DE)
  const nf = new Intl.NumberFormat(intl, { maximumFractionDigits: 2 })
  const diff = (zone: string) => {
    const h = (zoneOffset(now, zone) - de) / 60
    return h === 0 ? t(S.same) : h === 1 ? t(S.one) : h === -1 ? t(S.oneBehind) : t(h > 0 ? S.ahead : S.behind, { n: nf.format(Math.abs(h)) })
  }
  // The chosen German clock time on today's date, as a moment.
  const [h, m] = plan.split(':').map(Number)
  const at = plan ? Math.floor((now + de * 60000) / 86400000) * 86400000 + (h * 60 + m - de) * 60000 : now
  return (
    <>
      <section className="rounded-2xl border-2 border-green-300 bg-white p-6 text-center">
        <h2 className="text-sm font-bold text-gray-700">{t(S.now)}</h2>
        <p className="text-5xl sm:text-6xl font-black text-gray-900 tabular-nums mt-1" dir="ltr" role="timer">{live ? time(now, DE, true) : '--:--:--'}</p>
        <p className="text-base text-gray-800 mt-2" suppressHydrationWarning>{date}</p>
        <p className="text-sm text-gray-600 mt-1">{t(de === 120 ? S.summer : S.winter)}</p>
        {live && <p className="text-sm text-gray-600">{t(S.here, { time: new Date(now - new Date(now).getTimezoneOffset() * 60000).toISOString().slice(11, 16) })}</p>}
      </section>
      <section className="mt-8">
        <h2 className="text-lg font-bold text-gray-900">{t(S.call)}</h2>
        <p className="text-sm text-gray-600">{t(S.callSub)}</p>
        <label className="block text-sm font-semibold text-gray-700 mt-3">{t(S.german)}<input type="time" value={plan} onChange={(e) => setPlan(e.target.value)} className="block mt-1 border-2 border-gray-200 rounded-xl px-4 py-2.5 bg-white text-gray-900" /></label>
      </section>
      <h2 className="text-lg font-bold text-gray-900 mt-8">{t(S.list)}</h2>
      <ul className="mt-3 rounded-2xl border border-gray-200 bg-white divide-y divide-gray-100">
        {zones.map((z) => (
          <li key={z.zone} className="flex items-center justify-between gap-3 px-4 py-2.5">
            <span><span className="font-medium text-gray-900">{z.name}</span><span className="block text-xs text-gray-500">{diff(z.zone)}</span></span>
            <span className="text-lg font-bold text-gray-900 tabular-nums" dir="ltr">{live ? time(at, z.zone) : '--:--'}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

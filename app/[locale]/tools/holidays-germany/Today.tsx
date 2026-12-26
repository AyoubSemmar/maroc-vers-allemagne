'use client'

import { useSyncExternalStore } from 'react'
import { berlinToday } from '@/lib/prayerTimes'

export type Entry = { date: number; line: string; next: string }

const noUpdates = () => () => {}

/** Answer for today's date in Germany; the server's day is replaced by the visitor's. */
export default function Today({ day, entries, title, no, sunday }: { day: number; entries: Entry[]; title: string; no: string; sunday: string }) {
  const now = useSyncExternalStore(noUpdates, berlinToday, () => day)
  const today = entries.filter((e) => e.date === now), next = entries.find((e) => e.date > now)
  return (
    <section className="rounded-2xl border-2 border-green-300 bg-white p-5">
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      {today.length > 0 ? today.map((e) => <p key={e.line} className="text-xl font-bold text-green-700 mt-2">{e.line}</p>) : <p className="text-xl font-bold text-gray-900 mt-2">{no}</p>}
      {new Date(now).getUTCDay() === 0 && <p className="text-sm text-gray-700 mt-1">{sunday}</p>}
      {next && <p className="text-sm text-gray-700 mt-2">{next.next}</p>}
    </section>
  )
}

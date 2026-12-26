import type { AppLocale } from '@/i18n/routing'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { holidays, schoolHolidays, type Holiday } from '@/lib/holidays'
import Today, { type Entry } from './Today'
import { BREAKS, NAMES, STATE_NAMES, T } from './texts'

const cell = 'px-3 py-2'
const box = 'overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white'

export function helpers(locale: AppLocale) {
  const t = (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
  const intl = toolIntl(locale), base = { timeZone: 'UTC', calendar: 'gregory' } as const
  const long = new Intl.DateTimeFormat(intl, { ...base, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const short = new Intl.DateTimeFormat(intl, { ...base, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
  const names = (codes: string[]) => codes.map((c) => t(STATE_NAMES[c])).join(locale === 'ar' || locale === 'fa' || locale === 'ur' ? '، ' : ', ')
  const where = (h: Holiday, state?: string) => state
    ? (h.part.includes(state) ? t(T.partNote) : t(STATE_NAMES[state]))
    : h.all ? t(T.everywhere) : [names(h.states), h.part.length ? t(T.parts, { states: names(h.part) }) : ''].filter(Boolean).join(' + ')
  return { t, long, short, where }
}

export function TodayCard({ locale, day, state }: { locale: AppLocale; day: number; state?: string }) {
  const { t, long, where } = helpers(locale), year = new Date(day).getUTCFullYear()
  const entries: Entry[] = [year, year + 1].flatMap((y) => holidays(y, state)).filter((h) => h.date >= day - 86400000).slice(0, 14).map((h) => {
    const values = { name: t(NAMES[h.id]), date: long.format(h.date), where: where(h, state) }
    return { date: h.date, line: t(T.yes, values), next: t(T.next, values) }
  })
  return <Today day={day} entries={entries} title={t(T.today)} no={t(T.no)} sunday={t(T.sunday)} />
}

export function PublicTable({ locale, year, state }: { locale: AppLocale; year: number; state?: string }) {
  const { t, short, where } = helpers(locale), list = holidays(year, state)
  const withWhere = !state || list.some((h) => h.part.includes(state))
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold text-gray-900">{t(T.public, { place: t(state ? STATE_NAMES[state] : T.germany), year })}</h2>
      <div className={box}>
        <table className="w-full text-sm text-gray-800">
          <thead className="bg-gray-50"><tr>{[T.date, T.holiday, ...(withWhere ? [T.where] : [])].map((h, i) => <th key={i} className={`text-start font-semibold ${cell}`}>{t(h)}</th>)}</tr></thead>
          <tbody>{list.map((h) => (
            <tr key={h.id} className="border-t border-gray-100 align-top">
              <th scope="row" className={`text-start font-medium whitespace-nowrap ${cell}`}>{short.format(h.date)}</th>
              <td className={cell}><strong>{t(NAMES[h.id])}</strong>{t(NAMES[h.id]) !== h.de && <span lang="de" dir="ltr" className="block text-xs text-gray-500">{h.de}</span>}</td>
              {withWhere && <td className={cell}>{state && !h.part.includes(state) ? '' : where(h, state)}</td>}
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  )
}

export function SchoolTable({ locale, state, from }: { locale: AppLocale; state: string; from: number }) {
  const { t, short } = helpers(locale)
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold text-gray-900">{t(T.school, { place: t(STATE_NAMES[state]) })} <span dir="ltr">2027–2028</span></h2>
      <div className={box}>
        <table className="w-full text-sm text-gray-800">
          <thead className="bg-gray-50"><tr>{[T.holiday, T.from, T.to].map((h, i) => <th key={i} className={`text-start font-semibold ${cell}`}>{t(h)}</th>)}</tr></thead>
          <tbody>{schoolHolidays(state).filter((b) => b.to >= from).map((b) => {
            const name = BREAKS[b.de.replace(/ \(.*/, '')] ?? BREAKS.day
            return (
              <tr key={b.de + b.from} className="border-t border-gray-100">
                <th scope="row" className={`text-start font-medium ${cell}`}>{t(name)}<span lang="de" dir="ltr" className="block text-xs font-normal text-gray-500">{b.de}</span></th>
                <td className={`whitespace-nowrap ${cell}`}>{short.format(b.from)}</td><td className={`whitespace-nowrap ${cell}`}>{short.format(b.to)}</td>
              </tr>
            )
          })}</tbody>
        </table>
      </div>
      <p className="text-xs text-gray-500 mt-2">{t(T.source)}</p>
    </section>
  )
}

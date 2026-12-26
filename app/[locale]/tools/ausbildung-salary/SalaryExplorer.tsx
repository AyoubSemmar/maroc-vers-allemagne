'use client'

import { useMemo, useState } from 'react'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { TRAININGS } from '@/lib/trainingPay'
import ToolHero from '@/components/tools/ToolHero'
import { NAMES } from './names'

const T = {
  eyebrow: { en: 'Training pay' } as L3,
  title: { en: 'Ausbildung Salary 2027: {n} Jobs Compared' } as L3,
  sub: { en: 'What you earn per month during the training, year by year, and later in the job. Tap a job for all details.' } as L3,
  search: { en: 'Search a job, for example nurse or Koch' } as L3,
  sort: { en: 'Sort by' } as L3,
  first: { en: 'Year 1' } as L3,
  last: { en: 'Last year' } as L3,
  after: { en: 'In the job' } as L3,
  job: { en: 'Job' } as L3,
  none: { en: 'No job found. Try the German name.' } as L3,
  note: { en: 'Gross pay per month in €. Training pay: averages of the collective agreements on 1 October 2025 (BIBB), or the current agreement where no average exists. “In the job”: half of all full-time workers earn more, half earn less (Entgeltatlas 2025). Beginners earn less.' } as L3,
}
type Key = 'first' | 'last' | 'after'

/** Soft hyphens, so that long German words can break on a phone. */
const soft = (job: string) => job.replace(/(?<=[a-zäöüß])(angestellte|assistenz|elektroniker|fachkraft|helfer|informatiker|kaufmann|laborant|logistik|management|mechaniker|mechatroniker|pfleger|sanitäter|technik|therapeut)/g, '\u00AD$1')

export default function SalaryExplorer({ locale }: { locale: AppLocale }) {
  const [query, setQuery] = useState('')
  const [key, setKey] = useState<Key>('last')
  const t = (v: L3) => pick3(locale, v)
  const nf = new Intl.NumberFormat(toolIntl(locale), { maximumFractionDigits: 0 })
  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    const value = { first: (x: (typeof TRAININGS)[0]) => x.pay[0], last: (x: (typeof TRAININGS)[0]) => x.pay[x.pay.length - 1], after: (x: (typeof TRAININGS)[0]) => x.after ?? 0 }[key]
    return TRAININGS.filter((x) => !q || `${x.job} ${x.full} ${pick3(locale, NAMES[x.slug])}`.toLowerCase().includes(q)).sort((a, b) => value(b) - value(a))
  }, [query, key, locale])
  const cell = 'px-1.5 sm:px-3 py-2.5 text-end align-top tabular-nums'
  return (
    <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
      <ToolHero eyebrow={t(T.eyebrow)} title={fill(t(T.title), { n: TRAININGS.length })} subtitle={t(T.sub)} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(T.search)} aria-label={t(T.search)} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm bg-white text-gray-900" />
        <div className="flex flex-wrap items-center gap-2 mt-3 text-sm">
          <span className="text-gray-600">{t(T.sort)}:</span>
          {(['first', 'last', 'after'] as const).map((k) => <button key={k} type="button" aria-pressed={key === k} onClick={() => setKey(k)} className={`rounded-lg border px-3 py-1.5 font-semibold ${key === k ? 'border-green-600 bg-green-50 text-green-800' : 'border-gray-200 bg-white text-gray-700'}`}>{t(T[k])}</button>)}
        </div>
        <div className="mt-4 rounded-2xl border border-gray-200 bg-white overflow-x-auto">
          <table className="w-full text-sm text-gray-800">
            <thead className="bg-gray-50"><tr><th className="text-start align-top font-semibold px-3 py-2.5">{t(T.job)}</th>{(['first', 'last', 'after'] as const).map((k) => <th key={k} className={`font-semibold ${cell}`}>{t(T[k])}</th>)}</tr></thead>
            <tbody>
              {list.map((x) => (
                <tr key={x.slug} className="border-t border-gray-100">
                  <th scope="row" className="text-start font-normal px-3 py-2.5">
                    <Link href={`/tools/ausbildung-salary/${x.slug}`} prefetch={false} className="font-semibold text-green-700 underline" lang="de">{soft(x.job)}</Link>
                    {locale !== 'de' && <span className="block text-xs text-gray-500">{t(NAMES[x.slug])}</span>}
                  </th>
                  {[x.pay[0], x.pay[x.pay.length - 1], x.after].map((v, i) => <td key={i} className={cell}><span dir="ltr">{v ? nf.format(v) : '–'}</span></td>)}
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <p className="p-4 text-sm text-gray-600">{t(T.none)}</p>}
        </div>
        <p className="text-xs text-gray-500 mt-3">{t(T.note)}</p>
      </div>
    </div>
  )
}

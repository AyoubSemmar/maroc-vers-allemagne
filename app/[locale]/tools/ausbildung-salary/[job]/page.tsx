import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { payroll2027 } from '@/lib/germanPayroll'
import { addToolTexts, fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { searchWord, TRAININGS, type Training } from '@/lib/trainingPay'
import RelatedTools from '@/components/seo/RelatedTools'
import ToolHero from '@/components/tools/ToolHero'
import { MINIMUM, NAMES, NOTES } from '../names'

export const revalidate = 604800

type Props = { params: Promise<{ locale: AppLocale; job: string }> }

const S = {
  meta: { en: '{job} Ausbildung Salary 2027: Pay per Year | GoGermany' } as L3,
  desc: { en: '{job} ({name}): training pay in Germany from {a} € in year 1 to {b} € in the last year. With net pay, new agreements and pay after the training.' } as L3,
  title: { en: '{job} Ausbildung: Salary 2027' } as L3,
  sub: { en: '{name}: what you earn per month in the training, before and after deductions.' } as L3,
  answer: { en: 'You get about {a} € gross per month in year 1 and {b} € in the last year.' } as L3,
  same: { en: 'You get {a} € gross per month.' } as L3,
  after: { en: 'Later in the job, the middle salary is {c} € gross per month.' } as L3,
  table: { en: 'Training pay per month' } as L3,
  year: { en: 'Year {n}' } as L3,
  gross: { en: 'Gross' } as L3,
  net: { en: 'Net, about' } as L3,
  average: { en: 'Average of the collective agreements in Germany on 1 October 2025 (BIBB). Companies without an agreement often pay less.' } as L3,
  base: { en: 'Source: {where}, valid from {date}. Other employers can pay a different amount.' } as L3,
  netNote: { en: 'Net pay for a single person from 23 without children, before church tax. Younger trainees get a few euros more.' } as L3,
  newer: { en: 'Current agreements' } as L3,
  where: { en: 'Where' } as L3,
  from: { en: 'From' } as L3,
  minimum: { en: 'Legal minimum for a start in 2027: {list} per month (year 1, 2, 3 and 4). A company without an agreement may not pay less.' } as L3,
  know: { en: 'Good to know' } as L3,
  later: { en: 'What do you earn after the training?' } as L3,
  median: { en: 'Half of all full-time workers in this job earn more than {c} € gross per month, half earn less. This includes people with many years of experience.' } as L3,
  hour: { en: 'As a beginner you get about {x} € per hour under a typical agreement.' } as L3,
  month: { en: 'As a beginner you get about {x} € per month under a typical agreement.' } as L3,
  atlas: { en: 'See the figures for your state in the official Entgeltatlas' } as L3,
  length: { en: 'The training takes {y} years.' } as L3,
  rank: { en: 'In our list of {m} jobs it is number {n} for pay in the last year.' } as L3,
  offers: { en: 'Find training places for this job' } as L3,
  article: { en: 'Read our guide to this training: requirements, exams and visa' } as L3,
  all: { en: 'Compare all jobs' } as L3,
  similar: { en: 'Jobs with similar pay' } as L3,
}

const last = (t: Training) => t.pay[t.pay.length - 1]
const RANKED = [...TRAININGS].sort((a, b) => last(b) - last(a))
const find = (slug: string) => TRAININGS.find((x) => x.slug === slug)

function texts(locale: AppLocale) {
  const book = toolTexts(locale, 'ausbildung-salary')
  if (book) addToolTexts(locale, book)
  const n = new Intl.NumberFormat(toolIntl(locale), { maximumFractionDigits: 0 })
  const cents = new Intl.NumberFormat(toolIntl(locale), { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return { t: (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values), n: (x: number) => n.format(x), cents: (x: number) => cents.format(x) }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, job } = await params
  const x = find(job)
  if (!x) return {}
  const { t, n } = texts(locale)
  return buildLocaleMetadata({ locale, path: `/tools/ausbildung-salary/${job}`, title: t(S.meta, { job: x.job }), description: t(S.desc, { job: x.job, name: t(NAMES[job]), a: n(x.pay[0]), b: n(last(x)) }), indexLocales: toolLocales('ausbildung-salary') })
}

export default async function TrainingPayPage({ params }: Props) {
  const { locale, job } = await params
  const x = find(job)
  if (!x) notFound()
  const { t, n, cents } = texts(locale)
  const date = (iso: string) => new Intl.DateTimeFormat(toolIntl(locale), { timeZone: 'UTC', calendar: 'gregory', day: 'numeric', month: 'short', year: 'numeric' }).format(Date.parse(iso))
  const place = RANKED.indexOf(x), near = RANKED.slice(Math.max(0, Math.min(place - 3, RANKED.length - 7)), Math.max(7, place + 4)).filter((y) => y !== x)
  const net = (g: number) => payroll2027({ gross: g, cls: 1, children: 0 }).net
  const flat = x.pay.every((p) => p === x.pay[0])
  const cell = 'px-3 py-2.5 text-start'
  const box = 'overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white'
  const h2 = 'text-lg font-bold text-gray-900 mt-10'
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={x.full} title={t(S.title, { job: x.job })} subtitle={t(S.sub, { name: t(NAMES[job]) })} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <p className="text-gray-900 font-semibold">{t(flat ? S.same : S.answer, { a: n(x.pay[0]), b: n(last(x)) })} {x.after ? t(S.after, { c: n(x.after) }) : ''}</p>
          <p className="text-sm text-gray-700 mt-2">{x.months ? t(S.length, { y: new Intl.NumberFormat(toolIntl(locale)).format(x.months / 12) }) : ''} {t(S.rank, { n: place + 1, m: TRAININGS.length })}</p>

          <h2 className={h2}>{t(S.table)}</h2>
          <div className={box}>
            <table className="w-full text-sm text-gray-800 tabular-nums">
              <thead className="bg-gray-50"><tr><th className={cell}></th><th className={`font-semibold ${cell}`}>{t(S.gross)}</th><th className={`font-semibold ${cell}`}>{t(S.net)}</th></tr></thead>
              <tbody>{x.pay.map((p, i) => <tr key={i} className="border-t border-gray-100"><th scope="row" className={`font-medium ${cell}`}>{t(S.year, { n: i + 1 })}</th><td className={`font-bold ${cell}`}><span dir="ltr">{n(p)} €</span></td><td className={cell}><span dir="ltr">{n(net(p))} €</span></td></tr>)}</tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">{x.base ? t(S.base, { where: x.base, date: date(x.from!) }) : t(S.average)} {t(S.netNote)}</p>

          {x.newer && (
            <>
              <h2 className={h2}>{t(S.newer)}</h2>
              <div className={box}>
                <table className="w-full text-sm text-gray-800 tabular-nums">
                  <thead className="bg-gray-50"><tr><th className={`font-semibold ${cell}`}>{t(S.where)}</th><th className={`font-semibold ${cell}`}>{t(S.from)}</th>{x.pay.map((_, i) => <th key={i} className={`font-semibold whitespace-nowrap ${cell}`}>{t(S.year, { n: i + 1 })}</th>)}</tr></thead>
                  <tbody>{x.newer.map(([where, from, pay]) => <tr key={where + from} className="border-t border-gray-100"><th scope="row" lang="de" className={`font-medium min-w-36 ${cell}`}>{where}</th><td className={`whitespace-nowrap ${cell}`}>{date(from)}</td>{pay.map((p, i) => <td key={i} className={`whitespace-nowrap ${cell}`}><span dir="ltr">{n(p)} €</span></td>)}</tr>)}</tbody>
                </table>
              </div>
            </>
          )}
          {(!x.base || job === 'steuerfachangestellte') && <p className="text-sm text-gray-700 mt-3">{t(S.minimum, { list: MINIMUM.map((m) => `${n(m)} €`).join(' / ') })}</p>}

          {NOTES[job] && <><h2 className={h2}>{t(S.know)}</h2><p className="text-gray-800 mt-2">{t(NOTES[job])}</p></>}

          {x.after && (
            <>
              <h2 className={h2}>{t(S.later)}</h2>
              <p className="text-gray-800 mt-2">{t(S.median, { c: n(x.after) })} {x.first ? t(x.first[1] === 'hour' ? S.hour : S.month, { x: x.first[1] === 'hour' ? cents(x.first[0]) : n(x.first[0]) }) : ''}</p>
              {x.atlas && <p className="mt-2 text-sm"><a href={x.atlas} target="_blank" rel="noopener" className="font-semibold text-green-700 underline">{t(S.atlas)}</a></p>}
            </>
          )}

          <div className="flex flex-col gap-3 mt-10 text-sm">
            <Link href={{ pathname: '/ausbildung-jobs', query: { was: searchWord(x) } }} className="block text-center bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl px-5 py-3">{t(S.offers)}</Link>
            {x.article && <Link href={`/articles/${x.article}`} className="font-semibold text-green-700 underline">{t(S.article)}</Link>}
          </div>

          <h2 className={h2}>{t(S.similar)}</h2>
          <ul className="flex flex-wrap gap-2 mt-3">
            {near.map((y) => <li key={y.slug}><Link href={`/tools/ausbildung-salary/${y.slug}`} lang="de" className="block rounded-lg border border-gray-200 bg-white hover:border-green-500 text-sm text-gray-800 px-3 py-1.5">{y.job}</Link></li>)}
          </ul>
          <p className="mt-4 text-sm"><Link href="/tools/ausbildung-salary" className="font-semibold text-green-700 underline">{t(S.all)}</Link></p>
        </div>
      </div>
      <RelatedTools locale={locale} current="ausbSalary" />
    </>
  )
}

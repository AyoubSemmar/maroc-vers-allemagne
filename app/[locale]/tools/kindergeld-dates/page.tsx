import type { Metadata } from 'next'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { berlinToday } from '@/lib/prayerTimes'
import DATES from '@/lib/kindergeldDates.json'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolHero from '@/components/tools/ToolHero'
import ToolTexts from '@/components/tools/ToolTexts'
import KindergeldDates from './KindergeldDates'

export const revalidate = 21600

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Kindergeld Payment Dates 2027: When Is the Money Paid? | GoGermany', d: 'Kindergeld 2027: choose the last digit of your Kindergeld number and see your next payment day. All dates for 2027 in one table, amount and rules.' },
}
const S = {
  eyebrow: { en: 'Child benefit' } as L3,
  title: { en: 'Kindergeld Payment Dates 2027' } as L3,
  sub: { en: 'The day depends on the last digit of your Kindergeld number. Choose it and see when the money comes.' } as L3,
  table: { en: 'Kindergeld payment dates 2027 for all digits' } as L3,
  month: { en: 'Month' } as L3,
  article: { en: 'Who gets Kindergeld, and how to apply as a foreigner' } as L3,
  source: { en: 'Source: Familienkasse of the Federal Employment Agency' } as L3,
}
const SEO = {
  heading: { en: 'Kindergeld 2027: amount, payment and late money' } as L3,
  paragraphs: [
    { en: 'Kindergeld is 259 euros per month for each child. The government plans a higher amount for 2027, but on 1 January 2027 there is no new law yet. If it comes later in the year, the Familienkasse changes the amount by itself and you don’t need a new application.' } as L3,
    { en: 'Kindergeld is paid once a month for the current month. Families with the digit 0 get it first, families with the digit 9 last. Kinderzuschlag, the extra money for families with a low income, comes on the same day. In 2027 it is up to 304 euros per child.' } as L3,
    { en: 'The money is not there? Wait two or three working days, because weekends and public holidays can delay a transfer. Then check if you moved, have a new bank account or forgot to answer a letter. After that, contact the Familienkasse and have your Kindergeld number ready.' } as L3,
    { en: 'You get Kindergeld until the child is 18, and up to the 25th birthday during school, training or studies. If you apply late, you get at most six months back. So send the application soon after the birth or after you arrive in Germany.' } as L3,
  ],
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/kindergeld-dates', title: m.t, description: m.d, indexLocales: toolLocales('kindergeld-dates') })
}

export default async function KindergeldDatesPage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'kindergeld-dates')
  if (book) addToolTexts(locale, book)
  const t = (v: L3) => pick3(locale, v)
  const month = new Intl.DateTimeFormat(toolIntl(locale), { timeZone: 'UTC', calendar: 'gregory', month: 'short' })
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
        <div className="max-w-3xl mx-auto px-4 py-8">
          <ToolTexts locale={locale} tool="kindergeld-dates"><KindergeldDates locale={locale} day={berlinToday()} /></ToolTexts>
          <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.table)}</h2>
          <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
            <table className="w-full text-sm text-gray-800 tabular-nums">
              <thead className="bg-gray-50"><tr><th className="text-start font-semibold px-3 py-2">{t(S.month)}</th>{Array.from({ length: 10 }, (_, n) => <th key={n} className="font-semibold px-2 py-2 text-center">{n}</th>)}</tr></thead>
              <tbody>{Object.entries(DATES).filter(([m]) => m.startsWith('2027')).map(([m, days]) => (
                <tr key={m} className="border-t border-gray-100"><th scope="row" className="text-start font-medium px-3 py-2 whitespace-nowrap">{month.format(Date.parse(`${m}-01`))}</th>{days.map((d, n) => <td key={n} className="px-2 py-2 text-center"><span dir="ltr">{d.slice(8)}.{d.slice(5, 7)}.</span></td>)}</tr>
              ))}</tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2"><a href="https://www.arbeitsagentur.de/familie-und-kinder/auszahlungstermine" rel="noopener" target="_blank" className="underline">{t(S.source)}</a></p>
          <p className="mt-6 text-sm"><Link href="/articles/98" className="font-semibold text-green-700 underline">{t(S.article)}</Link></p>
        </div>
      </div>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="kindergeldDates" />
    </>
  )
}

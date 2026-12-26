import type { Metadata } from 'next'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { schoolHolidays, STATE_CODES } from '@/lib/holidays'
import { berlinToday } from '@/lib/prayerTimes'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolHero from '@/components/tools/ToolHero'
import { helpers, PublicTable, TodayCard } from './Tables'
import { STATE_NAMES, T } from './texts'

export const revalidate = 21600

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'School Holidays Germany 2027 by State: Is Today a Holiday? | GoGermany', d: 'Is today a holiday in Germany? All public holidays 2027 and 2028 by state, school holidays in all 16 states, Easter dates and when the clocks change.' },
}
const S = {
  title: { en: 'Public Holidays and School Holidays in Germany 2027' } as L3,
  sub: { en: 'All free days for 2027 and 2028, the school holidays of the 16 states, and the answer to the question: is today a holiday?' } as L3,
  states: { en: 'Choose your state' } as L3,
  statesSub: { en: 'Public holidays and all school holidays for one state' } as L3,
  summer: { en: 'Summer school holidays 2027 in all states' } as L3,
  state: { en: 'State' } as L3,
  article: { en: 'Public holidays 2027 explained: work, pay and shops' } as L3,
  clock: { en: 'What time is it in Germany, and when do the clocks change?' } as L3,
}
const SEO = {
  heading: { en: 'What newcomers should know about holidays in Germany' } as L3,
  paragraphs: [
    { en: 'Nine public holidays are the same in all of Germany. The others depend on the state. Bavaria has the most, with up to 13 days. What counts is the state where you work, not the state where you live.' } as L3,
    { en: 'On a public holiday shops, banks and offices are closed. Bakeries, petrol stations and shops in large train stations are often open. You don’t work, but you get your normal pay if the holiday is on one of your working days. If a holiday is on a Saturday or Sunday, there is no extra free day.' } as L3,
    { en: 'Easter Sunday is on 28 March 2027 and on 16 April 2028. Good Friday, Ascension Day and Whit Monday move with Easter. Father’s Day is on Ascension Day, 6 May 2027. Mother’s Day, on 9 May 2027, is not a public holiday.' } as L3,
    { en: 'The clocks go forward one hour on Sunday, 28 March 2027 at 2:00, and back one hour on Sunday, 31 October 2027 at 3:00. The EU has talked about ending the clock change for years, but it has not decided anything.' } as L3,
    { en: 'School holidays are different in every state so that not everyone travels at the same time. School is compulsory: outside the holidays, children need permission from the school to travel. Religious holidays like Eid are not public holidays, but pupils can usually get the day off if the parents ask the school in writing.' } as L3,
  ],
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/holidays-germany', title: m.t, description: m.d, indexLocales: toolLocales('holidays-germany') })
}

export default async function HolidaysPage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'holidays-germany')
  if (book) addToolTexts(locale, book)
  const { t, short } = helpers(locale), day = berlinToday()
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={t(T.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <TodayCard locale={locale} day={day} />
          <h2 className="text-lg font-bold text-gray-900 mt-8">{t(S.states)}</h2>
          <p className="text-sm text-gray-600">{t(S.statesSub)}</p>
          <ul className="flex flex-wrap gap-2 mt-3">
            {Object.entries(STATE_CODES).map(([slug, code]) => <li key={slug}><Link href={`/tools/holidays-germany/${slug}`} className="block rounded-lg border border-gray-200 bg-white hover:border-green-500 text-sm text-gray-800 px-3 py-1.5">{t(STATE_NAMES[code])}</Link></li>)}
          </ul>
          <PublicTable locale={locale} year={2027} />
          <section className="mt-10">
            <h2 className="text-lg font-bold text-gray-900">{t(S.summer)}</h2>
            <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
              <table className="w-full text-sm text-gray-800">
                <thead className="bg-gray-50"><tr>{[S.state, T.from, T.to].map((h, i) => <th key={i} className="text-start font-semibold px-3 py-2">{t(h)}</th>)}</tr></thead>
                <tbody>{Object.entries(STATE_CODES).map(([slug, code]) => {
                  const b = schoolHolidays(code).find((x) => x.de === 'Sommerferien' && new Date(x.from).getUTCFullYear() === 2027)!
                  return <tr key={slug} className="border-t border-gray-100"><th scope="row" className="text-start font-medium px-3 py-2"><Link href={`/tools/holidays-germany/${slug}`} className="text-green-700 underline">{t(STATE_NAMES[code])}</Link></th><td className="px-3 py-2 whitespace-nowrap">{short.format(b.from)}</td><td className="px-3 py-2 whitespace-nowrap">{short.format(b.to)}</td></tr>
                })}</tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-2">{t(T.source)}</p>
          </section>
          <PublicTable locale={locale} year={2028} />
          <p className="mt-8 text-sm"><Link href="/articles/402" className="font-semibold text-green-700 underline">{t(S.article)}</Link></p>
          <p className="mt-3 text-sm"><Link href="/tools/time-in-germany" className="font-semibold text-green-700 underline">{t(S.clock)}</Link></p>
        </div>
      </div>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="holidays" />
    </>
  )
}

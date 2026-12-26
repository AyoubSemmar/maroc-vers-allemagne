import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { holidays, STATE_CODES } from '@/lib/holidays'
import { berlinToday } from '@/lib/prayerTimes'
import RelatedTools from '@/components/seo/RelatedTools'
import ToolHero from '@/components/tools/ToolHero'
import { helpers, PublicTable, SchoolTable, TodayCard } from '../Tables'
import { STATE_NAMES, T } from '../texts'

export const revalidate = 21600

type Props = { params: Promise<{ locale: AppLocale; state: string }> }

const S = {
  meta: { en: 'Holidays {state} 2027: School & Public Holidays | GoGermany' } as L3,
  desc: { en: 'School holidays in {state} 2027 and 2028 with first and last day, and all public holidays in {state}. Is today a holiday? See the answer here.' } as L3,
  title: { en: 'School Holidays and Public Holidays in {state} 2027' } as L3,
  sub: { en: 'All free days in {state} for 2027 and 2028.' } as L3,
  work: { en: 'In 2027, {n} public holidays in {state} are on a day from Monday to Friday.' } as L3,
  back: { en: 'All public holidays in Germany' } as L3,
  other: { en: 'Other states' } as L3,
}

function texts(locale: AppLocale) {
  const book = toolTexts(locale, 'holidays-germany')
  if (book) addToolTexts(locale, book)
  return helpers(locale)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, state: slug } = await params
  if (!STATE_CODES[slug]) return {}
  const { t } = texts(locale), state = t(STATE_NAMES[STATE_CODES[slug]])
  return buildLocaleMetadata({ locale, path: `/tools/holidays-germany/${slug}`, title: t(S.meta, { state }), description: t(S.desc, { state }), indexLocales: toolLocales('holidays-germany') })
}

export default async function StateHolidaysPage({ params }: Props) {
  const { locale, state: slug } = await params
  const code = STATE_CODES[slug]
  if (!code) notFound()
  const { t } = texts(locale), state = t(STATE_NAMES[code]), day = berlinToday()
  const weekdays = holidays(2027, code).filter((h) => !h.part.includes(code) && ![0, 6].includes(new Date(h.date).getUTCDay())).length
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={t(T.eyebrow)} title={t(S.title, { state })} subtitle={t(S.sub, { state })} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <TodayCard locale={locale} day={day} state={code} />
          <SchoolTable locale={locale} state={code} from={day} />
          <PublicTable locale={locale} year={2027} state={code} />
          <p className="text-sm text-gray-700 mt-3">{t(S.work, { n: weekdays, state })}</p>
          <PublicTable locale={locale} year={2028} state={code} />
          <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.other)}</h2>
          <ul className="flex flex-wrap gap-2 mt-3">
            {Object.entries(STATE_CODES).filter(([s]) => s !== slug).map(([s, c]) => <li key={s}><Link href={`/tools/holidays-germany/${s}`} className="block rounded-lg border border-gray-200 bg-white hover:border-green-500 text-sm text-gray-800 px-3 py-1.5">{t(STATE_NAMES[c])}</Link></li>)}
          </ul>
          <p className="mt-6 text-sm"><Link href="/tools/holidays-germany" className="font-semibold text-green-700 underline">{t(S.back)}</Link></p>
        </div>
      </div>
      <RelatedTools locale={locale} current="holidays" />
    </>
  )
}

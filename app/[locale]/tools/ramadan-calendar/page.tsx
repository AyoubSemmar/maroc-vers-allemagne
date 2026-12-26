import type { Metadata } from 'next'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { PRAYER_CITIES, prayerCityName } from '@/lib/prayerCities'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolHero from '@/components/tools/ToolHero'
import ToolTexts from '@/components/tools/ToolTexts'
import RamadanTable from './RamadanTable'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Ramadan 2027 Germany: Calendar with Fasting Times by City | GoGermany', d: 'Ramadan 2027 begins on 8 February in Germany. Free calendar with the start of the fast and iftar for 55 cities, to print or save on your phone.' },
}
const S = {
  eyebrow: { en: 'Ramadan 2027' } as L3,
  title: { en: 'Ramadan Calendar 2027 for Germany' } as L3,
  sub: { en: 'Ramadan 2027 is expected to begin on Monday, 8 February, and to end on Monday, 8 March. Choose your city and see when the fast begins and when iftar is, every day.' } as L3,
  cities: { en: 'Ramadan and prayer times by city' } as L3,
  article: { en: 'Read more: Ramadan 2027 in Germany, dates and tips' } as L3,
}
const SEO = {
  heading: { en: 'When is Ramadan 2027 in Germany?' } as L3,
  paragraphs: [
    { en: 'The new moon is on 6 February 2027. Turkish and many other communities in Germany calculate the date and begin on Monday, 8 February 2027. Communities that wait until the moon is seen can begin one day later. The first tarawih prayer is on the evening before the first day of fasting.' } as L3,
    { en: 'Eid al-Fitr is expected on Tuesday, 9 March 2027. It is not a public holiday in Germany, so ask your employer early for a day off. Pupils can usually get a free day if the parents write to the school.' } as L3,
    { en: 'In February and March the days in Germany are still short: the fast lasts about eleven and a half hours at the beginning and about thirteen hours at the end. Iftar in Berlin is around 25 to 30 minutes earlier than in Cologne, because the sun sets earlier in the east.' } as L3,
    { en: 'The start of the fast depends on the method. With the 15 degree rule it is about 20 minutes later than with 18 degrees. If you are not sure, use the earlier time.' } as L3,
  ],
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/ramadan-calendar', title: m.t, description: m.d, indexLocales: toolLocales('ramadan-calendar') })
}

export default async function RamadanCalendarPage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'ramadan-calendar')
  if (book) addToolTexts(locale, book)
  const t = (v: L3) => pick3(locale, v)
  const cities = Object.entries(PRAYER_CITIES).map(([slug, c]) => ({ slug, name: prayerCityName(slug, locale), lat: c.lat, lon: c.lon }))
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <ToolTexts locale={locale} tool="ramadan-calendar"><RamadanTable locale={locale} cities={cities} start="berlin" /></ToolTexts>
          <h2 className="text-lg font-bold text-gray-900 mt-10 print:hidden">{t(S.cities)}</h2>
          <ul className="flex flex-wrap gap-2 mt-3 print:hidden">
            {cities.map((c) => <li key={c.slug}><Link href={`/tools/prayer-times/${c.slug}#ramadan`} className="block rounded-lg border border-gray-200 bg-white hover:border-green-500 text-sm text-gray-800 px-3 py-1.5">{c.name}</Link></li>)}
          </ul>
          <p className="mt-6 text-sm print:hidden"><Link href="/articles/389" className="font-semibold text-green-700 underline">{t(S.article)}</Link></p>
        </div>
      </div>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="ramadanCalendar" />
    </>
  )
}

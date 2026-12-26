import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { PRAYER_CITIES, prayerCityName } from '@/lib/prayerCities'
import { berlinToday, clock, prayerTimes, PRAYERS, rawTimes, qibla, RAMADAN } from '@/lib/prayerTimes'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import ToolByline from '@/components/seo/ToolByline'
import AdSlot from '@/components/ads/AdSlot'
import ToolHero from '@/components/tools/ToolHero'
import ToolTexts from '@/components/tools/ToolTexts'
import RamadanTable from '../../ramadan-calendar/RamadanTable'
import PrayerTimes from '../PrayerTimes'
import { NAMES, T } from '../texts'

// The page shows today's times, so it is built again once a day.
export const revalidate = 86400

type Props = { params: Promise<{ locale: AppLocale; city: string }> }

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return toolLocales('prayer-times').includes(params.locale as AppLocale) ? Object.keys(PRAYER_CITIES).map((city) => ({ city })) : []
}

const S = {
  meta: { en: 'Prayer Times {city} Today, Month and Ramadan 2027 | GoGermany' } as L3,
  desc: { en: 'Prayer times in {city} today: Fajr, Dhuhr, Asr, Maghrib and Isha. With the table for the whole month and the Ramadan 2027 calendar for {city}.' } as L3,
  title: { en: 'Prayer times in {city}' } as L3,
  sub: { en: 'Fajr, Dhuhr, Asr, Maghrib and Isha in {city} for today and the whole month, with the Ramadan 2027 calendar.' } as L3,
  tool: { en: 'Prayer times in Germany' } as L3,
  year: { en: 'Prayer times in {city} through the year' } as L3,
  qTitle: { en: 'Questions about prayer in {city}' } as L3,
  q1: { en: 'Which direction is the qibla in {city}?' } as L3,
  a1: { en: 'In {city} the qibla is at {angle} degrees, measured clockwise from north. That is south-east. Mecca is about {km} kilometres away.' } as L3,
  q2: { en: 'When does Ramadan 2027 begin in {city}?' } as L3,
  a2: { en: 'By calculation on Monday, 8 February 2027. On that day the fast in {city} begins at {fajr} and iftar is at {maghrib}. On the last day iftar is at {last}.' } as L3,
  q3: { en: 'Why does my mosque in {city} show other times?' } as L3,
  a3: { en: 'Fajr and Isha depend on the angle of the sun that a community uses, and many mosques add a few minutes for safety. In June and July it does not get fully dark in Germany, so communities use different rules for the night prayer. Maghrib usually differs by only a few minutes.' } as L3,
  q4: { en: 'How much do the times change during the year?' } as L3,
  a4: { en: 'A lot. In {city} the sun sets at {winter} on 21 December and at {summer} on 21 June. The day is {long} hours long in June and {short} hours in December.' } as L3,
  more: { en: 'Prayer times in other cities' } as L3,
  article: { en: 'Read more: why prayer apps show different times in Germany' } as L3,
}

function texts(locale: AppLocale) {
  const book = toolTexts(locale, 'prayer-times')
  if (book) addToolTexts(locale, book)
  return (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, city: slug } = await params
  if (!PRAYER_CITIES[slug]) return {}
  const t = texts(locale), city = prayerCityName(slug, locale)
  return buildLocaleMetadata({ locale, path: `/tools/prayer-times/${slug}`, title: t(S.meta, { city }), description: t(S.desc, { city }), indexLocales: toolLocales('prayer-times') })
}

export default async function CityPrayerTimesPage({ params }: Props) {
  const { locale, city: slug } = await params
  const place = PRAYER_CITIES[slug]
  if (!place) notFound()
  const t = texts(locale), city = prayerCityName(slug, locale), day = berlinToday()
  const spot = { lat: place.lat, lon: place.lon }
  const cities = Object.keys(PRAYER_CITIES).map((s) => ({ slug: s, name: prayerCityName(s, locale) }))
  const at = (iso: string) => prayerTimes(Date.parse(iso), spot, 'diyanet', 1)
  const nf = (n: number, d = 0) => new Intl.NumberFormat(toolIntl(locale), { maximumFractionDigits: d }).format(n)
  const bare = (iso: string) => rawTimes(Date.parse(iso), spot, 18, 16, 1)
  const sunset = (iso: string) => clock(bare(iso).maghrib)
  const hours = (iso: string) => nf((bare(iso).maghrib - bare(iso).sunrise) / 3600000, 1)
  const q = qibla(spot), year = new Date(day).getUTCFullYear()
  const first = prayerTimes(RAMADAN.start, spot, 'diyanet', 1), last = prayerTimes(RAMADAN.start + (RAMADAN.days - 1) * 86400000, spot, 'diyanet', 1)
  const dates = ['01-15', '02-15', '03-15', '04-15', '05-15', '06-21', '07-15', '08-15', '09-15', '10-15', '11-15', '12-21'].map((d) => `${year}-${d}`)
  const fmt = new Intl.DateTimeFormat(toolIntl(locale), { timeZone: 'UTC', calendar: 'gregory', day: 'numeric', month: 'short' })
  const faq: [L3, L3, Record<string, string>][] = [
    [S.q1, S.a1, { angle: nf(q.angle), km: nf(Math.round(q.km / 10) * 10) }],
    [S.q2, S.a2, { fajr: clock(first.fajr), maghrib: clock(first.maghrib), last: clock(last.maghrib) }],
    [S.q3, S.a3, {}],
    [S.q4, S.a4, { winter: sunset(`${year}-12-21`), summer: sunset(`${year}-06-21`), long: hours(`${year}-06-21`), short: hours(`${year}-12-21`) }],
  ]
  return (
    <div className="min-h-screen bg-[var(--bg)]" dir={dirFor(locale)}>
      <Breadcrumbs items={[
        { name: 'GoGermany', path: `/${locale}` },
        { name: t(S.tool), path: `/${locale}/tools/prayer-times` },
        { name: city, path: `/${locale}/tools/prayer-times/${slug}` },
      ]} />
      <ToolHero eyebrow={t(S.tool)} title={t(S.title, { city })} subtitle={t(S.sub, { city })} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <ToolTexts locale={locale} tool="prayer-times"><PrayerTimes key={slug} locale={locale} cities={cities} slug={slug} place={spot} name={city} day={day} /></ToolTexts>
        <AdSlot placement="mid" />
        <div className="mt-8">
          <ToolTexts locale={locale} tool="ramadan-calendar"><RamadanTable locale={locale} cities={[{ slug, name: city, ...spot }]} start={slug} /></ToolTexts>
        </div>
        <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.year, { city })}</h2>
        <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
          <table className="w-full text-sm text-gray-800 tabular-nums">
            <thead className="bg-gray-50"><tr><th className="text-start font-semibold px-2.5 py-2">{t(T.date)}</th>{PRAYERS.map((p) => <th key={p} className="text-start font-semibold px-2 py-2">{t(NAMES[p])}</th>)}</tr></thead>
            <tbody>{dates.map((d) => { const x = at(d); return <tr key={d} className="border-t border-gray-100"><th scope="row" className="text-start font-medium px-2.5 py-1.5 whitespace-nowrap">{fmt.format(new Date(d))}</th>{PRAYERS.map((p) => <td key={p} className="px-2 py-1.5"><span dir="ltr">{clock(x[p])}</span></td>)}</tr> })}</tbody>
          </table>
        </div>
        <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.qTitle, { city })}</h2>
        {faq.map(([question, answer, values], i) => (
          <div key={i} className="mt-4">
            <h3 className="font-semibold text-gray-900">{t(question, { city })}</h3>
            <p className="text-sm text-gray-700 mt-1 leading-relaxed">{t(answer, { city, ...values })}</p>
          </div>
        ))}
        <p className="mt-6 text-sm"><Link href="/articles/392" className="font-semibold text-green-700 underline">{t(S.article)}</Link></p>
        <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.more)}</h2>
        <ul className="flex flex-wrap gap-2 mt-3">
          {cities.filter((c) => c.slug !== slug).map((c) => <li key={c.slug}><Link href={`/tools/prayer-times/${c.slug}`} className="block rounded-lg border border-gray-200 bg-white hover:border-green-500 text-sm text-gray-800 px-3 py-1.5">{c.name}</Link></li>)}
        </ul>
        <ToolByline locale={locale} />
      </div>
    </div>
  )
}

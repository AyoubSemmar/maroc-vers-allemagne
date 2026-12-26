import type { Metadata } from 'next'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { PRAYER_CITIES, prayerCityName } from '@/lib/prayerCities'
import { berlinToday, clock, prayerTimes } from '@/lib/prayerTimes'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolHero from '@/components/tools/ToolHero'
import ToolTexts from '@/components/tools/ToolTexts'
import PrayerTimes from './PrayerTimes'
import { NAMES, T } from './texts'

export const revalidate = 86400

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Prayer Times Germany Today: All Cities, Fajr to Isha | GoGermany', d: 'Prayer times in Germany today for 55 cities, from Berlin to Munich, with the month table, the qibla and the Ramadan 2027 calendar. Free, without an app.' },
}
const S = {
  title: { en: 'Prayer Times in Germany' } as L3,
  sub: { en: 'Fajr, Dhuhr, Asr, Maghrib and Isha for 55 German cities or for your location. Free, without an app and without an account.' } as L3,
  all: { en: 'Prayer times today in all cities' } as L3,
}
const SEO = {
  heading: { en: 'How the prayer times are calculated' } as L3,
  paragraphs: [
    { en: 'All times come from the position of the sun at your place. Fajr begins at dawn, Dhuhr just after the sun is at its highest, Asr in the afternoon by the length of a shadow, Maghrib at sunset and Isha when it is dark. Cities in the west, like Cologne, pray up to half an hour later than Berlin.' } as L3,
    { en: 'You can choose between three methods. Diyanet is used by the Turkish DITIB mosques. We calculate these times ourselves and compared them with the official Diyanet tables for nine German cities: in 2027 they differ by at most two minutes. The Muslim World League uses similar angles without extra minutes. Some European mosques use 15 degrees, so Fajr is later and Isha is earlier.' } as L3,
    { en: 'From the middle of May to the end of July it does not get fully dark in most of Germany. Every method then needs a special rule for Fajr and Isha, and the timetables of two mosques in the same city can be far apart. Follow the mosque you belong to.' } as L3,
  ],
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/prayer-times', title: m.t, description: m.d, indexLocales: toolLocales('prayer-times') })
}

export default async function PrayerTimesPage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'prayer-times')
  if (book) addToolTexts(locale, book)
  const t = (v: L3) => pick3(locale, v), day = berlinToday()
  const cities = Object.entries(PRAYER_CITIES).map(([slug, c]) => ({ slug, name: prayerCityName(slug, locale), x: prayerTimes(day, c, 'diyanet', 1) }))
  const cols = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={t(T.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <ToolTexts locale={locale} tool="prayer-times">
            <PrayerTimes locale={locale} cities={cities.map(({ slug, name }) => ({ slug, name }))} slug="berlin" place={{ lat: PRAYER_CITIES.berlin.lat, lon: PRAYER_CITIES.berlin.lon }} name={prayerCityName('berlin', locale)} day={day} short />
          </ToolTexts>
          <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.all)}</h2>
          <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
            <table className="w-full text-sm text-gray-800 tabular-nums">
              <thead className="bg-gray-50"><tr><th className="text-start font-semibold px-3 py-2">{t(T.city)}</th>{cols.map((p) => <th key={p} className="text-start font-semibold px-2 py-2">{t(NAMES[p])}</th>)}</tr></thead>
              <tbody>{cities.map((c) => <tr key={c.slug} className="border-t border-gray-100"><th scope="row" className="text-start font-medium px-3 py-1.5"><Link href={`/tools/prayer-times/${c.slug}`} className="text-green-700 underline">{c.name}</Link></th>{cols.map((p) => <td key={p} className="px-2 py-1.5"><span dir="ltr">{clock(c.x[p])}</span></td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      </div>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="prayerTimes" />
    </>
  )
}

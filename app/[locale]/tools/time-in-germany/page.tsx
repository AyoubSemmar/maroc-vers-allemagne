import type { Metadata } from 'next'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { clockChanges } from '@/lib/clock'
import { berlinToday } from '@/lib/prayerTimes'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolHero from '@/components/tools/ToolHero'
import ToolTexts from '@/components/tools/ToolTexts'
import GermanTime from './GermanTime'

export const revalidate = 21600

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Time in Germany Now: Exact Time & Time Difference | GoGermany', d: 'What time is it in Germany now? Live clock with date, the time difference to India, Turkey, Morocco, Brazil and more, and when the clocks change in 2027.' },
}
const S = {
  eyebrow: { en: 'Time' } as L3,
  title: { en: 'What Time Is It in Germany Now?' } as L3,
  sub: { en: 'The exact time in Germany, the difference to your country, and the next change to summer or winter time.' } as L3,
  change: { en: 'When do the clocks change in Germany?' } as L3,
  forward: { en: 'One hour forward at 2:00, summer time begins' } as L3,
  back: { en: 'One hour back at 3:00, winter time begins' } as L3,
  holidays: { en: 'Public holidays and school holidays in Germany' } as L3,
}
// The reader's own countries first, then the others.
const HOME: Record<string, string[]> = { ar: ['MA', 'EG', 'SY', 'TN', 'IQ'], fr: ['MA', 'TN', 'CM'], tr: ['TR'], fa: ['IR', 'AF'], ru: ['RU', 'KZ', 'UA'], uk: ['UA'], pt: ['BR', 'PT'], es: ['CO', 'AR', 'MX', 'PE'], id: ['ID'], ur: ['PK', 'IN'], hi: ['IN'], sq: ['AL', 'XK'], zh: ['CN'], de: ['TR', 'UA'] }
const ZONES: Record<string, [string, string?]> = {
  IN: ['Asia/Kolkata'], PK: ['Asia/Karachi'], TR: ['Europe/Istanbul'], MA: ['Africa/Casablanca'], TN: ['Africa/Tunis'], EG: ['Africa/Cairo'], SY: ['Asia/Damascus'], IQ: ['Asia/Baghdad'],
  IR: ['Asia/Tehran'], AF: ['Asia/Kabul'], RU: ['Europe/Moscow', 'Moskva'], UA: ['Europe/Kyiv'], KZ: ['Asia/Almaty'], AL: ['Europe/Tirane'], XK: ['Europe/Belgrade'], BR: ['America/Sao_Paulo', 'Brasília'], PT: ['Europe/Lisbon'],
  CO: ['America/Bogota'], AR: ['America/Argentina/Buenos_Aires'], MX: ['America/Mexico_City', 'Ciudad de México'], PE: ['America/Lima'], ID: ['Asia/Jakarta', 'Jakarta'], PH: ['Asia/Manila'], VN: ['Asia/Ho_Chi_Minh'], CN: ['Asia/Shanghai'], NG: ['Africa/Lagos'], CM: ['Africa/Douala'], US: ['America/New_York', 'New York'], GB: ['Europe/London'],
}
const SEO = {
  heading: { en: 'Time zone, summer time and good hours to call' } as L3,
  paragraphs: [
    { en: 'Germany has one time zone for the whole country. In winter it is Central European Time (UTC+1), in summer Central European Summer Time (UTC+2). Paris, Rome, Madrid, Vienna and Warsaw always have the same time as Berlin.' } as L3,
    { en: 'India is 4.5 hours ahead of Germany in winter and 3.5 hours in summer. Turkey is 2 hours ahead in winter and 1 hour in summer. Brazil (Brasília) is 4 hours behind in winter and 5 hours in summer. Jakarta is 6 hours ahead in winter and 5 hours in summer. The reason is that these countries don’t change their clocks.' } as L3,
    { en: 'Morocco has been back on GMT since 20 September 2026. It is now 1 hour behind Germany in winter and 2 hours behind in summer. Some phones and websites still show the old Moroccan time.' } as L3,
    { en: 'Offices, embassies and companies in Germany usually answer the phone from Monday to Friday between 9:00 and 12:00, often also in the afternoon. On public holidays nobody answers. Germans write the time with 24 hours: 15:30 is half past three in the afternoon.' } as L3,
    { en: 'For a video interview or an online appointment, always write which time you mean, for example “10:00 German time (CET)”. In the weeks around the end of March and the end of October, check the difference again.' } as L3,
  ],
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/time-in-germany', title: m.t, description: m.d, indexLocales: toolLocales('time-in-germany') })
}

export default async function TimeInGermanyPage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'time-in-germany')
  if (book) addToolTexts(locale, book)
  const t = (v: L3) => pick3(locale, v), intl = toolIntl(locale)
  const region = new Intl.DisplayNames([intl], { type: 'region' })
  const codes = [...new Set([...(HOME[locale] ?? ['IN', 'PH', 'NG', 'PK', 'US']), 'IN', 'TR', 'MA', 'EG', 'IR', 'PK', 'UA', 'RU', 'BR', 'ID', 'PH', 'VN', 'CN', 'US', 'GB'])]
  const zones = codes.map((c) => ({ zone: ZONES[c][0], name: `${region.of(c)}${ZONES[c][1] ? ` (${ZONES[c][1]})` : ''}` }))
  const long = new Intl.DateTimeFormat(intl, { timeZone: 'Europe/Berlin', calendar: 'gregory', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const now = berlinToday()
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <ToolTexts locale={locale} tool="time-in-germany"><GermanTime locale={locale} zones={zones} start={now} /></ToolTexts>
          <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.change)}</h2>
          <ul className="mt-3 rounded-2xl border border-gray-200 bg-white divide-y divide-gray-100">
            {clockChanges(now).map((c) => <li key={c.at} className="px-4 py-2.5"><span className="block font-bold text-gray-900">{long.format(c.at)}</span><span className="text-sm text-gray-700">{t(c.summer ? S.forward : S.back)}</span></li>)}
          </ul>
          <p className="mt-6 text-sm"><Link href="/tools/holidays-germany" className="font-semibold text-green-700 underline">{t(S.holidays)}</Link></p>
        </div>
      </div>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="timeInGermany" />
    </>
  )
}

import type { Metadata } from 'next'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { payroll2027 } from '@/lib/germanPayroll'
import { MINIMUM_WAGES, monthGross } from '@/lib/minimumWage'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolTexts from '@/components/tools/ToolTexts'
import MinimumWage from './MinimumWage'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Minimum Wage Germany 2027: Monthly Pay Calculator, Net | GoGermany', d: '€14.60 per hour since January 2027: see the monthly gross and net pay for your hours, check if you are paid enough, and compare all rates since 2015.' },
}
const S = {
  guide: { en: 'Read the full guide: minimum wage 2027 with exceptions and rights' } as L3,
  table: { en: 'Minimum wage per month in 2027, gross and net' } as L3,
  hours: { en: 'Hours per week' } as L3,
  gross: { en: 'Gross per month' } as L3,
  net: { en: 'Net per month (tax class I)' } as L3,
  history: { en: 'Minimum wage in Germany by year' } as L3,
  from: { en: 'Valid from' } as L3,
  perHour: { en: 'Per hour' } as L3,
  full: { en: 'Gross per month at 40 hours' } as L3,
}
const SEO = {
  heading: { en: 'How the minimum wage works in Germany' } as L3,
  paragraphs: [
    { en: 'The statutory minimum wage (gesetzlicher Mindestlohn) is an amount per hour, not per month. It applies to nearly all employees over 18, whatever their nationality, also in a mini-job and also during a probation period. In 2026 it was €13.90, and since 1 January 2027 it is €14.60.' } as L3,
    { en: 'Trainees in an Ausbildung have their own minimum pay. Compulsory internships, volunteers and self-employed people are not covered, and long-term unemployed people can be paid less in the first six months of a new job.' } as L3,
    { en: 'A commission of employers and unions recommends the next rate every two years. The rate for 2028 will be proposed by the middle of 2027. Until then nobody knows the exact amount.' } as L3,
    { en: 'For a work visa the minimum wage is usually not enough: your pay must match what German colleagues earn in the same job, and the EU Blue Card has its own salary limit.' } as L3,
  ],
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/minimum-wage-calculator', title: m.t, description: m.d, indexLocales: toolLocales('minimum-wage-calculator') })
}

export default async function MinimumWagePage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'minimum-wage-calculator')
  if (book) addToolTexts(locale, book)
  const t = (v: L3) => pick3(locale, v)
  const euro = (n: number, digits = 2) => `${new Intl.NumberFormat(toolIntl(locale), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n)} €`
  const day = (iso: string) => new Intl.DateTimeFormat(toolIntl(locale), { dateStyle: 'medium', timeZone: 'UTC', calendar: 'gregory' }).format(new Date(iso))
  const th = 'text-start font-semibold px-4 py-2.5', td = 'px-4 py-2.5'
  return (
    <>
      <ToolTexts locale={locale} tool="minimum-wage-calculator"><MinimumWage locale={locale} /></ToolTexts>
      <div className="max-w-2xl mx-auto px-4 pb-10" dir={dirFor(locale)}>
        <h2 className="text-xl font-bold text-gray-900">{t(S.table)}</h2>
        <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
          <table className="w-full text-sm text-gray-800">
            <thead className="bg-gray-50"><tr><th className={th}>{t(S.hours)}</th><th className={th}>{t(S.gross)}</th><th className={th}>{t(S.net)}</th></tr></thead>
            <tbody>
              {[40, 38.5, 35, 30, 25, 20, 15, 10].map((h) => (
                <tr key={h} className="border-t border-gray-100"><td className={td}>{new Intl.NumberFormat(toolIntl(locale)).format(h)}</td><td className={td}><span dir="ltr">{euro(monthGross(h))}</span></td><td className={td}><span dir="ltr">{euro(payroll2027({ gross: monthGross(h), cls: 1 }).net, 0)}</span></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mt-10">{t(S.history)}</h2>
        <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
          <table className="w-full text-sm text-gray-800">
            <thead className="bg-gray-50"><tr><th className={th}>{t(S.from)}</th><th className={th}>{t(S.perHour)}</th><th className={th}>{t(S.full)}</th></tr></thead>
            <tbody>
              {MINIMUM_WAGES.map((w) => (
                <tr key={w.from} className="border-t border-gray-100"><td className={td}>{day(w.from)}</td><td className={td}><span dir="ltr">{euro(w.rate)}</span></td><td className={td}><span dir="ltr">{euro(monthGross(40, w.rate))}</span></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-sm"><Link href="/articles/635" className="font-semibold text-green-700 underline">{t(S.guide)}</Link></p>
      </div>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="minimumWage" />
    </>
  )
}

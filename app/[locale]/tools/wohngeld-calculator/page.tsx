import type { Metadata } from 'next'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { incomeLimit } from '@/lib/wohngeld'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolHero from '@/components/tools/ToolHero'
import ToolTexts from '@/components/tools/ToolTexts'
import WohngeldCalculator from './WohngeldCalculator'
import { FORMS } from './forms'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Wohngeld Calculator 2027: Amount, Income Limits & Forms | GoGermany', d: 'How much Wohngeld (rent benefit) can you get in 2027? Enter rent, income and city. With income limits and the official application form for your state.' },
}
const S = {
  eyebrow: { en: 'Rent benefit' } as L3,
  title: { en: 'Wohngeld Calculator 2027' } as L3,
  sub: { en: 'Wohngeld is money from the state for people with a job or pension whose rent is high for their income. See in one minute how much you can get.' } as L3,
  limits: { en: 'Wohngeld income limits 2027' } as L3,
  limitsSub: { en: 'Highest income per month after deductions, if the rent is at the maximum. A job with tax and social insurance: gross pay minus about 33 percent.' } as L3,
  people: { en: 'People' } as L3,
  level: { en: 'Level {n}' } as L3,
  examples: { en: 'Level 2: Leipzig, Herne. Level 3: Dortmund, Dresden. Level 4: Berlin, Essen. Level 5: Hamburg, Hannover. Level 6: Cologne, Frankfurt, Stuttgart. Level 7: Munich.' } as L3,
  forms: { en: 'Wohngeld application: form as PDF or online' } as L3,
  formsSub: { en: 'Official pages only. If your state has no link here, ask the Wohngeld office of your town for the form. Tenants need the form “Mietzuschuss”.' } as L3,
  state: { en: 'State' } as L3,
  info: { en: 'Information' } as L3,
  online: { en: 'Online' } as L3,
  article: { en: 'Read more: Wohngeld for foreigners, documents and tips' } as L3,
}
const SEO = {
  heading: { en: 'Wohngeld 2027: rules in short' } as L3,
  paragraphs: [
    { en: 'The amounts do not rise in 2027. A law from December 2026 cancelled the increase that was planned for 1 January 2027. New are the rent levels of 537 towns, the smallest payment of 15 euros and a limit for savings: 60,000 euros for one person, 30,000 euros more for each further person, but never more than 120,000 euros.' } as L3,
    { en: 'You can’t get Wohngeld if you already get basic income support (Grundsicherungsgeld, formerly Bürgergeld) or another benefit that includes your rent. Students and trainees can’t get it if everybody in the home could in principle get BAföG or BAB.' } as L3,
    { en: 'Foreigners with a residence permit can get Wohngeld. The exceptions are mainly permits to look for work or training, for example the Chancenkarte. Wohngeld normally does no harm to your naturalisation. For a settlement permit or an extension it can matter if you need the money for your basic living costs, so ask before you apply.' } as L3,
    { en: 'You get Wohngeld from the month in which your application arrives, not for the time before. So send a short letter or the form first and the papers later. You need the rental contract, proof of the rent, payslips or the income certificate from your employer (Verdienstbescheinigung), and your residence permit. A decision can take weeks or months.' } as L3,
    { en: 'Wohngeld is paid at the beginning of the month to your bank account, usually for 12 months. Then you must apply again. Send the new application about two months before the end.' } as L3,
  ],
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/wohngeld-calculator', title: m.t, description: m.d, indexLocales: toolLocales('wohngeld-calculator') })
}

export default async function WohngeldPage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'wohngeld-calculator')
  if (book) addToolTexts(locale, book)
  const t = (v: L3) => pick3(locale, v)
  const nf = new Intl.NumberFormat(toolIntl(locale), { maximumFractionDigits: 0 })
  const cell = 'px-3 py-2 whitespace-nowrap'
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <ToolTexts locale={locale} tool="wohngeld-calculator"><WohngeldCalculator locale={locale} /></ToolTexts>
          <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.limits)}</h2>
          <p className="text-sm text-gray-600 mt-1">{t(S.limitsSub)}</p>
          <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
            <table className="w-full text-sm text-gray-800 tabular-nums">
              <thead className="bg-gray-50"><tr><th className={`text-start font-semibold ${cell}`}>{t(S.people)}</th>{[1, 2, 3, 4, 5, 6, 7].map((l) => <th key={l} className={`text-start font-semibold ${cell}`}>{t(S.level).replace('{n}', String(l))}</th>)}</tr></thead>
              <tbody>{[1, 2, 3, 4, 5, 6].map((n) => <tr key={n} className="border-t border-gray-100"><th scope="row" className={`text-start font-medium ${cell}`}>{n}</th>{[1, 2, 3, 4, 5, 6, 7].map((l) => <td key={l} className={cell}><span dir="ltr">{nf.format(incomeLimit(n, l))} €</span></td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">{t(S.examples)}</p>
          <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.forms)}</h2>
          <p className="text-sm text-gray-600 mt-1">{t(S.formsSub)}</p>
          <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
            <table className="w-full text-sm text-gray-800">
              <thead className="bg-gray-50"><tr>{[t(S.state), t(S.info), t(S.online), 'PDF'].map((h) => <th key={h} className={`text-start font-semibold ${cell}`}>{h}</th>)}</tr></thead>
              <tbody>{FORMS.map(([state, info, online, pdf]) => (
                <tr key={state} className="border-t border-gray-100"><th scope="row" lang="de" className="text-start font-medium px-3 py-2">{state}</th>{([[info, S.info], [online, S.online], [pdf, null]] as const).map(([href, name], i) => <td key={i} className={cell}>{href ? <a href={href} target="_blank" rel="noopener" className="text-green-700 underline">{name ? t(name) : 'PDF'}</a> : '–'}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
          <p className="mt-8 text-sm"><Link href="/articles/570" className="font-semibold text-green-700 underline">{t(S.article)}</Link></p>
        </div>
      </div>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="wohngeld" />
    </>
  )
}

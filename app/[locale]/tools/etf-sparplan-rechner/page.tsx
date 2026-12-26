import type { Metadata } from 'next'
import CalcPage, { calcMetadata, CalcTable, loadCalcTexts, type CalcContent } from '@/components/tools/CalcPage'
import type { AppLocale } from '@/i18n/routing'
import { GUIDE, guideIds } from '@/lib/calc/list'
import { etfPlan } from '@/lib/calc/money'
import { fill, toolIntl, pick3, type L3 } from '@/lib/toolStrings'
import Calc from './Calc'

export const revalidate = 86400
type Props = { params: Promise<{ locale: AppLocale }> }

const C: CalcContent = {
  slug: 'etf-sparplan-rechner',
  tool: 'etfPlan',
  kind: 'FinanceApplication',
  metaTitle: { en: 'ETF Savings Plan Calculator with Tax & Costs (Sparplan)' } as L3,
  metaText: { en: 'What can a monthly ETF savings plan become? With costs, German tax, a weaker case and a yearly table. An example, not a promise.' } as L3,
  eyebrow: { en: 'ETF savings plan' } as L3,
  title: { en: 'ETF savings plan calculator (ETF-Sparplan-Rechner)' } as L3,
  sub: { en: 'See what regular saving can become, with costs, tax and a weaker case.' } as L3,
  answer: { en: 'If you put 100 euros a month into a fund for 20 years, you pay in 24,000 euros. With a return of 6% a year and 0.2% costs this would become about 44,500 euros, with 3% only about 32,050 euros. Nobody knows the real return in advance, and you can also lose money.' } as L3,
  sections: [
    {
      h: { en: 'How does the calculator work?' } as L3,
      p: [{ en: 'It takes the costs off the yearly return, spreads the rest over 12 months and adds up every payment. Real markets do not grow evenly, so the line in the chart is only an average.' } as L3],
      formula: [
        { en: 'Return after costs = (1 + return) x (1 - costs) - 1' } as L3,
        { en: 'New balance = (balance + monthly saving) x monthly growth' } as L3,
      ],
    },
    {
      h: { en: 'Which return is realistic?' } as L3,
      p: [
        { en: 'The world share index MSCI World brought about 6.6% a year in euros from the end of 2000 to November 2026. In this time it also fell by more than half once, and it took years to recover.' } as L3,
        { en: 'Savings plans over 20 years brought 8.6% a year on average in the last 50 years, 2.2% in the worst case. Over 15 years the worst case was a small loss. The past says nothing certain about the future.' } as L3,
      ],
    },
    {
      h: { en: 'How are ETF gains taxed in Germany?' } as L3,
      list: [
        { en: '25% tax plus solidarity surcharge, together 26.375%, plus church tax if you pay it' } as L3,
        { en: 'For share funds 30% of the gain is free of tax' } as L3,
        { en: '1,000 euros of gains a year are free, 2,000 euros for married couples (Sparer-Pauschbetrag)' } as L3,
        { en: 'Funds that keep their profits have a small yearly advance tax (Vorabpauschale), which counts towards the later tax' } as L3,
      ],
      p: [{ en: 'Example: 100 euros a month for 20 years at 6% give a gain of about 20,490 euros. If you sell everything in one year, the tax is about 3,520 euros. If you sell in several years, you can use the free amount each year and pay less.' } as L3],
    },
  ],
  faq: [
    { q: { en: 'How much should I save each month?' } as L3, a: { en: 'Only money you will not need for at least 10 to 15 years. First build a reserve of about 3 monthly salaries in a savings account. Many plans start at 1 to 25 euros a month.' } as L3 },
    { q: { en: 'Can I open an ETF savings plan as a foreigner?' } as L3, a: { en: 'Usually yes, if you live in Germany and have a tax ID, an address and an identity document. Each bank decides itself which papers and nationalities it accepts. For US citizens the choice is small.' } as L3 },
    { q: { en: 'What happens to my ETF when I leave Germany?' } as L3, a: { en: 'You keep the shares, but some banks close the account when you move abroad. Ask before you leave. From then on the tax rules of your new country usually apply.' } as L3 },
    { q: { en: 'What is the new Altersvorsorgedepot?' } as L3, a: { en: 'A pension account with state support that can be opened from 1 January 2027. The state adds up to 540 euros a year. In return the money is normally locked until you are 65.' } as L3 },
    { q: { en: 'Are ETFs halal?' } as L3, a: { en: 'Normal world ETFs also hold banks and other companies that many Muslims avoid. There are funds that follow Islamic rules. Our guide to Islamic finance explains them.' } as L3 },
  ],
  sources: [
    ['§ 20 InvStG: Teilfreistellung', 'https://www.gesetze-im-internet.de/invstg_2018/__20.html'],
    ['§ 18 InvStG: Vorabpauschale', 'https://www.gesetze-im-internet.de/invstg_2018/__18.html'],
    ['MSCI World in Euro (PDF)', 'https://www.msci.com/documents/10199/255599/msci-world-index-eur-net.pdf'],
    ['Deutsches Aktieninstitut: Rendite-Dreieck Sparplan (PDF)', 'https://www.dai.de/fileadmin/user_upload/251231_MSCI_World-Rendite-Dreick_50_Jahre_Sparplan_Web.pdf'],
    ['BaFin: Altersvorsorgedepot', 'https://www.bafin.de/DE/verbraucherinnen-verbraucher/themen-finanzprodukte/altersvorsorge/private_altersvorsorge/altersvorsorge_depot/altersvorsorge_depot_node.html'],
  ],
  guides: guideIds(GUIDE.etf, 138, 139, 39, 399),
}
const S = {
  table: { en: 'Table: possible value of a savings plan' } as L3,
  note: { en: 'With 6% a year, 0.2% costs and before tax. An example, not a forecast.' } as L3,
  month: { en: 'Per month' } as L3,
  after: { en: 'After {n} years' } as L3,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return calcMetadata((await params).locale, C)
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  loadCalcTexts(locale, C.slug)
  const t = (v: L3) => pick3(locale, v)
  const eur = (n: number) => <span key={n} dir="ltr" className="whitespace-nowrap">{new Intl.NumberFormat(toolIntl(locale), { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)}</span>
  const YEARS = [10, 20, 30]
  const rows = [25, 50, 100, 200, 300].map((m) => [eur(m), ...YEARS.map((y) => eur(etfPlan({ monthly: m, rate: 6, cost: 0.2, years: y })[y - 1].end))])
  return (
    <CalcPage locale={locale} content={C} tables={<CalcTable title={t(S.table)} note={t(S.note)} head={[t(S.month), ...YEARS.map((n) => fill(t(S.after), { n }))]} rows={rows} />}>
      <Calc locale={locale} />
    </CalcPage>
  )
}

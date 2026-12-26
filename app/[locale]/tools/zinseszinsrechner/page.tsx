import type { Metadata } from 'next'
import CalcPage, { calcMetadata, CalcTable, loadCalcTexts, type CalcContent } from '@/components/tools/CalcPage'
import type { AppLocale } from '@/i18n/routing'
import { GUIDE, guideIds } from '@/lib/calc/list'
import { compound } from '@/lib/calc/money'
import { fill, toolIntl, pick3, type L3 } from '@/lib/toolStrings'
import Calc from './Calc'

export const revalidate = 86400
type Props = { params: Promise<{ locale: AppLocale }> }

const C: CalcContent = {
  slug: 'zinseszinsrechner',
  tool: 'compoundInterest',
  kind: 'FinanceApplication',
  metaTitle: { en: 'Compound Interest Calculator with Monthly Saving (Zinseszins)' } as L3,
  metaText: { en: 'See how your money grows with interest on interest: starting amount, monthly saving, rate and years. With formula, chart and yearly table.' } as L3,
  eyebrow: { en: 'Savings calculator' } as L3,
  title: { en: 'Compound interest calculator (Zinseszinsrechner)' } as L3,
  sub: { en: 'Starting amount, monthly saving, interest and years: see how your money grows.' } as L3,
  answer: { en: 'Compound interest means that you also earn interest on earlier interest. 10,000 euros at 3% become 13,439.16 euros after 10 years and 18,061.11 euros after 20 years. If you also save 100 euros every month, you have 27,384.97 euros after 10 years.' } as L3,
  sections: [
    {
      h: { en: 'What is the formula for compound interest?' } as L3,
      p: [{ en: 'The formula works for one starting amount and interest once a year. With monthly savings the calculator adds up every single payment.' } as L3],
      formula: [
        { en: 'Final amount = starting amount x (1 + interest / 100) to the power of years' } as L3,
        { en: 'Years until your money doubles = about 72 / interest' } as L3,
      ],
      list: [
        { en: 'Example: 10,000 euros x 1.03 to the power of 10 = 13,439.16 euros.' } as L3,
        { en: 'At 3% your money doubles in about 24 years, at 6% in about 12 years.' } as L3,
      ],
    },
    {
      h: { en: 'Why does time matter more than the rate?' } as L3,
      p: [{ en: 'At the start the interest is small, because it is only paid on your own money. Later most of the growth comes from earlier interest. That is why starting early with a small amount often beats starting late with a large one.' } as L3],
    },
    {
      h: { en: 'What is left after tax and inflation?' } as L3,
      p: [
        { en: 'In Germany interest is taxed at 25% plus solidarity surcharge, together 26.375%. The first 1,000 euros a year are free (2,000 euros for married couples), if you give your bank a Freistellungsauftrag.' } as L3,
        { en: 'Prices rise too. In November 2026 inflation was 2.6%. If your savings account pays less than inflation, you can buy less with your money, even though the balance grows.' } as L3,
      ],
    },
  ],
  faq: [
    { q: { en: 'How much do 100 euros a month make in 20 years?' } as L3, a: { en: 'At 3% interest you have 32,687.81 euros after 20 years. You paid in 24,000 euros, so 8,687.81 euros are interest.' } as L3 },
    { q: { en: 'What does interest every month change?' } as L3, a: { en: 'A little. The more often interest is added, the earlier it earns interest itself. 10,000 euros at 5% become 16,288.95 euros after 10 years with yearly interest and 16,470.09 euros with monthly interest.' } as L3 },
    { q: { en: 'Where do I get compound interest?' } as L3, a: { en: 'On savings accounts (Tagesgeld) and on fixed deposits (Festgeld), if the interest stays in the account. With some fixed deposits the interest is paid out every year, and then there is no compound effect.' } as L3 },
    { q: { en: 'Does compound interest also work with debt?' } as L3, a: { en: 'Yes, and then it works against you. An overdraft (Dispo) or a credit card debt grows in the same way, usually at a much higher rate. Pay back such debt before you save.' } as L3 },
    { q: { en: 'Is interest allowed in Islam?' } as L3, a: { en: 'Most scholars see bank interest as riba and advise against it. Our guide to Islamic finance in Germany shows accounts and investments without interest.' } as L3 },
  ],
  sources: [
    ['§ 20 EStG: Sparer-Pauschbetrag', 'https://www.gesetze-im-internet.de/estg/__20.html'],
    ['§ 32d EStG: Steuersatz für Kapitalerträge', 'https://www.gesetze-im-internet.de/estg/__32d.html'],
    ['Destatis: Inflationsrate November 2026', 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/12/PD26_429_611.html'],
  ],
  guides: guideIds(38, 39, GUIDE.etf, 399, 42),
}
const S = {
  table: { en: 'Table: what 10,000 euros become' } as L3,
  note: { en: 'Interest once a year, nothing added, before tax.' } as L3,
  rate: { en: 'Interest' } as L3,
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
  const YEARS = [5, 10, 20, 30]
  const rows = [1, 2, 3, 4, 5, 7].map((r) => [<span key="r" dir="ltr">{r}%</span>, ...YEARS.map((y) => eur(compound({ start: 10000, rate: r, years: y })[y - 1].end))])
  return (
    <CalcPage locale={locale} content={C} tables={<CalcTable title={t(S.table)} note={t(S.note)} head={[t(S.rate), ...YEARS.map((n) => fill(t(S.after), { n }))]} rows={rows} />}>
      <Calc locale={locale} />
    </CalcPage>
  )
}

import type { Metadata } from 'next'
import CalcPage, { calcMetadata, CalcTable, loadCalcTexts, type CalcContent } from '@/components/tools/CalcPage'
import type { AppLocale } from '@/i18n/routing'
import { GUIDE, guideIds } from '@/lib/calc/list'
import { monthly } from '@/lib/calc/wage'
import { payroll2027 } from '@/lib/germanPayroll'
import { toolIntl, pick3, type L3 } from '@/lib/toolStrings'
import Calc from './Calc'

export const revalidate = 86400
type Props = { params: Promise<{ locale: AppLocale }> }

const C: CalcContent = {
  slug: 'stundenlohnrechner',
  tool: 'hourlyWage',
  kind: 'FinanceApplication',
  metaTitle: { en: 'Hourly Wage Calculator Germany 2027 (Stundenlohnrechner)' } as L3,
  metaText: { en: 'Turn monthly pay into an hourly wage, or an hourly wage into monthly pay. With net amounts for 2027, formula and a table from 14.60 to 35 euros an hour.' } as L3,
  eyebrow: { en: 'Pay calculator 2027' } as L3,
  title: { en: 'Hourly wage calculator 2027 (Stundenlohnrechner)' } as L3,
  sub: { en: 'From monthly pay to hourly wage and back, before tax and net.' } as L3,
  answer: { en: 'Hourly wage = monthly pay x 3 / 13 / weekly hours. With 3,000 euros a month and 40 hours a week you earn 17.31 euros an hour before tax. The legal minimum wage in 2027 is 14.60 euros, which makes 2,530.67 euros a month in a 40-hour week.' } as L3,
  sections: [
    {
      h: { en: 'How do you calculate the hourly wage from monthly pay?' } as L3,
      p: [{ en: 'A month does not have exactly 4 weeks. A year has 52 weeks, so a month has 52 / 12 = 4.33 weeks on average. That is why a 40-hour week makes 173.33 hours a month.' } as L3],
      formula: [
        { en: 'Hourly wage = monthly pay x 3 / 13 / hours per week' } as L3,
        { en: 'Monthly pay = hourly wage x hours per week x 13 / 3' } as L3,
      ],
      list: [
        { en: 'Example 1: 3,000 euros x 3 / 13 / 40 hours = 17.31 euros an hour.' } as L3,
        { en: 'Example 2: 18 euros x 40 hours x 13 / 3 = 3,120 euros a month.' } as L3,
      ],
    },
    {
      h: { en: 'How much is left after tax?' } as L3,
      p: [{ en: 'The net amount depends on your tax class, your children, your health insurer and church tax. The calculator uses the tax tables that employers use at the start of 2027 and the contribution rates for 2027. For a detailed result, use our gross-net calculator.' } as L3],
    },
    {
      h: { en: 'What is a good hourly wage in Germany?' } as L3,
      p: [{ en: 'In April 2026 half of all employees earned more than 22.29 euros an hour before tax and half earned less. The top ten percent earned at least 40.76 euros. Below 14.86 euros the statistics office speaks of low pay.' } as L3],
    },
  ],
  faq: [
    { q: { en: 'How much is 15 euros an hour per month?' } as L3, a: { en: 'With 40 hours a week, 15 euros an hour make 2,600 euros a month before tax. In tax class 1 without children about 1,820 euros are left, or about 10.50 euros an hour.' } as L3 },
    { q: { en: 'How many working hours does a month have?' } as L3, a: { en: 'With 40 hours a week it is 173.33 hours, with 38 hours 164.67, with 35 hours 151.67 and with 20 hours 86.67. Multiply the weekly hours by 4.33.' } as L3 },
    { q: { en: 'Do holiday pay and Christmas pay count?' } as L3, a: { en: 'They are not part of the normal hourly wage. If you get 13 salaries, enter 13 and the calculator also shows the hourly wage with the extra salary spread over the year.' } as L3 },
    { q: { en: 'Is my hourly wage the same in months with more working days?' } as L3, a: { en: 'With a fixed salary you get the same amount every month, so the wage per hour really worked changes a little. The calculation with 4.33 weeks is the average over the year.' } as L3 },
    { q: { en: 'What can I do if I earn less than the minimum wage?' } as L3, a: { en: 'Write down your hours and ask your employer for the difference in writing. You can report it to customs (Zoll), which checks the minimum wage. Some groups, such as trainees and some interns, are excluded.' } as L3 },
  ],
  sources: [
    ['BMAS: Mindestlohn', 'https://www.bmas.de/DE/Arbeit/Arbeitsrecht/Mindestlohn/mindestlohn.html'],
    ['Destatis: Verdienste, April 2026', 'https://destatis.de/DE/Presse/Pressemitteilungen/2026/12/PD26_425_623.html'],
    ['BMAS: Branchenmindestlöhne', 'https://www.bmas.de/DE/Arbeit/Arbeitsrecht/Mindestlohn/Branchenmindestlohn/branchenmindestlohn.html'],
  ],
  guides: guideIds(GUIDE.wages, 635, 26, 31, 28),
}
const S = {
  table: { en: 'Table 2027: hourly wage, monthly pay and net pay (40 hours a week)' } as L3,
  note: { en: 'Net pay: tax class 1, no children, public health insurance, no church tax. Rounded.' } as L3,
  hour: { en: 'Hourly wage before tax' } as L3,
  month: { en: 'Monthly pay before tax' } as L3,
  net: { en: 'Net pay per month' } as L3,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return calcMetadata((await params).locale, C)
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  loadCalcTexts(locale, C.slug)
  const t = (v: L3) => pick3(locale, v)
  const eur = (n: number, digits: number) => <span dir="ltr">{new Intl.NumberFormat(toolIntl(locale), { style: 'currency', currency: 'EUR', maximumFractionDigits: digits }).format(n)}</span>
  const rows = [14.6, 15, 16, 17, 18, 19, 20, 22, 25, 30, 35].map((h) => {
    const gross = monthly(h, 40)
    return [eur(h, 2), eur(gross, 0), eur(payroll2027({ gross, cls: 1, children: 0 }).net, 0)]
  })
  return (
    <CalcPage locale={locale} content={C} tables={<CalcTable title={t(S.table)} note={t(S.note)} head={[t(S.hour), t(S.month), t(S.net)]} rows={rows} />}>
      <Calc locale={locale} />
    </CalcPage>
  )
}

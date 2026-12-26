import type { Metadata } from 'next'
import CalcPage, { calcMetadata, CalcTable, loadCalcTexts, type CalcContent } from '@/components/tools/CalcPage'
import type { AppLocale } from '@/i18n/routing'
import { GUIDE, guideIds } from '@/lib/calc/list'
import { sickPay } from '@/lib/calc/sickPay'
import { payroll2027 } from '@/lib/germanPayroll'
import { toolIntl, pick3, type L3 } from '@/lib/toolStrings'
import Calc from './Calc'

export const revalidate = 86400
type Props = { params: Promise<{ locale: AppLocale }> }

const C: CalcContent = {
  slug: 'krankengeld-rechner',
  tool: 'sickPay',
  kind: 'FinanceApplication',
  metaTitle: { en: 'Sick Pay Calculator Germany 2027 (Krankengeld-Rechner)' } as L3,
  metaText: { en: 'How much is Krankengeld after 6 weeks of illness? Enter pay before tax and net pay: you see the amount per day and month, and how long it is paid.' } as L3,
  eyebrow: { en: 'Sick pay 2027 (Krankengeld)' } as L3,
  title: { en: 'Sick pay calculator 2027 (Krankengeld-Rechner)' } as L3,
  sub: { en: 'What the public health insurer pays when you are ill for more than 6 weeks.' } as L3,
  answer: { en: 'Krankengeld is 70% of your pay before tax, but not more than 90% of your net pay. In 2027 the highest amount is 148.75 euros a day. Contributions of about 12 to 13% are taken off. With 3,000 euros before tax and 2,070 euros net, about 1,615 euros a month are paid out. It starts after 6 weeks and lasts up to 78 weeks in 3 years for the same illness.' } as L3,
  sections: [
    {
      h: { en: 'How is Krankengeld calculated?' } as L3,
      p: [{ en: 'The insurer takes your pay of the last full month before the illness and divides it by 30. Holiday and Christmas pay of the last 12 months are added. The lowest of three amounts counts.' } as L3],
      formula: [
        { en: '70% of the daily pay before tax' } as L3,
        { en: '90% of the daily net pay' } as L3,
        { en: 'never more than 100% of your regular daily net pay' } as L3,
      ],
      list: [
        { en: 'Example: 3,000 euros / 30 = 100 euros a day, 70% = 70 euros.' } as L3,
        { en: 'Net 2,070 euros / 30 = 69 euros, 90% = 62.10 euros. This is lower, so it counts.' } as L3,
        { en: 'After 13.3% contributions (no children, 23 or older) 53.84 euros a day are left, or 1,615.20 euros for 30 days.' } as L3,
      ],
    },
    {
      h: { en: 'Who pays when, and for how long?' } as L3,
      list: [
        { en: 'Week 1 to 6: your employer pays your full wage, if you have worked there for more than 4 weeks.' } as L3,
        { en: 'From week 7: your public health insurer pays Krankengeld.' } as L3,
        { en: 'The end: after 78 weeks in 3 years for the same illness. The 6 weeks of wages count, so usually 72 weeks are paid.' } as L3,
        { en: 'In the first 4 weeks of a new job the insurer can pay Krankengeld instead of the employer.' } as L3,
      ],
    },
    {
      h: { en: 'What is new in 2027?' } as L3,
      p: [{ en: 'If your job ends while you are ill, Krankengeld falls to 60% of net pay from the next day, or 67% if you have a child. The insurer then pays the contributions alone. While the job goes on, the 70% and 90% rules stay the same.' } as L3],
    },
  ],
  faq: [
    { q: { en: 'Do I get Krankengeld in a mini-job?' } as L3, a: { en: 'Not from the mini-job, because no health contributions for sick pay are paid for it. But your employer must also pay your wage for up to 6 weeks in a mini-job, once you have worked there for 4 weeks.' } as L3 },
    { q: { en: 'What happens after 78 weeks?' } as L3, a: { en: 'The payment ends (Aussteuerung). Before that, contact the employment agency about unemployment benefit and the pension insurance about rehabilitation or a disability pension. Do this at least 3 months earlier.' } as L3 },
    { q: { en: 'Do I pay tax on Krankengeld?' } as L3, a: { en: 'No, but it raises the tax rate on your other income (Progressionsvorbehalt). If you received more than 410 euros in a year, you must file a tax return, and you may have to pay something back.' } as L3 },
    { q: { en: 'Do I need a new sick note each time?' } as L3, a: { en: 'Yes, without a gap. The next note is due at the latest on the next working day after the last one ends. Saturday does not count here. A gap can cost you the payment.' } as L3 },
    { q: { en: 'Who gets no Krankengeld?' } as L3, a: { en: 'People in free family insurance, students and most self-employed people, unless they have chosen sick pay. Privately insured people only get a daily allowance if they have a contract for it.' } as L3 },
    { q: { en: 'How much do I get when my child is ill?' } as L3, a: { en: 'Child sick pay is normally 90% of the lost net pay. In 2027 each parent has 10 working days per child under 12, single parents 20 days. Both parent and child must be publicly insured.' } as L3 },
  ],
  sources: [
    ['§ 47 SGB V: Höhe des Krankengeldes', 'https://www.gesetze-im-internet.de/sgb_5/__47.html'],
    ['§ 48 SGB V: Dauer des Krankengeldes', 'https://www.gesetze-im-internet.de/sgb_5/__48.html'],
    ['§ 3 EFZG: Entgeltfortzahlung', 'https://www.gesetze-im-internet.de/entgfg/__3.html'],
    ['BGBl. 2026 I Nr. 228: neue Regeln ab 2027', 'https://www.recht.bund.de/bgbl/1/2026/228/VO.html'],
  ],
  guides: guideIds(GUIDE.sickPay, 510, 81, 106, 31),
}
const S = {
  table: { en: 'Table 2027: Krankengeld by pay' } as L3,
  note: { en: 'Tax class 1, no children, public health insurance, no church tax, no extra pay. Rounded.' } as L3,
  gross: { en: 'Pay before tax' } as L3,
  net: { en: 'Net pay' } as L3,
  paid: { en: 'Krankengeld paid out (30 days)' } as L3,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return calcMetadata((await params).locale, C)
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  loadCalcTexts(locale, C.slug)
  const t = (v: L3) => pick3(locale, v)
  const eur = (n: number) => <span dir="ltr">{new Intl.NumberFormat(toolIntl(locale), { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)}</span>
  const rows = [2000, 2500, 3000, 3500, 4000, 5000, 6000].map((gross) => {
    const net = payroll2027({ gross, cls: 1, children: 0 }).net
    return [eur(gross), eur(net), eur(sickPay({ gross, net }).monthNet)]
  })
  return (
    <CalcPage locale={locale} content={C} tables={<CalcTable title={t(S.table)} note={t(S.note)} head={[t(S.gross), t(S.net), t(S.paid)]} rows={rows} />}>
      <Calc locale={locale} />
    </CalcPage>
  )
}

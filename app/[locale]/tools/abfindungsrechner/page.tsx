import type { Metadata } from 'next'
import CalcPage, { calcMetadata, CalcTable, loadCalcTexts, type CalcContent } from '@/components/tools/CalcPage'
import type { AppLocale } from '@/i18n/routing'
import { GUIDE, guideIds } from '@/lib/calc/list'
import { severance } from '@/lib/calc/severance'
import { toolIntl, pick3, type L3 } from '@/lib/toolStrings'
import Calc from './Calc'

export const revalidate = 86400
type Props = { params: Promise<{ locale: AppLocale }> }

const C: CalcContent = {
  slug: 'abfindungsrechner',
  tool: 'severance',
  kind: 'FinanceApplication',
  metaTitle: { en: 'Severance Pay Calculator Germany 2027 (Abfindungsrechner)' } as L3,
  metaText: { en: 'How much severance pay is usual, and what is left after tax? With the formula of 0.5 monthly salaries per year, the one-fifth rule and a table.' } as L3,
  eyebrow: { en: 'Severance pay (Abfindung)' } as L3,
  title: { en: 'Severance pay calculator 2027 (Abfindungsrechner)' } as L3,
  sub: { en: 'The usual amount before tax, and an estimate of what is left with the one-fifth rule.' } as L3,
  answer: { en: 'The usual rule is half a monthly salary before tax for each year in the company. With 3,500 euros a month and 8 years that is 14,000 euros. There is no general right to severance pay in Germany: the amount is often negotiated and can be lower or much higher.' } as L3,
  sections: [
    {
      h: { en: 'How is severance pay calculated?' } as L3,
      p: [{ en: 'The factor shows how strong your position is. 0.5 is the usual starting point and also stands in the Dismissal Protection Act (§ 1a KSchG). If the dismissal is probably not valid, 1.0 or more is possible.' } as L3],
      formula: [{ en: 'Severance pay = monthly pay before tax x years in the company x factor' } as L3],
      list: [
        { en: 'Example: 3,500 euros x 8 years x 0.5 = 14,000 euros.' } as L3,
        { en: 'Monthly pay includes regular extras. The calculator spreads a 13th salary over the year.' } as L3,
        { en: 'Under § 1a KSchG more than 6 months count as a full year.' } as L3,
      ],
    },
    {
      h: { en: 'How is severance pay taxed?' } as L3,
      p: [
        { en: 'You pay income tax on it, but normally no social insurance contributions. The one-fifth rule (Fünftelregelung) softens the higher tax rate: the tax on one fifth of the amount is calculated and multiplied by five.' } as L3,
        { en: 'Since 2025 employers no longer use this rule in the pay slip. You first pay the higher tax and get the difference back with your tax return for that year.' } as L3,
        { en: 'Example: 14,000 euros of severance pay on top of 42,000 euros of wages, single, no church tax. The tax is about 4,396 euros without the rule and 4,125 euros with it. About 9,875 euros are left.' } as L3,
      ],
    },
    {
      h: { en: 'When do you get severance pay?' } as L3,
      list: [
        { en: 'You agree on it with your employer, for example in a termination agreement (Aufhebungsvertrag) or before the labour court.' } as L3,
        { en: 'Your employer offers it in a dismissal for business reasons and you do not go to court (§ 1a KSchG).' } as L3,
        { en: 'A social plan, a collective agreement or your contract gives you a right to it.' } as L3,
      ],
    },
  ],
  faq: [
    { q: { en: 'How much severance pay do I get after 10 years?' } as L3, a: { en: 'With the usual factor of 0.5 it is 5 monthly salaries. With 3,000 euros a month that makes 15,000 euros before tax, with 4,000 euros 20,000 euros. A strong position can bring more.' } as L3 },
    { q: { en: 'Is severance pay taken off unemployment benefit?' } as L3, a: { en: 'Not if your notice period was kept. If the job ends earlier than the notice period allows, the benefit is paused for a time, at most one year.' } as L3 },
    { q: { en: 'What is the risk of a termination agreement?' } as L3, a: { en: 'If you sign without a serious reason, the employment agency can block unemployment benefit for 12 weeks. Also check the notice period and your residence permit before you sign.' } as L3 },
    { q: { en: 'How quickly do I have to act after a dismissal?' } as L3, a: { en: 'You have three weeks after the written dismissal arrives to go to the labour court. Many settlements with severance pay are made there, so do not miss this date.' } as L3 },
    { q: { en: 'Is there a maximum?' } as L3, a: { en: 'Only when a court sets the amount: normally up to 12 monthly salaries, up to 15 from age 50 with 15 years of service and up to 18 from age 55 with 20 years. A negotiated amount has no limit.' } as L3 },
  ],
  sources: [
    ['§ 1a KSchG: Abfindungsanspruch', 'https://www.gesetze-im-internet.de/kschg/__1a.html'],
    ['§ 10 KSchG: Höhe der Abfindung', 'https://www.gesetze-im-internet.de/kschg/__10.html'],
    ['§ 34 EStG: Fünftelregelung', 'https://www.gesetze-im-internet.de/estg/__34.html'],
    ['§ 158 SGB III: Ruhen bei Entlassungsentschädigung', 'https://www.gesetze-im-internet.de/sgb_3/__158.html'],
  ],
  guides: guideIds(GUIDE.severance, 34, 509, 17, 23),
}
const S = {
  table: { en: 'Table: usual severance pay before tax (factor 0.5)' } as L3,
  pay: { en: 'Monthly pay' } as L3,
  y2: { en: '2 years' } as L3,
  y5: { en: '5 years' } as L3,
  y10: { en: '10 years' } as L3,
  y20: { en: '20 years' } as L3,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return calcMetadata((await params).locale, C)
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  loadCalcTexts(locale, C.slug)
  const t = (v: L3) => pick3(locale, v)
  const eur = (n: number) => <span key={n} dir="ltr" className="whitespace-nowrap">{new Intl.NumberFormat(toolIntl(locale), { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)}</span>
  const rows = [2500, 3000, 3500, 4000, 5000].map((m) => [eur(m), ...[2, 5, 10, 20].map((y) => eur(severance(m, y, 0.5)))])
  return (
    <CalcPage locale={locale} content={C} tables={<CalcTable title={t(S.table)} head={[t(S.pay), t(S.y2), t(S.y5), t(S.y10), t(S.y20)]} rows={rows} />}>
      <Calc locale={locale} />
    </CalcPage>
  )
}

import type { Metadata } from 'next'
import CalcPage, { calcMetadata, CalcTable, loadCalcTexts, type CalcContent } from '@/components/tools/CalcPage'
import type { AppLocale } from '@/i18n/routing'
import { GUIDE, guideIds } from '@/lib/calc/list'
import { pick3, type L3 } from '@/lib/toolStrings'
import Calc from './Calc'

export const revalidate = 86400
type Props = { params: Promise<{ locale: AppLocale }> }

const C: CalcContent = {
  slug: 'mwst-rechner',
  tool: 'vat',
  kind: 'FinanceApplication',
  metaTitle: { en: 'German VAT Calculator 2027: 19% and 7% (MwSt-Rechner)' } as L3,
  metaText: { en: 'Add 19% or 7% VAT to a price or take it out. With formula, examples and a table of what is taxed at 19%, 7% or 0% in Germany in 2027.' } as L3,
  eyebrow: { en: 'VAT 2027 (Mehrwertsteuer)' } as L3,
  title: { en: 'German VAT calculator: net and gross (MwSt-Rechner)' } as L3,
  sub: { en: 'Add 19% or 7% VAT to a price, or take it out again.' } as L3,
  answer: { en: 'Germany has a normal VAT rate of 19% and a reduced rate of 7%, for example for food, books and restaurant meals. To add 19% VAT, multiply the net price by 1.19. To take it out, divide the gross price by 1.19. In 100 euros with 19% VAT there are 15.97 euros of VAT, not 19 euros.' } as L3,
  sections: [
    {
      h: { en: 'How do you add VAT or take it out?' } as L3,
      p: [{ en: 'Net is the price without VAT, gross is the price with VAT. Shops in Germany must show the gross price.' } as L3],
      formula: [
        { en: 'Gross = net x 1.19 (with 7%: x 1.07)' } as L3,
        { en: 'Net = gross / 1.19 (with 7%: / 1.07)' } as L3,
        { en: 'VAT = gross - net' } as L3,
      ],
      list: [
        { en: 'Add 19%: 250 euros net x 1.19 = 297.50 euros. The VAT is 47.50 euros.' } as L3,
        { en: 'Take out 19%: 100 euros / 1.19 = 84.03 euros net. The VAT is 15.97 euros.' } as L3,
        { en: 'Take out 7%: 100 euros / 1.07 = 93.46 euros net. The VAT is 6.54 euros.' } as L3,
      ],
    },
    {
      h: { en: 'Will VAT go up in 2027?' } as L3,
      p: [{ en: 'No increase had been decided by 26 December 2026, so the rates are 19% and 7%. The government did not rule out a later rise. A change needs a new law, and we update this page if one is passed. Meals in restaurants are taxed at 7%, drinks at 19%.' } as L3],
    },
    {
      h: { en: 'What is the difference between Mehrwertsteuer and Umsatzsteuer?' } as L3,
      p: [{ en: 'In everyday life both words mean the same tax. The law and the tax office say Umsatzsteuer (USt), shoppers and receipts often say Mehrwertsteuer (MwSt).' } as L3],
    },
  ],
  faq: [
    { q: { en: 'Can visitors get VAT back?' } as L3, a: { en: 'Yes, if you live outside the EU. The receipt must be over 50 euros, you take the goods out of the EU in your luggage within three months and customs stamps the paper. The shop pays the money back. If you live in Germany, you cannot use this.' } as L3 },
    { q: { en: 'I am starting a business. Do I have to charge VAT?' } as L3, a: { en: 'Not as a small business (Kleinunternehmer): up to 25,000 euros of turnover in the last year and 100,000 euros in the current year. Then you write invoices without VAT, but you also cannot get back the VAT you pay.' } as L3 },
    { q: { en: 'Why is 19% of the gross price wrong?' } as L3, a: { en: 'Because the 19% are calculated on the net price. The gross price is already 119%. So divide by 1.19, or take 19/119 of the gross price.' } as L3 },
    { q: { en: 'What has 0% VAT?' } as L3, a: { en: 'Solar panels for homes have a rate of 0%. Other things are free of VAT, for example rent for a home and treatment by a doctor.' } as L3 },
    { q: { en: 'Which VAT rates do other countries have?' } as L3, a: { en: 'Austria and France have 20%, the Netherlands 21% and Switzerland 8.1% as the normal rate. Choose “Another rate” in the calculator.' } as L3 },
  ],
  sources: [
    ['§ 12 UStG: Steuersätze', 'https://www.gesetze-im-internet.de/ustg_1980/__12.html'],
    ['Anlage 2 zum UStG: Liste mit 7 Prozent', 'https://www.gesetze-im-internet.de/ustg_1980/anlage_2.html'],
    ['§ 19 UStG: Kleinunternehmer', 'https://www.gesetze-im-internet.de/ustg_1980/__19.html'],
    ['Zoll: Tax-free einkaufen', 'https://www.zoll.de/DE/Privatpersonen/Reisen/Reisen-nach-Deutschland-aus-einem-nicht-eu-Staat/Zoll-und-Steuern/Tax-free-einkaufen/tax-free-einkaufen_node.html'],
  ],
  guides: guideIds(GUIDE.vat, 23, 42),
}
const S = {
  table: { en: 'Table: 7% or 19% VAT?' } as L3,
  item: { en: 'Goods or service' } as L3,
  rate: { en: 'VAT' } as L3,
  free: { en: 'free of VAT' } as L3,
}
const ITEMS: [L3, number | null][] = [
  [{ en: 'Basic food: bread, vegetables, meat, milk' } as L3, 7],
  [{ en: 'Coffee beans and tea' } as L3, 7],
  [{ en: 'Bottled water, juice, soft drinks, alcohol' } as L3, 19],
  [{ en: 'Plant milk, such as oat drink' } as L3, 19],
  [{ en: 'Restaurant meal or takeaway' } as L3, 7],
  [{ en: 'Drinks in a restaurant' } as L3, 19],
  [{ en: 'Books and newspapers, also as e-books' } as L3, 7],
  [{ en: 'Period products' } as L3, 7],
  [{ en: 'Medicine' } as L3, 19],
  [{ en: 'Train tickets' } as L3, 7],
  [{ en: 'Buses and taxis up to 50 km' } as L3, 7],
  [{ en: 'A night in a hotel' } as L3, 7],
  [{ en: 'Clothes, phones, furniture' } as L3, 19],
  [{ en: 'Hairdresser and repairs' } as L3, 19],
  [{ en: 'Solar panels for a home' } as L3, 0],
  [{ en: 'Rent for a home, doctor’s treatment' } as L3, null],
]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return calcMetadata((await params).locale, C)
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  loadCalcTexts(locale, C.slug)
  const t = (v: L3) => pick3(locale, v)
  return (
    <CalcPage locale={locale} content={C} tables={<CalcTable title={t(S.table)} head={[t(S.item), t(S.rate)]} rows={ITEMS.map(([name, rate]) => [t(name), rate === null ? t(S.free) : <span key="r" dir="ltr">{rate}%</span>])} />}>
      <Calc locale={locale} />
    </CalcPage>
  )
}

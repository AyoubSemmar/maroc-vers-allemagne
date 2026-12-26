import type { Metadata } from 'next'
import CalcPage, { calcMetadata, CalcTable, loadCalcTexts, type CalcContent } from '@/components/tools/CalcPage'
import type { AppLocale } from '@/i18n/routing'
import { trip } from '@/lib/calc/money'
import { fill, toolIntl, pick3, type L3 } from '@/lib/toolStrings'
import Calc from './Calc'

export const revalidate = 86400
type Props = { params: Promise<{ locale: AppLocale }> }

/** Example price per litre, also used in the texts. Real prices change every day. */
const PRICE = 2
const C: CalcContent = {
  slug: 'spritrechner',
  tool: 'fuelCost',
  kind: 'TravelApplication',
  metaTitle: { en: 'Fuel Cost Calculator Germany per km & Trip (Spritrechner)' } as L3,
  metaText: { en: 'What does the petrol or diesel for your trip cost? Enter distance, consumption and price, and share the cost. With a table from 100 to 800 km.' } as L3,
  eyebrow: { en: 'Fuel costs (Spritkosten)' } as L3,
  title: { en: 'Fuel cost calculator for petrol and diesel (Spritrechner)' } as L3,
  sub: { en: 'Enter distance, consumption and today’s price. You see the cost per trip, per km and per person.' } as L3,
  answer: { en: 'Fuel cost = distance / 100 x consumption x price per litre. For 200 km with 7 litres per 100 km and 2 euros per litre you pay 28 euros, which is 14 cents per km. With two people that is 14 euros each.' } as L3,
  sections: [
    {
      h: { en: 'How do you calculate fuel costs?' } as L3,
      p: [{ en: 'You need three numbers: the distance, the consumption of your car and the price at the pump. In Germany consumption is given in litres per 100 km.' } as L3],
      formula: [
        { en: 'Litres = distance in km / 100 x consumption' } as L3,
        { en: 'Fuel cost = litres x price per litre' } as L3,
        { en: 'Consumption = litres filled up / km driven x 100' } as L3,
      ],
      list: [
        { en: 'Example: 42 litres for 600 km = 42 / 600 x 100 = 7 litres per 100 km.' } as L3,
        { en: 'All petrol cars in Germany used 7.8 litres per 100 km on average in 2024, diesel cars 7.3 litres.' } as L3,
      ],
    },
    {
      h: { en: 'What changes for fuel prices in January 2027?' } as L3,
      list: [
        { en: 'The temporary tax cut on fuel applied until 31 December 2026. It was worth about 17 cents per litre, so prices are likely to be higher in 2027.' } as L3,
        { en: 'From 6 January 2027 there is a price cap for Super E5, Super E10 and diesel. A new value applies from 12:00 on working days.' } as L3,
        { en: 'The rule that stations may raise prices only once a day at 12:00 applied until 31 December 2026.' } as L3,
      ],
    },
    {
      h: { en: 'What does a car really cost per km?' } as L3,
      p: [{ en: 'Fuel is only one part. Insurance, tax, repairs and the loss of value often cost more than the fuel. For your way to work you can claim 38 cents per km of one-way distance in your tax return.' } as L3],
    },
  ],
  faq: [
    { q: { en: 'How much does fuel for 100 km cost?' } as L3, a: { en: 'With 7 litres per 100 km and 2 euros per litre it is 14 euros. With 5 litres it is 10 euros, with 9 litres 18 euros.' } as L3 },
    { q: { en: 'Where do I find today’s fuel price?' } as L3, a: { en: 'Stations in Germany must report every price change to a public office. Price apps and websites use this data, so you can compare stations near you.' } as L3 },
    { q: { en: 'How do we share the cost of a trip fairly?' } as L3, a: { en: 'Many groups share only the fuel by the number of people, including the driver. You must not make a profit from it, or you may need a licence for carrying passengers.' } as L3 },
    { q: { en: 'What is the difference between E5 and E10?' } as L3, a: { en: 'E10 has up to 10% ethanol and is usually a few cents cheaper. Most petrol cars can use it. Check the inside of the fuel cap or the manual, above all with older cars.' } as L3 },
    { q: { en: 'How do I get back my travel costs to work?' } as L3, a: { en: 'With the commuter allowance in your tax return: 38 cents for each full km of one-way distance and each working day at the workplace, no matter which car you drive.' } as L3 },
  ],
  sources: [
    ['ADAC: Spritpreisdeckel', 'https://www.adac.de/verkehr/tanken-kraftstoff-antrieb/benzin-und-diesel/spritpreisdeckel/'],
    ['Bundesregierung: Spritpreisdeckel beschlossen', 'https://www.bundesregierung.de/breg-de/schwerpunkte/wirksam-regieren/spritpreisdeckel-beschlossen-2463468'],
    ['Destatis: Kraftstoffverbrauch', 'https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Umwelt/UGR/verkehr-tourismus/Tabellen/fahrleistungen-kraftstoffverbrauch.html'],
    ['§ 9 EStG: Entfernungspauschale', 'https://www.gesetze-im-internet.de/estg/__9.html'],
  ],
  guides: [673, 664, 23],
}
const S = {
  table: { en: 'Table: fuel cost by distance' } as L3,
  note: { en: 'Example with 2 euros per litre.' } as L3,
  km: { en: 'Distance' } as L3,
  use: { en: '{n} l per 100 km' } as L3,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return calcMetadata((await params).locale, C)
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  loadCalcTexts(locale, C.slug)
  const t = (v: L3) => pick3(locale, v)
  const eur = (n: number) => <span key={n} dir="ltr" className="whitespace-nowrap">{new Intl.NumberFormat(toolIntl(locale), { style: 'currency', currency: 'EUR' }).format(n)}</span>
  const USE = [5, 6, 7, 8]
  const rows = [100, 200, 300, 400, 500, 600, 800].map((km) => [<span key="k" dir="ltr" className="whitespace-nowrap">{km} km</span>, ...USE.map((per100) => eur(trip({ km, per100, price: PRICE }).cost))])
  return (
    <CalcPage locale={locale} content={C} tables={<CalcTable title={t(S.table)} note={t(S.note)} head={[t(S.km), ...USE.map((n) => fill(t(S.use), { n }))]} rows={rows} />}>
      <Calc locale={locale} price={PRICE} />
    </CalcPage>
  )
}

import type { Metadata } from 'next'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { metalPrices } from '@/lib/goldPrice'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolHero from '@/components/tools/ToolHero'
import ToolTexts from '@/components/tools/ToolTexts'
import GoldPrice from './GoldPrice'

// The page itself is rebuilt twice an hour; the browser then loads the newest price.
export const revalidate = 1800

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Gold Price Germany Today: 24, 22, 21, 18 Carat per Gram in € | GoGermany', d: 'Gold price in Germany today in euros: per gram for 24, 22, 21 and 18 carat, Turkish çeyrek and full coins, silver, and a calculator for your own gold.' },
}
const S = {
  eyebrow: { en: 'Gold price' } as L3,
  title: { en: 'Gold Price in Germany Today' } as L3,
  sub: { en: 'The price of one gram of gold in euros for 24, 22, 21 and 18 carat, Turkish gold coins and silver, updated all day.' } as L3,
}
const SEO = {
  heading: { en: 'Buying and selling gold in Germany: what you should know' } as L3,
  paragraphs: [
    { en: 'Gold bars and most gold coins are free of VAT in Germany. The Turkish coins from 25 to 500 kuruş are on the EU list of tax-free gold coins for 2027. Jewellery is not investment gold: when you buy it new, the price includes 19 percent VAT and the work of the goldsmith.' } as L3,
    { en: 'If you sell your own gold within one year after buying it, a profit can be taxable. All private sales of a year stay free if the total profit is below 1,000 euros. From 1,000 euros the whole profit counts. After one year the profit is tax-free.' } as L3,
    { en: 'If you pay cash for gold, the dealer must check your ID from 2,000 euros. When you sell, dealers also ask for your ID. Compare at least two shops and ask for the price per gram and the purity they use. The stamp 916 means 22 carat, 875 means 21 carat, 750 means 18 carat and 585 means 14 carat.' } as L3,
    { en: 'If you travel into or out of the EU with 10,000 euros or more in cash, you must declare it at customs. Coins with at least 90 percent gold and bars with at least 99.5 percent gold count as cash. Other goods worth more than your travel allowance must also be declared.' } as L3,
    { en: 'This page is for information only and is not financial advice. Price source: gold-api.com. We can’t guarantee that the price is free of errors.' } as L3,
  ],
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/gold-price-germany', title: m.t, description: m.d, indexLocales: toolLocales('gold-price-germany') })
}

export default async function GoldPricePage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'gold-price-germany')
  if (book) addToolTexts(locale, book)
  const t = (v: L3) => pick3(locale, v)
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
        <div className="max-w-2xl mx-auto px-4 py-8">
          <ToolTexts locale={locale} tool="gold-price-germany"><GoldPrice locale={locale} start={await metalPrices()} /></ToolTexts>
        </div>
      </div>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="goldPrice" />
    </>
  )
}

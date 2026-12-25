import type { Metadata } from 'next'
import type { AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales } from '@/lib/toolTexts'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolTexts from '@/components/tools/ToolTexts'
import GermanLetters from './GermanLetters'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'German Letter Templates: Cancellation, Landlord, Widerspruch | GoGermany', d: 'Six German letters to fill in and print: cancel a contract or flat, landlord confirmation, damage, residence permit, objection. Free PDF.' },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/german-letters', title: m.t, description: m.d, indexLocales: toolLocales('german-letters') })
}

const SEO = {
  heading: {
    en: 'Why letters still matter in Germany',
  } as L3,
  paragraphs: [
    {
      en: 'Many things in Germany are still decided on paper. A notice for your flat without a handwritten signature is not valid, and an objection that arrives one day late does not count. These six letters cover the situations newcomers meet most often in the first two years.',
    } as L3,
    {
      en: 'Always keep a copy with the date. For important letters use registered post (Einschreiben) at the post office. If an office or your landlord does not answer, write again and name the date of your first letter.',
    } as L3,
  ],
}

export default async function GermanLettersPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="german-letters"><GermanLetters locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="germanLetters" />
    </>
  )
}

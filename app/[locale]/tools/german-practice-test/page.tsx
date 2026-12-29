import type { Metadata } from 'next'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolHero from '@/components/tools/ToolHero'
import { EXAMS } from './exams'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Free German Practice Tests A1, B1, B2, DTZ with Answers | GoGermany', d: 'Full German practice tests for A1, B1, B2 and the DTZ with answers, reasons, listening and model letters. Free, online or as PDF, no sign-up.' },
}
const S = {
  eyebrow: { en: 'German exams' } as L3,
  title: { en: 'German Practice Tests with Answers' } as L3,
  sub: { en: 'Full tests in the format of the A1 and A2 (Goethe, telc), telc B1, telc B2 and DTZ exams. Free, without an account.' } as L3,
}
const SEO = {
  heading: { en: 'How to use a practice test' } as L3,
  paragraphs: [
    { en: 'Do the first test with a clock and without a dictionary. Check your answers only when a part is finished. We show the right answer and the reason, so you learn from every mistake.' } as L3,
    { en: 'Then work two or three weeks on your weakest part and do a second test, for example the free official one. If you reach about 70 percent in a practice test, you have a good chance in the real exam, where you normally need 60 percent.' } as L3,
    { en: 'The computer voice of your phone or laptop reads the listening tasks. In the real exam you hear people with different accents, so also listen to German radio or podcasts every day.' } as L3,
  ],
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/german-practice-test', title: m.t, description: m.d, indexLocales: toolLocales('german-practice-test') })
}

export default async function PracticeTestsPage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'german-practice-test')
  if (book) addToolTexts(locale, book)
  const t = (v: L3) => pick3(locale, v)
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
        <ul className="max-w-2xl mx-auto px-4 py-8 grid gap-4">
          {Object.entries(EXAMS).map(([k, x]) => <li key={k}><Link href={`/tools/german-practice-test/${k}`} className="block rounded-2xl border border-gray-200 hover:border-green-500 bg-white p-5"><h2 className="text-lg font-bold text-green-700">{t(x.title)}</h2><p className="text-sm text-gray-700 mt-1">{t(x.sub)}</p></Link></li>)}
        </ul>
      </div>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="practiceTest" />
    </>
  )
}

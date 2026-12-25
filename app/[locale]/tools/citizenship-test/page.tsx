import type { Metadata } from 'next'
import type { AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales } from '@/lib/toolTexts'
import { STATES } from '@/lib/citizenship/test'
import { helpLocale } from '@/lib/citizenship/translations'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolTexts from '@/components/tools/ToolTexts'
import CitizenshipTest from './CitizenshipTest'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'German Citizenship Test 2027: Free Practice in English | GoGermany', d: 'Practise the Einbürgerungstest for free: all 460 official questions with answers and translation, exam with 33 questions and timer, for every federal state.' },
}

const SEO = {
  heading: { en: 'What you need to know about the citizenship test' } as L3,
  paragraphs: [
    { en: 'The test has 33 questions with four possible answers each. 30 questions are about democracy, history and life in Germany, and 3 are about the state where you live. You have 60 minutes and need 17 right answers. The test costs 25 euros.' } as L3,
    { en: 'All questions come from a public list with 300 general questions and 10 questions for each of the 16 federal states. You only need to learn 310 of the 460 questions: the 300 general ones and the 10 for your state.' } as L3,
    { en: 'You take the test at a test centre near you, often a community college (Volkshochschule). Ask your citizenship office which centres offer it. If you passed the test “Leben in Deutschland” in an integration course with at least 17 right answers, you do not need a second test. You also do not need it if you have a German school-leaving certificate.' } as L3,
    { en: 'If you do not pass, you can take the test again. You pay the fee each time.' } as L3,
  ],
  states: { en: 'Questions for each federal state' } as L3,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const locales = toolLocales('citizenship-test')
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/citizenship-test', title: m.t, description: m.d, indexLocales: locales })
}

export default async function CitizenshipTestPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="citizenship-test"><CitizenshipTest locale={locale} helpLocale={helpLocale(locale)} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <nav className="max-w-2xl mx-auto px-4 pb-10" aria-label={pick3(locale, SEO.states)}>
        <h2 className="text-lg font-bold" style={{ color: 'var(--ink)' }}>{pick3(locale, SEO.states)}</h2>
        <ul className="flex flex-wrap gap-2 mt-3" lang="de">
          {Object.entries(STATES).map(([slug, name]) => (
            <li key={slug}><Link href={`/tools/citizenship-test/${slug}`} className="block rounded-lg border border-gray-200 bg-white hover:border-green-500 text-sm text-gray-800 px-3 py-1.5">{name}</Link></li>
          ))}
        </ul>
      </nav>
      <RelatedTools locale={locale} current="citizenshipTest" />
    </>
  )
}

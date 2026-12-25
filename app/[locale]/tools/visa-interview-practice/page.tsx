import type { Metadata } from 'next'
import type { AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales } from '@/lib/toolTexts'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolTexts from '@/components/tools/ToolTexts'
import InterviewPractice from './InterviewPractice'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'German Visa Interview Questions: Practice for Free | GoGermany', d: 'Typical German embassy interview questions for student, Ausbildung and work visas, in German and your language, with tips and a timer.' },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/visa-interview-practice', title: m.t, description: m.d, indexLocales: toolLocales('visa-interview-practice') })
}

const SEO = {
  heading: {
    en: 'What happens at the German embassy interview',
  } as L3,
  paragraphs: [
    {
      en: 'For most national visas you hand in your papers in person, and the officer asks some questions at the counter. The talk is short, often only a few minutes. It is not an exam. The officer checks whether you know your own plan and whether your answers match your documents.',
    } as L3,
    {
      en: 'For an Ausbildung visa expect questions in German, because you need the language for the training. For studies in English the talk can be in English. If you are nervous, say so and speak slowly. A short honest answer is better than a long learned one.',
    } as L3,
  ],
}

export default async function VisaInterviewPracticePage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="visa-interview-practice"><InterviewPractice locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="visaInterview" />
    </>
  )
}

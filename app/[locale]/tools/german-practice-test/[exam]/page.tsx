import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import RelatedTools from '@/components/seo/RelatedTools'
import ToolHero from '@/components/tools/ToolHero'
import ToolTexts from '@/components/tools/ToolTexts'
import ExamPlayer from '../ExamPlayer'
import { EXAMS } from '../exams'

export const revalidate = 604800

type Props = { params: Promise<{ locale: AppLocale; exam: string }> }

const S = {
  own: { en: 'We wrote this test ourselves. It has the same number and kind of tasks as the real exam, but it is not an official test. More about the real exam:' } as L3,
  official: { en: 'Official page of the exam' } as L3,
  pass: { en: 'When do you pass?' } as L3,
  guide: { en: 'Read our guide to this exam: format, points, fees and dates' } as L3,
  parts: { en: 'Parts of the test' } as L3,
  more: { en: 'More practice tests' } as L3,
}
const BOOK = 'german-practice-test'
function texts(locale: AppLocale) {
  const book = toolTexts(locale, BOOK)
  if (book) addToolTexts(locale, book)
  return (v: L3) => pick3(locale, v)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, exam } = await params
  const x = EXAMS[exam]
  if (!x) return {}
  const t = texts(locale)
  return buildLocaleMetadata({ locale, path: `/tools/german-practice-test/${exam}`, title: t(x.meta), description: t(x.desc), indexLocales: toolLocales(BOOK) })
}

export default async function PracticeTestPage({ params }: Props) {
  const { locale, exam } = await params
  const x = EXAMS[exam]
  if (!x) notFound()
  const t = texts(locale)
  return (
    <>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <ToolHero eyebrow={x.exam.level} title={t(x.title)} subtitle={t(x.sub)} />
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="print:hidden">
            <p className="text-sm text-gray-700">{t(S.own)} <a href={x.official} target="_blank" rel="noopener" className="text-green-700 underline">{t(S.official)}</a></p>
            <h2 className="text-lg font-bold text-gray-900 mt-6">{t(S.pass)}</h2>
            <p className="text-gray-800 mt-1">{t(x.pass)}</p>
            <p className="mt-3 text-sm"><Link href={`/articles/${x.article}`} className="font-semibold text-green-700 underline">{t(S.guide)}</Link></p>
            <h2 className="text-lg font-bold text-gray-900 mt-6">{t(S.parts)}</h2>
            <ul className="flex flex-wrap gap-2 mt-2 mb-6" lang="de">{x.exam.parts.map((p, i) => <li key={i}><a href={`#${p.skill}-${p.nr}`} className="block rounded-lg border border-gray-200 bg-white hover:border-green-500 text-sm text-gray-800 px-3 py-1.5">{p.title}</a></li>)}</ul>
          </div>
          <ToolTexts locale={locale} tool={BOOK}><ExamPlayer locale={locale} exam={x.exam} /></ToolTexts>
          <h2 className="text-lg font-bold text-gray-900 mt-10 print:hidden">{t(S.more)}</h2>
          <ul className="grid gap-2 mt-3 print:hidden">{Object.entries(EXAMS).filter(([k]) => k !== exam).map(([k, e]) => <li key={k}><Link href={`/tools/german-practice-test/${k}`} className="font-semibold text-green-700 underline">{t(e.title)}</Link></li>)}</ul>
        </div>
      </div>
      <RelatedTools locale={locale} current="practiceTest" />
    </>
  )
}

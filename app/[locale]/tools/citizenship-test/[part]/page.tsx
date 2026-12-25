import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, fill, pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import { STATES, type Question } from '@/lib/citizenship/test'
import { QUESTIONS, questionTexts } from '@/lib/citizenship/translations'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import ToolByline from '@/components/seo/ToolByline'
import ToolHero from '@/components/tools/ToolHero'
import AdSlot from '@/components/ads/AdSlot'

// /tools/citizenship-test/questions: the 300 general questions with their answers.
// /tools/citizenship-test/berlin: the ten questions of one state.
type Props = { params: Promise<{ locale: AppLocale; part: string }> }

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return toolLocales('citizenship-test').includes(params.locale as AppLocale) ? ['questions', ...Object.keys(STATES)].map((part) => ({ part })) : []
}

const S = {
  tool: { en: 'German citizenship test' } as L3,
  listTitle: { en: 'All 300 questions of the German citizenship test with answers' } as L3,
  listMeta: { en: 'Citizenship Test Germany: All 300 Questions and Answers 2027 | GoGermany' } as L3,
  listDesc: { en: 'All 300 general questions of the Einbürgerungstest with the right answer, in German and with translation. Plus the 10 questions for your federal state.' } as L3,
  listSub: { en: 'The official German question, the right answer and a translation. Read a few every day, then test yourself in the practice exam.' } as L3,
  stateTitle: { en: 'Citizenship test: the 10 questions for {state}' } as L3,
  stateMeta: { en: 'Citizenship Test {state}: 10 Questions with Answers 2027 | GoGermany' } as L3,
  stateDesc: { en: 'The 10 official questions about {state} in the German citizenship test, with the right answers and a translation. 3 of them are in your test.' } as L3,
  stateSub: { en: 'If you live in {state}, 3 of these 10 questions are in your test. The right answer is marked in green.' } as L3,
  practise: { en: 'Start a practice exam for free' } as L3,
  practiseState: { en: 'Practice exam with questions for {state}' } as L3,
  range: { en: 'Questions {from} to {to}' } as L3,
  answer: { en: 'Right answer' } as L3,
  photo: { en: 'The real test shows a photo with this question. You can answer it without the photo.' } as L3,
  pictureAlt: { en: 'Picture for this question, from the official catalogue' } as L3,
  otherStates: { en: 'Questions for each federal state' } as L3,
  all: { en: 'All 300 questions with answers as a list' } as L3,
  source: { en: 'Questions and answer options: official catalogue of the Federal Office for Migration and Refugees (BAMF), version of 7 May 2025. The catalogue does not mark the right answers; the solutions and translations are ours. This is a free practice tool, not an official service.' } as L3,
}

/** Server components read the translations directly. */
function texts(locale: AppLocale) {
  const book = toolTexts(locale, 'citizenship-test')
  if (book) addToolTexts(locale, book)
  return (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, part } = await params
  const t = texts(locale), state = STATES[part] ?? ''
  const list = part === 'questions'
  return buildLocaleMetadata({
    locale,
    path: `/tools/citizenship-test/${part}`,
    title: t(list ? S.listMeta : S.stateMeta, { state }),
    description: t(list ? S.listDesc : S.stateDesc, { state }),
    indexLocales: toolLocales('citizenship-test'),
  })
}

export default async function CitizenshipQuestionsPage({ params }: Props) {
  const { locale, part } = await params
  const list = part === 'questions', state = STATES[part]
  if (!list && !state) notFound()
  const t = texts(locale), tr = questionTexts(locale), dir = dirFor(locale)
  const questions = QUESTIONS.filter((q) => (list ? !q.s : q.s === part))
  const blocks = list ? Array.from({ length: 10 }, (_, i) => questions.slice(i * 30, i * 30 + 30)) : [questions]
  const title = list ? t(S.listTitle) : t(S.stateTitle, { state })

  const card = (q: Question, n: number) => (
    <li key={q.id} id={`q${n}`} className="rounded-2xl border border-gray-200 bg-white p-5 scroll-mt-20">
      <h3 className="font-bold text-gray-900 leading-snug"><span className="text-gray-500">{n}. </span><span lang="de" dir="ltr">{q.q}</span></h3>
      {tr[q.id] && <p className="text-sm text-gray-600 mt-1" dir="auto">{tr[q.id][0]}</p>}
      {q.img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/citizenship-test/${q.id}.webp`} width={q.img[0]} height={q.img[1]} loading="lazy" alt={t(S.pictureAlt)} className="mt-3 rounded-lg border border-gray-200 bg-white max-w-full h-auto" />
      )}
      {q.photo && <p className="mt-2 text-xs text-gray-500">{t(S.photo)}</p>}
      {list ? (
        <p className="mt-3 text-sm text-emerald-700 dark:text-emerald-300">
          <span className="font-semibold">{t(S.answer)}: <span lang="de" dir="ltr">{q.a[q.c]}</span></span>
          {tr[q.id]?.[q.c + 1] && tr[q.id][q.c + 1] !== q.a[q.c] && <span className="block text-gray-600 mt-0.5">{tr[q.id][q.c + 1]}</span>}
        </p>
      ) : (
        <ul className="mt-3 grid gap-1.5 text-sm">
          {q.a.map((a, i) => (
            <li key={i} className={`rounded-lg border px-3 py-2 ${i === q.c ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200 font-semibold' : 'border-gray-200 text-gray-700'}`}>
              {i === q.c && <><span className="sr-only">{t(S.answer)}: </span><span aria-hidden>✓ </span></>}
              <span lang="de" dir="ltr">{a}</span>
              {tr[q.id]?.[i + 1] && tr[q.id][i + 1] !== a && <span className="font-normal text-gray-500"> ({tr[q.id][i + 1]})</span>}
            </li>
          ))}
        </ul>
      )}
    </li>
  )
  const start = (
    <Link href={`/tools/citizenship-test${state ? `#${part}` : ''}`} className="inline-block rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-5 py-3">
      {state ? t(S.practiseState, { state }) : t(S.practise)}
    </Link>
  )

  return (
    <div className="min-h-screen bg-[var(--bg)]" dir={dir}>
      <Breadcrumbs items={[
        { name: 'GoGermany', path: `/${locale}` },
        { name: t(S.tool), path: `/${locale}/tools/citizenship-test` },
        { name: title, path: `/${locale}/tools/citizenship-test/${part}` },
      ]} />
      <ToolHero eyebrow={t(S.tool)} title={title} subtitle={t(list ? S.listSub : S.stateSub, { state })} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        {start}
        {list && (
          <nav className="flex flex-wrap gap-2 mt-6" aria-label={t(S.listTitle)} dir="ltr">
            {blocks.map((_, i) => <a key={i} href={`#q${i * 30 + 1}`} className="rounded-lg border border-gray-200 bg-white hover:border-green-500 text-sm text-gray-800 px-3 py-1.5">{i * 30 + 1}–{i * 30 + 30}</a>)}
          </nav>
        )}
        {blocks.map((block, i) => (
          <section key={i} className="mt-8">
            {list && <h2 className="text-lg font-bold text-gray-900 mb-3">{t(S.range, { from: i * 30 + 1, to: i * 30 + block.length })}</h2>}
            <ol className="grid gap-3">{block.map((q, k) => card(q, i * 30 + k + 1))}</ol>
            {i === 0 && <AdSlot placement="mid" />}
          </section>
        ))}
        <div className="mt-8">{start}</div>
        <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.otherStates)}</h2>
        <ul className="flex flex-wrap gap-2 mt-3">
          {!list && <li><Link href="/tools/citizenship-test/questions" className="block rounded-lg border border-green-600 bg-white text-sm font-semibold text-green-700 px-3 py-1.5">{t(S.all)}</Link></li>}
          {Object.entries(STATES).filter(([slug]) => slug !== part).map(([slug, name]) => (
            <li key={slug}><Link href={`/tools/citizenship-test/${slug}`} className="block rounded-lg border border-gray-200 bg-white hover:border-green-500 text-sm text-gray-800 px-3 py-1.5" lang="de">{name}</Link></li>
          ))}
        </ul>
        <p className="text-xs text-gray-500 mt-8 leading-relaxed">{t(S.source)}</p>
        <ToolByline locale={locale} />
      </div>
    </div>
  )
}

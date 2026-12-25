'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import { drawExam, EXAM, STATES, type Question, type Translations } from '@/lib/citizenship/test'
import ToolHero from '@/components/tools/ToolHero'

const S = {
  eyebrow: { en: 'German citizenship' } as L3,
  title: { en: 'German citizenship test: practise all 460 official questions' } as L3,
  sub: { en: 'Free practice for the Einbürgerungstest and the test “Leben in Deutschland”. The questions are in German like in the real test, with a translation for you.' } as L3,
  state: { en: 'Your federal state (Bundesland)' } as L3,
  stateHint: { en: 'Three of the 33 questions are about the state where you live.' } as L3,
  examBtn: { en: 'Start a practice exam' } as L3,
  examSub: { en: '33 questions, 60 minutes, 17 right answers to pass' } as L3,
  learnBtn: { en: 'Learn the questions one by one' } as L3,
  learnSub: { en: 'You see the right answer at once. Your progress is saved on this device.' } as L3,
  mistakesBtn: { en: 'Repeat my mistakes ({n})' } as L3,
  progress: { en: '{right} of {all} questions answered correctly' } as L3,
  reset: { en: 'Delete my progress' } as L3,
  listLink: { en: 'All 300 questions with answers as a list' } as L3,
  stateLink: { en: 'The 10 questions for {state}' } as L3,
  loading: { en: 'Loading the questions …' } as L3,
  failed: { en: 'The questions could not be loaded. Please check your connection and try again.' } as L3,
  counter: { en: 'Question {n} of {all}' } as L3,
  timeLeft: { en: 'Time left' } as L3,
  show: { en: 'Show translation' } as L3,
  hide: { en: 'Hide translation' } as L3,
  right: { en: 'Correct' } as L3,
  wrong: { en: 'Wrong. The right answer is marked in green.' } as L3,
  back: { en: 'Back' } as L3,
  next: { en: 'Next' } as L3,
  finish: { en: 'Finish the exam' } as L3,
  open: { en: '{n} questions have no answer yet.' } as L3,
  leave: { en: 'Back to the start' } as L3,
  photo: { en: 'The real test shows a photo with this question. You can answer it without the photo.' } as L3,
  pictureAlt: { en: 'Picture for this question, from the official catalogue' } as L3,
  passed: { en: 'Passed' } as L3,
  failedExam: { en: 'Not passed yet' } as L3,
  score: { en: '{n} of 33 answers are right. You need 17.' } as L3,
  course: { en: 'For the test “Leben in Deutschland” at the end of an integration course, 15 right answers are enough.' } as L3,
  review: { en: 'Your mistakes in this exam' } as L3,
  yours: { en: 'Your answer' } as L3,
  none: { en: 'no answer' } as L3,
  again: { en: 'New practice exam' } as L3,
  allDone: { en: 'Well done. There is nothing left to repeat here.' } as L3,
  ctaDates: { en: 'When can I become German? →' } as L3,
  ctaB1: { en: 'Learn German to B1, free →' } as L3,
  disclaimer: { en: 'Questions and answer options: official catalogue of the Federal Office for Migration and Refugees (BAMF), version of 7 May 2025. The catalogue does not mark the right answers; the solutions and translations are ours. This is a free practice tool, not an official service.' } as L3,
}

type View = 'start' | 'learn' | 'exam' | 'result'
type Progress = Record<string, 0 | 1>
const KEY = 'citizenship-test'

function load(): { state?: string; done?: Progress } {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') } catch { return {} }
}
function save(data: { state: string; done: Progress }) {
  try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* private window: practise without saving */ }
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function CitizenshipTest({ locale, helpLocale }: { locale: AppLocale; helpLocale: string | null }) {
  const t = (v: L3) => pick3(locale, v)
  const dir = dirFor(locale)
  const [view, setView] = useState<View>('start')
  const [state, setState] = useState('nordrhein-westfalen')
  const [done, setDone] = useState<Progress>({})
  const [all, setAll] = useState<Question[] | null>(null)
  const [texts, setTexts] = useState<Translations>({})
  const [status, setStatus] = useState<'' | 'loading' | 'failed'>('')
  const [list, setList] = useState<Question[]>([])
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [help, setHelp] = useState(true)
  const [left, setLeft] = useState(EXAM.minutes * 60)
  const end = useRef(0)
  const top = useRef<HTMLDivElement>(null)

  // The saved state of this device; a state page links here with #berlin.
  useEffect(() => {
    const saved = load(), hash = window.location.hash.slice(1)
    const id = window.setTimeout(() => {
      if (STATES[hash]) setState(hash)
      else if (saved.state && STATES[saved.state]) setState(saved.state)
      if (saved.done) setDone(saved.done)
    }, 0)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (view !== 'exam') return
    const id = window.setInterval(() => {
      const s = Math.max(0, Math.round((end.current - Date.now()) / 1000))
      setLeft(s)
      if (s === 0) setView('result')
    }, 1000)
    return () => window.clearInterval(id)
  }, [view])

  const questions = useCallback(async () => {
    if (all) return all
    setStatus('loading')
    try {
      const [q, tr] = await Promise.all([
        import('@/lib/citizenship/questions.json'),
        helpLocale ? import(`@/lib/citizenship/t-${helpLocale}.json`) : null,
      ])
      const list = q.default as unknown as Question[]
      setAll(list)
      if (tr) setTexts(tr.default as Translations)
      setStatus('')
      return list
    } catch {
      setStatus('failed')
      return null
    }
  }, [all, helpLocale])

  const scroll = () => top.current?.scrollIntoView({ block: 'start' })
  const open = (next: View, qs: Question[]) => { setList(qs); setAt(0); setAnswers({}); setView(next); scroll() }

  async function exam() {
    const q = await questions()
    if (!q) return
    end.current = Date.now() + EXAM.minutes * 60_000
    setLeft(EXAM.minutes * 60)
    open('exam', drawExam(q, state))
  }
  // Questions already answered correctly come last, so learning goes on where it stopped.
  async function learn(onlyMistakes: boolean) {
    const q = await questions()
    if (!q) return
    const mine = q.filter((x) => !x.s || x.s === state)
    open('learn', onlyMistakes ? mine.filter((x) => done[x.id] === 0) : [...mine.filter((x) => done[x.id] !== 1), ...mine.filter((x) => done[x.id] === 1)])
  }
  function remember(results: Progress) {
    const next = { ...done, ...results }
    setDone(next)
    save({ state, done: next })
  }
  function choose(q: Question, i: number) {
    if (view === 'learn') {
      if (answers[q.id] !== undefined) return
      remember({ [q.id]: i === q.c ? 1 : 0 })
    }
    setAnswers({ ...answers, [q.id]: i })
  }
  function finish() {
    remember(Object.fromEntries(list.filter((q) => answers[q.id] !== undefined).map((q) => [q.id, answers[q.id] === q.c ? 1 : 0])))
    setView('result')
    scroll()
  }

  const total = 310
  const right = Object.entries(done).filter(([id, ok]) => ok && (!id.includes('-') || id.startsWith(state + '-'))).length
  const mistakes = Object.entries(done).filter(([id, ok]) => !ok && (!id.includes('-') || id.startsWith(state + '-'))).length
  const q = list[at]
  const chosen = q && answers[q.id]
  const answered = chosen !== undefined
  const unanswered = list.filter((x) => answers[x.id] === undefined).length
  const points = list.filter((x) => answers[x.id] === x.c).length

  const picture = (x: Question) => (
    <>
      {x.img && (
        // A small official drawing whose size is known; next/image would only add work.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/citizenship-test/${x.id}.webp`} width={x.img[0]} height={x.img[1]} alt={t(S.pictureAlt)} className="mt-4 rounded-lg border border-gray-200 bg-white max-w-full h-auto" />
      )}
      {x.photo && <p className="mt-3 text-xs text-gray-500">{t(S.photo)}</p>}
    </>
  )
  const small = (s?: string) => (help && s ? <span className="block text-sm font-normal text-gray-500 mt-0.5" dir="auto" lang={helpLocale ?? undefined}>{s}</span> : null)

  return (
    <div className="min-h-screen bg-[var(--bg)]" dir={dir}>
      <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
      <div ref={top} className="max-w-2xl mx-auto px-4 py-8 scroll-mt-20">
        {view === 'start' && (
          <>
            <label className="block">
              <span className="block text-sm font-bold text-gray-900 mb-1">{t(S.state)}</span>
              <select value={state} onChange={(e) => { setState(e.target.value); save({ state: e.target.value, done }) }}
                className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-base text-gray-900 bg-white focus:outline-none focus:border-green-500">
                {Object.entries(STATES).map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
              </select>
              <span className="block text-xs text-gray-500 mt-1">{t(S.stateHint)}</span>
            </label>
            <div className="grid gap-3 mt-6 sm:grid-cols-2">
              <button type="button" onClick={exam} disabled={status === 'loading'} className="text-start rounded-2xl bg-green-600 hover:bg-green-700 text-white p-5 disabled:opacity-60">
                <span className="block text-lg font-black">{t(S.examBtn)}</span>
                <span className="block text-sm mt-1">{t(S.examSub)}</span>
              </button>
              <button type="button" onClick={() => learn(false)} disabled={status === 'loading'} className="text-start rounded-2xl border-2 border-green-600 bg-white hover:bg-green-50 text-green-800 p-5 disabled:opacity-60">
                <span className="block text-lg font-black">{t(S.learnBtn)}</span>
                <span className="block text-sm mt-1">{t(S.learnSub)}</span>
              </button>
            </div>
            {status && <p role="status" className={`mt-4 text-sm ${status === 'failed' ? 'text-red-700 font-semibold' : 'text-gray-600'}`}>{t(status === 'failed' ? S.failed : S.loading)}</p>}
            {right + mistakes > 0 && (
              <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5">
                <p className="text-sm font-bold text-gray-900">{fill(t(S.progress), { right, all: total })}</p>
                <div className="mt-2 h-2 rounded-full bg-gray-100 overflow-hidden"><div className="h-full bg-green-500" style={{ width: `${Math.min(100, (right / total) * 100)}%` }} /></div>
                <div className="flex gap-3 flex-wrap mt-4">
                  {mistakes > 0 && <button type="button" onClick={() => learn(true)} className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-4 py-2">{fill(t(S.mistakesBtn), { n: mistakes })}</button>}
                  <button type="button" onClick={() => { setDone({}); save({ state, done: {} }) }} className="text-sm text-gray-500 underline px-1 py-2">{t(S.reset)}</button>
                </div>
              </div>
            )}
            <ul className="mt-6 grid gap-2 text-sm font-semibold text-green-700">
              <li><Link href="/tools/citizenship-test/questions" className="hover:underline">{t(S.listLink)}</Link></li>
              <li><Link href={`/tools/citizenship-test/${state}`} className="hover:underline">{fill(t(S.stateLink), { state: STATES[state] })}</Link></li>
            </ul>
          </>
        )}

        {(view === 'learn' || view === 'exam') && !q && (
          <p className="rounded-2xl border-2 border-green-300 bg-white p-6 text-sm font-semibold text-green-800">{t(S.allDone)}</p>
        )}
        {(view === 'learn' || view === 'exam') && q && (
          <section>
            <div className="flex items-center justify-between gap-3 text-sm text-gray-600">
              <span className="font-bold">{fill(t(S.counter), { n: at + 1, all: list.length })}</span>
              {view === 'exam' ? <span className="tabular-nums">{t(S.timeLeft)}: <strong className={left < 300 ? 'text-red-700' : 'text-gray-900'}>{clock(left)}</strong></span>
                : helpLocale && <button type="button" onClick={() => setHelp(!help)} className="text-green-700 font-semibold underline">{t(help ? S.hide : S.show)}</button>}
            </div>
            <div className="mt-3 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
              <h2 className="text-lg font-bold text-gray-900 leading-snug" lang="de" dir="ltr">{q.q}</h2>
              {view === 'learn' && small(texts[q.id]?.[0])}
              {picture(q)}
              <div className="grid gap-2 mt-5">
                {q.a.map((a, i) => {
                  const show = view === 'learn' && answered
                  const look = show && i === q.c ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200 font-semibold'
                    : show && i === chosen ? 'border-red-500 bg-red-50 text-red-700'
                      : chosen === i ? 'border-green-500 bg-green-50 text-green-700 font-semibold' : 'border-gray-200 bg-white text-gray-900 hover:border-green-400'
                  return (
                    <button key={i} type="button" aria-pressed={chosen === i} onClick={() => choose(q, i)} className={`text-start rounded-xl border-2 px-4 py-3 text-base ${look}`}>
                      <span className="block" lang="de" dir="ltr">{show && i === q.c && <span aria-hidden>✓ </span>}{show && i === chosen && i !== q.c && <span aria-hidden>✗ </span>}{a}</span>
                      {view === 'learn' && a !== texts[q.id]?.[i + 1] && small(texts[q.id]?.[i + 1])}
                    </button>
                  )
                })}
              </div>
              {view === 'learn' && <p aria-live="polite" className={`text-sm font-bold ${answered ? 'mt-4' : ''} ${chosen === q.c ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700'}`}>{answered && t(chosen === q.c ? S.right : S.wrong)}</p>}
            </div>
            <div className="flex items-center justify-between gap-3 mt-4">
              <button type="button" disabled={at === 0} onClick={() => { setAt(at - 1); scroll() }} className="rounded-lg border-2 border-gray-200 bg-white text-gray-800 text-sm font-bold px-5 py-2.5 disabled:opacity-40">{t(S.back)}</button>
              {at < list.length - 1
                ? <button type="button" onClick={() => { setAt(at + 1); scroll() }} className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-6 py-2.5">{t(S.next)}</button>
                : view === 'exam' && <button type="button" onClick={finish} className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-6 py-2.5">{t(S.finish)}</button>}
            </div>
            {view === 'exam' && (
              <>
                <div className="flex flex-wrap gap-1.5 mt-5" dir="ltr">
                  {list.map((x, i) => (
                    <button key={x.id} type="button" onClick={() => setAt(i)} aria-label={fill(t(S.counter), { n: i + 1, all: list.length })} aria-current={i === at}
                      className={`w-9 h-9 rounded-lg text-xs font-bold border-2 ${i === at ? 'border-gray-900' : 'border-transparent'} ${answers[x.id] !== undefined ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'}`}>{i + 1}</button>
                  ))}
                </div>
                {unanswered > 0 && at === list.length - 1 && <p className="mt-3 text-sm text-amber-700">{fill(t(S.open), { n: unanswered })}</p>}
              </>
            )}
          </section>
        )}
        {(view === 'learn' || view === 'exam') && <button type="button" onClick={() => { setView('start'); scroll() }} className="mt-6 text-sm text-gray-500 underline">{t(S.leave)}</button>}

        {view === 'result' && (
          <section aria-live="polite">
            <div className={`rounded-2xl border-2 bg-white p-6 ${points >= EXAM.pass ? 'border-green-400' : 'border-amber-400'}`}>
              <h2 className={`text-2xl font-black ${points >= EXAM.pass ? 'text-green-700' : 'text-amber-700'}`}>{t(points >= EXAM.pass ? S.passed : S.failedExam)}</h2>
              <p className="text-base text-gray-800 mt-1">{fill(t(S.score), { n: points })}</p>
              <p className="text-sm text-gray-600 mt-2">{t(S.course)}</p>
              <div className="flex gap-3 flex-wrap mt-4">
                <button type="button" onClick={exam} className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-5 py-2.5">{t(S.again)}</button>
                <button type="button" onClick={() => { setView('start'); scroll() }} className="rounded-lg border-2 border-gray-200 bg-white text-gray-800 text-sm font-bold px-5 py-2.5">{t(S.leave)}</button>
              </div>
            </div>
            {points < list.length && (
              <>
                <h3 className="text-lg font-bold text-gray-900 mt-8">{t(S.review)}</h3>
                <div className="grid gap-3 mt-3">
                  {list.filter((x) => answers[x.id] !== x.c).map((x) => (
                    <div key={x.id} className="rounded-2xl border border-gray-200 bg-white p-5">
                      <p className="font-bold text-gray-900" lang="de" dir="ltr">{x.q}</p>
                      {small(texts[x.id]?.[0])}
                      {picture(x)}
                      <p className="mt-3 text-sm text-emerald-700 dark:text-emerald-300 font-semibold"><span aria-hidden>✓ </span><span lang="de" dir="ltr">{x.a[x.c]}</span></p>
                      {x.a[x.c] !== texts[x.id]?.[x.c + 1] && small(texts[x.id]?.[x.c + 1])}
                      <p className="mt-2 text-sm text-red-700">{t(S.yours)}: {answers[x.id] === undefined ? t(S.none) : <span lang="de" dir="ltr">{x.a[answers[x.id]]}</span>}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        )}

        <div className="flex gap-2 flex-wrap mt-8">
          <Link href="/tools/residence-date-calculator" className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2">{t(S.ctaDates)}</Link>
          <Link href="/learn-german/b1" className="rounded-lg border border-green-600 text-green-700 hover:bg-green-50 text-xs font-bold px-4 py-2">{t(S.ctaB1)}</Link>
        </div>
        <p className="text-xs text-gray-500 mt-6 leading-relaxed">{t(S.disclaimer)}</p>
      </div>
    </div>
  )
}

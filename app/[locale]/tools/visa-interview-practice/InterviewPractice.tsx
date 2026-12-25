'use client'

import { useEffect, useState } from 'react'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import ToolHero from '@/components/tools/ToolHero'
import { Choice } from '@/components/tools/fields'
import { QUESTIONS, type Purpose } from './questions'

const S = {
  eyebrow: { en: 'Visa appointment' } as L3,
  title: { en: 'Visa interview practice' } as L3,
  sub: { en: 'Typical questions at the German embassy for study, Ausbildung and work. Answer out loud against the clock, then compare with the tips.' } as L3,
  purpose: { en: 'Your visa' } as L3,
  study: { en: 'Studies' } as L3,
  ausbildung: { en: 'Ausbildung' } as L3,
  work: { en: 'Work' } as L3,
  start: { en: 'Start the practice' } as L3,
  count: { en: 'Question {n} of {total}' } as L3,
  speak: { en: 'Answer out loud. You have 60 seconds.' } as L3,
  show: { en: 'I have answered, show the tips' } as L3,
  why: { en: 'Why they ask' } as L3,
  good: { en: 'A good answer contains' } as L3,
  avoid: { en: 'Better not' } as L3,
  sure: { en: 'That went well' } as L3,
  again: { en: 'Practise again' } as L3,
  done: { en: 'Practice finished' } as L3,
  score: { en: '{n} of {total} answers went well.' } as L3,
  allGood: { en: 'You are well prepared. Repeat it once more the evening before.' } as L3,
  repeat: { en: 'Practise the remaining {n}' } as L3,
  restart: { en: 'Start again from the beginning' } as L3,
  all: { en: 'All questions with tips' } as L3,
  rules: { en: 'For the appointment' } as L3,
  ruleList: {
    en: [
      'Tell the truth. Your answers must match the form and your documents.',
      'Answer in one or two sentences, then wait for the next question.',
      'If you do not understand, ask: “Könnten Sie die Frage bitte wiederholen?”',
      'Put your documents in the order of the embassy’s checklist.',
      'Do not learn whole answers by heart. Learn the facts: names, dates, amounts.',
    ],
  } as L3<string[]>,
  ctaDocs: { en: 'Check your documents →' } as L3,
  ctaGerman: { en: 'Practise German for free →' } as L3,
  ctaJob: { en: 'Job interview for an Ausbildung →' } as L3,
  disclaimer: { en: 'These are typical questions, not an official list. The embassy decides what it asks, and in many countries the talk at the counter lasts only a few minutes.' } as L3,
}

export default function InterviewPractice({ locale }: { locale: AppLocale }) {
  const t = <T,>(v: L3<T>) => pick3(locale, v)
  const [purpose, setPurpose] = useState<Purpose>('ausbildung')
  const mine = QUESTIONS.map((q, i) => ({ ...q, i })).filter((q) => !q.only || q.only.includes(purpose))
  // null = not started; the round holds the question numbers still to ask.
  const [round, setRound] = useState<number[] | null>(null)
  const [at, setAt] = useState(0)
  const [open, setOpen] = useState(false)
  const [weak, setWeak] = useState<number[]>([])
  const [left, setLeft] = useState(60)

  const running = round !== null && at < round.length && !open
  useEffect(() => {
    if (!running || left <= 0) return
    const timer = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(timer)
  }, [running, left])

  const begin = (list: number[]) => { setRound(list); setAt(0); setOpen(false); setWeak([]); setLeft(60) }
  const rate = (ok: boolean, i: number) => {
    if (!ok) setWeak([...weak, i])
    setAt(at + 1); setOpen(false); setLeft(60)
  }
  const question = round && at < round.length ? QUESTIONS[round[at]] : null
  const primary = 'rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-3 text-sm'
  const second = 'rounded-xl border-2 border-gray-200 bg-white text-gray-800 hover:border-green-500 font-semibold px-5 py-3 text-sm'

  const tips = (q: (typeof QUESTIONS)[number]) => (
    <dl className="grid gap-3 text-sm leading-relaxed text-gray-700">
      <div><dt className="font-bold text-gray-900">{t(S.why)}</dt><dd>{t(q.why)}</dd></div>
      <div><dt className="font-bold text-green-700">✓ {t(S.good)}</dt><dd>{t(q.good)}</dd></div>
      <div><dt className="font-bold text-red-600">✕ {t(S.avoid)}</dt><dd>{t(q.avoid)}</dd></div>
    </dl>
  )

  return (
    <div className="min-h-screen bg-[var(--bg)]" dir={dirFor(locale)}>
      <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        {round === null && (
          <>
            <Choice label={t(S.purpose)} value={purpose} onChange={setPurpose} options={[
              { value: 'ausbildung', label: t(S.ausbildung) }, { value: 'study', label: t(S.study) }, { value: 'work', label: t(S.work) },
            ]} />
            <button type="button" className={`${primary} mt-6 w-full`} onClick={() => begin(mine.map((q) => q.i))}>{t(S.start)} ({mine.length})</button>
          </>
        )}

        {round && question && (
          <section className="rounded-2xl border-2 border-gray-200 bg-white p-6">
            <div className="flex justify-between text-xs font-bold text-gray-500">
              <span>{fill(t(S.count), { n: at + 1, total: round.length })}</span>
              {!open && <span dir="ltr" className={left <= 10 ? 'text-red-600' : ''}>⏱ {left}</span>}
            </div>
            <p lang="de" dir="ltr" className="text-xl font-black text-gray-900 mt-3 leading-snug">{question.de}</p>
            <p className="text-sm text-gray-600 mt-2">{t(question.q)}</p>
            {!open ? (
              <>
                <p className="text-sm text-gray-500 mt-5">🎙️ {t(S.speak)}</p>
                <button type="button" className={`${primary} mt-4 w-full`} onClick={() => setOpen(true)}>{t(S.show)}</button>
              </>
            ) : (
              <>
                <div className="mt-5 pt-5 border-t border-gray-200">{tips(question)}</div>
                <div className="grid grid-cols-2 gap-2 mt-6">
                  <button type="button" className={primary} onClick={() => rate(true, round[at])}>{t(S.sure)}</button>
                  <button type="button" className={second} onClick={() => rate(false, round[at])}>{t(S.again)}</button>
                </div>
              </>
            )}
          </section>
        )}

        {round && !question && (
          <section className="rounded-2xl border-2 border-green-300 bg-green-50 p-6">
            <h2 className="text-xl font-black text-green-800">{t(S.done)}</h2>
            <p className="text-sm text-green-800 mt-2">{fill(t(S.score), { n: round.length - weak.length, total: round.length })} {weak.length === 0 && t(S.allGood)}</p>
            <div className="flex flex-wrap gap-2 mt-5">
              {weak.length > 0 && <button type="button" className={primary} onClick={() => begin(weak)}>{fill(t(S.repeat), { n: weak.length })}</button>}
              <button type="button" className={second} onClick={() => setRound(null)}>{t(S.restart)}</button>
            </div>
          </section>
        )}

        <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.rules)}</h2>
        <ul className="mt-3 grid gap-2 text-sm text-gray-700 list-disc ps-5 leading-relaxed">{t(S.ruleList).map((x) => <li key={x}>{x}</li>)}</ul>

        <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.all)}</h2>
        <div className="mt-3 grid gap-2">
          {mine.map((q) => (
            <details key={q.i} className="rounded-xl border-2 border-gray-200 bg-white px-4 py-3" data-no-count>
              <summary className="cursor-pointer text-sm font-bold text-gray-900">
                {t(q.q)}
                <span lang="de" dir="ltr" className="block text-xs font-normal text-gray-500 mt-1">{q.de}</span>
              </summary>
              <div className="mt-3 pt-3 border-t border-gray-100">{tips(q)}</div>
            </details>
          ))}
        </div>

        <div className="flex gap-2 flex-wrap mt-8">
          <Link href="/tools/document-checklist" className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2">{t(S.ctaDocs)}</Link>
          <Link href="/learn-german" className="rounded-lg border border-green-600 text-green-700 hover:bg-green-50 text-xs font-semibold px-4 py-2 bg-white">{t(S.ctaGerman)}</Link>
          {purpose === 'ausbildung' && <Link href="/interview-prep" className="rounded-lg border border-green-600 text-green-700 hover:bg-green-50 text-xs font-semibold px-4 py-2 bg-white">{t(S.ctaJob)}</Link>}
        </div>
        <p className="text-xs text-gray-400 mt-6 leading-relaxed">{t(S.disclaimer)}</p>
      </div>
    </div>
  )
}

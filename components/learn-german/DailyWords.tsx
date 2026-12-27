'use client'

import { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import QuickQuiz, { type QuickItem } from './QuickQuiz'
import { answerWord, finishDay, knownLessons, pickWords, readBox, today, type Word } from '@/lib/learn-german/wordBox'

const shuffle = <T,>(a: T[]) => a.map((v) => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map((x) => x[1])

/** Two minutes a day with the words of the lessons already done. Shows nothing before the first lesson. */
export default function DailyWords() {
  const t = useTranslations('learnGerman')
  const locale = useLocale()
  const [items, setItems] = useState<QuickItem[]>([])
  const [stage, setStage] = useState<'intro' | 'quiz' | 'done'>('intro')
  const [streak, setStreak] = useState(0)
  const [none, setNone] = useState(false)

  useEffect(() => {
    let on = true
    const lessons = knownLessons()
    if (!lessons.length) { setNone(true); return }
    const box = readBox()
    if (box.doneOn === today()) { setStreak(box.streak); setStage('done') }
    const levels = [...new Set(lessons.map((id) => id.slice(0, 2)))]
    Promise.all(levels.map((lv) => fetch(`/api/learn-german/words/${lv}/${locale}`).then((r) => (r.ok ? r.json() : [])).catch(() => []))).then((lists: Word[][]) => {
      if (!on) return
      const all = lists.flat().filter((w) => lessons.includes(w.lesson))
      if (all.length < 4) { setNone(true); return }
      setItems(pickWords(all, box).map((w, i) => {
        const german = i % 2 === 1
        const others = shuffle(all.filter((o) => o.de !== w.de && o.tr !== w.tr))
        const wrong: string[] = []
        for (const o of others) {
          const text = german ? o.de : o.tr
          if (!wrong.includes(text)) wrong.push(text)
          if (wrong.length === 2) break
        }
        const answer = german ? w.de : w.tr
        return {
          key: w.de, answer, options: shuffle([answer, ...wrong]), optionsGerman: german,
          task: german ? t('quiz.typeGerman') : t('steps.meaning'),
          show: german ? w.tr : w.de, showGerman: !german, say: german ? undefined : w.de,
        }
      }))
    })
    return () => { on = false }
  }, [locale, t])

  // html[data-learner] (lib/pageMarks.ts) shows this empty box from the start.
  if (!items.length) return none ? null : <div className="lg-words-wait" aria-hidden />
  return (
    <section id="words" className="bg-white rounded-2xl border-2 border-green-200 p-6 mb-8 scroll-mt-24">
      <div className="flex items-baseline justify-between gap-3 flex-wrap">
        <h2 className="text-lg font-bold text-gray-900">{stage === 'done' ? t('daily.done') : t('daily.title')}</h2>
        {streak > 0 && <span className="text-sm font-semibold text-orange-700">{t('daily.days', { n: streak })}</span>}
      </div>
      {stage === 'intro' && (
        <>
          <p className="text-sm text-gray-600 mt-1">{t('daily.sub', { n: items.length })}</p>
          <p className="text-xs text-gray-500 mt-1 mb-4">{t('daily.kept')}</p>
          <button type="button" onClick={() => setStage('quiz')} className="bg-green-700 text-white rounded-full px-6 py-3 text-sm font-semibold hover:bg-green-800">{t('quiz.start')}</button>
        </>
      )}
      {stage === 'quiz' && <div className="mt-4"><QuickQuiz items={items} onAnswer={answerWord} onDone={() => { setStreak(finishDay()); setStage('done') }} /></div>}
      {stage === 'done' && <p className="text-gray-700 mt-1">{t('daily.tomorrow')}</p>}
    </section>
  )
}

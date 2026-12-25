'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import QuickQuiz, { type QuickItem } from './QuickQuiz'

/** A few questions from earlier lessons before the new one starts. */
export default function WarmUp({ items }: { items: QuickItem[] }) {
  const t = useTranslations('learnGerman')
  const [stage, setStage] = useState<'intro' | 'quiz' | 'done' | 'skipped'>('intro')
  const [right, setRight] = useState(0)
  if (stage === 'skipped') return null
  return (
    <section className="bg-white rounded-2xl border border-gray-200 p-5">
      <h2 className="font-bold text-gray-900">{t('warmup.title')}</h2>
      {stage === 'intro' && (
        <>
          <p className="text-sm text-gray-600 mt-1 mb-4">{t('warmup.sub', { n: items.length })}</p>
          <div className="flex gap-3">
            <button type="button" onClick={() => setStage('quiz')} className="bg-green-700 text-white rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-green-800">{t('quiz.start')}</button>
            <button type="button" onClick={() => setStage('skipped')} className="rounded-full px-4 py-2.5 text-sm font-semibold text-gray-600">{t('quiz.skip')}</button>
          </div>
        </>
      )}
      {stage === 'quiz' && <div className="mt-4"><QuickQuiz items={items} onDone={(n) => { setRight(n); setStage('done') }} /></div>}
      {stage === 'done' && <p className="mt-2 font-semibold text-green-700">{t('quiz.result', { right, total: items.length })}</p>}
    </section>
  )
}

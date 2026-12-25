'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import QuickQuiz, { type QuickItem } from './QuickQuiz'

/** A few questions right under a grammar explanation, then on to the full lesson. */
export default function TopicPractice({ items, lessonHref }: { items: QuickItem[]; lessonHref: string }) {
  const t = useTranslations('learnGerman')
  const tg = useTranslations('grammarSeo')
  const [right, setRight] = useState<number | null>(null)
  return (
    <div className="rounded-2xl border-2 border-green-200 bg-white p-5">
      <h2 className="gs-h2">{t('quiz.tryIt')}</h2>
      {right === null ? <QuickQuiz items={items} onDone={setRight} /> : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-semibold text-green-700">{t('quiz.result', { right, total: items.length })}</p>
          <Link href={lessonHref} className="rounded-full bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800">{tg('practice')}</Link>
        </div>
      )}
    </div>
  )
}

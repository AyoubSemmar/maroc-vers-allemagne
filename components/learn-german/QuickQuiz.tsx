'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import AudioButton from './AudioButton'
import { sayGerman } from '@/lib/learn-german/say'

export type QuickItem = {
  key: string
  /** What to do, in the reader's language. */
  task: string
  /** German text to hear. */
  say?: string
  /** Text to look at. */
  show?: string
  /** The shown text is German (left to right). */
  showGerman?: boolean
  options: string[]
  optionsGerman?: boolean
  answer: string
}

/** One question at a time, tap an answer, see at once whether it was right. */
export default function QuickQuiz({ items, onAnswer, onDone }: {
  items: QuickItem[]
  onAnswer?: (key: string, right: boolean) => void
  onDone: (right: number) => void
}) {
  const t = useTranslations('learnGerman.quiz')
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [right, setRight] = useState(0)
  const item = items[index]
  if (!item) return null

  function pick(option: string) {
    if (picked !== null) return
    const ok = option === item.answer
    setPicked(option)
    if (ok) setRight(right + 1)
    onAnswer?.(item.key, ok)
    if (item.optionsGerman) sayGerman(item.answer)
  }

  function next() {
    if (index + 1 >= items.length) return onDone(right)
    setPicked(null)
    setIndex(index + 1)
    const say = items[index + 1].say
    if (say) sayGerman(say)
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 bg-gray-100 rounded-full h-2">
          <div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: `${((index + (picked !== null ? 1 : 0)) / items.length) * 100}%` }} />
        </div>
        <span className="text-xs text-gray-500">{t('count', { n: index + 1, total: items.length })}</span>
      </div>
      <p className="font-semibold text-gray-800 mb-3">{item.task}</p>
      {(item.show || item.say) && (
        <div className="flex items-center gap-3 mb-4">
          {item.say && <AudioButton text={item.say} whole />}
          {item.show && <span className="text-xl font-bold text-gray-900" dir={item.showGerman ? 'ltr' : undefined}>{item.show}</span>}
        </div>
      )}
      <div className="grid gap-2 sm:grid-cols-2">
        {item.options.map((o) => {
          const state = picked === null ? 'open' : o === item.answer ? 'right' : o === picked ? 'wrong' : 'off'
          return (
            <button
              key={o}
              type="button"
              onClick={() => pick(o)}
              disabled={picked !== null}
              dir={item.optionsGerman ? 'ltr' : undefined}
              className={`min-h-12 rounded-xl border-2 px-4 py-3 text-start font-medium transition-colors ${
                state === 'right' ? 'border-green-500 bg-green-50 text-green-900'
                : state === 'wrong' ? 'border-red-400 bg-red-50 text-red-800'
                : state === 'off' ? 'border-gray-200 bg-white text-gray-500'
                : 'border-gray-200 bg-white text-gray-800 hover:border-green-400'}`}
            >
              {o}
            </button>
          )
        })}
      </div>
      <div aria-live="polite" className="mt-4 min-h-12">
        {picked !== null && (
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className={`font-semibold ${picked === item.answer ? 'text-green-700' : 'text-red-700'}`}>
              {picked === item.answer ? t('right') : <>{t('wrong')} <bdi>{item.answer}</bdi></>}
            </p>
            <button type="button" onClick={next} className="bg-green-700 text-white rounded-full px-6 py-3 text-sm font-semibold hover:bg-green-800">
              {t('next')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

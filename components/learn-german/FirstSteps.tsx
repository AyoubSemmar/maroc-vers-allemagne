'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import AudioButton from './AudioButton'
import QuickQuiz, { type QuickItem } from './QuickQuiz'
import { sayGerman } from '@/lib/learn-german/say'
import { addLesson } from '@/lib/learn-german/wordBox'

/** The very first minutes of German: hear, tap, say your name. Reading comes later. */
export default function FirstSteps({ lessonId, nextHref }: { lessonId: string; nextHref: string | null }) {
  const t = useTranslations('learnGerman.steps')
  const tq = useTranslations('learnGerman.quiz')
  const [stage, setStage] = useState<'intro' | 'quiz' | 'name' | 'done'>('intro')
  const [name, setName] = useState('')
  const sentence = `Ich heiße ${name.trim()}.`

  const numbers = ['eins (1)', 'zwei (2)', 'drei (3)']
  const items: QuickItem[] = [
    { key: '1', task: t('heard'), say: 'Hallo!', options: ['Danke', 'Hallo', 'Tschüss'], optionsGerman: true, answer: 'Hallo' },
    { key: '2', task: t('meaning'), say: 'Hallo!', show: 'Hallo!', showGerman: true, options: [t('thanks'), t('hello'), t('bye')], answer: t('hello') },
    { key: '3', task: t('heard'), say: 'Danke!', options: ['Bitte', 'Hallo', 'Danke'], optionsGerman: true, answer: 'Danke' },
    { key: '4', task: t('meaning'), say: 'Tschüss!', show: 'Tschüss!', showGerman: true, options: [t('bye'), t('please'), t('thanks')], answer: t('bye') },
    { key: '5', task: t('number'), say: 'zwei', options: numbers, answer: numbers[1] },
    { key: '6', task: t('number'), say: 'drei', options: numbers, answer: numbers[2] },
    { key: '7', task: t('nameQ'), say: 'Wie heißt du?', show: 'Wie heißt du?', showGerman: true, options: ['Danke!', 'Ich heiße Sara.', 'Tschüss!'], optionsGerman: true, answer: 'Ich heiße Sara.' },
  ]
  const big = 'bg-green-700 text-white rounded-full px-6 py-3 font-semibold hover:bg-green-800 disabled:opacity-40'

  return (
    <section className="bg-white rounded-2xl border-2 border-green-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-1">{stage === 'done' ? t('doneTitle') : t('title')}</h2>
      {stage === 'intro' && (
        <>
          <p className="text-gray-700">{t('intro')}</p>
          <p className="text-gray-500 text-sm mt-1 mb-5">{t('sound')}</p>
          <button type="button" className={big} onClick={() => { setStage('quiz'); sayGerman('Hallo!') }}>{tq('start')}</button>
        </>
      )}
      {stage === 'quiz' && <div className="mt-4"><QuickQuiz items={items} onDone={() => setStage('name')} /></div>}
      {stage === 'name' && (
        <form className="mt-4 flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); addLesson(lessonId); setStage('done'); sayGerman(`Hallo! ${sentence}`) }}>
          <label className="font-semibold text-gray-800" htmlFor="first-name">{t('namePrompt')}</label>
          <div className="flex items-center gap-2 text-lg font-bold text-gray-900" dir="ltr">
            Ich heiße
            <input
              id="first-name" value={name} maxLength={30} autoComplete="off" placeholder={t('namePh')}
              onChange={(e) => setName(e.target.value)}
              className="min-w-0 flex-1 max-w-60 rounded-xl border-2 border-gray-200 bg-white px-4 py-2 font-medium focus:border-green-500 focus:outline-none"
            />
          </div>
          <p className="text-sm text-gray-500">{t('nameNote')}</p>
          <button type="submit" disabled={!name.trim()} className={`${big} self-start`}>{tq('next')}</button>
        </form>
      )}
      {stage === 'done' && (
        <>
          <p className="text-sm text-gray-500 mb-3">{t('hearIt')}</p>
          <ul className="flex flex-col gap-2 mb-5" dir="ltr">
            {['Hallo!', sentence, 'Eins, zwei, drei.', 'Danke!', 'Tschüss!'].map((s) => (
              <li key={s} className="flex items-center gap-3 rounded-xl bg-green-50 border border-green-100 px-4 py-2 font-semibold text-gray-900">
                <AudioButton text={s} size="sm" whole /> {s}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <a href="#letters" className={big}>{t('letters')}</a>
            {nextHref && <Link href={nextHref} className="rounded-full border-2 border-green-600 px-6 py-3 font-semibold text-green-700">{t('greetings')}</Link>}
          </div>
        </>
      )}
    </section>
  )
}

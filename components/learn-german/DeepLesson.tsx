'use client'

import { Fragment, useState, type ReactNode } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { dirFor, type AppLocale } from '@/i18n/routing'
import type { DeepLesson as Deep, GrammarTable, StepCheck } from '@/lib/german-data/types'
import { mixOptions } from '@/lib/learn-german/mixOptions'
import AudioButton from './AudioButton'
import BidiText from './BidiText'

const card = 'bg-white rounded-2xl border border-gray-200 p-5 sm:p-6'

/** One question with the reason after the answer. */
function Check({ c }: { c: StepCheck }) {
  const t = useTranslations('learnGerman')
  const [picked, setPicked] = useState<string | null>(null)
  const ok = picked === c.answer
  return (
    <div>
      <p className="font-semibold text-gray-900"><BidiText text={c.task} /></p>
      {c.say && <p className="mt-2"><AudioButton text={c.say} whole /></p>}
      {c.show && <p className="mt-1 text-lg text-gray-900 text-start whitespace-pre-line" dir="ltr">{c.show}</p>}
      <div className="mt-3 flex flex-col gap-2">
        {mixOptions(c.options, c.key).map((o) => (
          <button
            key={o} type="button" dir="ltr" disabled={ok} onClick={() => setPicked(o)}
            className={`min-h-12 rounded-xl border-2 bg-white px-4 py-2.5 text-start whitespace-pre-line transition-colors ${
              picked !== o ? 'border-gray-200 text-gray-800 enabled:hover:border-green-400'
              : ok ? 'border-green-500 bg-green-50 text-green-800 font-semibold' : 'border-red-400 bg-red-50 text-red-700'}`}
          >
            {picked === o && <span aria-hidden>{ok ? '✓ ' : '✗ '}</span>}{o}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {picked && (
          <p className={`mt-3 text-sm leading-relaxed ${ok ? 'text-green-800' : 'text-red-800'}`}>
            <strong>{ok ? t('quiz.right') : t('deep.again')}</strong> <BidiText text={ok ? c.why : c.no[picked] ?? ''} />
          </p>
        )}
      </div>
    </div>
  )
}

function Example({ de, text }: { de: string; text: string }) {
  return (
    <div className="flex items-start gap-3">
      <AudioButton text={de} size="sm" whole />
      <div className="min-w-0">
        <p className="font-semibold text-gray-900 text-start" dir="ltr">{de}</p>
        <p className="text-sm text-gray-600">{text}</p>
      </div>
    </div>
  )
}

function Cloze({ data }: { data: NonNullable<Deep['cloze']> }) {
  const t = useTranslations('learnGerman')
  const [given, setGiven] = useState<Record<number, string>>({})
  const [checked, setChecked] = useState(false)
  const right = data.gaps.filter((g, i) => given[i] === g.answer).length
  return (
    <>
      <p className="text-gray-700"><BidiText text={data.task} /></p>
      <div dir="ltr" className="mt-4 rounded-xl bg-gray-50 p-4 text-start leading-[2.6] text-gray-900 whitespace-pre-line">
        {data.text.split(/\{(\d+)\}/).map((part, k) => {
          if (k % 2 === 0) return <Fragment key={k}>{part}</Fragment>
          const i = Number(part), g = data.gaps[i], ok = given[i] === g.answer
          return (
            <select
              key={k} value={given[i] ?? ''} disabled={checked} aria-label={t('deep.gap', { n: i + 1 })}
              onChange={(e) => setGiven({ ...given, [i]: e.target.value })}
              className={`ms-0.5 min-h-11 rounded-lg border-2 bg-white px-2 text-base font-semibold ${!checked ? 'border-gray-300' : ok ? 'border-green-500 text-green-800' : 'border-red-400 text-red-700'}`}
            >
              <option value="">({i + 1})</option>
              {mixOptions(g.options, `${g.answer}-${i}`).map((o) => <option key={o}>{o}</option>)}
            </select>
          )
        })}
      </div>
      {!checked ? (
        <button
          type="button" disabled={Object.values(given).filter(Boolean).length < data.gaps.length} onClick={() => setChecked(true)}
          className="mt-4 rounded-full bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-40"
        >
          {t('deep.check')}
        </button>
      ) : (
        <div className="mt-4">
          <p className="font-semibold text-gray-900">{t('quiz.result', { right, total: data.gaps.length })}</p>
          <ol className="mt-2 flex flex-col gap-2 text-sm text-gray-700">
            {data.gaps.map((g, i) => (
              <li key={i}>
                {given[i] === g.answer ? '✓' : '✗'} {i + 1}. <bdi className={`font-semibold ${given[i] === g.answer ? 'text-green-800' : 'text-red-800'}`}>{g.answer}</bdi>: <BidiText text={g.why} />
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => { setChecked(false); setGiven({}) }} className="mt-3 text-sm font-semibold text-green-800 underline min-h-11">{t('deep.retry')}</button>
        </div>
      )}
    </>
  )
}

/** Free writing without a computer verdict: a checklist and a model text to compare with. */
function Produce({ data, id }: { data: NonNullable<Deep['produce']>; id: string }) {
  const t = useTranslations('learnGerman')
  const [text, setText] = useState('')
  const [open, setOpen] = useState(false)
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  return (
    <>
      {data.starts.length > 0 && (
        <div className="mb-6">
          <p className="text-gray-800"><BidiText text={data.startsTask ?? ''} /></p>
          <ul className="mt-3 flex flex-col gap-2">
            {data.starts.map((s) => (
              <li key={s.de}>
                <details className="rounded-xl border border-gray-200 px-4">
                  <summary className="min-h-11 cursor-pointer py-3 font-semibold text-gray-900"><bdi>{s.de}</bdi></summary>
                  <div className="pb-3"><Example de={s.sample} text={s.text} /></div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="text-gray-800"><BidiText text={data.task} /></p>
      <ul className="mt-3 list-disc ps-5 text-gray-700">{data.points.map((p) => <li key={p}><BidiText text={p} /></li>)}</ul>
      <label htmlFor={`${id}-text`} className="sr-only">{t('deep.produce')}</label>
      <textarea
        id={`${id}-text`} dir="ltr" lang="de" rows={7} value={text} onChange={(e) => setText(e.target.value)}
        className="mt-4 w-full rounded-xl border-2 border-gray-300 px-4 py-3 text-base text-gray-900 focus:border-green-600 focus:outline-none"
      />
      <p className="text-sm text-gray-600">{t('deep.count', { n: words, min: data.min, max: data.max })}</p>
      {!open ? (
        <button
          type="button" disabled={words < data.min / 2} onClick={() => setOpen(true)}
          className="mt-3 rounded-full bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-40"
        >
          {t('deep.compare')}
        </button>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="font-semibold text-gray-900">{t('deep.checklist')}</p>
            {data.check.map((c) => (
              <label key={c} className="mt-2 flex items-start gap-3 text-sm text-gray-700">
                <input type="checkbox" className="mt-0.5 size-5 accent-green-700" /> <span><BidiText text={c} /></span>
              </label>
            ))}
          </div>
          <div>
            <p className="flex items-center gap-2 font-semibold text-gray-900">{t('deep.model')} <AudioButton text={data.model} size="sm" whole /></p>
            <p dir="ltr" className="mt-2 whitespace-pre-line rounded-xl bg-green-50 p-4 text-start text-gray-900">{data.model}</p>
          </div>
        </div>
      )}
    </>
  )
}

export default function DeepLesson({ id, deep, table }: { id: string; deep: Deep; table: (t: GrammarTable, sound?: string[]) => ReactNode }) {
  const t = useTranslations('learnGerman')
  const locale = useLocale() as AppLocale
  const [translated, setTranslated] = useState(false)
  const [read, setRead] = useState(false)
  return (
    <>
      <section className={card}>
        <p className="leading-relaxed text-gray-800"><BidiText text={deep.intro} /></p>
        <h2 className="mt-5 font-bold text-gray-900">{t('deep.goals')}</h2>
        <ul className="mt-2 flex flex-col gap-1.5 text-gray-700">
          {deep.goals.map((g) => <li key={g} className="flex gap-2"><span className="text-green-700" aria-hidden>✓</span><span><BidiText text={g} /></span></li>)}
        </ul>
      </section>

      <section className={card}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-gray-900"><bdi>{deep.dialogue.titleDe}</bdi></h2>
          <AudioButton text={deep.dialogue.lines.map((l) => l.say ?? l.de).join(' ')} whole />
        </div>
        <p className="mt-1 text-gray-700"><BidiText text={deep.dialogue.scene} /></p>
        <div className="mt-5 flex flex-col gap-6 rounded-2xl bg-gray-50 p-4 sm:p-5">
          <h3 className="font-bold text-gray-900">{t('deep.understood')}</h3>
          {deep.dialogue.checks.map((c) => <Check key={c.key} c={c} />)}
        </div>
        <button type="button" aria-expanded={read} onClick={() => setRead(!read)} className="mt-4 min-h-11 rounded-full border-2 border-gray-200 bg-white px-5 text-sm font-semibold text-gray-900 hover:border-green-400">
          {read ? t('deep.hideText') : t('deep.showText')}
        </button>
        {read && <><ul className="mt-4 flex flex-col gap-3">
          {deep.dialogue.lines.map((l, i) => {
            const first = l.who === deep.dialogue.lines[0].who
            return (
              <li key={i} dir="ltr" className={`flex items-start gap-2 ${first ? '' : 'flex-row-reverse'}`}>
                <AudioButton text={l.say ?? l.de} size="sm" whole />
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-start ${first ? 'bg-gray-100' : 'bg-green-50'}`}>
                  <p className="text-xs font-semibold text-gray-600">{l.who}</p>
                  <p className="text-gray-900">{l.de}</p>
                  {translated && <p className="mt-1 text-sm text-gray-600" dir={dirFor(locale)}><BidiText text={l.text} /></p>}
                </div>
              </li>
            )
          })}
        </ul>
        <button type="button" aria-pressed={translated} onClick={() => setTranslated(!translated)} className="mt-3 min-h-11 text-sm font-semibold text-green-800 underline">
          {translated ? t('deep.hideTranslation') : t('deep.showTranslation')}
        </button></>}
      </section>

      {deep.steps.map((s, i) => (
        <section key={s.title} className={card}>
          <p className="text-sm font-semibold text-green-800">{t('deep.step', { n: i + 1, total: deep.steps.length })}</p>
          <h2 className="mt-0.5 text-lg font-bold text-gray-900"><BidiText text={s.title} /></h2>
          <div className="mt-3 whitespace-pre-line leading-relaxed text-gray-800"><BidiText text={s.text} /></div>
          {s.note && <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm leading-relaxed text-gray-800"><BidiText text={s.note} /></p>}
          {s.table && table(s.table, s.sound)}
          <ul className="mt-4 flex flex-col gap-3">{s.examples.map((e) => <li key={e.de}><Example {...e} /></li>)}</ul>
          <div className="mt-6 flex flex-col gap-6 rounded-2xl bg-gray-50 p-4 sm:p-5">
            <h3 className="font-bold text-gray-900">{t('deep.yourTurn')}</h3>
            {s.checks.map((c) => <Check key={c.key} c={c} />)}
          </div>
        </section>
      ))}

      {deep.reading?.map((r, i) => (
        <section key={i} className={card}>
          <h2 className="text-lg font-bold text-gray-900">{t('deep.reading')}</h2>
          <p className="mt-1 text-gray-700"><BidiText text={r.task} /></p>
          <div dir="ltr" lang="de" className={`mt-4 whitespace-pre-line rounded-xl border-2 border-gray-200 bg-gray-50 p-4 text-gray-900 ${r.kind === 'sign' ? 'text-center text-lg font-semibold' : 'text-start leading-relaxed'}`}>
            {r.titleDe && <p className="mb-2 font-bold">{r.titleDe}</p>}
            {r.de}
          </div>
          <div className="mt-5 flex flex-col gap-6">{r.checks.map((c) => <Check key={c.key} c={c} />)}</div>
        </section>
      ))}

      <section className={card}>
        <h2 className="text-lg font-bold text-gray-900">{t('deep.mistakes')}</h2>
        <ul className="mt-3 divide-y divide-gray-100">
          {deep.mistakes.map((m) => (
            <li key={m.wrong} className="py-3">
              <p dir="ltr" className="text-start text-red-800"><span aria-hidden>✗ </span><s>{m.wrong}</s></p>
              <p dir="ltr" className="text-start font-semibold text-green-800"><span aria-hidden>✓ </span>{m.right}</p>
              <p className="mt-1 text-sm text-gray-700"><BidiText text={m.why} /></p>
            </li>
          ))}
        </ul>
      </section>

      {deep.cloze && <section className={card}><h2 className="mb-2 text-lg font-bold text-gray-900">{t('deep.cloze')}</h2><Cloze data={deep.cloze} /></section>}
      {deep.produce && <section className={card}><h2 className="mb-2 text-lg font-bold text-gray-900">{t('deep.produce')}</h2><Produce data={deep.produce} id={id} /></section>}
    </>
  )
}

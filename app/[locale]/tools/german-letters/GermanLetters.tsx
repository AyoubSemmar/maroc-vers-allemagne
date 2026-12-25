'use client'

import { useState } from 'react'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { pick3, type L3 } from '@/lib/toolStrings'
import ToolHero from '@/components/tools/ToolHero'
import { TextField } from '@/components/tools/fields'
import { FIELD, LETTERS, type FieldKey, type Values } from './letters'
import { letterPdf, type LetterText } from './letterPdf'

const S = {
  eyebrow: { en: 'Letters and forms' } as L3,
  title: { en: 'Six German letters, ready to print' } as L3,
  sub: { en: 'Choose a letter and fill in the fields. You get correct German text as a PDF, and what you must know before you send it is explained in your language.' } as L3,
  choose: { en: 'Which letter do you need?' } as L3,
  fill: { en: 'Fill in' } as L3,
  optional: { en: 'optional' } as L3,
  private: { en: 'Your details stay on your device. We do not save or send them.' } as L3,
  preview: { en: 'Your letter' } as L3,
  pdf: { en: 'Download as PDF' } as L3,
  copy: { en: 'Copy the text' } as L3,
  copied: { en: 'Copied' } as L3,
  failed: { en: 'That did not work. Please try again.' } as L3,
  know: { en: 'Before you send it' } as L3,
  ctaDocs: { en: 'Document checklist for your visa →' } as L3,
  ctaCover: { en: 'Cover letter for a job →' } as L3,
  disclaimer: { en: 'General templates, checked in December 2026. They do not replace legal advice in a dispute.' } as L3,
}
const EMPTY = Object.fromEntries(Object.keys(FIELD).map((k) => [k, ''])) as Values

export default function GermanLetters({ locale }: { locale: AppLocale }) {
  const t = <T,>(v: L3<T>) => pick3(locale, v)
  const [key, setKey] = useState(LETTERS[0].key)
  const [values, setValues] = useState<Values>(EMPTY)
  const [note, setNote] = useState<L3 | null>(null)
  const [today] = useState(() => new Date())
  const letter = LETTERS.find((l) => l.key === key)!

  const set = (k: FieldKey) => (v: string) => { setValues({ ...values, [k]: v }); setNote(null) }
  const parts = (s: string) => s.split(',').map((x) => x.trim()).filter(Boolean)
  const text: LetterText = {
    sender: letter.form ? [] : [values.name || '____________________', ...parts(values.address)],
    recipient: letter.form ? [] : [values.to || '____________________', ...parts(values.toAddress)],
    date: today.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }),
    subject: letter.subject(values),
    paragraphs: letter.body(values),
    signature: values.name,
    form: letter.form,
  }
  const plain = [
    ...(letter.form ? [] : [text.sender.join('\n'), text.recipient.join('\n'), text.date]),
    text.subject,
    ...(letter.form ? [] : ['Sehr geehrte Damen und Herren,']),
    ...text.paragraphs,
    letter.form ? '____________________________________________\nOrt, Datum, Unterschrift des Wohnungsgebers' : `Mit freundlichen Grüßen\n\n${values.name}`,
  ].join('\n\n')

  async function download() {
    try {
      (await letterPdf(text)).save(`${letter.file}.pdf`)
    } catch (e) {
      console.error(e)
      setNote(S.failed)
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(plain)
      setNote(S.copied)
    } catch {
      setNote(S.failed)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)]" dir={dirFor(locale)}>
      <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h2 className="text-lg font-bold text-gray-900">{t(S.choose)}</h2>
        <div className="grid sm:grid-cols-2 gap-2 mt-3">
          {LETTERS.map((l) => (
            <button key={l.key} type="button" aria-pressed={l.key === key} onClick={() => { setKey(l.key); setNote(null) }}
              className={`text-start rounded-xl border-2 px-4 py-3 transition-colors ${l.key === key ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
              <span className={`block text-sm font-bold ${l.key === key ? 'text-green-800' : 'text-gray-900'}`}>{l.icon} {t(l.name)}</span>
              <span className="block text-xs text-gray-500 mt-1 leading-relaxed">{t(l.when)}</span>
            </button>
          ))}
        </div>

        <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.fill)}</h2>
        <p className="text-xs text-gray-500 mt-1">🔒 {t(S.private)}</p>
        {letter.fields.map((k) => (
          <TextField key={k} type={FIELD[k].type ?? 'text'} dir="ltr" placeholder={FIELD[k].example}
            label={`${t(FIELD[k].label)}${letter.optional?.includes(k) ? ` (${t(S.optional)})` : ''}`} value={values[k]} onChange={set(k)} />
        ))}

        <h2 className="text-lg font-bold text-gray-900 mt-10">{t(S.preview)}</h2>
        <div lang="de" dir="ltr" className="mt-3 rounded-xl border-2 border-gray-200 bg-white p-5 sm:p-8 text-sm text-gray-800 leading-relaxed whitespace-pre-line break-words">{plain}</div>
        <div className="grid sm:grid-cols-2 gap-2 mt-4">
          <button type="button" onClick={download} className="rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-3 text-sm">⬇ {t(S.pdf)}</button>
          <button type="button" onClick={copy} className="rounded-xl border-2 border-gray-200 bg-white text-gray-800 hover:border-green-500 font-semibold px-5 py-3 text-sm">{t(S.copy)}</button>
        </div>
        <p className="text-sm font-semibold text-gray-700 mt-2 min-h-5" aria-live="polite">{note && t(note)}</p>

        <section className="mt-6 rounded-2xl border-2 border-amber-300 bg-amber-50 p-6">
          <h2 className="text-base font-bold text-amber-900">{t(S.know)}</h2>
          <ul className="mt-3 grid gap-2 text-sm text-amber-900 list-disc ps-5 leading-relaxed">{t(letter.tips).map((x) => <li key={x}>{x}</li>)}</ul>
        </section>

        <div className="flex gap-2 flex-wrap mt-6">
          <Link href="/anschreiben-generator" className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2">{t(S.ctaCover)}</Link>
          <Link href="/tools/document-checklist" className="rounded-lg border border-green-600 text-green-700 hover:bg-green-50 text-xs font-semibold px-4 py-2 bg-white">{t(S.ctaDocs)}</Link>
        </div>
        <p className="text-xs text-gray-400 mt-6 leading-relaxed">{t(S.disclaimer)}</p>
      </div>
    </div>
  )
}

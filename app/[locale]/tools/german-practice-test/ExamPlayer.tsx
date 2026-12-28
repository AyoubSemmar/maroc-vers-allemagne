'use client'

import { useEffect, useRef, useState } from 'react'
import type { AppLocale } from '@/i18n/routing'
import { closed, correct, type Audio, type Exam, type Part } from '@/lib/exams/types'
import { fill, pick3, type L3 } from '@/lib/toolStrings'

const S = {
  check: { en: 'Check my answers' } as L3,
  again: { en: 'Start again' } as L3,
  print: { en: 'Print or save as PDF' } as L3,
  result: { en: '{x} of {y} correct in this part' } as L3,
  total: { en: 'All parts so far: {x} of {y} points' } as L3,
  open: { en: '{n} tasks have no answer yet.' } as L3,
  play: { en: 'Play' } as L3,
  stop: { en: 'Stop' } as L3,
  once: { en: 'You hear this once.' } as L3,
  twice: { en: 'You hear this twice.' } as L3,
  read: { en: 'Read the text of the recording' } as L3,
  noVoice: { en: 'Your device has no German voice. Read the text of the recording below, or open this page on another device.' } as L3,
  sample: { en: 'Show a model answer' } as L3,
  tips: { en: 'Tips' } as L3,
  words: { en: '{n} words' } as L3,
  write: { en: 'Write your text here' } as L3,
  none: { en: 'x = nothing fits' } as L3,
  minutes: { en: '{n} minutes' } as L3,
  key: { en: 'Answer key' } as L3,
}
const letter = (i: number) => 'abcdefghijklmno'[i]

function Player({ audio, t, disabled }: { audio: Audio; t: (v: L3, x?: Record<string, string | number>) => string; disabled: boolean }) {
  const [on, setOn] = useState(false)
  const run = useRef(0)
  useEffect(() => () => { run.current++; window.speechSynthesis?.cancel() }, [])
  const play = () => {
    const synth = window.speechSynthesis, id = ++run.current
    synth.cancel()
    if (on) { setOn(false); return }
    const voices = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith('de'))
    // One sentence at a time: Chrome stops long texts after about 15 seconds.
    const once = audio.lines.flatMap((l) => l.text.split(/(?<=[.!?…][“"]?)\s+/).map((text) => ({ s: l.s, text })))
    const lines = audio.twice ? [...once, ...once] : once
    setOn(true)
    const next = (i: number) => {
      if (run.current !== id) return
      if (i >= lines.length) { setOn(false); return }
      const { s, text } = lines[i], u = new SpeechSynthesisUtterance(text), who = ['f1', 'm1', 'f2', 'm2'].indexOf(s)
      u.lang = 'de-DE'
      if (voices.length) u.voice = voices[who % voices.length]
      u.pitch = voices.length > 1 ? 1 : [1.15, 0.8, 1.35, 0.95][who]
      u.rate = 0.92
      const go = () => setTimeout(() => next(i + 1), audio.twice && i === once.length - 1 ? 2500 : lines[i + 1]?.s === s ? 120 : 450)
      u.onend = go
      u.onerror = go
      synth.speak(u)
    }
    next(0)
  }
  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 mt-3 print:hidden">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={play} disabled={disabled} className="rounded-lg bg-green-700 text-white font-semibold text-sm px-4 py-2 disabled:opacity-50">{on ? `■ ${t(S.stop)}` : `▶ ${t(S.play)}`}</button>
        <span className="text-sm text-gray-700"><b dir="ltr">{audio.n}</b> · {t(audio.twice ? S.twice : S.once)}</span>
      </div>
      <details className="mt-2 text-sm text-gray-700"><summary className="cursor-pointer">{t(S.read)}</summary><div lang="de" dir="ltr" className="mt-2 grid gap-1">{audio.lines.map((l, i) => <p key={i}>{l.text}</p>)}</div></details>
    </div>
  )
}

export default function ExamPlayer({ locale, exam }: { locale: AppLocale; exam: Exam }) {
  const t = (v: L3, x: Record<string, string | number> = {}) => fill(pick3(locale, v), x)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [checked, setChecked] = useState<number[]>([])
  const [texts, setTexts] = useState<Record<number, string>>({})
  // 'maybe': some phones list no voices but can still speak.
  const [voice, setVoice] = useState<'yes' | 'maybe' | 'no'>('yes')
  useEffect(() => {
    const look = () => {
      if (!('speechSynthesis' in window)) return setVoice('no')
      const all = window.speechSynthesis.getVoices()
      setVoice(all.some((v) => v.lang.toLowerCase().startsWith('de')) ? 'yes' : all.length ? 'no' : 'maybe')
    }
    const timer = setTimeout(look, 1200)
    window.speechSynthesis?.addEventListener?.('voiceschanged', look)
    return () => { clearTimeout(timer); window.speechSynthesis?.removeEventListener?.('voiceschanged', look) }
  }, [])
  const points = exam.parts.reduce((s, p, i) => {
    if (!checked.includes(i)) return s
    const list = closed(p)
    return { x: s.x + list.filter((c) => correct(p, c.n, answers[c.n])).length * (p.points ?? 1), y: s.y + list.length * (p.points ?? 1) }
  }, { x: 0, y: 0 })
  const set = (n: number, v: string) => setAnswers((a) => ({ ...a, [n]: v }))
  const nf = (x: number) => String(Math.round(x * 10) / 10).replace('.', ',')

  const mark = (part: number, n: number) => {
    if (!checked.includes(part)) return null
    const c = closed(exam.parts[part]).find((x) => x.n === n)!
    const p = exam.parts[part], ok = correct(p, n, answers[n]), shown = p.kind === 'choice' || p.kind === 'gap' ? p.items.find((i) => i.n === n)!.options[c.right as unknown as number] : c.right
    return <span className={`block text-sm mt-1 ${ok ? 'text-green-700' : 'text-red-700'}`}>{ok ? '✓' : '✗'} <b lang="de">{shown}</b> <span lang="de" className="text-gray-600">{c.why}</span></span>
  }
  const select = (part: number, n: number, options: { k: string; label: string }[]) => (
    <select value={answers[n] ?? ''} disabled={checked.includes(part)} onChange={(e) => set(n, e.target.value)} aria-label={String(n)} className="border-2 border-gray-300 rounded-lg px-2 py-1 bg-white text-gray-900 text-sm max-w-full">
      <option value="">…</option>{options.map((o) => <option key={o.k} value={o.k}>{o.label}</option>)}
    </select>
  )
  const gapText = (part: number, text: string, options: (n: number) => { k: string; label: string }[]) => text.split('\n\n').map((para, i) => (
    <p key={i} className="mt-3 leading-8 whitespace-pre-line">{para.split(/(\[\[\d+\]\])/).map((bit, j) => {
      const m = bit.match(/^\[\[(\d+)\]\]$/)
      return m ? <span key={j}><sup className="text-gray-500">{m[1]}</sup> {select(part, Number(m[1]), options(Number(m[1])))}</span> : bit
    })}</p>
  ))

  const body = (p: Part, i: number) => {
    const done = checked.includes(i)
    switch (p.kind) {
      case 'match': return (
        <>
          <ul className="grid gap-1.5 mt-3 rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm">{p.options.map((o) => <li key={o.k} className="whitespace-pre-line"><b>{o.k}</b> {o.text}</li>)}</ul>
          <ol className="grid gap-4 mt-4">{p.texts.map((x) => <li key={x.n}><p className="whitespace-pre-line"><b>{x.n}.</b> {x.text}</p><div className="mt-1">{select(i, x.n, [...p.options.map((o) => ({ k: o.k, label: o.k })), ...(p.none ? [{ k: 'x', label: 'x' }] : [])])}</div>{mark(i, x.n)}</li>)}</ol>
        </>
      )
      case 'choice': return (
        <>
          {p.text && <div className="mt-3 rounded-xl border border-gray-200 bg-gray-50 p-4">{p.text.split('\n\n').map((x, j) => <p key={j} className="mt-2 first:mt-0 whitespace-pre-line">{x}</p>)}</div>}
          <ol className="grid gap-4 mt-4">{p.items.map((x) => (
            <li key={x.n}><fieldset disabled={done}><legend className="font-medium whitespace-pre-line"><b>{x.n}.</b> {x.q}</legend>
              <div className={x.options.length === 2 ? 'flex gap-5 mt-1' : 'grid gap-1 mt-1'}>{x.options.map((o, k) => <label key={k} className="flex gap-2 items-start text-sm cursor-pointer"><input type="radio" name={`q${x.n}`} checked={answers[x.n] === String(k)} onChange={() => set(x.n, String(k))} className="mt-1" /><span>{x.options.length > 2 && <b>{letter(k)} </b>}{o}</span></label>)}</div>
            </fieldset>{mark(i, x.n)}</li>
          ))}</ol>
        </>
      )
      case 'gap': return <>{gapText(i, p.text, (n) => p.items.find((x) => x.n === n)!.options.map((o, k) => ({ k: String(k), label: o })))}<ul className="hidden print:block mt-3 text-sm">{p.items.map((x) => <li key={x.n}>{x.n}: {x.options.map((o, k) => `${letter(k)} ${o}`).join('   ')}</li>)}</ul>{done && <ol className="mt-3">{p.items.map((x) => <li key={x.n}><b>{x.n}.</b>{mark(i, x.n)}</li>)}</ol>}</>
      case 'bank': return <><p className="mt-3 rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm">{p.options.map((o) => <span key={o.k} className="inline-block me-4"><b>{o.k}</b> {o.text}</span>)}</p>{gapText(i, p.text, () => p.options.map((o) => ({ k: o.k, label: `${o.k} ${o.text}` })))}{done && <ol className="mt-3">{closed(p).map((x) => <li key={x.n}><b>{x.n}.</b>{mark(i, x.n)}</li>)}</ol>}</>
      case 'form': return (
        <>
          <p className="mt-3 whitespace-pre-line rounded-xl border border-gray-200 bg-gray-50 p-4">{p.task}</p>
          <div className="mt-4 rounded-xl border-2 border-gray-300 bg-white p-4">
            <p className="font-bold">{p.formTitle}</p>
            {p.fields.map((f, k) => (
              <div key={k} className="mt-3 grid gap-1 sm:grid-cols-[11rem_1fr] sm:items-center">
                <label htmlFor={f.n ? `f${f.n}` : undefined} className="text-sm">{f.n && <b>{f.n}. </b>}{f.label}</label>
                {f.n
                  ? <input id={`f${f.n}`} type="text" autoComplete="off" value={answers[f.n] ?? ''} disabled={done} onChange={(e) => set(f.n!, e.target.value)} className="min-h-11 w-full rounded-lg border-2 border-gray-300 bg-white px-3 text-base text-gray-900" />
                  : <span className="font-semibold">{f.value}</span>}
                {f.n && <span className="sm:col-start-2">{mark(i, f.n)}</span>}
              </div>
            ))}
          </div>
        </>
      )
      default: return (
        <>
          <p className="mt-3 whitespace-pre-line rounded-xl border border-gray-200 bg-gray-50 p-4">{p.task}</p>
          <ul className="list-disc ps-5 mt-3 grid gap-1">{(p.kind === 'write' ? p.points4 : p.cards).map((x) => <li key={x} className="whitespace-pre-line">{x}</li>)}</ul>
          {p.kind === 'write' && <><textarea value={texts[i] ?? ''} onChange={(e) => setTexts((x) => ({ ...x, [i]: e.target.value }))} aria-label={t(S.write)} placeholder={t(S.write)} rows={10} className="w-full mt-3 border-2 border-gray-200 rounded-xl p-3 bg-white text-gray-900 print:hidden" /><p className="text-xs text-gray-500 print:hidden" dir="auto">{t(S.words, { n: (texts[i] ?? '').trim().split(/\s+/).filter(Boolean).length })}</p></>}
          <details className="mt-3 print:hidden"><summary className="cursor-pointer font-semibold text-green-700">{t(S.sample)}</summary><p className="whitespace-pre-line mt-2 rounded-xl border border-gray-200 p-4">{p.sample}</p><p className="font-semibold mt-3" lang={locale}>{t(S.tips)}</p><ul className="list-disc ps-5 text-sm">{p.tips.map((x) => <li key={x}>{x}</li>)}</ul></details>
        </>
      )
    }
  }

  const key = (
    <div className="mt-3 grid gap-3 text-sm" lang="de" dir="ltr">{exam.parts.map((p, i) => closed(p).length > 0 && <p key={i}><b>{p.title}:</b> {closed(p).map((c) => `${c.n} ${p.kind === 'choice' || p.kind === 'gap' ? (p.items.find((x) => x.n === c.n)!.options.length === 2 ? p.items.find((x) => x.n === c.n)!.options[Number(c.right)] : letter(Number(c.right))) : c.right}`).join(', ')}</p>)}</div>
  )
  return (
    <div>
      <button type="button" onClick={() => window.print()} className="print:hidden rounded-lg border border-green-600 bg-white text-green-700 text-sm font-semibold px-4 py-2">{t(S.print)}</button>
      {exam.parts.map((p, i) => {
        const list = closed(p), open = list.filter((c) => !answers[c.n]).length, done = checked.includes(i)
        return (
          <section key={i} id={`${p.skill}-${p.nr}`} className="scroll-mt-20 mt-10 border-t border-gray-200 pt-6 text-gray-800">
            <div lang="de" dir="ltr">
              <h2 className="text-xl font-bold text-gray-900">{p.title}</h2>
              <p className="mt-1 text-sm">{p.instruction}</p>
            </div>
            <p className="text-xs text-gray-500 mt-1">{p.minutes ? t(S.minutes, { n: p.minutes }) : ''}{p.kind === 'match' && p.none ? ` · ${t(S.none)}` : ''}</p>
            {p.audio && voice === 'no' && <p className="text-sm text-red-700 mt-2 print:hidden">{t(S.noVoice)}</p>}
            {p.audio?.map((a) => <Player key={a.n} audio={a} t={t} disabled={voice === 'no'} />)}
            <div lang="de" dir="ltr">{body(p, i)}</div>
            {list.length > 0 && (
              <div className="mt-5 print:hidden" aria-live="polite">
                {done
                  ? <p className="font-bold text-gray-900">{t(S.result, { x: list.filter((c) => correct(p, c.n, answers[c.n])).length, y: list.length })}<span className="block text-sm font-normal text-gray-600">{t(S.total, { x: nf(points.x), y: nf(points.y) })}</span></p>
                  : <><button type="button" onClick={() => setChecked((c) => [...c, i])} className="rounded-xl bg-green-700 text-white font-bold px-5 py-3 text-sm">{t(S.check)}</button>{open > 0 && open < list.length && <span className="ms-3 text-sm text-gray-600">{t(S.open, { n: open })}</span>}</>}
              </div>
            )}
          </section>
        )
      })}
      <button type="button" onClick={() => { setAnswers({}); setChecked([]); setTexts({}); window.scrollTo({ top: 0 }) }} className="print:hidden mt-10 rounded-lg border border-gray-300 bg-white text-gray-800 text-sm font-semibold px-4 py-2">{t(S.again)}</button>
      <details className="mt-10 print:hidden rounded-2xl border border-gray-200 bg-white p-4"><summary className="cursor-pointer text-lg font-bold text-gray-900">{t(S.key)}</summary>{key}</details>
      <div className="hidden print:block mt-10"><h2 className="text-lg font-bold">{t(S.key)}</h2>{key}</div>
    </div>
  )
}

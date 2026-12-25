'use client'

import { useRef, useState, useEffect, type ReactNode } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import type { Lesson, Level, GrammarTable, VocabItem, Gender } from '@/lib/german-data/types'
import { useProgress } from '@/lib/useProgress'
import AudioButton from '@/components/learn-german/AudioButton'
import { isRight } from '@/lib/learn-german/checkAnswer'
import DragDropExercise from '@/components/learn-german/DragDropExercise'
import MatchingExercise from '@/components/learn-german/MatchingExercise'
import SpeakingExercise from '@/components/learn-german/SpeakingExercise'
import FirstSteps from '@/components/learn-german/FirstSteps'
import WarmUp from '@/components/learn-german/WarmUp'
import type { WarmUpQuestion } from '@/lib/learn-german/warmUp'
import { coreWords } from '@/lib/learn-german/coreWords'
import { addLesson } from '@/lib/learn-german/wordBox'
import LessonSkills, { useLessonDevoirs } from '@/components/learn-german/LessonSkills'
import LiveClassesCta from '@/components/classes/LiveClassesCta'
import Icon, { type IconName } from '@/components/ui/Icon'
import AdSlot from '@/components/ads/AdSlot'

type Tab = 'grammar' | 'vocab' | 'exercise' | 'skills'

// Auto-detects Latin-script runs (German words/phrases) inside Arabic prose
// and isolates their direction so punctuation doesn't scramble; ** markers
// (the data's inline-emphasis convention, e.g. "arbeit**e**st") are parsed
// into real <strong> — the data was never passed through a markdown
// renderer, so without this every "**" showed up as literal asterisks.
const LATIN_RUN = /"[^"]+"|„[^"]+(?:"|")|«[^»]+»|'[^']+'|[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9 ,.\-!?':;()]*[A-Za-zÄÖÜäöüß.!?]/g
const BOLD_SPAN = /\*\*(.+?)\*\*/g

function wrapLatinRuns(segment: string, keyPrefix: string): ReactNode[] {
  const parts: ReactNode[] = []
  let lastIndex = 0
  let match
  let key = 0
  LATIN_RUN.lastIndex = 0
  while ((match = LATIN_RUN.exec(segment)) !== null) {
    if (match.index > lastIndex) {
      parts.push(<span key={`${keyPrefix}-t${key++}`}>{segment.slice(lastIndex, match.index)}</span>)
    }
    parts.push(
      <bdi key={`${keyPrefix}-b${key++}`} dir="ltr" style={{ unicodeBidi: 'isolate' }}>
        {match[0]}
      </bdi>
    )
    lastIndex = LATIN_RUN.lastIndex
  }
  if (lastIndex < segment.length) {
    parts.push(<span key={`${keyPrefix}-t${key++}`}>{segment.slice(lastIndex)}</span>)
  }
  return parts
}

function BidiText({ text, className }: { text: string; className?: string }) {
  const out: ReactNode[] = []
  let lastIndex = 0
  let match
  let key = 0
  BOLD_SPAN.lastIndex = 0
  while ((match = BOLD_SPAN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      out.push(...wrapLatinRuns(text.slice(lastIndex, match.index), `p${key++}`))
    }
    out.push(<strong key={`s${key}`}>{wrapLatinRuns(match[1], `s${key++}`)}</strong>)
    lastIndex = BOLD_SPAN.lastIndex
  }
  if (lastIndex < text.length) {
    out.push(...wrapLatinRuns(text.slice(lastIndex), `p${key++}`))
  }
  return <span className={className}>{out}</span>
}

const GENDER_STYLES: Record<Gender, { bg: string; text: string; label: string }> = {
  der: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'der' },
  die: { bg: 'bg-pink-100', text: 'text-pink-700', label: 'die' },
  das: { bg: 'bg-green-100', text: 'text-green-700', label: 'das' },
  pl:  { bg: 'bg-purple-100', text: 'text-purple-700', label: 'pl.' },
}

const TABLE_HEADER_COLORS: Record<string, string> = {
  Nominativ: 'bg-blue-600 text-white',
  Akkusativ: 'bg-orange-500 text-white',
  Dativ: 'bg-purple-600 text-white',
  Genitiv: 'bg-red-600 text-white',
  Maskulin: 'bg-blue-500 text-white',
  Feminin: 'bg-pink-500 text-white',
  Neutrum: 'bg-green-600 text-white',
  Plural: 'bg-purple-500 text-white',
  ich: 'bg-green-600 text-white',
  du: 'bg-teal-600 text-white',
  er: 'bg-blue-600 text-white',
  sie: 'bg-pink-600 text-white',
  es: 'bg-gray-600 text-white',
  wir: 'bg-indigo-600 text-white',
  ihr: 'bg-orange-600 text-white',
  Sie: 'bg-red-700 text-white',
}

function GrammarTableRenderer({ table, sound }: { table: GrammarTable; sound?: (string | null)[] }) {
  return (
    <div className="my-4">
      {table.title && (
        <p className="text-sm font-semibold text-gray-600 mb-2"><BidiText text={table.title} /></p>
      )}
      <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
        <table className="w-full text-sm border-collapse" dir="ltr">
          <thead>
            <tr>
              {table.headers.map((h, i) => (
                <th
                  key={i}
                  className={`px-4 py-2.5 font-semibold text-center border-b border-white/20
                    ${TABLE_HEADER_COLORS[h] ?? 'bg-gray-700 text-white'}`}
                >
                  {h}
                </th>
              ))}
              {sound && <th className="bg-gray-700 border-b border-white/20" />}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, ri) => (
              <tr
                key={ri}
                className={`${ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'} ${row.highlight ? 'font-semibold bg-yellow-50' : ''}`}
              >
                {row.cells.map((cell, ci) => (
                  <td
                    key={ci}
                    className={`px-4 py-2.5 text-center border-b border-gray-100 text-gray-800
                      ${ci === 0 ? 'font-semibold text-gray-600 bg-gray-50' : ''}
                      ${row.highlight ? 'text-gray-900' : ''}`}
                  >
                    <BidiText text={cell} />
                  </td>
                ))}
                {sound && <td className="px-2 py-1.5 border-b border-gray-100">{sound[ri] && <AudioButton text={sound[ri]!} size="sm" whole />}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && (
        <p className="text-xs text-gray-500 mt-1.5 mr-1">📌 <BidiText text={table.note} /></p>
      )}
    </div>
  )
}

function VocabCard({ item, typeLabel }: { item: VocabItem; typeLabel: (t: string) => string }) {
  const g = item.gender ? GENDER_STYLES[item.gender] : null

  return (
    <div
      className="bg-white rounded-2xl border border-gray-200 p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {g && (
              <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${g.bg} ${g.text}`}>
                {g.label}
              </span>
            )}
            <span className="font-bold text-gray-900 text-lg leading-tight" dir="ltr">
              {item.german}
            </span>
            {item.plural && (
              <span className="text-xs text-gray-400" dir="ltr">· {item.plural}</span>
            )}
            <AudioButton text={item.german} size="sm" />
          </div>

          {item.type && (
            <span className="text-xs text-gray-400 mt-0.5 block">{typeLabel(item.type)}</span>
          )}

          <div className="mt-2">
            <span className="text-green-700 font-medium">{item.arabic}</span>
          </div>

          {item.example && (
            <div className="mt-2 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <p className="text-xs text-gray-500 italic flex-1" dir="ltr">{item.example}</p>
                <AudioButton text={item.example} size="sm" />
              </div>
              {item.exampleArabic && (
                <p className="text-xs text-gray-400 mt-0.5">{item.exampleArabic}</p>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default function LessonClient({
  lesson,
  level,
  nextLesson,
  warmUp,
  tableSound,
}: {
  lesson: Lesson
  /** Only these fields: the full level would send every lesson with the page. */
  level: Pick<Level, 'id' | 'color'>
  nextLesson: (Pick<Lesson, 'id' | 'title'> & { questions: number }) | null
  warmUp: WarmUpQuestion[]
  /** What to read aloud for each row of each grammar table. */
  tableSound?: (string | null)[][]
}) {
  const t = useTranslations('learnGerman.lesson')
  const tl = useTranslations('learnGerman')
  const tData = useTranslations('learnGerman.data')
  const lessonTitle = (() => { try { return tData(`lessons.${lesson.id}` as any) } catch { return lesson.title } })()
  const nextLessonTitle = nextLesson ? (() => { try { return tData(`lessons.${nextLesson.id}` as any) } catch { return nextLesson.title } })() : ''
  const locale = useLocale() as AppLocale
  const [tab, setTab] = useState<Tab>('grammar')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [matchingResults, setMatchingResults] = useState<Record<string, boolean>>({})
  // Speaking is voluntary: it counts only when the learner did it.
  const [spoken, setSpoken] = useState<Record<string, boolean>>({})
  // A new number makes every exercise start afresh.
  const [attempt, setAttempt] = useState(1)
  const exercisesRef = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)
  // Long exercise sets come in two halves, each corrected on its own.
  const [part, setPart] = useState<1 | 2>(1)
  const [firstDone, setFirstDone] = useState(false)
  const [allWords, setAllWords] = useState(false)
  const [vocabSearch, setVocabSearch] = useState('')
  const { completeLesson, saveLessonScore, isAdmin, isAuthed } = useProgress(level.id)

  // When the learner opened this lesson from their personal course
  // (/my-course passes ?from=course), the top-left "back" button and the
  // in-lesson next/finish links should return them to their course — not to
  // the generic public level page. Carry the marker forward on next-lesson
  // navigation so the whole in-course lesson flow stays inside the course.
  // Read the query flag after mount (via window.location, not useSearchParams)
  // so the page keeps full server-rendered content — no Suspense/SSG bailout —
  // and it resolves well before the user reaches for the back button.
  const tc = useTranslations('learnGerman.classroom')
  const [fromCourse, setFromCourse] = useState(false)
  useEffect(() => {
    try { setFromCourse(new URLSearchParams(window.location.search).get('from') === 'course') } catch { /* noop */ }
  }, [])
  const levelHome = `/learn-german/${level.id.toLowerCase()}`
  const backHref = fromCourse ? '/learn-german/my-course' : levelHome
  const lessonHref = (id: string) => `${levelHome}/${id}${fromCourse ? '?from=course' : ''}`
  // Exam-style Lesen/Hören/Schreiben devoirs attached to this lesson (A1–B1
  // have them; the tab hides itself on lessons without any).
  const devoirsState = useLessonDevoirs(level.id, lesson.id, locale)

  // The header (breadcrumb + title + tab bar) is tall and pinned; on a phone it
  // ate a big chunk of the reading area. Hide it while scrolling DOWN and slide
  // it back on the first upward scroll (or near the top), so the tabs stay one
  // small swipe away without permanently occupying space.
  const [headerHidden, setHeaderHidden] = useState(false)
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        const delta = y - lastY
        if (y < 80) setHeaderHidden(false)          // always visible near the top
        else if (delta > 6) setHeaderHidden(true)   // scrolling down → hide
        else if (delta < -6) setHeaderHidden(false) // scrolling up → reveal
        lastY = y
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Switching tabs swaps in a fresh section — bring the header back AND jump to
  // the top, otherwise the scroll position carried over from the previous tab
  // left you stranded partway down (often at the very bottom) of the new one.
  useEffect(() => {
    setHeaderHidden(false)
    try { window.scrollTo({ top: 0 }) } catch { /* noop */ }
  }, [tab])

  // Inside the live-classroom iframe (video call on a phone), the lesson panel
  // is tiny. The full breadcrumb + title banner wastes that space and the
  // scroll-hide animation misbehaves in the short iframe. When embedded, drop
  // the banner entirely and keep only a slim, always-visible tab bar.
  const [embedded, setEmbedded] = useState(false)
  useEffect(() => {
    try { setEmbedded(window.self !== window.top) } catch { setEmbedded(true) }
  }, [])

  function typeLabel(key: string): string {
    try { return t(`types.${key}` as any) } catch { return key }
  }

  const tabs: { id: Tab; labelKey: string; icon: IconName }[] = [
    { id: 'grammar', labelKey: 'grammar', icon: 'book' },
    { id: 'vocab', labelKey: 'vocab', icon: 'message' },
    { id: 'exercise', labelKey: 'exercise', icon: 'check-square' },
    ...(devoirsState.devoirs.length > 0
      ? [{ id: 'skills' as Tab, labelKey: 'skills', icon: 'target' as IconName }]
      : []),
  ]

  const questions = lesson.exercise.questions
  const half = questions.length > 12 ? Math.ceil(questions.length / 2) : 0
  const offset = half && part === 2 ? half : 0
  const shown = half ? questions.slice(offset, part === 1 ? half : undefined) : questions
  const core = coreWords(lesson)
  const partKey = `gg-part-${lesson.id}`

  // Whoever stopped after the first half goes on with the second.
  useEffect(() => {
    if (!half) return
    try {
      const saved = JSON.parse(localStorage.getItem(partKey) || 'null')
      if (!saved) return
      setAnswers(saved.answers ?? {}); setMatchingResults(saved.matching ?? {}); setSpoken(saved.spoken ?? {})
      setFirstDone(true); setPart(2)
    } catch { /* noop */ }
  }, [half, partKey])

  function checkFirstHalf() {
    setFirstDone(true)
    addLesson(lesson.id)
    try { localStorage.setItem(partKey, JSON.stringify({ answers, matching: matchingResults, spoken })) } catch { /* noop */ }
  }

  function calculateScore(list = questions) {
    let correct = 0
    let skipped = 0
    for (const q of list) {
      if (q.type === 'matching') {
        if (matchingResults[q.id]) correct++
      } else if (q.type === 'speaking') {
        if (spoken[q.id]) correct++
        else skipped++
      } else {
        if (isRight(answers[q.id] ?? '', q)) correct++
      }
    }
    const total = Math.max(1, list.length - skipped)
    return { correct, total, percent: Math.round((correct / total) * 100) }
  }

  const score = submitted ? calculateScore().percent : null

  function handleAnswer(questionId: string, value: string) {
    if (submitted || (firstDone && questions.findIndex((q) => q.id === questionId) < half)) return
    setAnswers(prev => ({ ...prev, [questionId]: value }))
  }

  function handleMatchingResult(questionId: string, correct: boolean) {
    setMatchingResults(prev => ({ ...prev, [questionId]: correct }))
  }

  function handleSubmit() {
    const nonMatchingNonSpeaking = questions.filter(q => q.type !== 'matching' && q.type !== 'speaking')
    if (nonMatchingNonSpeaking.some(q => !answers[q.id])) return
    const s = calculateScore().percent
    setSubmitted(true)
    addLesson(lesson.id)
    try { localStorage.removeItem(partKey) } catch { /* noop */ }
    saveLessonScore(lesson.id, s)
    if (s >= 70 || isAdmin) completeLesson(lesson.id, nextLesson?.id ?? null)
  }

  const isAnswered = (q: (typeof questions)[number]) => {
    if (q.type === 'matching') return matchingResults[q.id] !== undefined
    if (q.type === 'speaking') return true
    return !!answers[q.id]
  }
  const answeredCount = questions.filter(isAnswered).length
  const partReady = shown.every((q) => isAnswered(q) || q.type === 'matching')

  const filteredVocab = (allWords || vocabSearch ? lesson.vocabulary : core).filter(v =>
    !vocabSearch || v.german.toLowerCase().includes(vocabSearch.toLowerCase()) ||
    v.arabic.includes(vocabSearch)
  )

  function questionTypeLabel(type: string): string {
    if (type === 'multiple-choice') return t('exerciseCard.types.mcq')
    if (type === 'fill-blank')      return t('exerciseCard.types.fill')
    if (type === 'drag-drop')       return t('exerciseCard.types.drag')
    if (type === 'matching')        return t('exerciseCard.types.match')
    return t('exerciseCard.types.speak')
  }

  const done = submitted

  return (
    <div className="min-h-screen bg-gray-50" dir={dirFor(locale)}>

      {/* ── Header ── slides up out of view on scroll-down, back on scroll-up.
          Inside the classroom iframe (`embedded`) it collapses to just a slim,
          always-visible tab bar — no breadcrumb/title banner, no scroll-hide. */}
      <div className={`bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm ${embedded ? '' : `transition-transform duration-300 ease-out ${headerHidden ? '-translate-y-full' : 'translate-y-0'}`}`}>
        <div className={`max-w-3xl mx-auto px-4 ${embedded ? 'py-2' : 'py-4'}`}>
          {!embedded && (
          <div className="flex items-center gap-3 mb-3">
            <Link
              href={backHref}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-green-700 transition-colors"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
              {fromCourse ? tc('myCourseLink') : level.id}
            </Link>
            <span className="text-gray-300">/</span>
            <span className={`text-xs font-bold text-white px-2.5 py-1 rounded-lg ${level.color}`}>
              {level.id}
            </span>
          </div>
          )}

          {!embedded && (
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-snug">{lessonTitle}</h1>
              <p className="text-xs text-gray-400 mt-0.5">
                {t('meta', { n: lesson.order, vocab: lesson.vocabulary.length, q: questions.length })}
              </p>
            </div>
            <AudioButton text={lessonTitle} size="sm" className="mt-1 shrink-0" />
          </div>
          )}

          {/* Tab bar — wraps on narrow screens so all tabs stay visible
              and tappable on mobile (a nowrap row clipped tabs off-screen
              at 375px). */}
          <div className={`flex flex-wrap gap-2 ${embedded ? 'mt-0' : 'mt-4'}`}>
            {tabs.map((tb) => (
              <button
                key={tb.id}
                onClick={() => setTab(tb.id)}
                className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap
                  ${tab === tb.id
                    ? 'bg-green-700 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                <Icon name={tb.icon} size={15} /> {t(`tabs.${tb.labelKey}` as any)}
                {tb.id === 'vocab' && <span className="text-xs opacity-70">({lesson.vocabulary.length})</span>}
                {tb.id === 'exercise' && <span className="text-xs opacity-70">({questions.length})</span>}
                {tb.id === 'skills' && <span className="text-xs opacity-70">({devoirsState.devoirs.length})</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">

        {/* ══════════════════ GRAMMAR TAB ══════════════════ */}
        {tab === 'grammar' && (
          <div className="flex flex-col gap-6">

            {lesson.id === 'a1-00' && <FirstSteps lessonId={lesson.id} nextHref={nextLesson && lessonHref(nextLesson.id)} />}
            {warmUp.length > 0 && <WarmUp items={warmUp} />}
            <span id="letters" className="scroll-mt-24 -mb-6" />

            <div className={`rounded-2xl p-5 ${level.color} bg-opacity-10 border border-opacity-20`}
              style={{ backgroundColor: 'var(--tw-bg-opacity)' }}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${level.color} rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {level.id}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{lesson.grammar.title}</h2>
                  <p className="text-xs text-gray-500 mt-0.5">{t('grammarCard.subtitle')}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="text-gray-700 leading-relaxed text-sm whitespace-pre-line">
                <BidiText text={lesson.grammar.content} />
              </div>
            </div>

            {lesson.grammar.tables && lesson.grammar.tables.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 className="font-bold text-gray-800 mb-1 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center"><Icon name="list" size={14} /></span>
                  {t('grammarCard.tables')}
                </h3>
                {lesson.grammar.tables.map((table, i) => (
                  <GrammarTableRenderer key={i} table={table} sound={tableSound?.[i]?.some(Boolean) ? tableSound[i] : undefined} />
                ))}
              </div>
            )}

            <AdSlot placement="mid" />

            {lesson.grammar.rules && lesson.grammar.rules.length > 0 && (
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <span className="w-6 h-6 bg-orange-100 text-orange-700 rounded-lg flex items-center justify-center"><Icon name="pin" size={14} /></span>
                  {t('grammarCard.rules')}
                </h3>
                {lesson.grammar.rules.map((rule, i) => (
                  <div key={i} className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                    <p className="font-semibold text-orange-900 text-sm mb-2">
                      <BidiText text={rule.rule} />
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="bg-white border border-orange-200 text-orange-800 text-sm px-3 py-1 rounded-lg font-medium" dir="ltr">
                        <BidiText text={rule.example} />
                      </span>
                      <AudioButton text={rule.example} size="sm" />
                      <span className="text-gray-500 text-sm">← <BidiText text={rule.translation} /></span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {lesson.grammar.tip && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5 flex gap-3">
                <span className="shrink-0 text-yellow-600 mt-0.5"><Icon name="lightbulb" size={22} /></span>
                <div>
                  <p className="font-bold text-yellow-900 text-sm mb-1">{t('grammarCard.tipTitle')}</p>
                  <p className="text-yellow-800 text-sm leading-relaxed">
                    <BidiText text={lesson.grammar.tip} />
                  </p>
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-green-100 text-green-700 rounded-lg flex items-center justify-center"><Icon name="pen" size={14} /></span>
                {t('grammarCard.examples')}
              </h3>
              <div className="flex flex-col gap-3">
                {lesson.grammar.examples.map((ex, i) => (
                  <div key={i} className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-xl px-4 py-3">
                    <span className="w-6 h-6 bg-green-700 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-gray-800 text-sm flex-1" dir="ltr"><BidiText text={ex} /></p>
                    <AudioButton text={ex} size="sm" />
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setTab('vocab')}
              className="w-full bg-green-700 text-white rounded-2xl py-4 font-semibold hover:bg-green-800 transition-colors flex items-center justify-center gap-2"
            >
              {t('grammarCard.nextVocab')}
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/></svg>
            </button>
          </div>
        )}

        {/* ══════════════════ VOCAB TAB ══════════════════ */}
        {tab === 'vocab' && (
          <div className="flex flex-col gap-4">

            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{t('vocabCard.heading')}</h2>
                <p className="text-xs text-gray-500">{allWords || core.length === lesson.vocabulary.length ? t('vocabCard.sub', { n: lesson.vocabulary.length }) : tl('words.core')}</p>
              </div>
              <input
                type="text"
                placeholder={t('vocabCard.searchPh')}
                value={vocabSearch}
                onChange={e => setVocabSearch(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-green-400 w-44"
              />
            </div>

            {/* Gender legend */}
            <div className="flex items-center gap-3 flex-wrap">
              {(Object.entries(GENDER_STYLES) as [Gender, typeof GENDER_STYLES[Gender]][]).map(([g, s]) => (
                <span key={g} className={`text-xs px-2.5 py-1 rounded-md font-semibold ${s.bg} ${s.text}`}>
                  {s.label} — {t(`vocabCard.gender.${g}` as any)}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredVocab.map((item, i) => (
                <VocabCard key={i} item={item} typeLabel={typeLabel} />
              ))}
            </div>

            {!vocabSearch && core.length < lesson.vocabulary.length && (
              <button type="button" onClick={() => setAllWords(!allWords)} className="self-center rounded-full border-2 border-gray-200 bg-white px-6 py-2.5 text-sm font-semibold text-gray-700 hover:border-green-400">
                {allWords ? tl('words.less') : tl('words.more', { n: lesson.vocabulary.length - core.length })}
              </button>
            )}

            {filteredVocab.length === 0 && (
              <p className="text-center text-gray-400 py-8">{t('vocabCard.noResults')}</p>
            )}

            <button
              onClick={() => setTab('exercise')}
              className="w-full bg-green-700 text-white rounded-2xl py-4 font-semibold hover:bg-green-800 transition-colors flex items-center justify-center gap-2 mt-2"
            >
              {t('vocabCard.nextEx')}
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/></svg>
            </button>
          </div>
        )}

        {/* ══════════════════ EXERCISE TAB ══════════════════ */}
        {tab === 'exercise' && (
          <div ref={exercisesRef} className="flex flex-col gap-6 scroll-mt-24">

            <div className="bg-white rounded-2xl border border-gray-200 p-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-semibold text-gray-700">{t('exerciseCard.progress')}</span>
                <span className="text-gray-400">{answeredCount} / {questions.length}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div
                  className="bg-green-500 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${(answeredCount / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {half > 0 && (
              <div className="flex gap-2">
                {([1, 2] as const).map((p) => (
                  <button
                    key={p} type="button" disabled={p === 2 && !firstDone && !submitted} aria-pressed={part === p}
                    onClick={() => setPart(p)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold disabled:opacity-50 ${part === p ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-700'}`}
                  >
                    {tl('parts.part', { n: p })}
                  </button>
                ))}
              </div>
            )}

            {shown.map((q, k) => {
              const i = offset + k
              const submitted = done || (firstDone && i < half)
              const selected = answers[q.id] ?? ''
              const isCorrect = submitted && q.type !== 'matching' && q.type !== 'speaking' &&
                isRight(selected, q)
              const isWrong = submitted && q.type !== 'matching' && q.type !== 'speaking' && !isCorrect

              return (
                <div
                  key={`${attempt}-${q.id}`}
                  className={`bg-white rounded-2xl border-2 p-5 transition-all
                    ${submitted && q.type !== 'speaking'
                      ? isCorrect || matchingResults[q.id] ? 'border-green-300' : 'border-red-300'
                      : 'border-gray-200'
                    }`}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5
                      ${submitted && q.type !== 'speaking'
                        ? isCorrect || matchingResults[q.id] ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                        : 'bg-gray-100 text-gray-600'
                      }`}>
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium
                          ${q.type === 'multiple-choice' ? 'bg-blue-50 text-blue-600' :
                            q.type === 'fill-blank' ? 'bg-orange-50 text-orange-600' :
                            q.type === 'drag-drop' ? 'bg-purple-50 text-purple-600' :
                            q.type === 'matching' ? 'bg-teal-50 text-teal-600' :
                            'bg-pink-50 text-pink-600'}`}>
                          {questionTypeLabel(q.type)}
                        </span>
                        {q.audioPrompt && <AudioButton text={q.audioPrompt} size="sm" whole />}
                      </div>
                      <p className="font-semibold text-gray-900 mt-1.5 text-sm leading-relaxed">
                        <BidiText text={q.question} />
                      </p>
                      {q.hint && !submitted && (
                        <p className="text-xs text-gray-400 mt-1"><BidiText text={q.hint} /></p>
                      )}
                    </div>
                  </div>

                  {q.type === 'multiple-choice' && (
                    <div className="flex flex-col gap-2 mr-10">
                      {q.options?.map((opt) => {
                        const isSel = selected === opt
                        const isAns = opt === q.answer
                        let cls = 'border-gray-200 text-gray-700 hover:border-green-400 hover:bg-green-50'
                        if (isSel && !submitted) cls = 'border-green-600 bg-green-50 text-green-800 font-medium'
                        if (submitted && isAns) cls = 'border-green-500 bg-green-50 text-green-800 font-medium'
                        if (submitted && isSel && !isAns) cls = 'border-red-400 bg-red-50 text-red-700'
                        return (
                          <button
                            key={opt}
                            onClick={() => handleAnswer(q.id, opt)}
                            className={`w-full text-right border-2 rounded-xl px-4 py-3 text-sm transition-all ${cls}`}
                          >
                            {submitted && isAns && <span className="ml-2">✓</span>}
                            {submitted && isSel && !isAns && <span className="ml-2">✗</span>}
                            <span dir="ltr">{opt}</span>
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {q.type === 'fill-blank' && (
                    <div className="mr-10">
                      <input
                        type="text"
                        value={selected}
                        onChange={e => !submitted && handleAnswer(q.id, e.target.value)}
                        placeholder={t('exerciseCard.fillPh')}
                        className={`w-full border-2 rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors
                          ${submitted
                            ? isCorrect
                              ? 'border-green-500 bg-green-50 text-green-800'
                              : 'border-red-400 bg-red-50 text-red-700'
                            : 'border-gray-300 focus:border-green-500 text-gray-900'
                          }`}
                        dir="ltr"
                      />
                      {submitted && isWrong && (
                        <p className="text-sm text-green-700 mt-2">{t('exerciseCard.correctAnswer')}<strong dir="ltr">{q.answer}</strong></p>
                      )}
                      {submitted && isCorrect && (
                        <p className="text-sm text-green-600 mt-2">{t('exerciseCard.correct')}</p>
                      )}
                    </div>
                  )}

                  {q.type === 'drag-drop' && q.words && (
                    <div className="mr-10">
                      <DragDropExercise
                        words={q.words}
                        question={q}
                        submitted={submitted}
                        onCorrect={() => {}}
                        onAnswer={val => handleAnswer(q.id, val)}
                      />
                    </div>
                  )}

                  {q.type === 'matching' && q.pairs && (
                    <div className="mr-4">
                      <MatchingExercise
                        pairs={q.pairs}
                        submitted={submitted}
                        onAnswer={correct => handleMatchingResult(q.id, correct)}
                      />
                    </div>
                  )}

                  {q.type === 'speaking' && (
                    <div className="mr-10">
                      <SpeakingExercise
                        target={q.answer}
                        hint={q.hint}
                        onResult={(ok) => { if (!submitted) setSpoken((prev) => ({ ...prev, [q.id]: ok })) }}
                      />
                    </div>
                  )}
                </div>
              )
            })}

            {half > 0 && part === 1 && !submitted && (firstDone ? (
              <div className="rounded-3xl p-8 text-center border-2 bg-green-50 border-green-200">
                <p className="text-xl font-bold text-green-800">{tl('parts.half', { right: calculateScore(shown).correct, total: calculateScore(shown).total })}</p>
                <p className="text-gray-700 text-sm mt-2 mb-5">{tl('parts.pause')}</p>
                <button
                  type="button"
                  onClick={() => { setPart(2); exercisesRef.current?.scrollIntoView({ behavior: 'smooth' }) }}
                  className="bg-green-700 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-green-800"
                >
                  {tl('parts.go')}
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button" onClick={checkFirstHalf} disabled={!partReady}
                  className="w-full bg-green-700 text-white rounded-2xl py-4 font-semibold hover:bg-green-800 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {tl('parts.check')}
                </button>
                {!partReady && <p className="text-center text-sm text-gray-500 -mt-3">{tl('parts.missing')}</p>}
              </>
            ))}

            {half > 0 && part === 1 && !submitted ? null : !submitted ? (
              <button
                onClick={handleSubmit}
                disabled={answeredCount < questions.filter(q => q.type !== 'matching' && q.type !== 'speaking').length}
                className="w-full bg-green-700 text-white rounded-2xl py-4 font-semibold hover:bg-green-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t('exerciseCard.submit', { done: answeredCount, total: questions.length })}
              </button>
            ) : (
              <div className={`rounded-3xl p-8 text-center border-2 ${score! >= 70 ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'}`}>
                <div className={`mb-4 flex justify-center ${score! >= 70 ? 'text-green-600' : 'text-orange-500'}`}>
                  <Icon name={score! >= 70 ? 'trophy' : 'flame'} size={40} />
                </div>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className={`text-4xl font-black ${score! >= 70 ? 'text-green-700' : 'text-orange-600'}`}>
                    {score}%
                  </div>
                  <svg viewBox="0 0 36 36" className="w-12 h-12 -rotate-90">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="3"/>
                    <circle
                      cx="18" cy="18" r="15.9" fill="none"
                      stroke={score! >= 70 ? '#16a34a' : '#f97316'} strokeWidth="3"
                      strokeDasharray={`${score} ${100 - score!}`}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">
                  {score! >= 90 ? t('exerciseCard.scoreExcellent') :
                   score! >= 70 ? t('exerciseCard.scorePass') :
                   t('exerciseCard.scoreRetry')}
                </p>

                {nextLesson && score! >= 70 && (
                  <p className="text-gray-600 text-sm mt-3">{tl('end.next', { min: nextLesson.questions > 12 ? 15 : 8 })}</p>
                )}
                <p className="text-gray-600 text-sm mt-1">{tl('end.tomorrow')} <Link href="/learn-german#words" className="font-semibold text-green-700 underline">{tl('daily.open')}</Link></p>

                <div className="flex flex-wrap gap-3 justify-center mt-5">
                  {devoirsState.devoirs.length > 0 && (
                    <button
                      onClick={() => { setTab('skills'); window.scrollTo({ top: 0 }) }}
                      className="inline-flex items-center gap-2 bg-white border-2 border-green-600 text-green-700 px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-green-50"
                    >
                      <Icon name="target" size={15} /> {t('exerciseCard.trySkills')}
                    </button>
                  )}
                  {isAuthed && (
                    <Link
                      href="/learn-german/results"
                      className="inline-flex items-center gap-2 bg-white border-2 border-gray-200 text-gray-700 px-6 py-2.5 rounded-full text-sm font-semibold hover:border-green-400"
                    >
                      <Icon name="bar-chart" size={15} /> {t('exerciseCard.myResults')}
                    </Link>
                  )}
                  {nextLesson && score! >= 70 && (
                    <Link
                      href={lessonHref(nextLesson.id)}
                      className="bg-green-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-green-800"
                    >
                      {t('exerciseCard.nextLesson', { title: nextLessonTitle })}
                    </Link>
                  )}
                  {!nextLesson && score! >= 70 && (
                    <Link
                      href={backHref}
                      className="bg-green-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-green-800"
                    >
                      {t('exerciseCard.levelDone')}
                    </Link>
                  )}
                  <button
                    onClick={() => exercisesRef.current?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-6 py-2.5 rounded-full text-sm font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200"
                  >
                    {t('exerciseCard.reviewAnswers')}
                  </button>
                  <button
                    onClick={() => {
                      setSubmitted(false); setAnswers({}); setMatchingResults({}); setSpoken({}); setAttempt((n) => n + 1)
                      setFirstDone(false); setPart(1)
                      exercisesRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className={`px-6 py-2.5 rounded-full text-sm font-semibold
                      ${score! < 70
                        ? 'bg-orange-500 text-white hover:bg-orange-600'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    {t('exerciseCard.tryAgain')}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══════════════════ SKILLS TAB (Lesen · Hören · Schreiben) ══════════════════ */}
        {tab === 'skills' && (
          <LessonSkills
            devoirs={devoirsState.devoirs}
            subScores={devoirsState.subScores}
            onGraded={devoirsState.setScore}
            isAuthed={devoirsState.isAuthed}
            locale={locale}
          />
        )}

        {/* Live-classes CTA — the lessons are the site's top-of-funnel, so
            every one of them advertises the paid course. Self-gates: shows
            only in Morocco after launch (admins preview anywhere). */}
        <div className="mt-10">
          <LiveClassesCta locale={locale} />
        </div>
      </div>
    </div>
  )
}

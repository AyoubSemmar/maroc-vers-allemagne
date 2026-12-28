'use client'

import { Fragment, useEffect } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { bare, onward } from '@/lib/learn-german/arrow'
import { setMark } from '@/lib/pageMarks'
import { Link } from '@/i18n/navigation'
import Icon from '@/components/ui/Icon'
import { useProgress } from '@/lib/useProgress'
import type { Level } from '@/lib/german-data/types'
import WritingExercise from './WritingExercise'
import ReadingExercise from './ReadingExercise'
import LevelVideos from './LevelVideos'
import type { WritingLevel } from '@/lib/writingExerciseData'
import type { ReadingLevel } from '@/lib/readingExerciseData'
import AdSlot from '@/components/ads/AdSlot'

/** Only what a row needs: the full level (every text of every lesson) would
 *  otherwise be sent to the browser with the page. */
export type LessonRow = { id: string; order: number; title: string; words: number; questions: number; deep?: boolean }

export default function LessonsList({ level }: { level: { id: Level['id']; lessons: LessonRow[] } }) {
  const t = useTranslations('learnGerman.level')
  const tLevels = useTranslations('learnGerman.levels')
  const locale = useLocale()
  const tData = useTranslations('learnGerman.data')
  const { isLessonCompleted, completedCount, loaded, isAuthed } = useProgress(level.id)

  // The sign-in cookie may be too old: correct the mark once we know.
  useEffect(() => { if (loaded) setMark('member', isAuthed) }, [loaded, isAuthed])

  // next-intl returns the raw key (not a throw) when a title is missing, so a
  // try/catch never triggers the fallback — check existence explicitly and
  // fall back to the lesson's own title from the data, so a not-yet-translated
  // lesson never shows a raw "learnGerman.data.lessons.x" key.
  const lessonTitle = (id: string, fallback: string) =>
    !level.lessons.find((l) => l.id === id)?.deep && tData.has(`lessons.${id}` as any) ? tData(`lessons.${id}` as any) : fallback

  const total = level.lessons.length
  const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0
  const resumeLesson = level.lessons.find((l) => !isLessonCompleted(l.id))

  // The rows render on the server too, so Google and slow phones get the links;
  // progress and the sign-in hint follow once the saved progress is loaded.
  return (
    <div className="lg-lessons">
      {/* Top progress + Resume */}
      <div className="lg-lessons-progress">
        <div className="lg-lessons-progress-row">
          <span className="lg-lessons-progress-label">{t('progress')}</span>
          <span className="lg-lessons-progress-num">{t('progressCount', { done: completedCount, total })}</span>
        </div>
        <div className="lg-lessons-progress-bar">
          <div className="lg-lessons-progress-fill" style={{ width: `${pct}%` }} />
        </div>

        {/* Always there, so the list below never moves: start, later resume. */}
        {resumeLesson && (
          <Link
            href={`/learn-german/${level.id.toLowerCase()}/${resumeLesson.id}`}
            className="lg-resume-cta"
          >
            <Icon name="play" size={13} /> {completedCount > 0
              ? bare(t('resumeHere', { title: lessonTitle(resumeLesson.id, resumeLesson.title) }))
              : `${bare(tLevels('start'))}: ${lessonTitle(resumeLesson.id, resumeLesson.title)}`}
          </Link>
        )}

        <Link href="/learn-german/results" className="lg-results-link only-member">
          <Icon name="bar-chart" size={15} /> {t('resultsCta')}
        </Link>
      </div>

      {/* Auth nudge — only for unauthed users */}
        <div className="lg-auth-nudge only-guest">
          <span aria-hidden><Icon name="lock" size={26} /></span>
          <div>
            <h3>{t('authNudgeTitle') ?? 'Sign in to save your progress'}</h3>
            <p>{t('authNudgeBody') ?? 'All German lessons are 100% free. Create a free account so we can save where you left off and sync across your devices.'}</p>
          </div>
          <Link href={`/login?next=${encodeURIComponent(`/${locale}/learn-german/${level.id.toLowerCase()}`)}`} className="lg-auth-nudge-btn">
            {t('authNudgeCta') ?? 'Sign in'}
          </Link>
        </div>

      {/* Lessons — every lesson is open, in any order. */}
      <ul className="lg-lessons-list" data-level={level.id}>
        {level.lessons.map((lesson, index) => {
          const completed = isLessonCompleted(lesson.id)
          const isCurrent = resumeLesson?.id === lesson.id && completedCount > 0

          return (
            <Fragment key={lesson.id}>
            {index === Math.floor(level.lessons.length / 2) && <li><AdSlot placement="mid" /></li>}
            <li>
              <Link
                href={`/learn-german/${level.id.toLowerCase()}/${lesson.id}`}
                className={`lg-lesson-row${isCurrent ? ' is-current' : ''}${completed ? ' is-completed' : ''}`}
              >
                <div className="lg-lesson-num">
                  {completed ? '✓' : lesson.order}
                </div>
                <div className="lg-lesson-body">
                  <h4 className="lg-lesson-title">{lessonTitle(lesson.id, lesson.title)}</h4>
                  <div className="lg-lesson-meta">
                    <span>{t('lessonMeta.grammar')}</span>
                    <span>{t('lessonMeta.vocab', { n: lesson.words })}</span>
                    <span>{t('lessonMeta.exercise', { n: lesson.questions })}</span>
                  </div>
                </div>
                <span className="lg-lesson-arrow">
                  {completed ? '✓' : onward(locale)}
                </span>
              </Link>
            </li>
            </Fragment>
          )
        })}
      </ul>

      {/* Daily reading exercise — fresh AI-generated text + MCQs every UTC day. */}
      <ReadingExercise level={level.id as ReadingLevel} />

      {/* Daily writing exercise — one chance per UTC day per level. */}
      <WritingExercise level={level.id as WritingLevel} />

      {/* Level video playlist — one curated YouTube playlist per level. */}
      <LevelVideos level={level.id} />
    </div>
  )
}

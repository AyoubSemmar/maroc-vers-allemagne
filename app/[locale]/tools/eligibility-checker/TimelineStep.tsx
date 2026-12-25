'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { calculate, fmtMonths, type IntensityKey, type LevelKey, type PathKey } from '@/lib/migrationTimelineData'
import { toolIntl } from '@/lib/toolStrings'

// Last step of the eligibility check: how long each part takes from today on.
// It uses the answers given above and asks only for what is missing.
const INTENSITIES: IntensityKey[] = ['slow', 'normal', 'intensive']
const COLOR = { german: '#2f9e6a', application: '#c98a1b', visa: '#d0552f', relocation: '#9c4a94' }

type Props = { locale: string; path: PathKey; level: string; placeSecured: boolean; english: boolean }

export default function TimelineStep({ locale, path, level, placeSecured, english }: Props) {
  const t = useTranslations('migrationTimeline')
  const [intensity, setIntensity] = useState<IntensityKey>('normal')
  const [vorab, setVorab] = useState(false)
  const [today] = useState(() => new Date())

  const currentLevel = (level === 'C1' ? 'B2' : level) as LevelKey
  const plan = calculate({ path, currentLevel, intensity, vorab, placeSecured, noGermanNeeded: english })
  const month = new Intl.DateTimeFormat(toolIntl(locale), { month: 'short', year: 'numeric' })
  const after = (months: number) => {
    const d = new Date(today.getFullYear(), today.getMonth(), 1)
    d.setMonth(d.getMonth() + Math.round(months))
    return month.format(d)
  }
  let fast = 0
  let slow = 0
  const phases = plan.phases.filter((p) => p.range.max > 0).map((p) => {
    fast += p.range.min
    slow += p.range.max
    return { ...p, done: after(fast) === after(slow) ? after(fast) : `${after(fast)} – ${after(slow)}` }
  })
  const learns = phases[0]?.key === 'german'

  return (
    <section className="ec-section" id="timeline">
      <h2 className="ec-block-title">🗓️ {t('resultEyebrow')}</h2>
      <p className="ec-time-total">
        {fmtMonths(plan.totalFast)}–{fmtMonths(plan.totalSlow)} {t('months')}
        <span>{t('startToday')}</span>
      </p>

      {learns && (
        <div className="ec-field">
          <span className="ec-label">⚡ {t('intensityLabel')}</span>
          <div className="ec-time-choice">
            {INTENSITIES.map((i) => (
              <button key={i} type="button" aria-pressed={intensity === i} onClick={() => setIntensity(i)}>
                <b>{t(`intensity.${i}.name`)}</b>
                <small>{t(`intensity.${i}.sub`)}</small>
              </button>
            ))}
          </div>
        </div>
      )}
      {path === 'ausbildung' && (
        <label className="ec-time-check">
          <input type="checkbox" checked={vorab} onChange={(e) => setVorab(e.target.checked)} />
          {t('vorabLabel')}
        </label>
      )}

      <ol className="ec-time-list">
        {phases.map((p) => (
          <li key={p.key}>
            <i style={{ background: COLOR[p.key] }} aria-hidden />
            <span className="ec-time-name">
              {t(`phase.${p.key}`)}
              {p.detail && <small dir="ltr">{p.detail}</small>}
            </span>
            <span className="ec-time-long">{p.range.min === p.range.max ? fmtMonths(p.range.max) : `${fmtMonths(p.range.min)}–${fmtMonths(p.range.max)}`} {t('mo')}</span>
            <strong>✓ {p.done}</strong>
          </li>
        ))}
      </ol>
      <p className="ec-time-note">{t('note')}</p>
    </section>
  )
}

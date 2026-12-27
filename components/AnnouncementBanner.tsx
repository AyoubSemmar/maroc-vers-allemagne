'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { BANNER_KEY, setMark } from '@/lib/pageMarks'

const ROTATE_MS = 5000

export default function AnnouncementBanner() {
  const t = useTranslations('landing.banner')
  // messages is an array of strings — use raw to get the array
  const raw = useTranslations('landing.banner')
  const messages = (raw.raw('messages') as string[]) ?? []

  // Drawn on the server too. Whoever closed it has data-nobanner on <html>
  // before the first paint (lib/pageMarks.ts), so the page never jumps.
  const [visible, setVisible] = useState(true)
  const [idx, setIdx] = useState(0)
  const [turned, setTurned] = useState(false) // the first message stands still

  useEffect(() => {
    try {
      if (localStorage.getItem(BANNER_KEY) === '1') setVisible(false)
    } catch { /* private mode: keep it */ }
  }, [])

  useEffect(() => {
    if (!visible || messages.length < 2) return
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % messages.length)
      setTurned(true)
    }, ROTATE_MS)
    return () => window.clearInterval(id)
  }, [visible, messages.length])

  if (!visible || messages.length === 0) return null

  function dismiss() {
    try {
      localStorage.setItem(BANNER_KEY, '1')
    } catch {}
    setMark('nobanner', true)
    setVisible(false)
  }

  return (
    <div className="announce-banner" role="region" aria-label="Announcements" data-nosnippet>
      <div className="announce-inner">
        {/* All messages share one cell: the bar is always as high as the longest. */}
        <span className="announce-msgs">
          {messages.map((m, i) => (
            <span key={i} className={`announce-msg${i === idx ? ' on' : ''}${turned ? ' turn' : ''}`} aria-hidden={i !== idx}>{m}</span>
          ))}
        </span>
        <div className="announce-dots" aria-hidden>
          {messages.map((_, i) => (
            <span
              key={i}
              className={`announce-dot ${i === idx ? 'on' : ''}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={dismiss}
          className="announce-close"
          aria-label={t('dismiss')}
          title={t('dismiss')}
        >
          ×
        </button>
      </div>
    </div>
  )
}

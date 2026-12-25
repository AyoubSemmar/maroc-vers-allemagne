'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { searchSite, type SearchEntry } from '@/lib/siteSearch'
import './search.css'

const cache = new Map<string, Promise<SearchEntry[]>>()
function loadIndex(locale: string): Promise<SearchEntry[]> {
  let p = cache.get(locale)
  if (!p) {
    p = fetch(`/api/search-index/${locale}`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
    p.catch(() => cache.delete(locale))
    cache.set(locale, p)
  }
  return p
}

function track(term: string, results: number, locale: string) {
  try {
    fetch('/api/track', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
      // ref 'none' marks a search without results: a free list of missing topics.
      body: JSON.stringify({ type: 'search', term, locale, ref: results ? null : 'none' }),
    }).catch(() => {})
  } catch {}
}

const ICON = { page: '🧭', tool: '🧮', lesson: '🎧', guide: '📄' } as const
const POPULAR = ['/tools/chancenkarte-calculator', '/tools/brutto-netto-rechner', '/tools/sperrkonto-calculator', '/tools/german-grade-calculator']

/** Search field with results below it. Used in the menu window and on /search. */
export default function SiteSearch({ initial = '', autoFocus = false, onNavigate }: { initial?: string; autoFocus?: boolean; onNavigate?: () => void }) {
  const t = useTranslations('search')
  const locale = useLocale()
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [q, setQ] = useState(initial)
  const [index, setIndex] = useState<SearchEntry[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [all, setAll] = useState(false)

  useEffect(() => { setQ(initial) }, [initial])
  useEffect(() => { if (autoFocus) input.current?.focus() }, [autoFocus])
  useEffect(() => {
    let on = true
    loadIndex(locale).then((i) => on && setIndex(i)).catch(() => on && setFailed(true))
    return () => { on = false }
  }, [locale])

  const term = q.trim()
  const res = useMemo(() => (index && term.length > 0 ? searchSite(index, term) : null), [index, term])
  useEffect(() => { setAll(false) }, [term])

  // Note what was searched (and found nothing) once the reader stops typing.
  useEffect(() => {
    if (!res || term.length < 3) return
    const timer = window.setTimeout(() => track(term.slice(0, 80), res.exact ? res.hits.length : 0, locale), 1500)
    return () => window.clearTimeout(timer)
  }, [res, term, locale])

  const popular = index?.filter((e) => POPULAR.includes(e.h)) ?? []
  const shown = res ? (all ? res.hits : res.hits.slice(0, 12)) : []

  const row = (e: SearchEntry) => (
    <li key={e.h}>
      <Link href={e.h as any} className="ss-hit" onClick={onNavigate}>
        <span aria-hidden>{ICON[e.k]}</span>
        <span>
          <strong>{e.t}</strong>
          <small>{e.k === 'lesson' ? `${t('lesson')} · ${e.c}` : e.k === 'tool' ? `${t('tool')}${e.d ? ` · ${e.d}` : ''}` : e.k === 'guide' ? e.c : t('topic')}</small>
        </span>
      </Link>
    </li>
  )

  return (
    <div className="ss" role="search">
      <label htmlFor={id} className="ss-label">{t('label')}</label>
      <input
        ref={input} id={id} type="search" enterKeyHint="search" autoComplete="off" maxLength={80}
        className="ss-input" placeholder={t('placeholder')} value={q} onChange={(e) => setQ(e.target.value)}
      />
      <p className="ss-status" role="status">
        {failed ? t('failed') : !term ? '' : !res ? '…' : !res.hits.length ? t('emptyTitle', { q: term }) : res.exact ? t('count', { n: res.hits.length }) : t('close')}
      </p>
      {shown.length > 0 && <ul className="ss-list">{shown.map(row)}</ul>}
      {res && !all && res.hits.length > shown.length && (
        <button type="button" className="ss-more" onClick={() => setAll(true)}>{t('more', { n: res.hits.length })}</button>
      )}
      {(!term || (res && !res.hits.length)) && popular.length > 0 && (
        <>
          {!!term && <p className="ss-hint">{t('emptySub')}</p>}
          <h2 className="ss-h">{t('popular')}</h2>
          <ul className="ss-list">{popular.map(row)}</ul>
        </>
      )}
      {failed && <p className="ss-hint"><Link href="/articles" onClick={onNavigate}>{t('browse')}</Link></p>}
    </div>
  )
}

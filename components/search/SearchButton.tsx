'use client'

import { useTranslations } from 'next-intl'

/** Looks like a search field; opens the search window of the menu. */
export default function SearchButton({ className = '' }: { className?: string }) {
  const t = useTranslations('search')
  return (
    <button type="button" className={`search-btn ${className}`} aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event('gg-open-search'))}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <span>{t('placeholder')}</span>
    </button>
  )
}

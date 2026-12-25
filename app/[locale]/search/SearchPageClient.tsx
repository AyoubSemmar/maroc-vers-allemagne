'use client'

import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'
import { dirFor, type AppLocale } from '@/i18n/routing'
import SiteSearch from '@/components/search/SiteSearch'

export default function SearchPageClient() {
  const locale = useLocale() as AppLocale
  const [q, setQ] = useState('')
  useEffect(() => { setQ(new URLSearchParams(window.location.search).get('q')?.slice(0, 80) ?? '') }, [])
  return (
    <div dir={dirFor(locale)} style={{ maxWidth: 760, margin: '0 auto', padding: '32px 16px 64px', minHeight: '70vh' }}>
      <SiteSearch initial={q} autoFocus />
    </div>
  )
}

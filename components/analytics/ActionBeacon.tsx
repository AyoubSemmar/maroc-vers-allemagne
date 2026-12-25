'use client'

import { useEffect } from 'react'
import { usePathname } from '@/i18n/navigation'
import { useLocale } from 'next-intl'

// Counts three actions with one listener on the document, so a new tool or
// partner link is measured without any code of its own: the first use of a
// tool, the link followed from a tool, and clicks on partner links
// (rel="sponsored") anywhere. What people type or choose is never sent.
export default function ActionBeacon() {
  const pathname = usePathname()
  const locale = useLocale()

  useEffect(() => {
    const onTool = /^\/tools\/[\w-]+/.test(pathname)
    let used = false
    const send = (type: string, term?: string) => {
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, path: pathname, term, locale }),
        keepalive: true,
      }).catch(() => {})
    }
    const use = (e: Event) => {
      const el = e.target instanceof Element ? e.target : null
      if (used || !onTool || !el?.closest('main') || el.closest('a, form[action], [data-no-count]')) return
      if (e.type === 'click' && !el.closest('button, [role=button], label')) return
      used = true
      send('tool_use')
    }
    const click = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null
      if (!link) return use(e)
      if (link.relList.contains('sponsored')) return send('partner_click', link.hostname)
      if (!onTool || !link.closest('main')) return
      const target = link.hostname === location.hostname ? link.pathname.replace(/^\/[a-z]{2}(?=\/|$)/, '') : link.hostname
      if (target && target !== '/tools' && target !== pathname) send('next_step', target)
    }
    document.addEventListener('input', use, true)
    document.addEventListener('click', click, true)
    return () => {
      document.removeEventListener('input', use, true)
      document.removeEventListener('click', click, true)
    }
  }, [pathname, locale])

  return null
}

'use client'

import { useEffect, useRef } from 'react'

// Microsoft Clarity — heatmaps + session recordings for spotting bugs and
// abnormal user behaviour. Project: "GoGermany" (clarity.microsoft.com).
//
// Clarity records sessions (personal data under GDPR), so it is loaded ONLY
// after the visitor accepts all cookies (localStorage 'cookie-consent' ===
// 'all'), matching the Meta Pixel / Google Consent Mode posture on this site.
// The cookie banner dispatches 'gg-consent-updated' when the choice changes,
// so accepting later starts Clarity without a reload. Once loaded, Clarity
// tracks SPA route changes on its own — no per-navigation hook needed.
const CLARITY_ID = 'zw2y6q0r44'

function loadClarity() {
  const w = window as any
  if (w.clarity) return
  ;(function (c: any, l: Document, a: string, r: string, i: string) {
    c[a] =
      c[a] ||
      function () {
        ;(c[a].q = c[a].q || []).push(arguments)
      }
    const t = l.createElement(r) as HTMLScriptElement
    t.async = true
    t.src = 'https://www.clarity.ms/tag/' + i
    const y = l.getElementsByTagName(r)[0]
    y.parentNode?.insertBefore(t, y)
  })(w, document, 'clarity', 'script', CLARITY_ID)
  // We only reach here after explicit cookie consent, so tell Clarity so.
  try {
    w.clarity('consent')
  } catch {
    /* clarity queues the call until the tag loads */
  }
}

function hasConsent(): boolean {
  try {
    return localStorage.getItem('cookie-consent') === 'all'
  } catch {
    return false
  }
}

export default function MicrosoftClarity() {
  const loadedRef = useRef(false)

  useEffect(() => {
    function maybeLoad() {
      if (loadedRef.current) return
      if (hasConsent()) {
        loadedRef.current = true
        loadClarity()
      }
    }
    maybeLoad()
    // The banner fires this on accept; the storage event covers other tabs.
    window.addEventListener('gg-consent-updated', maybeLoad)
    window.addEventListener('storage', maybeLoad)
    return () => {
      window.removeEventListener('gg-consent-updated', maybeLoad)
      window.removeEventListener('storage', maybeLoad)
    }
  }, [])

  return null
}

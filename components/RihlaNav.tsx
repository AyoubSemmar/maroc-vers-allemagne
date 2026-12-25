'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { createClient } from '@/lib/supabase-browser'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import LanguageSwitcher, { LanguageSelect } from './LanguageSwitcher'
import OpportunitiesPicker from './OpportunitiesPicker'
import SiteSearch from './search/SiteSearch'
import './nav.css'
import { useCourseAccess } from '@/lib/useCourseAccess'
import { CLASSES_ENABLED } from '@/lib/classes-flags'

type Theme = 'light' | 'dark'

type SbUser = {
  email?: string | null
  user_metadata?: {
    avatar_url?: string
    picture?: string
    full_name?: string
    name?: string
  }
}

function initialFromEmail(email?: string | null) {
  if (!email) return '?'
  const first = email.trim().charAt(0)
  return first ? first.toUpperCase() : '?'
}

// The guide pages, by topic. Names: footer.sections.guides.<key>.
const TOPICS = [
  { key: 'ausbildung', href: '/ausbildung' },
  { key: 'studium', href: '/studium' },
  { key: 'jobs', href: '/jobs' },
  { key: 'visa', href: '/visa' },
  { key: 'housing', href: '/housing' },
  { key: 'banking', href: '/banking' },
  { key: 'simcards', href: '/simcards' },
] as const
// The six tools people use most; the rest is one click away on /tools.
const TOP_TOOLS = [
  { key: 'chancenkarte', href: '/tools/chancenkarte-calculator' },
  { key: 'bruttoNetto', href: '/tools/brutto-netto-rechner' },
  { key: 'sperrkonto', href: '/tools/sperrkonto-calculator' },
  { key: 'gradeConverter', href: '/tools/german-grade-calculator' },
  { key: 'documentChecklist', href: '/tools/document-checklist' },
  { key: 'cv', href: '/cv-builder' },
] as const

const Icon = ({ children }: { children: ReactNode }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>
)
const SEARCH_ICON = <Icon><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>
const CLOSE_ICON = <Icon><path d="M6 6l12 12M18 6 6 18" /></Icon>

/** A small list under a word of the menu. The list follows its button in the
 *  page, so the Tab key goes straight into it. */
function Dropdown({ label, children }: { label: string; children: (close: () => void) => ReactNode }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const outside = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus() } }
    document.addEventListener('mousedown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', esc)
    }
  }, [open])
  return (
    <div ref={box} className="nav-dd">
      <button ref={button} type="button" className="nav-word" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {label}
        <svg className="nav-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open && <div className="nav-dd-list">{children(() => setOpen(false))}</div>}
    </div>
  )
}

export default function RihlaNav() {
  const tNav = useTranslations('nav')
  const tTools = useTranslations('landing.tools')
  const tTopics = useTranslations('footer.sections.guides')
  const tSearch = useTranslations('search')
  const dir = dirFor(useLocale() as AppLocale)
  const { hasAccess: hasCourseAccess } = useCourseAccess()
  const [user, setUser] = useState<SbUser | null>(null)
  const [profileAvatar, setProfileAvatar] = useState<string | null>(null)
  const [theme, setTheme] = useState<Theme>('light')
  const [mounted, setMounted] = useState(false)
  const [oppPickerOpen, setOppPickerOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const [hidden, setHidden] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLDialogElement>(null)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const supabase = createClient()
    let cancelled = false

    async function loadProfileAvatar(userId: string) {
      const { data: prof } = await supabase
        .from('profiles')
        .select('avatar_url')
        .eq('user_id', userId)
        .single()
      if (!cancelled) setProfileAvatar(prof?.avatar_url ?? null)
    }

    supabase.auth.getUser().then(({ data }) => {
      if (cancelled) return
      const u = data.user as SbUser | null
      setUser(u)
      if (data.user?.id) loadProfileAvatar(data.user.id)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      const u = (session?.user as SbUser) ?? null
      setUser(u)
      if (session?.user?.id) loadProfileAvatar(session.user.id)
      else setProfileAvatar(null)
    })
    const initial = (document.documentElement.dataset.theme as Theme) || 'light'
    setTheme(initial)
    setMounted(true)
    return () => {
      cancelled = true
      listener.subscription.unsubscribe()
    }
  }, [])

  const openSearch = () => { menu.current?.close(); setSearching(true); search.current?.showModal() }
  const closeAll = () => { menu.current?.close(); search.current?.close() }

  // Search buttons elsewhere on the page (home, articles, 404) open this window.
  useEffect(() => {
    const open = () => openSearch()
    window.addEventListener('gg-open-search', open)
    return () => window.removeEventListener('gg-open-search', open)
  }, [])
  useEffect(() => { closeAll() }, [pathname])

  // On a phone the bar makes room while the reader scrolls down.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 8) return
      setHidden(y > last && y > 160)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch {}
  }

  async function logout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.refresh()
  }

  const avatarSrc = profileAvatar || user?.user_metadata?.avatar_url || user?.user_metadata?.picture || null
  const emailLabel = user?.email ?? ''
  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      className="rihla-icon-btn"
      aria-label={theme === 'dark' ? tNav('enableLight') : tNav('enableDark')}
      title={theme === 'dark' ? tNav('lightMode') : tNav('darkMode')}
    >
      {mounted && theme === 'dark'
        ? <Icon><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></Icon>
        : <Icon><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></Icon>}
    </button>
  )
  const closeButton = (label: string) => (
    <button type="button" className="rihla-icon-btn" aria-label={label} onClick={closeAll}>{CLOSE_ICON}</button>
  )

  return (
    <nav className={`rihla-nav${hidden ? ' is-away' : ''}`}>
      <div className="wrap rihla-nav-inner">
        {/* Brand — same in every language */}
        <Link href="/" className="rihla-logo" aria-label={tNav('homeAria')}>
          <div className="rihla-logo-mark" aria-hidden>
            {/* Classy "G" monogram with arrow tail — symbolises the journey to Germany */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 8.5A8 8 0 1 0 19.6 15" />
              <path d="M13 12.5h6.5V18" />
            </svg>
          </div>
          <span>GoGermany</span>
        </Link>

        <div className="rihla-nav-links">
          <Dropdown label={tNav('guides')}>
            {(close) => (
              <>
                {TOPICS.map((x) => <Link key={x.key} href={x.href} onClick={close}>{tTopics(x.key)}</Link>)}
                <Link href="/articles" className="nav-all" onClick={close}>{tNav('allGuides')}</Link>
              </>
            )}
          </Dropdown>
          <Dropdown label={tNav('tools')}>
            {(close) => (
              <>
                {TOP_TOOLS.map((x) => <Link key={x.key} href={x.href} onClick={close}>{tTools(`${x.key}.name`)}</Link>)}
                <Link href="/tools" className="nav-all" onClick={close}>{tTools('allTools.name')}</Link>
              </>
            )}
          </Dropdown>
          <Link href="/learn-german" className="nav-word">{tNav('learnGerman')}</Link>
          <button type="button" className="nav-word" onClick={() => setOppPickerOpen(true)}>{tNav('opportunities')}</button>
          {mounted && user && <Link href="/dashboard" className="nav-word">{tNav('dashboard')}</Link>}
          {mounted && CLASSES_ENABLED && hasCourseAccess && (
            <Link href="/learn-german/my-course" className="nav-word">{tNav('myCourse')}</Link>
          )}
        </div>

        <div className="rihla-nav-cta">
          <button type="button" className="rihla-icon-btn" aria-label={tSearch('label')} title={tSearch('label')} onClick={openSearch}>{SEARCH_ICON}</button>
          <div className="nav-wide"><LanguageSwitcher />{themeButton}</div>

          {mounted && user ? (
            <>
              {/* Avatar circle — same on desktop and mobile */}
              <Link href="/profile" className="rihla-avatar" aria-label={tNav('myAccount')} title={emailLabel}>
                {avatarSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={avatarSrc} alt="" />
                ) : (
                  <span>{initialFromEmail(user.email)}</span>
                )}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rihla-icon-btn nav-wide"
                aria-label={tNav('logout')}
                title={tNav('logout')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm nav-wide">{tNav('login')}</Link>
              <Link href="/signup" className="btn btn-brand btn-sm nav-wide">{tNav('signup')}</Link>
            </>
          )}
          <button type="button" className="nav-menu-btn" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
            <Icon><path d="M4 7h16M4 12h16M4 17h16" /></Icon>
            <span>{tNav('menu')}</span>
          </button>
        </div>
      </div>

      {/* Phone menu */}
      <dialog ref={menu} className="nav-sheet" dir={dir} aria-label={tNav('menu')} onClick={(e) => { if (e.target === menu.current) closeAll() }}>
        <div className="nav-sheet-in">
          <div className="nav-sheet-top"><strong>{tNav('menu')}</strong>{closeButton(tNav('close'))}</div>
          <button type="button" className="nav-sheet-search" onClick={openSearch}>{SEARCH_ICON}<span>{tSearch('placeholder')}</span></button>
          <Link href="/learn-german" className="nav-sheet-big" onClick={closeAll}>{tNav('learnGerman')}</Link>
          <Link href="/ausbildung-jobs" className="nav-sheet-big" onClick={closeAll}>{tTopics('ausbJobs')}</Link>
          <Link href="/universities" className="nav-sheet-big" onClick={closeAll}>{tTopics('universities')}</Link>
          {user && <Link href="/dashboard" className="nav-sheet-big" onClick={closeAll}>{tNav('dashboard')}</Link>}
          <h2>{tNav('guides')}</h2>
          <div className="nav-sheet-grid">
            {TOPICS.map((x) => <Link key={x.key} href={x.href} onClick={closeAll}>{tTopics(x.key)}</Link>)}
            <Link href="/articles" className="nav-all" onClick={closeAll}>{tNav('allGuides')}</Link>
          </div>
          <h2>{tNav('tools')}</h2>
          <div className="nav-sheet-grid">
            {TOP_TOOLS.map((x) => <Link key={x.key} href={x.href} onClick={closeAll}>{tTools(`${x.key}.name`)}</Link>)}
            <Link href="/tools" className="nav-all" onClick={closeAll}>{tTools('allTools.name')}</Link>
          </div>
          <div className="nav-sheet-end">
            {mounted && user ? (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => { closeAll(); logout() }}>{tNav('logout')}</button>
            ) : (
              <>
                <Link href="/login" className="btn btn-ghost btn-sm" onClick={closeAll}>{tNav('login')}</Link>
                <Link href="/signup" className="btn btn-brand btn-sm" onClick={closeAll}>{tNav('signup')}</Link>
              </>
            )}
            <LanguageSelect />
            {themeButton}
          </div>
        </div>
      </dialog>

      {/* Search */}
      <dialog ref={search} className="nav-search" dir={dir} aria-label={tSearch('label')} onClose={() => setSearching(false)} onClick={(e) => { if (e.target === search.current) closeAll() }}>
        <div className="nav-search-in">
          <div className="nav-search-close">{closeButton(tNav('close'))}</div>
          {searching && <SiteSearch autoFocus onNavigate={closeAll} />}
        </div>
      </dialog>
      <OpportunitiesPicker open={oppPickerOpen} onClose={() => setOppPickerOpen(false)} />
    </nav>
  )
}

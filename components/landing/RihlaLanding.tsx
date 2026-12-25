'use client'

import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { articlePhoto } from '@/lib/articleImage'
import { createClient } from '@/lib/supabase-browser'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { useCatLabel } from '@/lib/article-cat'
import JsonLd from '@/components/seo/JsonLd'
import AdSlot from '@/components/ads/AdSlot'
import SearchButton from '@/components/search/SearchButton'
import './home.css'

type Article = { id: string; title: string; category?: string | null; image_url?: string | null }

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>
)

// The five things people come for. Texts: landing.home.goals.<key>.
const GOALS = [
  { key: 'ausbildung', href: '/ausbildung', icon: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.9-.8-.8-2.9z" /> },
  { key: 'study', href: '/studium', icon: <><path d="M22 10 12 5 2 10l10 5z" /><path d="M6 12.5V17c0 1 2.7 3 6 3s6-2 6-3v-4.5" /></> },
  { key: 'work', href: '/jobs', icon: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18" /></> },
  { key: 'here', href: '/categories/bureaucracy', icon: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M9 21v-7h6v7" /></> },
  { key: 'german', href: '/learn-german', icon: <><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z" /><path d="M9 10h6M9 14h4" /></> },
] as const

const TOOLS = [
  { key: 'chancenkarte', href: '/tools/chancenkarte-calculator' },
  { key: 'bruttoNetto', href: '/tools/brutto-netto-rechner' },
  { key: 'sperrkonto', href: '/tools/sperrkonto-calculator' },
  { key: 'gradeConverter', href: '/tools/german-grade-calculator' },
] as const

const faqIds = [1, 2, 3, 4, 5] as const

export default function RihlaLanding({ articles }: { articles: Article[] }) {
  const t = useTranslations('landing')
  const tNav = useTranslations('nav')
  const locale = useLocale() as AppLocale
  const dir = dirFor(locale)
  const catLabel = useCatLabel()
  const arrow = <span aria-hidden>{dir === 'rtl' ? '←' : '→'}</span>

  const [email, setEmail] = useState('')
  const [nlStatus, setNlStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'duplicate'>('idle')

  async function submitNewsletter(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setNlStatus('loading')
    const supabase = createClient()
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert([{ email: email.trim().toLowerCase() }])
    if (!error) {
      setNlStatus('success')
      setEmail('')
    } else if (error.code === '23505') setNlStatus('duplicate')
    else setNlStatus('error')
  }

  return (
    <div className="rihla home" dir={dir}>
      <section className="home-top">
        <div className="wrap">
          <h1>
            {t('hero.titleLine1')}{' '}<em>{t('hero.titleHighlight')}</em>{t('hero.titleLine2') ? <> {t('hero.titleLine2')}</> : null}
          </h1>
          <p className="home-sub">{t('hero.sub')}</p>
          <SearchButton />
          <h2>{t('home.ask')}</h2>
          <ul className="home-goals">
            {GOALS.map((g) => (
              <li key={g.key}>
                <Link href={g.href}>
                  <span className="home-ic"><Svg>{g.icon}</Svg></span>
                  <span>
                    <strong>{t(`home.goals.${g.key}.t`)}</strong>
                    <small>{t(`home.goals.${g.key}.d`)}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-tools">
        <div className="wrap">
          <div className="home-head">
            <h2>{t('home.toolsTitle')}</h2>
            <Link href="/tools">{t('tools.allTools.name')} {arrow}</Link>
          </div>
          <ul>
            {TOOLS.map((x) => (
              <li key={x.key}>
                <Link href={x.href}>
                  <strong>{t(`tools.${x.key}.name`)}</strong>
                  <small>{t(`tools.${x.key}.desc`)}</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {articles.length > 0 && (
        <section className="home-guides">
          <div className="wrap">
            <div className="home-head">
              <h2>{t('home.guidesTitle')}</h2>
              <Link href="/articles">{tNav('allGuides')} {arrow}</Link>
            </div>
            <ul>
              {articles.map((a) => (
                <li key={a.id}>
                  <Link href={`/articles/${a.id}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {a.image_url && <img {...articlePhoto(a.image_url, 'card')} alt="" loading="lazy" decoding="async" />}
                    <span>
                      {a.category && <small>{catLabel(a.category)}</small>}
                      <strong>{a.title}</strong>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="wrap"><AdSlot placement="mid" /></div>

      <section className="home-who">
        <div className="wrap">
          <h2>{t('home.aboutTitle')}</h2>
          <p>{t('home.aboutText')}</p>
          <Link href="/about">{t('home.aboutLink')} {arrow}</Link>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq">
        {/* FAQPage schema → eligible for FAQ rich result on Google.
            Built from the same translation keys the visible FAQs use,
            so the schema can never drift from the displayed Q&A. */}
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqIds.map((n) => ({
              '@type': 'Question',
              name: t(`faq.q${n}` as any),
              acceptedAnswer: {
                '@type': 'Answer',
                text: t(`faq.a${n}` as any),
              },
            })),
          }}
        />
        <div className="wrap">
          <div className="section-head">
            <h2>{t('faq.title')}</h2>
          </div>
          <div className="faq-list">
            {faqIds.map((n) => (
              <details
                key={n}
                className="faq"
                              >
                <summary>
                  {t(`faq.q${n}`)}
                  <span className="faq-icon"></span>
                </summary>
                <p>{t(`faq.a${n}`)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ NEWSLETTER ============ */}
      <section style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="newsletter">
            <h2>{t('newsletter.title')}</h2>
            <p>{t('newsletter.sub')}</p>
            {nlStatus === 'success' ? (
              <div style={{ background: 'oklch(1 0 0 / 0.2)', backdropFilter: 'blur(12px)', padding: '14px 24px', borderRadius: 999, maxWidth: 480, margin: '0 auto', fontWeight: 700 }}>
                {t('newsletter.success')}
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={submitNewsletter}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('newsletter.placeholder')}
                  required
                  dir="ltr"
                />
                <button type="submit" disabled={nlStatus === 'loading'}>
                  {nlStatus === 'loading' ? t('newsletter.submitting') : t('newsletter.submit')}
                </button>
              </form>
            )}
            {nlStatus === 'duplicate' && (
              <small style={{ color: 'oklch(0.95 0.08 90)' }}>
                {t('newsletter.duplicate')}
              </small>
            )}
            {nlStatus === 'error' && <small>{t('newsletter.error')}</small>}
            {nlStatus !== 'duplicate' && nlStatus !== 'error' && (
              <small>{t('newsletter.disclaimer')}</small>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

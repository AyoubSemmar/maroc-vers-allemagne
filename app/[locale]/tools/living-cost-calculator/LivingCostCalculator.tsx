'use client'

import { useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import ToolHero from '@/components/tools/ToolHero'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import {
  CITIES,
  LIFESTYLE,
  PARTNER_MULTIPLIER,
  SECTOR_STIPEND,
  calculate,
  type AccommodationKey,
  type CityKey,
  type LifestyleKey,
  type SectorKey,
} from '@/lib/livingCostData'
import './living-cost-calculator.css'

const ACCOMMODATIONS: AccommodationKey[] = ['dormitory', 'shared', 'studio', 'apartment']
const LIFESTYLES: LifestyleKey[] = ['budget', 'moderate', 'comfortable']
const SECTORS: SectorKey[] = [
  'healthcare', 'it', 'engineering', 'automotive', 'handwerk',
  'hospitality', 'retail', 'education', 'media', 'public_service',
  'finance', 'logistics',
]

const TIER_COLOR: Record<1 | 2 | 3 | 4, string> = {
  1: 'lcc-tier-1', 2: 'lcc-tier-2', 3: 'lcc-tier-3', 4: 'lcc-tier-4',
}

const ACCOMMODATION_ICONS: Record<AccommodationKey, string> = {
  dormitory: '🏠', shared: '👥', studio: '🛏️', apartment: '🏢',
}

const LIFESTYLE_ICONS: Record<LifestyleKey, string> = {
  budget: '💰', moderate: '⚖️', comfortable: '✨',
}

const INTL: Record<AppLocale, string> = { ar: 'ar-MA', fr: 'fr-FR', en: 'en-GB', de: 'de-DE', es: 'es-ES', tr: 'tr-TR', fa: 'fa-IR', pt: 'pt-BR', ru: 'ru-RU', hi: 'hi-IN', ur: 'ur-PK', zh: 'zh-CN', uk: 'uk-UA', sq: 'sq-AL', id: 'id-ID' }

export default function LivingCostCalculator({ locale }: { locale: AppLocale }) {
  const t = useTranslations('livingCost')
  const dir = dirFor(locale)
  const fmt = useMemo(() => new Intl.NumberFormat(INTL[locale], { maximumFractionDigits: 0 }), [locale])

  const [city, setCity] = useState<CityKey>('berlin')
  const [accommodation, setAccommodation] = useState<AccommodationKey>('shared')
  const [lifestyle, setLifestyle] = useState<LifestyleKey>('moderate')
  const [sector, setSector] = useState<SectorKey>('healthcare')
  const [stipend, setStipend] = useState<number>(SECTOR_STIPEND.healthcare)
  const [withPartner, setWithPartner] = useState(false)

  // When sector changes, prefill the stipend (but don't override edits).
  function changeSector(next: SectorKey) {
    setSector(next)
    setStipend(SECTOR_STIPEND[next])
  }

  const result = useMemo(
    () => calculate({ city, accommodation, lifestyle, stipendMonthlyEur: stipend, withPartner }),
    [city, accommodation, lifestyle, stipend, withPartner]
  )

  const [otherCity, setOtherCity] = useState<CityKey | ''>('')
  const other = otherCity && otherCity !== city
    ? calculate({ city: otherCity, accommodation, lifestyle, stipendMonthlyEur: stipend, withPartner })
    : null

  const cityObj = CITIES.find(c => c.key === city)!

  // Donut chart: each cost category as a slice.
  const slices = [
    { key: 'rent',          value: result.rent,          color: 'var(--lcc-c-rent)' },
    { key: 'food',          value: result.food,          color: 'var(--lcc-c-food)' },
    { key: 'transport',     value: result.transport,     color: 'var(--lcc-c-transport)' },
    { key: 'utilities',     value: result.utilities,     color: 'var(--lcc-c-utilities)' },
    { key: 'insurance',     value: result.insurance,     color: 'var(--lcc-c-insurance)' },
    { key: 'entertainment', value: result.entertainment, color: 'var(--lcc-c-entertainment)' },
  ] as const

  // SVG donut math
  const radius = 70, stroke = 22, circumference = 2 * Math.PI * radius
  let cumulative = 0

  return (
    <div className="lcc-root" dir={dir}>
      {/* Hero */}
      <ToolHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        badges={[
          { icon: '📊', label: t('badgeOfficial') },
          { icon: '🏛️', label: t('badgeDestatis') },
          { icon: '🆓', label: t('badgeFree') },
        ]}
      />

      <div className="lcc-body wrap">
        <div className="lcc-grid">
          {/* ── FORM ─────────────────────────────────────── */}
          <section className="lcc-form-card">
            <h2 className="lcc-section-title">{t('formTitle')}</h2>

            {/* City */}
            <div className="lcc-field">
              <label className="lcc-label">
                <span className="lcc-label-icon">📍</span>{t('cityLabel')}
              </label>
              <select className="lcc-select" value={city} onChange={e => setCity(e.target.value as CityKey)}>
                {([1, 2, 3, 4] as const).map(tier => (
                  <optgroup key={tier} label={t(`tier.${tier}`)}>
                    {CITIES.filter(c => c.tier === tier).map(c => (
                      <option key={c.key} value={c.key}>{t(`city.${c.key}`)}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <span className={`lcc-tier-pill ${TIER_COLOR[cityObj.tier]}`}>
                {t(`tier.${cityObj.tier}`)}
              </span>
            </div>

            {/* Accommodation type — pill grid */}
            <div className="lcc-field">
              <label className="lcc-label">
                <span className="lcc-label-icon">🏘️</span>{t('accommodationLabel')}
              </label>
              <div className="lcc-pill-grid">
                {ACCOMMODATIONS.map(a => (
                  <button
                    key={a}
                    type="button"
                    className={`lcc-pill${accommodation === a ? ' is-active' : ''}`}
                    onClick={() => setAccommodation(a)}
                  >
                    <span className="lcc-pill-icon">{ACCOMMODATION_ICONS[a]}</span>
                    <span className="lcc-pill-label">{t(`accommodation.${a}.name`)}</span>
                    <span className="lcc-pill-sub">€{fmt.format(cityObj.rent[a][0])}–{fmt.format(cityObj.rent[a][1])}</span>
                  </button>
                ))}
              </div>
              <p className="lcc-hint">{t(`accommodation.${accommodation}.hint`)}</p>
            </div>

            {/* Lifestyle */}
            <div className="lcc-field">
              <label className="lcc-label">
                <span className="lcc-label-icon">🌿</span>{t('lifestyleLabel')}
              </label>
              <div className="lcc-pill-grid lcc-pill-grid--3">
                {LIFESTYLES.map(l => (
                  <button
                    key={l}
                    type="button"
                    className={`lcc-pill${lifestyle === l ? ' is-active' : ''}`}
                    onClick={() => setLifestyle(l)}
                  >
                    <span className="lcc-pill-icon">{LIFESTYLE_ICONS[l]}</span>
                    <span className="lcc-pill-label">{t(`lifestyle.${l}.name`)}</span>
                    <span className="lcc-pill-sub">{t(`lifestyle.${l}.sub`, { food: LIFESTYLE[l].food })}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sector */}
            <div className="lcc-field">
              <label className="lcc-label">
                <span className="lcc-label-icon">💼</span>{t('sectorLabel')}
              </label>
              <select className="lcc-select" value={sector} onChange={e => changeSector(e.target.value as SectorKey)}>
                {SECTORS.map(s => (
                  <option key={s} value={s}>
                    {t(`sector.${s}`)} · €{SECTOR_STIPEND[s]}
                  </option>
                ))}
              </select>
            </div>

            {/* Stipend (number input) */}
            <div className="lcc-field">
              <label className="lcc-label">
                <span className="lcc-label-icon">💶</span>{t('stipendLabel')}
              </label>
              <div className="lcc-stipend">
                <span className="lcc-stipend-prefix">€</span>
                <input
                  type="number"
                  className="lcc-stipend-input"
                  value={stipend}
                  min={0}
                  max={5000}
                  step={50}
                  onChange={e => setStipend(parseInt(e.target.value, 10) || 0)}
                />
                <span className="lcc-stipend-suffix">/{t('perMonth')}</span>
              </div>
              <p className="lcc-hint">{t('stipendHint')}</p>
            </div>

            {/* Partner toggle */}
            <label className="lcc-toggle">
              <input
                type="checkbox"
                checked={withPartner}
                onChange={e => setWithPartner(e.target.checked)}
              />
              <span className="lcc-toggle-track" aria-hidden />
              <div className="lcc-toggle-text">
                <span className="lcc-toggle-title">{t('partnerLabel')}</span>
                <span className="lcc-toggle-sub">{t('partnerHint', { pct: Math.round((PARTNER_MULTIPLIER - 1) * 100) })}</span>
              </div>
            </label>
          </section>

          {/* ── RESULT ───────────────────────────────────── */}
          <section className="lcc-result-card">
            <div className="lcc-result-head">
              <span className="lcc-result-eyebrow">{t('resultEyebrow')}</span>
              <h2 className="lcc-result-total">€{fmt.format(result.total)}</h2>
              <p className="lcc-result-sub">
                {t('resultSubtitle', { city: t(`city.${city}`) })}
              </p>
            </div>

            {/* Donut chart */}
            <div className="lcc-donut-wrap">
              <svg className="lcc-donut" viewBox="0 0 200 200" role="img" aria-label={t('resultEyebrow')}>
                <circle cx="100" cy="100" r={radius} fill="none" stroke="var(--line-soft)" strokeWidth={stroke} />
                {slices.map(s => {
                  const frac = s.value / result.total
                  const dash = frac * circumference
                  const offset = -cumulative
                  cumulative += dash
                  return (
                    <circle
                      key={s.key}
                      cx="100" cy="100" r={radius}
                      fill="none"
                      stroke={s.color}
                      strokeWidth={stroke}
                      strokeDasharray={`${dash} ${circumference - dash}`}
                      strokeDashoffset={offset}
                      transform="rotate(-90 100 100)"
                    />
                  )
                })}
                <text x="100" y="95" textAnchor="middle" className="lcc-donut-num">€{fmt.format(result.total)}</text>
                <text x="100" y="115" textAnchor="middle" className="lcc-donut-label">{t('perMonth')}</text>
              </svg>
            </div>

            {/* Stipend coverage bar */}
            <div className={`lcc-coverage ${result.surplus >= 0 ? 'is-surplus' : 'is-deficit'}`}>
              <div className="lcc-coverage-row">
                <span>{t('stipendShort')}</span>
                <strong>€{fmt.format(result.stipend)}</strong>
              </div>
              <div className="lcc-coverage-row">
                <span>{t('costsShort')}</span>
                <strong>€{fmt.format(result.total)}</strong>
              </div>
              <div className="lcc-coverage-row lcc-coverage-row--big">
                <span>{result.surplus >= 0 ? t('surplus') : t('deficit')}</span>
                <strong>€{fmt.format(Math.abs(result.surplus))}</strong>
              </div>
              <p className="lcc-coverage-hint">
                {result.surplus >= 0 ? t('surplusHint') : t('deficitHint')}
              </p>
            </div>

            {/* Breakdown */}
            <div className="lcc-breakdown">
              <h3 className="lcc-breakdown-title">{t('breakdownTitle')}</h3>
              {slices.map(s => {
                const pct = Math.round((s.value / result.total) * 100)
                return (
                  <div key={s.key} className="lcc-breakdown-row">
                    <span className="lcc-breakdown-dot" style={{ background: s.color }} />
                    <span className="lcc-breakdown-label">{t(`category.${s.key}`)}</span>
                    <span className="lcc-breakdown-pct">{pct}%</span>
                    <span className="lcc-breakdown-value">€{fmt.format(s.value)}</span>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        {/* Compare two cities */}
        <section className="lcc-info-card" id="compare">
          <label className="lcc-label" htmlFor="lcc-other"><span className="lcc-label-icon">⚖️</span>{t('compareLabel')}</label>
          <select id="lcc-other" className="lcc-select" value={otherCity} onChange={e => setOtherCity(e.target.value as CityKey | '')}>
            <option value="">{t('compareNone')}</option>
            {CITIES.filter(c => c.key !== city).map(c => <option key={c.key} value={c.key}>{t(`city.${c.key}`)}</option>)}
          </select>
          {other && otherCity && (
            <>
              <table className="lcc-compare">
                <thead>
                  <tr><td /><th scope="col">{t(`city.${city}`)}</th><th scope="col">{t(`city.${otherCity}`)}</th></tr>
                </thead>
                <tbody>
                  {slices.map(s => (
                    <tr key={s.key}>
                      <th scope="row">{t(`category.${s.key}`)}</th>
                      <td>€{fmt.format(s.value)}</td>
                      <td>€{fmt.format(other[s.key])}</td>
                    </tr>
                  ))}
                  <tr className="lcc-compare-total">
                    <th scope="row">{t('costsShort')}</th>
                    <td>€{fmt.format(result.total)}</td>
                    <td>€{fmt.format(other.total)}</td>
                  </tr>
                </tbody>
              </table>
              <p className="lcc-compare-verdict">
                💡 {Math.abs(result.total - other.total) < 30 ? t('compareSame') : t('compareCheaper', {
                  city: t(`city.${other.total < result.total ? otherCity : city}`),
                  monthly: fmt.format(Math.abs(result.total - other.total)),
                  yearly: fmt.format(Math.abs(result.total - other.total) * 12),
                })}
              </p>
            </>
          )}
        </section>

        {/* Disclosure */}
        <section className="lcc-info-card">
          <h2 className="lcc-section-title">{t('infoTitle')}</h2>
          <ul className="lcc-info-list">
            <li>{t('infoSetup')}</li>
            <li>{t('infoEstimate')}</li>
          </ul>
        </section>

        {/* FAQ */}
        <FAQSection />

        {/* Related tools */}
        <RelatedTools />
      </div>
    </div>
  )
}

// ── FAQ accordion ─────────────────────────────────────────────
function FAQSection() {
  const t = useTranslations('livingCost')
  const [open, setOpen] = useState<number | null>(0)
  // 9 entries — keys are 0..8 in messages/*.json under livingCost.faqs[].q/.a
  const ids = [0, 1, 2, 3, 4, 5, 6, 7, 8]
  return (
    <section className="lcc-faq-card">
      <h2 className="lcc-section-title">{t('faqTitle')}</h2>
      <div className="lcc-faq-list">
        {ids.map(i => {
          const isOpen = open === i
          return (
            <div key={i} className={`lcc-faq-item${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="lcc-faq-q"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{t(`faqs.${i}.q` as any)}</span>
                <span className="lcc-faq-chev" aria-hidden>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
              {isOpen && (
                <div className="lcc-faq-a">{t(`faqs.${i}.a` as any)}</div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

// ── Related tools ─────────────────────────────────────────────
function RelatedTools() {
  const t = useTranslations('livingCost')
  const tools = [
    { key: 'cv',          icon: '📄', href: '/cv-builder' },
    { key: 'anschreiben', icon: '✍️', href: '/anschreiben-generator' },
    { key: 'jobs',        icon: '💼', href: '/ausbildung-jobs' },
  ] as const
  return (
    <section className="lcc-related-card">
      <div className="lcc-related-head">
        <h2 className="lcc-section-title">{t('relatedTitle')}</h2>
        <p className="lcc-related-sub">{t('relatedSub')}</p>
      </div>
      <div className="lcc-related-grid">
        {tools.map(tool => (
          <Link key={tool.key} href={tool.href} className="lcc-related-tile">
            <span className="lcc-related-icon" aria-hidden>{tool.icon}</span>
            <div className="lcc-related-body">
              <h3 className="lcc-related-name">{t(`related.${tool.key}.name` as any)}</h3>
              <p className="lcc-related-desc">{t(`related.${tool.key}.desc` as any)}</p>
            </div>
            <span className="lcc-related-arrow" aria-hidden>↗</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

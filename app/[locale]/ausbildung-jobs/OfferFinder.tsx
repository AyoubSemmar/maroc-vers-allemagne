'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { offerSearchUrl } from '@/lib/ausbildungSearch'

// The professions with the most openings + the ones our readers ask about.
// Kept in German: offers and employers use German titles. `q` is the search
// word that finds every spelling (Koch, Köchin, Koch/Köchin …).
const POPULAR: { label: string; q: string }[] = [
  { label: 'Pflegefachmann/-frau', q: 'Pflegefachmann' },
  { label: 'KFZ-Mechatroniker/in', q: 'KFZ-Mechatroniker' },
  { label: 'Elektroniker/in', q: 'Elektroniker' },
  { label: 'Fachinformatiker/in', q: 'Fachinformatiker' },
  { label: 'Kaufmann/-frau Büromanagement', q: 'Büromanagement' },
  { label: 'Hotelfachmann/-frau', q: 'Hotelfachmann' },
  { label: 'Koch/Köchin', q: 'Koch' },
  { label: 'Verkäufer/in', q: 'Verkäufer' },
  { label: 'Anlagenmechaniker/in SHK', q: 'Anlagenmechaniker SHK' },
  { label: 'Bäcker/in', q: 'Bäcker' },
  { label: 'Zahnmedizinische/r Fachangestellte/r', q: 'Zahnmedizinische Fachangestellte' },
  { label: 'Zerspanungsmechaniker/in', q: 'Zerspanungsmechaniker' },
]

const FRESHNESS = [
  { key: 'freshAll', days: null },
  { key: 'freshWeek', days: '7' },
  { key: 'freshMonth', days: '30' },
] as const

/** Job + city form that opens the official search with everything filled in. */
export default function OfferFinder({ locale }: { locale: AppLocale }) {
  const t = useTranslations('ausbJobs.board')
  const [was, setWas] = useState('')
  const [wo, setWo] = useState('')
  const [umkreis, setUmkreis] = useState('50')
  const [days, setDays] = useState<string | null>(null)

  // Other pages link here with a profession, e.g. /ausbildung-jobs?was=Koch.
  // Read after mount so the page itself stays static.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('was')
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (q) setWas(q.slice(0, 100))
  }, [])

  const url = offerSearchUrl({ was, wo, umkreis, days })
  const field = 'border border-gray-300 rounded-xl px-4 py-3 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-green-600 min-w-0'
  const chip = (on: boolean) =>
    `px-3 py-2 rounded-full text-xs font-semibold border transition-colors ${
      on ? 'bg-green-700 border-green-700 text-white' : 'bg-white border-gray-200 text-gray-600 hover:border-green-500'
    }`

  return (
    <div dir={dirFor(locale)}>
      <form
        onSubmit={(e) => { e.preventDefault(); window.open(url, '_blank', 'noopener') }}
        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 flex flex-col gap-3"
      >
        <div className="grid sm:grid-cols-[1.4fr_1fr_auto] gap-3">
          <input type="text" value={was} onChange={(e) => setWas(e.target.value)} placeholder={t('searchPlaceholder')} aria-label={t('searchPlaceholder')} className={field} />
          <input type="text" value={wo} onChange={(e) => setWo(e.target.value)} placeholder={t('cityPlaceholder')} aria-label={t('cityPlaceholder')} className={field} />
          <select value={umkreis} onChange={(e) => setUmkreis(e.target.value)} aria-label={t('radius')} className={`${field} bg-white`}>
            {['25', '50', '100', '200'].map((km) => <option key={km} value={km}>{t('km', { km })}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          {FRESHNESS.map((f) => (
            <button key={f.key} type="button" aria-pressed={days === f.days} onClick={() => setDays(f.days)} className={chip(days === f.days)}>
              {t(f.key)}
            </button>
          ))}
        </div>
        <button type="submit" className="bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl px-6 py-3.5 text-sm transition-colors">
          {t('searchBtn')} ↗
        </button>
        <p className="text-xs text-gray-500">{t('officialHint')}</p>
      </form>

      <div className="mt-6">
        <h2 className="text-sm font-bold text-gray-700">{t('popular')}</h2>
        <div className="flex flex-wrap gap-2 mt-3">
          {POPULAR.map((p) => (
            <a key={p.q} href={offerSearchUrl({ was: p.q, wo, umkreis, days })} target="_blank" rel="noopener noreferrer" lang="de" className={chip(false)}>
              {p.label} ↗
            </a>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-700 to-emerald-800 rounded-2xl p-5 mt-8">
        <p className="text-white font-bold">{t('prepTitle')}</p>
        <p className="text-green-100 text-xs mt-0.5">{t('prepSub')}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {([
            ['/cv-builder', '📄', 'prepCv'],
            ['/anschreiben-generator', '✍️', 'prepLetter'],
            ['/interview-prep', '🎤', 'prepInterview'],
          ] as const).map(([href, emoji, key]) => (
            <Link key={href} href={href} className="bg-white/15 hover:bg-white/25 text-white text-xs font-semibold rounded-full px-3.5 py-2 transition-colors">
              {emoji} {t(key)}
            </Link>
          ))}
        </div>
      </div>

      <p className="text-[11px] text-gray-500 mt-6 text-center">{t('sourceNote')}</p>
    </div>
  )
}

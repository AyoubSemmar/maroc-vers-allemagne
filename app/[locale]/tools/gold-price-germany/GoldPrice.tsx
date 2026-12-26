'use client'

import { useEffect, useState } from 'react'
import type { AppLocale } from '@/i18n/routing'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { CARATS, COINS, COIN_PURITY, OUNCE_GRAMS, type MetalPrices } from '@/lib/goldPrice'

const S = {
  gram: { en: 'Gold price per gram in Germany today' } as L3,
  carat: { en: '{n} carat' } as L3,
  per: { en: 'per gram' } as L3,
  coins: { en: 'Turkish gold coins in euros' } as L3,
  ceyrek: { en: 'Çeyrek (quarter)' } as L3,
  yarim: { en: 'Yarım (half)' } as L3,
  tam: { en: 'Tam (full)' } as L3,
  ata: { en: 'Ata lira (Cumhuriyet)' } as L3,
  coin: { en: 'Coin' } as L3,
  weight: { en: 'Weight' } as L3,
  value: { en: 'Gold value' } as L3,
  more: { en: 'Larger amounts and silver' } as L3,
  ounce: { en: 'Gold, 1 ounce (31.1 g)' } as L3,
  g10: { en: 'Gold bar, 10 g, 24 carat' } as L3,
  g100: { en: 'Gold bar, 100 g, 24 carat' } as L3,
  silver: { en: 'Silver, 1 gram' } as L3,
  silverKg: { en: 'Silver, 1 kilogram' } as L3,
  calc: { en: 'What is my gold worth?' } as L3,
  grams: { en: 'Weight in grams' } as L3,
  purity: { en: 'Purity' } as L3,
  at: { en: 'As of {time}, German time. The price refreshes every 5 minutes.' } as L3,
  spot: { en: 'This is the value of the metal on the world market. A shop sells for more and buys for less, and jewellery also costs the work of the goldsmith.' } as L3,
  down: { en: 'The price is not available at the moment. Please try again in a few minutes.' } as L3,
}

export default function GoldPrice({ locale, start }: { locale: AppLocale; start: MetalPrices | null }) {
  const t = (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
  const [p, setP] = useState(start)
  const [grams, setGrams] = useState('10')
  const [carat, setCarat] = useState(22)

  useEffect(() => {
    const load = () => fetch('/api/gold-price').then((r) => (r.ok ? r.json() : null)).then((d) => d && setP(d)).catch(() => {})
    load()
    const id = setInterval(load, 300000)
    return () => clearInterval(id)
  }, [])

  if (!p) return <p className="rounded-2xl border border-gray-200 bg-white p-5 text-gray-800">{t(S.down)}</p>
  const euro = (n: number) => `${new Intl.NumberFormat(toolIntl(locale), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} €`
  const share = (c: number) => CARATS.find(([n]) => n === c)![1]
  const time = new Intl.DateTimeFormat(toolIntl(locale), { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Berlin', calendar: 'gregory' }).format(new Date(p.at))
  const input = 'w-full mt-1 border-2 border-gray-200 rounded-xl px-4 py-2.5 bg-white text-gray-900'
  const rows = (list: [string, string, number][], three: boolean) => (
    <div className="overflow-x-auto mt-3 rounded-2xl border border-gray-200 bg-white">
      <table className="w-full text-sm text-gray-800">
        {three && <thead className="bg-gray-50"><tr>{[S.coin, S.weight, S.value].map((h, i) => <th key={i} className="text-start font-semibold px-4 py-2.5">{t(h)}</th>)}</tr></thead>}
        <tbody>{list.map(([a, b, v]) => <tr key={a} className="border-t border-gray-100 first:border-t-0"><th scope="row" className="text-start font-medium px-4 py-2.5">{a}</th>{three && <td className="px-4 py-2.5"><span dir="ltr">{b}</span></td>}<td className="px-4 py-2.5 font-bold"><span dir="ltr">{euro(v)}</span></td></tr>)}</tbody>
      </table>
    </div>
  )
  const nf = new Intl.NumberFormat(toolIntl(locale), { minimumFractionDigits: 3 })
  return (
    <>
      <h2 className="text-lg font-bold text-gray-900">{t(S.gram)}</h2>
      <dl className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3">
        {CARATS.map(([c, s]) => (
          <div key={c} className="rounded-xl border border-gray-200 bg-white px-4 py-3">
            <dt className="text-sm text-gray-600">{t(S.carat, { n: c })}</dt>
            <dd className="text-2xl font-black text-gray-900 tabular-nums"><span dir="ltr" suppressHydrationWarning>{euro(p.gold * s)}</span><span className="block text-xs font-normal text-gray-500">{t(S.per)}</span></dd>
          </div>
        ))}
      </dl>
      <p className="text-xs text-gray-500 mt-2" suppressHydrationWarning>{t(S.at, { time })}</p>
      <p className="text-sm text-gray-700 mt-2">{t(S.spot)}</p>

      <section className="mt-8 rounded-2xl border-2 border-green-300 bg-white p-5">
        <h2 className="text-lg font-bold text-gray-900">{t(S.calc)}</h2>
        <div className="grid grid-cols-2 gap-3 mt-3">
          <label className="block text-sm font-semibold text-gray-700">{t(S.grams)}<input inputMode="decimal" dir="ltr" value={grams} onChange={(e) => setGrams(e.target.value)} className={input} /></label>
          <label className="block text-sm font-semibold text-gray-700">{t(S.purity)}
            <select value={carat} onChange={(e) => setCarat(Number(e.target.value))} className={input}>{CARATS.map(([c]) => <option key={c} value={c}>{t(S.carat, { n: c })}</option>)}</select>
          </label>
        </div>
        <p className="text-3xl font-black text-green-700 mt-4" dir="ltr" aria-live="polite">{euro(Math.max(0, Number(grams.replace(',', '.')) || 0) * share(carat) * p.gold)}</p>
      </section>

      <h2 className="text-lg font-bold text-gray-900 mt-8">{t(S.coins)}</h2>
      {rows(COINS.map(([k, w]) => [t(S[k]), `${nf.format(w)} g`, w * COIN_PURITY * p.gold]), true)}
      <h2 className="text-lg font-bold text-gray-900 mt-8">{t(S.more)}</h2>
      {rows([[t(S.ounce), '', OUNCE_GRAMS * p.gold], [t(S.g10), '', 10 * p.gold], [t(S.g100), '', 100 * p.gold], [t(S.silver), '', p.silver], [t(S.silverKg), '', 1000 * p.silver]], false)}
    </>
  )
}

'use client'

import { useState } from 'react'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import ToolHero from '@/components/tools/ToolHero'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { payroll2027, RATES, type TaxClass } from '@/lib/germanPayroll'
import { MINIMUM_WAGE, monthGross, monthHours } from '@/lib/minimumWage'

const S = {
  eyebrow: { en: 'Minimum wage 2027' } as L3,
  title: { en: 'Minimum Wage Calculator Germany 2027' } as L3,
  sub: { en: 'The minimum wage in Germany is €14.60 per hour since 1 January 2027. Enter your weekly hours and see your monthly pay before and after tax.' } as L3,
  tabCalc: { en: 'What do I earn?' } as L3,
  tabCheck: { en: 'Am I paid enough?' } as L3,
  hours: { en: 'Working hours per week' } as L3,
  rate: { en: 'Pay per hour (€)' } as L3,
  monthPay: { en: 'My gross pay per month (€)' } as L3,
  cls: { en: 'Tax class' } as L3,
  single: { en: 'I or IV (single, or married with similar pay)' } as L3,
  parent: { en: 'II (single parent)' } as L3,
  married3: { en: 'III (married, higher pay)' } as L3,
  married5: { en: 'V (married, lower pay)' } as L3,
  second: { en: 'VI (second job)' } as L3,
  gross: { en: 'Gross per month' } as L3,
  net: { en: 'Net per month, about' } as L3,
  year: { en: 'Gross per year' } as L3,
  mini: { en: 'This is a mini-job (up to €{limit} a month). You pay no tax and no health insurance contributions, so you need health insurance from somewhere else.' } as L3,
  low: { en: 'This is below the minimum wage of €{rate}. A lower hourly pay is only allowed in a few cases, for example for trainees or people under 18 without a vocational qualification.' } as L3,
  hourIs: { en: 'Your pay per hour' } as L3,
  ok: { en: 'Your pay is at or above the minimum wage.' } as L3,
  notOk: { en: 'Your pay is below the minimum wage. For {hours} hours a week you should get at least €{min} gross a month.' } as L3,
  notOkMore: { en: 'Write down your real working hours every day and ask your employer in writing for the missing pay. You can report a violation to customs (Finanzkontrolle Schwarzarbeit).' } as L3,
  exact: { en: 'Exact net pay with children, church tax and state' } as L3,
  exactLink: { en: 'Open the gross to net calculator' } as L3,
  note: { en: 'Month = weekly hours × 52 ÷ 12. Net pay: public health insurance, no children, over 23, no church tax. An estimate, not tax advice.' } as L3,
}

const CLASSES: { v: TaxClass; label: L3 }[] = [
  { v: 1, label: S.single }, { v: 2, label: S.parent }, { v: 3, label: S.married3 }, { v: 5, label: S.married5 }, { v: 6, label: S.second },
]
const box = 'w-full mt-1 border-2 border-gray-200 rounded-xl px-4 py-3 text-base font-bold bg-white text-gray-900 focus:outline-none focus:border-green-500'
const num = (s: string) => Math.max(0, Number(s.replace(',', '.')) || 0)

export default function MinimumWage({ locale }: { locale: AppLocale }) {
  const t = (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
  const euro = (n: number, digits = 0) => new Intl.NumberFormat(toolIntl(locale), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n)
  const [mode, setMode] = useState<'calc' | 'check'>('calc')
  const [hours, setHours] = useState('40')
  const [rate, setRate] = useState(String(MINIMUM_WAGE.toFixed(2)))
  const [pay, setPay] = useState('2400')
  const [cls, setCls] = useState<TaxClass>(1)

  const week = Math.min(60, num(hours))
  const gross = monthGross(week, num(rate))
  const r = payroll2027({ gross, cls, children: cls === 2 ? 1 : 0 })
  const perHour = week ? num(pay) / monthHours(week) : 0
  const enough = perHour >= MINIMUM_WAGE - 0.005

  return (
    <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
      <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 gap-2">
          {(['calc', 'check'] as const).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}
              className={`rounded-xl border-2 px-4 py-2.5 text-sm font-semibold ${mode === m ? 'border-green-500 bg-green-50 text-green-800' : 'border-gray-200 bg-white text-gray-700'}`}>
              {t(m === 'calc' ? S.tabCalc : S.tabCheck)}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mt-5">
          <label className="block text-sm font-semibold text-gray-700">{t(S.hours)}
            <input inputMode="decimal" value={hours} onChange={(e) => setHours(e.target.value)} className={box} dir="ltr" />
          </label>
          {mode === 'calc' ? (
            <label className="block text-sm font-semibold text-gray-700">{t(S.rate)}
              <input inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} className={box} dir="ltr" />
            </label>
          ) : (
            <label className="block text-sm font-semibold text-gray-700">{t(S.monthPay)}
              <input inputMode="decimal" value={pay} onChange={(e) => setPay(e.target.value)} className={box} dir="ltr" />
            </label>
          )}
          {mode === 'calc' && (
            <label className="block text-sm font-semibold text-gray-700 sm:col-span-2">{t(S.cls)}
              <select value={cls} onChange={(e) => setCls(Number(e.target.value) as TaxClass)} className={`${box} font-normal text-sm`}>
                {CLASSES.map(({ v, label }) => <option key={v} value={v}>{t(label)}</option>)}
              </select>
            </label>
          )}
        </div>

        <div className="mt-6 rounded-2xl border-2 border-green-300 bg-white p-6 text-center" aria-live="polite">
          {mode === 'calc' ? (
            <>
              <p className="text-sm text-gray-600">{t(S.gross)}</p>
              <p className="text-4xl font-black text-green-700 mt-1" dir="ltr">{euro(gross, 2)} €</p>
              <div className="grid grid-cols-2 gap-3 mt-5 text-sm text-gray-600">
                <p>{t(S.net)}<b className="block text-xl text-gray-900" dir="ltr">{euro(r.net)} €</b></p>
                <p>{t(S.year)}<b className="block text-xl text-gray-900" dir="ltr">{euro(gross * 12)} €</b></p>
              </div>
              {num(rate) > 0 && num(rate) < MINIMUM_WAGE && <p className="text-sm text-red-700 mt-4">{t(S.low, { rate: euro(MINIMUM_WAGE, 2) })}</p>}
              {r.kind === 'mini' && gross > 0 && <p className="text-sm text-gray-700 mt-4">{t(S.mini, { limit: RATES[2027].miniJob })}</p>}
            </>
          ) : (
            <>
              <p className="text-sm text-gray-600">{t(S.hourIs)}</p>
              <p className="text-4xl font-black text-gray-900 mt-1" dir="ltr">{euro(perHour, 2)} €</p>
              {week > 0 && (enough
                ? <p className="text-sm font-semibold text-emerald-700 mt-4">✓ {t(S.ok)}</p>
                : <><p className="text-sm font-semibold text-red-700 mt-4">✗ {t(S.notOk, { hours: euro(week, week % 1 ? 1 : 0), min: euro(monthGross(week), 2) })}</p><p className="text-sm text-gray-700 mt-2">{t(S.notOkMore)}</p></>)}
            </>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-3 leading-relaxed">{t(S.note)}</p>
        <p className="text-sm text-gray-700 mt-4">{t(S.exact)}: <Link href="/tools/brutto-netto-rechner" className="font-semibold text-green-700 underline">{t(S.exactLink)}</Link></p>
      </div>
    </div>
  )
}

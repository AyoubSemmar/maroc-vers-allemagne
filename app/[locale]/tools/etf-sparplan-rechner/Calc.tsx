'use client'
import { useState } from 'react'
import { etfPlan, etfTax, payout } from '@/lib/calc/money'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import { Fields, GrowthChart, Line, Note, num, NumberField, Result } from '@/components/tools/calc/fields'
import { formats } from '@/components/tools/calc/format'
import YearTable from '@/components/tools/calc/YearTable'

const S = {
  monthly: { en: 'Monthly saving' } as L3,
  start: { en: 'Starting amount' } as L3,
  rate: { en: 'Expected return per year' } as L3,
  cost: { en: 'Fund costs per year (TER)' } as L3,
  years: { en: 'Years' } as L3,
  raise: { en: 'Raise the saving every year by' } as L3,
  end: { en: 'Possible value after {n} years' } as L3,
  paid: { en: 'Paid in' } as L3,
  gain: { en: 'Gain' } as L3,
  tax: { en: 'Tax if you sell everything in one year, about' } as L3,
  net: { en: 'Left after tax, about' } as L3,
  out: { en: 'Or a monthly payout for 20 years before tax' } as L3,
  bad: { en: 'With {rate}% a year instead' } as L3,
  risk: { en: 'Nobody knows the return in advance. Share prices can fall for years and you can lose money. This is an example, not advice to buy.' } as L3,
}
export default function Calc({ locale }: { locale: string }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  const [monthly, setMonthly] = useState('100')
  const [start, setStart] = useState('0')
  const [rate, setRate] = useState('6')
  const [cost, setCost] = useState('0.2')
  const [years, setYears] = useState('20')
  const [raise, setRaise] = useState('0')
  const y = Math.max(1, Math.min(60, Math.round(num(years)))), r = Math.min(20, num(rate)), low = Math.max(0, r - 3)
  const plan = { start: num(start), monthly: num(monthly), cost: Math.min(5, num(cost)), years: y, raise: Math.min(20, num(raise)) }
  const rows = etfPlan({ ...plan, rate: r })
  const last = rows[rows.length - 1], weak = etfPlan({ ...plan, rate: low })
  const gain = last.end - last.paid, tax = etfTax(gain)
  return (
    <div>
      <Fields>
        <NumberField name={t(S.monthly)} value={monthly} onChange={setMonthly} unit="€" />
        <NumberField name={t(S.years)} value={years} onChange={setYears} />
        <NumberField name={t(S.rate)} value={rate} onChange={setRate} unit="%" />
        <NumberField name={t(S.cost)} value={cost} onChange={setCost} unit="%" />
        <NumberField name={t(S.start)} value={start} onChange={setStart} unit="€" />
        <NumberField name={t(S.raise)} value={raise} onChange={setRaise} unit="%" />
      </Fields>
      <Result title={fill(t(S.end), { n: y })} value={f.eur0(last.end)}>
        <Line name={t(S.paid)} value={f.eur0(last.paid)} />
        <Line name={t(S.gain)} value={f.eur0(gain)} strong />
        <Line name={t(S.tax)} value={f.eur0(tax)} />
        <Line name={t(S.net)} value={f.eur0(last.end - tax)} strong />
        <Line name={t(S.out)} value={f.eur0(payout(last.end, 0, 20))} />
        <Line name={fill(t(S.bad), { rate: f.n(low) })} value={f.eur0(weak[weak.length - 1].end)} />
      </Result>
      <GrowthChart rows={rows} paid={t(S.paid)} growth={t(S.gain)} money={f.eur0} year={t(S.years)} />
      <YearTable locale={locale} rows={rows} growth={t(S.gain)} />
      <Note tone="warn">{t(S.risk)}</Note>
    </div>
  )
}

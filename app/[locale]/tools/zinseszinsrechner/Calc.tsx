'use client'
import { useState } from 'react'
import { compound, doubling } from '@/lib/calc/money'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import { Fields, GrowthChart, Line, num, NumberField, Result, SelectField } from '@/components/tools/calc/fields'
import { formats } from '@/components/tools/calc/format'
import YearTable from '@/components/tools/calc/YearTable'

const S = {
  start: { en: 'Starting amount' } as L3,
  monthly: { en: 'Saved every month' } as L3,
  rate: { en: 'Interest per year' } as L3,
  years: { en: 'Years' } as L3,
  often: { en: 'Interest is added' } as L3,
  yearly: { en: 'once a year' } as L3,
  quarterly: { en: 'every three months' } as L3,
  month: { en: 'every month' } as L3,
  daily: { en: 'every day' } as L3,
  end: { en: 'Final amount after {n} years' } as L3,
  paid: { en: 'Paid in' } as L3,
  interest: { en: 'Interest earned' } as L3,
  simple: { en: 'Without interest on interest' } as L3,
  double: { en: 'Years until money doubles at this rate' } as L3,
}
export default function Calc({ locale }: { locale: string }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  const [start, setStart] = useState('10000')
  const [monthly, setMonthly] = useState('100')
  const [rate, setRate] = useState('3')
  const [years, setYears] = useState('10')
  const [per, setPer] = useState(1)
  const y = Math.max(1, Math.min(60, Math.round(num(years)))), r = Math.min(30, num(rate))
  const rows = compound({ start: num(start), monthly: num(monthly), rate: r, years: y, perYear: per })
  const last = rows[rows.length - 1]
  // Simple interest: every payment earns interest only on itself.
  const n = y * 12
  const simple = last.paid + (num(start) * r * y) / 100 + (num(monthly) * (r / 100) * ((n * (n - 1)) / 2)) / 12
  return (
    <div>
      <Fields>
        <NumberField name={t(S.start)} value={start} onChange={setStart} unit="€" />
        <NumberField name={t(S.monthly)} value={monthly} onChange={setMonthly} unit="€" />
        <NumberField name={t(S.rate)} value={rate} onChange={setRate} unit="%" />
        <NumberField name={t(S.years)} value={years} onChange={setYears} />
        <SelectField wide name={t(S.often)} value={per} onChange={setPer} options={[{ v: 1, label: t(S.yearly) }, { v: 4, label: t(S.quarterly) }, { v: 12, label: t(S.month) }, { v: 365, label: t(S.daily) }]} />
      </Fields>
      <Result title={fill(t(S.end), { n: y })} value={f.eur(last.end)}>
        <Line name={t(S.paid)} value={f.eur(last.paid)} />
        <Line name={t(S.interest)} value={f.eur(last.end - last.paid)} strong />
        <Line name={t(S.simple)} value={f.eur(simple)} />
        {r > 0 && <Line name={t(S.double)} value={f.n(doubling(r), 1)} />}
      </Result>
      <GrowthChart rows={rows} paid={t(S.paid)} growth={t(S.interest)} money={f.eur0} year={t(S.years)} />
      <YearTable locale={locale} rows={rows} growth={t(S.interest)} />
    </div>
  )
}

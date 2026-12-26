'use client'
import { useState } from 'react'
import { hourly, monthly, WEEKS } from '@/lib/calc/wage'
import { payroll2027, type TaxClass } from '@/lib/germanPayroll'
import { MINIMUM_WAGE } from '@/lib/minimumWage'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import { Fields, Line, Note, num, NumberField, Result, SelectField, Tabs } from '@/components/tools/calc/fields'
import { formats } from '@/components/tools/calc/format'

const S = {
  toHour: { en: 'Monthly pay to hourly wage' } as L3,
  toMonth: { en: 'Hourly wage to monthly pay' } as L3,
  month: { en: 'Monthly pay before tax' } as L3,
  hour: { en: 'Hourly wage before tax' } as L3,
  week: { en: 'Working hours per week' } as L3,
  h: { en: 'h' } as L3,
  salaries: { en: 'Monthly salaries per year' } as L3,
  cls: { en: 'Tax class (for the net amount)' } as L3,
  c1: { en: '1: single' } as L3,
  c2: { en: '2: single parent' } as L3,
  c3: { en: '3: married, higher pay' } as L3,
  c4: { en: '4: married, similar pay' } as L3,
  c5: { en: '5: married, lower pay' } as L3,
  c6: { en: '6: second job' } as L3,
  resHour: { en: 'Your hourly wage before tax' } as L3,
  resMonth: { en: 'Your monthly pay before tax' } as L3,
  hours: { en: 'Working hours per month' } as L3,
  extra: { en: 'Hourly wage with the extra salaries' } as L3,
  day: { en: 'Pay per 8-hour day before tax' } as L3,
  year: { en: 'Pay per year before tax' } as L3,
  netMonth: { en: 'Net pay per month, about' } as L3,
  netHour: { en: 'Net pay per hour, about' } as L3,
  low: { en: 'This is below the legal minimum wage of {min} per hour in 2027.' } as L3,
  net: { en: 'The net amount assumes public health insurance, no church tax and, except in class 2, no children.' } as L3,
}

export default function Calc({ locale }: { locale: string }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  const [mode, setMode] = useState<'hour' | 'month'>('hour')
  const [pay, setPay] = useState('3000')
  const [rate, setRate] = useState('18')
  const [week, setWeek] = useState('40')
  const [salaries, setSalaries] = useState('12')
  const [cls, setCls] = useState<TaxClass>(1)

  const w = Math.min(80, num(week))
  const month = mode === 'hour' ? num(pay) : monthly(num(rate), w)
  const perHour = mode === 'hour' ? hourly(month, w) : num(rate)
  const count = Math.max(12, Math.min(16, num(salaries)))
  const net = month > 0 ? payroll2027({ gross: month, cls, children: cls === 2 ? 1 : 0 }).net : 0
  const hours = w * WEEKS

  return (
    <div>
      <Tabs value={mode} onChange={setMode} tabs={[{ v: 'hour', label: t(S.toHour) }, { v: 'month', label: t(S.toMonth) }]} />
      <Fields>
        {mode === 'hour' ? <NumberField name={t(S.month)} value={pay} onChange={setPay} unit="€" /> : <NumberField name={t(S.hour)} value={rate} onChange={setRate} unit="€" />}
        <NumberField name={t(S.week)} value={week} onChange={setWeek} unit={t(S.h)} />
        <NumberField name={t(S.salaries)} value={salaries} onChange={setSalaries} />
        <SelectField name={t(S.cls)} value={cls} onChange={setCls} options={([1, 2, 3, 4, 5, 6] as TaxClass[]).map((v) => ({ v, label: t(S[`c${v}` as 'c1']) }))} />
      </Fields>
      <Result title={t(mode === 'hour' ? S.resHour : S.resMonth)} value={f.eur(mode === 'hour' ? perHour : month)}>
        <Line name={t(S.hours)} value={f.n(hours)} />
        {count > 12 && <Line name={t(S.extra)} value={f.eur((perHour * count) / 12)} />}
        <Line name={t(S.day)} value={f.eur(perHour * 8)} />
        <Line name={t(S.year)} value={f.eur(month * count)} />
        <Line name={t(S.netMonth)} value={f.eur(net)} strong />
        {hours > 0 && <Line name={t(S.netHour)} value={f.eur(net / hours)} />}
      </Result>
      {perHour > 0 && perHour < MINIMUM_WAGE - 0.005 && <Note tone="warn">{fill(t(S.low), { min: f.eur(MINIMUM_WAGE) })}</Note>}
      <Note>{t(S.net)}</Note>
    </div>
  )
}

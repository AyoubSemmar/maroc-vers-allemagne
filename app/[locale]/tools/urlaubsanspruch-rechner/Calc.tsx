'use client'
import { useState } from 'react'
import { parse } from '@/lib/calc/dates'
import { dayPay, vacation } from '@/lib/calc/vacation'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import { CheckField, DateField, Fields, Line, Note, num, NumberField, Result, SelectField } from '@/components/tools/calc/fields'
import { formats } from '@/components/tools/calc/format'

const YEARS = [2026, 2027, 2028]
const S = {
  year: { en: 'Year' } as L3,
  week: { en: 'Working days per week' } as L3,
  contract: { en: 'Vacation days in the contract (empty = only the law)' } as L3,
  full: { en: 'Those days are given for a week of' } as L3,
  days: { en: '{n} days' } as L3,
  age: { en: 'Age on 1 January' } as L3,
  adult: { en: '18 or older' } as L3,
  u18: { en: '17' } as L3,
  u17: { en: '16' } as L3,
  u16: { en: '15 or younger' } as L3,
  start: { en: 'First day of the job (if it starts this year)' } as L3,
  end: { en: 'Last day of the job (if it ends this year)' } as L3,
  disabled: { en: 'I am severely disabled (degree 50 or more)' } as L3,
  gross: { en: 'Monthly pay before tax (for the value of a day)' } as L3,
  taken: { en: 'Days already taken' } as L3,
  result: { en: 'Your vacation in {year}' } as L3,
  legal: { en: 'Legal minimum for a full year' } as L3,
  own: { en: 'Your days for a full year' } as L3,
  months: { en: 'Full months in the job this year' } as L3,
  left: { en: 'Days left' } as L3,
  pay: { en: 'Value of one day before tax' } as L3,
  payout: { en: 'Value of the days left, before tax' } as L3,
  wait: { en: 'You reach six months in the company only later, so this year you get one twelfth of your days for each full month.' } as L3,
  leave: { en: 'You leave in the first half of the year, so you get one twelfth of your days for each full month.' } as L3,
  second: { en: 'You leave after 30 June and have been in the company for more than six months. Then you keep at least the full legal minimum.' } as L3,
}
export default function Calc({ locale }: { locale: string }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  const [year, setYear] = useState(2027)
  const [week, setWeek] = useState(5)
  const [contract, setContract] = useState('30')
  const [contractWeek, setContractWeek] = useState(5)
  const [age, setAge] = useState<'adult' | 'under18' | 'under17' | 'under16'>('adult')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [disabled, setDisabled] = useState(false)
  const [gross, setGross] = useState('')
  const [taken, setTaken] = useState('0')

  const from = (start && parse(start)) || undefined, to = (end && parse(end)) || undefined
  const r = vacation({ year, week, contract: Math.min(60, num(contract)) || undefined, contractWeek, age, disabled, start: from, end: to })
  const left = Math.max(0, r.days - num(taken)), value = dayPay(num(gross), week)
  const days = (n: number) => fill(t(S.days), { n: f.n(n) })
  const inSecondHalf = !!to && to >= new Date(Date.UTC(year, 6, 1)) && to < new Date(Date.UTC(year, 11, 31))
  return (
    <div>
      <Fields>
        <SelectField name={t(S.year)} value={year} onChange={setYear} options={YEARS.map((v) => ({ v, label: String(v) }))} />
        <SelectField name={t(S.week)} value={week} onChange={setWeek} options={[1, 2, 3, 4, 5, 6].map((v) => ({ v, label: String(v) }))} />
        <NumberField name={t(S.contract)} value={contract} onChange={setContract} />
        <SelectField name={t(S.full)} value={contractWeek} onChange={setContractWeek} options={[5, 6, 4, 3, 2, 1].map((v) => ({ v, label: fill(t(S.days), { n: v }) }))} />
        <DateField name={t(S.start)} value={start} onChange={setStart} />
        <DateField name={t(S.end)} value={end} onChange={setEnd} />
        <SelectField name={t(S.age)} value={age} onChange={setAge} options={[{ v: 'adult', label: t(S.adult) }, { v: 'under18', label: t(S.u18) }, { v: 'under17', label: t(S.u17) }, { v: 'under16', label: t(S.u16) }]} />
        <NumberField name={t(S.taken)} value={taken} onChange={setTaken} />
        <NumberField wide name={t(S.gross)} value={gross} onChange={setGross} unit="€" />
        <CheckField name={t(S.disabled)} checked={disabled} onChange={setDisabled} />
      </Fields>
      <Result title={fill(t(S.result), { year })} value={days(r.days)} ltr={false}>
        <Line name={t(S.legal)} value={days(Math.round(r.legal * 100) / 100)} ltr={false} />
        <Line name={t(S.own)} value={days(Math.round(r.own * 100) / 100)} ltr={false} />
        {r.months < 12 && <Line name={t(S.months)} value={String(r.months)} />}
        {num(taken) > 0 && <Line name={t(S.left)} value={days(left)} strong ltr={false} />}
        {value > 0 && <Line name={t(S.pay)} value={f.eur(value)} />}
        {value > 0 && <Line name={t(S.payout)} value={f.eur(value * left)} strong />}
      </Result>
      {r.months > 0 && !r.waited && <Note>{t(S.wait)}</Note>}
      {r.months > 0 && r.waited && r.partial && <Note>{t(S.leave)}</Note>}
      {r.waited && inSecondHalf && <Note>{t(S.second)}</Note>}
    </div>
  )
}

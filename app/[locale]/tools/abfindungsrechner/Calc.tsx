'use client'
import { useState } from 'react'
import { countedYears, severance, severanceTax, taxableYear } from '@/lib/calc/severance'
import { pick3, type L3 } from '@/lib/toolStrings'
import { Fields, Line, Note, num, NumberField, Result, SelectField } from '@/components/tools/calc/fields'
import { formats } from '@/components/tools/calc/format'

const S = {
  gross: { en: 'Monthly pay before tax' } as L3,
  salaries: { en: 'Monthly salaries per year' } as L3,
  years: { en: 'Full years in the company' } as L3,
  months: { en: 'And months' } as L3,
  factor: { en: 'Factor per year' } as L3,
  f25: { en: '0.25 (weak position)' } as L3,
  f50: { en: '0.5 (usual rule)' } as L3,
  f75: { en: '0.75 (good position)' } as L3,
  f100: { en: '1.0 (strong position)' } as L3,
  f150: { en: '1.5 (very strong position)' } as L3,
  status: { en: 'Tax' } as L3,
  single: { en: 'single' } as L3,
  married: { en: 'married, taxed together' } as L3,
  other: { en: 'Your wages in the year of the payment, before tax' } as L3,
  otherHint: { en: 'Leave empty to use a full year of pay.' } as L3,
  partner: { en: 'Yearly pay of your husband or wife, before tax' } as L3,
  church: { en: 'Church tax' } as L3,
  no: { en: 'no' } as L3,
  c8: { en: '8% (Bavaria, Baden-Württemberg)' } as L3,
  c9: { en: '9% (other states)' } as L3,
  result: { en: 'Severance pay before tax' } as L3,
  counted: { en: 'Years counted' } as L3,
  normal: { en: 'Tax without the one-fifth rule, about' } as L3,
  fifth: { en: 'Tax with the one-fifth rule, about' } as L3,
  saved: { en: 'Saved by the one-fifth rule' } as L3,
  net: { en: 'Left after tax, about' } as L3,
  later: { en: 'Your employer first takes off the higher tax. You get the difference back with your tax return.' } as L3,
}
export default function Calc({ locale }: { locale: string }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  const [gross, setGross] = useState('3500')
  const [salaries, setSalaries] = useState('12')
  const [years, setYears] = useState('8')
  const [months, setMonths] = useState('0')
  const [factor, setFactor] = useState(0.5)
  const [married, setMarried] = useState<'single' | 'married'>('single')
  const [other, setOther] = useState('')
  const [partner, setPartner] = useState('0')
  const [church, setChurch] = useState(0)

  const count = Math.max(12, Math.min(16, num(salaries)))
  const month = (num(gross) * count) / 12
  const counted = countedYears(Math.min(50, Math.floor(num(years))), Math.min(11, Math.floor(num(months))))
  const amount = severance(month, counted, factor)
  const both = married === 'married'
  const wages = other.trim() ? num(other) : num(gross) * count
  const income = taxableYear(wages, both) + (both && num(partner) > 0 ? Math.max(0, taxableYear(num(partner), false)) : 0)
  const tax = severanceTax(amount, income, both, church)
  return (
    <div>
      <Fields>
        <NumberField name={t(S.gross)} value={gross} onChange={setGross} unit="€" />
        <NumberField name={t(S.salaries)} value={salaries} onChange={setSalaries} />
        <NumberField name={t(S.years)} value={years} onChange={setYears} />
        <NumberField name={t(S.months)} value={months} onChange={setMonths} />
        <SelectField wide name={t(S.factor)} value={factor} onChange={setFactor} options={[{ v: 0.25, label: t(S.f25) }, { v: 0.5, label: t(S.f50) }, { v: 0.75, label: t(S.f75) }, { v: 1, label: t(S.f100) }, { v: 1.5, label: t(S.f150) }]} />
        <SelectField name={t(S.status)} value={married} onChange={setMarried} options={[{ v: 'single', label: t(S.single) }, { v: 'married', label: t(S.married) }]} />
        <SelectField name={t(S.church)} value={church} onChange={setChurch} options={[{ v: 0, label: t(S.no) }, { v: 0.08, label: t(S.c8) }, { v: 0.09, label: t(S.c9) }]} />
        <NumberField wide={!both} name={t(S.other)} hint={t(S.otherHint)} value={other} onChange={setOther} unit="€" />
        {both && <NumberField name={t(S.partner)} value={partner} onChange={setPartner} unit="€" />}
      </Fields>
      <Result title={t(S.result)} value={f.eur(amount)}>
        <Line name={t(S.counted)} value={f.n(counted)} />
        <Line name={t(S.normal)} value={f.eur0(tax.normal)} />
        <Line name={t(S.fifth)} value={f.eur0(tax.fifth)} />
        <Line name={t(S.saved)} value={f.eur0(tax.saved)} />
        <Line name={t(S.net)} value={f.eur0(tax.net)} strong />
      </Result>
      <Note>{t(S.later)}</Note>
    </div>
  )
}

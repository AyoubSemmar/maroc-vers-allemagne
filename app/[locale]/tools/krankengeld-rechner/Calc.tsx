'use client'
import { useState } from 'react'
import { parse } from '@/lib/calc/dates'
import { MAX_DAY, sickDates, sickPay } from '@/lib/calc/sickPay'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import { CheckField, DateField, Fields, Line, Note, num, NumberField, Result, SelectField } from '@/components/tools/calc/fields'
import { formats } from '@/components/tools/calc/format'

const S = {
  gross: { en: 'Monthly pay before tax' } as L3,
  net: { en: 'Monthly net pay' } as L3,
  extras: { en: 'Holiday and Christmas pay in the last 12 months, before tax' } as L3,
  children: { en: 'Children under 25' } as L3,
  none: { en: 'none' } as L3,
  young: { en: 'I have no children and I am under 23' } as L3,
  saxony: { en: 'I work in Saxony' } as L3,
  first: { en: 'First day of illness (optional)' } as L3,
  result: { en: 'Sick pay per month paid out (30 days)' } as L3,
  perDay: { en: 'That is {n} per calendar day.' } as L3,
  day: { en: 'Sick pay per day before contributions' } as L3,
  pension: { en: 'Pension insurance per day' } as L3,
  unemployment: { en: 'Unemployment insurance per day' } as L3,
  care: { en: 'Care insurance per day' } as L3,
  gap: { en: 'Less than your net pay, per month' } as L3,
  why70: { en: 'Your amount is 70% of your pay before tax.' } as L3,
  why90: { en: 'Your amount is limited to 90% of your net pay.' } as L3,
  whyNet: { en: 'Your amount is limited to your regular net pay.' } as L3,
  whyMax: { en: 'You reach the highest amount for 2027: {max} per day.' } as L3,
  payEnds: { en: 'Your employer normally pays until' } as L3,
  begins: { en: 'Sick pay from the insurer from' } as L3,
  ends: { en: 'Sick pay for this illness ends at the latest on' } as L3,
}
export default function Calc({ locale }: { locale: string }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  const [gross, setGross] = useState('3000')
  const [net, setNet] = useState('2070')
  const [extras, setExtras] = useState('0')
  const [children, setChildren] = useState(0)
  const [young, setYoung] = useState(false)
  const [saxony, setSaxony] = useState(false)
  const [first, setFirst] = useState('')
  const r = sickPay({ gross: num(gross), net: num(net), extras: num(extras), children, under23: young, saxony })
  const start = first ? parse(first) : null
  const dates = start && sickDates(start)
  const why = { '70': t(S.why70), '90': t(S.why90), net: t(S.whyNet), max: fill(t(S.whyMax), { max: f.eur(MAX_DAY) }) }[r.rule]
  return (
    <div>
      <Fields>
        <NumberField name={t(S.gross)} value={gross} onChange={setGross} unit="€" />
        <NumberField name={t(S.net)} value={net} onChange={setNet} unit="€" />
        <NumberField wide name={t(S.extras)} value={extras} onChange={setExtras} unit="€" />
        <SelectField name={t(S.children)} value={children} onChange={setChildren} options={[0, 1, 2, 3, 4, 5].map((v) => ({ v, label: v === 0 ? t(S.none) : v === 5 ? '5+' : String(v) }))} />
        <DateField name={t(S.first)} value={first} onChange={setFirst} />
        {children === 0 && <CheckField name={t(S.young)} checked={young} onChange={setYoung} />}
        <CheckField name={t(S.saxony)} checked={saxony} onChange={setSaxony} />
      </Fields>
      <Result title={t(S.result)} value={f.eur(r.monthNet)} note={fill(t(S.perDay), { n: f.eur(r.dayNet) })}>
        <Line name={t(S.day)} value={f.eur(r.day)} />
        <Line name={t(S.pension)} value={`- ${f.eur(r.pension)}`} />
        <Line name={t(S.unemployment)} value={`- ${f.eur(r.unemployment)}`} />
        <Line name={t(S.care)} value={`- ${f.eur(r.care)}`} />
        <Line name={t(S.gap)} value={f.eur(r.gap)} strong />
      </Result>
      <Note>{why}</Note>
      {dates && (
        <dl className="mt-4 rounded-2xl border border-gray-200 bg-white px-5 py-2 text-sm divide-y divide-gray-100">
          <Line name={t(S.payEnds)} value={f.date(dates.payEnds)} ltr={false} />
          <Line name={t(S.begins)} value={f.date(dates.sickPayStarts)} ltr={false} />
          <Line name={t(S.ends)} value={f.date(dates.sickPayEnds)} ltr={false} />
        </dl>
      )}
    </div>
  )
}

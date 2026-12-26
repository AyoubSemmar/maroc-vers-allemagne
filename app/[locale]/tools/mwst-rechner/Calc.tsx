'use client'
import { useState } from 'react'
import { vat } from '@/lib/calc/money'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import { Fields, Line, num, NumberField, Result, SelectField, Tabs } from '@/components/tools/calc/fields'
import { formats } from '@/components/tools/calc/format'

const S = {
  add: { en: 'Add VAT (net to gross)' } as L3,
  out: { en: 'Take VAT out (gross to net)' } as L3,
  net: { en: 'Net price (without VAT)' } as L3,
  gross: { en: 'Gross price (with VAT)' } as L3,
  rate: { en: 'VAT rate' } as L3,
  r19: { en: '19% (normal rate)' } as L3,
  r7: { en: '7% (reduced rate)' } as L3,
  own: { en: 'Another rate' } as L3,
  percent: { en: 'Your rate' } as L3,
  tax: { en: 'VAT ({rate}%)' } as L3,
}
export default function Calc({ locale }: { locale: string }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  const [from, setFrom] = useState<'net' | 'gross'>('net')
  const [amount, setAmount] = useState('100')
  const [kind, setKind] = useState<'19' | '7' | 'own'>('19')
  const [own, setOwn] = useState('21')
  const rate = kind === 'own' ? Math.min(100, num(own)) : Number(kind)
  const r = vat(num(amount), rate, from)
  return (
    <div>
      <Tabs value={from} onChange={setFrom} tabs={[{ v: 'net', label: t(S.add) }, { v: 'gross', label: t(S.out) }]} />
      <Fields>
        <NumberField name={t(from === 'net' ? S.net : S.gross)} value={amount} onChange={setAmount} unit="€" />
        <SelectField name={t(S.rate)} value={kind} onChange={setKind} options={[{ v: '19', label: t(S.r19) }, { v: '7', label: t(S.r7) }, { v: 'own', label: t(S.own) }]} />
        {kind === 'own' && <NumberField name={t(S.percent)} value={own} onChange={setOwn} unit="%" />}
      </Fields>
      <Result title={t(from === 'net' ? S.gross : S.net)} value={f.eur(from === 'net' ? r.gross : r.net)}>
        <Line name={t(S.net)} value={f.eur(r.net)} />
        <Line name={fill(t(S.tax), { rate: f.n(rate) })} value={f.eur(r.tax)} strong />
        <Line name={t(S.gross)} value={f.eur(r.gross)} />
      </Result>
    </div>
  )
}

'use client'
import { useState } from 'react'
import { consumption, trip } from '@/lib/calc/money'
import { pick3, type L3 } from '@/lib/toolStrings'
import { CheckField, Fields, Line, num, NumberField, Result, Tabs } from '@/components/tools/calc/fields'
import { formats } from '@/components/tools/calc/format'

const S = {
  cost: { en: 'Fuel cost of a trip' } as L3,
  use: { en: 'Consumption per 100 km' } as L3,
  km: { en: 'Distance one way' } as L3,
  back: { en: 'There and back' } as L3,
  per100: { en: 'Consumption per 100 km' } as L3,
  price: { en: 'Fuel price per litre' } as L3,
  people: { en: 'People sharing the cost' } as L3,
  days: { en: 'Trips per month (for example to work)' } as L3,
  total: { en: 'Fuel cost' } as L3,
  each: { en: 'Per person' } as L3,
  litres: { en: 'Fuel needed' } as L3,
  perKm: { en: 'Cost per km' } as L3,
  per100km: { en: 'Cost per 100 km' } as L3,
  month: { en: 'Cost per month' } as L3,
  filled: { en: 'Litres filled up' } as L3,
  driven: { en: 'Kilometres since the last full tank' } as L3,
  result: { en: 'Your consumption per 100 km' } as L3,
}
export default function Calc({ locale, price: today }: { locale: string; price: number }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  const [mode, setMode] = useState<'cost' | 'use'>('cost')
  const [km, setKm] = useState('200')
  const [per100, setPer100] = useState('7')
  const [price, setPrice] = useState(String(today))
  const [people, setPeople] = useState('1')
  const [times, setTimes] = useState('1')
  const [back, setBack] = useState(false)
  const [litres, setLitres] = useState('42')
  const [driven, setDriven] = useState('600')
  const used = consumption(num(litres), num(driven))
  const group = Math.max(1, Math.round(num(people))), n = Math.max(0, num(times))
  const r = mode === 'cost' ? trip({ km: num(km) * (back ? 2 : 1), per100: num(per100), price: num(price), people: group }) : trip({ km: num(driven), per100: used, price: num(price) })
  return (
    <div>
      <Tabs value={mode} onChange={setMode} tabs={[{ v: 'cost', label: t(S.cost) }, { v: 'use', label: t(S.use) }]} />
      <Fields>
        {mode === 'cost' ? (
          <>
            <NumberField name={t(S.km)} value={km} onChange={setKm} unit="km" />
            <NumberField name={t(S.per100)} value={per100} onChange={setPer100} unit="l" />
            <NumberField name={t(S.price)} value={price} onChange={setPrice} unit="€" />
            <NumberField name={t(S.people)} value={people} onChange={setPeople} />
            <NumberField wide name={t(S.days)} value={times} onChange={setTimes} />
            <CheckField name={t(S.back)} checked={back} onChange={setBack} />
          </>
        ) : (
          <>
            <NumberField name={t(S.filled)} value={litres} onChange={setLitres} unit="l" />
            <NumberField name={t(S.driven)} value={driven} onChange={setDriven} unit="km" />
            <NumberField wide name={t(S.price)} value={price} onChange={setPrice} unit="€" />
          </>
        )}
      </Fields>
      <Result title={t(mode === 'cost' ? S.total : S.result)} value={mode === 'cost' ? f.eur(r.cost) : `${f.n(used)} l`}>
        {mode === 'cost' && group > 1 && <Line name={t(S.each)} value={f.eur(r.each)} strong />}
        {mode === 'cost' && <Line name={t(S.litres)} value={`${f.n(r.litres)} l`} />}
        <Line name={t(S.perKm)} value={f.eur(r.perKm)} />
        <Line name={t(S.per100km)} value={f.eur(r.per100)} />
        {mode === 'cost' && n > 1 && <Line name={t(S.month)} value={f.eur(r.cost * n)} strong />}
      </Result>
    </div>
  )
}

'use client'

import { useMemo, useState } from 'react'
import type { AppLocale } from '@/i18n/routing'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { countedIncome, DISABILITY, incomeLimit, rentCap, SINGLE_PARENT, wohngeld, type IncomeKind } from '@/lib/wohngeld'
import { Check } from '@/components/tools/fields'

const S = {
  people: { en: 'People in your home' } as L3,
  town: { en: 'Your city or town' } as L3,
  townHint: { en: 'Type the name and choose it from the list. Very small places use the level of their district (Kreis).' } as L3,
  level: { en: 'Rent level (Mietenstufe): {n}' } as L3,
  pick: { en: 'Town not found? Choose the rent level here:' } as L3,
  rent: { en: 'Rent per month without heating, in €' } as L3,
  rentHint: { en: 'Cold rent plus service charges (Nebenkosten), but without heating and hot water.' } as L3,
  income: { en: 'Income per month before tax, in €' } as L3,
  incomeHint: { en: 'All incomes of all people in your home. Kindergeld and Kinderzuschlag don’t count.' } as L3,
  kind: { en: 'Kind of income' } as L3,
  job: { en: 'Job with tax and social insurance' } as L3,
  mini: { en: 'Mini-job' } as L3,
  pension: { en: 'Pension' } as L3,
  benefit: { en: 'Unemployment benefit (ALG I), parental allowance, maintenance' } as L3,
  add: { en: 'Add another income' } as L3,
  remove: { en: 'Remove' } as L3,
  single: { en: 'I live alone with my child or children, and at least one is under 18' } as L3,
  disabled: { en: 'One person has a disability degree of 100 or care level 3 or higher' } as L3,
  result: { en: 'Your Wohngeld, estimated' } as L3,
  month: { en: 'per month' } as L3,
  none: { en: 'No Wohngeld with these numbers' } as L3,
  tooMuch: { en: 'Your income is too high. For {people} people and this city it can be at most about {limit} per month after deductions; yours is {income}.' } as L3,
  lowRent: { en: 'Your rent is low compared with your income, so the result is under the smallest payment of 15 euros.' } as L3,
  counted: { en: 'Income that counts after deductions: {income}. Rent that counts: {rent} at most, plus a flat amount for heating.' } as L3,
  lowIncome: { en: 'Your income is very low. The office checks if you can pay your living costs. If not, basic income support from the Jobcenter (Grundsicherungsgeld) is the right benefit, not Wohngeld.' } as L3,
  estimate: { en: 'This is an estimate with the rules for 2027. Only the Wohngeld office decides.' } as L3,
}
type Income = { gross: string; kind: IncomeKind }
const KINDS: IncomeKind[] = ['job', 'mini', 'pension', 'benefit']
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const num = (s: string) => Math.max(0, Number(s.replace(/\s/g, '').replace(',', '.')) || 0)

export default function WohngeldCalculator({ locale }: { locale: AppLocale }) {
  const t = (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
  const euro = (n: number) => `${new Intl.NumberFormat(toolIntl(locale), { maximumFractionDigits: 0 }).format(n)} €`
  const [people, setPeople] = useState(3)
  const [town, setTown] = useState('Berlin')
  const [chosen, setChosen] = useState(4)
  const [towns, setTowns] = useState<Map<string, number> | null>(null)
  const [open, setOpen] = useState(false)
  const [rent, setRent] = useState('750')
  const [incomes, setIncomes] = useState<Income[]>([{ gross: '2400', kind: 'job' }])
  const [single, setSingle] = useState(false)
  const [disabled, setDisabled] = useState(false)

  // The list of 1,880 places is only loaded when somebody looks for a town.
  const load = async () => {
    setOpen(true)
    if (towns) return
    const data = (await import('@/lib/wohngeldTowns.json')).default as Record<string, string[]>
    setTowns(new Map(Object.entries(data).flatMap(([l, names]) => names.map((n) => [n, Number(l)] as const))))
  }
  const hits = useMemo(() => {
    const q = town.trim().toLowerCase()
    if (!towns || !q) return []
    const names = [...towns.keys()]
    return [...names.filter((n) => n.toLowerCase().startsWith(q)), ...names.filter((n) => !n.toLowerCase().startsWith(q) && n.toLowerCase().includes(q))].slice(0, 8)
  }, [town, towns])

  // A complete name counts at once, also without a click on the list.
  const exact = useMemo(() => {
    const q = town.trim().toLowerCase()
    return towns ? [...towns].find(([n]) => n.toLowerCase() === q)?.[1] : q === 'berlin' ? 4 : undefined
  }, [town, towns])
  const level = exact ?? chosen
  const income = Math.max(0, incomes.reduce((s, i) => s + countedIncome(num(i.gross), i.kind), 0) - (single ? SINGLE_PARENT : 0) - (disabled ? DISABILITY : 0))
  const amount = wohngeld(num(rent), income, people, level), limit = incomeLimit(people, level)
  const change = (i: number, v: Partial<Income>) => setIncomes(incomes.map((x, j) => (j === i ? { ...x, ...v } : x)))
  const input = 'w-full mt-1 border-2 border-gray-200 rounded-xl px-4 py-2.5 bg-white text-gray-900'
  const label = 'block text-sm font-semibold text-gray-700'
  return (
    <div className="grid gap-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className={label}>{t(S.people)}
          <select value={people} onChange={(e) => setPeople(Number(e.target.value))} className={input}>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select>
        </label>
        <div className="relative">
          <label className={label}>{t(S.town)}
            <input value={town} onFocus={load} onChange={(e) => { setTown(e.target.value); load() }} autoComplete="off" className={input} />
          </label>
          {open && hits.length > 0 && !(hits.length === 1 && exact) && (
            <ul className="absolute z-20 mt-1 w-full rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden">
              {hits.map((n) => <li key={n}><button type="button" dir="ltr" onClick={() => { setTown(n); setChosen(towns!.get(n)!); setOpen(false) }} className="block w-full text-start px-4 py-2 text-sm text-gray-900 hover:bg-gray-50">{n}</button></li>)}
            </ul>
          )}
          <p className="text-xs text-gray-500 mt-1">{t(S.level, { n: ROMAN[level - 1] })}. {t(S.townHint)}</p>
          {towns && !exact && (
            <label className="block text-xs text-gray-700 mt-2">{t(S.pick)} <select value={chosen} onChange={(e) => setChosen(Number(e.target.value))} className="border border-gray-300 rounded-lg px-2 py-1 bg-white text-gray-900">{ROMAN.map((x, i) => <option key={x} value={i + 1}>{x}</option>)}</select></label>
          )}
        </div>
      </div>
      <label className={label}>{t(S.rent)}<input inputMode="decimal" dir="ltr" value={rent} onChange={(e) => setRent(e.target.value)} className={input} /><span className="block text-xs font-normal text-gray-500 mt-1">{t(S.rentHint)}</span></label>
      <div className="grid gap-3">
        {incomes.map((x, i) => (
          <div key={i} className="grid sm:grid-cols-2 gap-3">
            <label className={label}>{t(S.income)}<input inputMode="decimal" dir="ltr" value={x.gross} onChange={(e) => change(i, { gross: e.target.value })} className={input} /></label>
            <label className={label}>{t(S.kind)}<select value={x.kind} onChange={(e) => change(i, { kind: e.target.value as IncomeKind })} className={input}>{KINDS.map((k) => <option key={k} value={k}>{t(S[k])}</option>)}</select></label>
            {i > 0 && <button type="button" onClick={() => setIncomes(incomes.filter((_, j) => j !== i))} className="justify-self-start text-sm text-red-700 underline">{t(S.remove)}</button>}
          </div>
        ))}
        <p className="text-xs text-gray-500">{t(S.incomeHint)}</p>
        {incomes.length < 6 && <button type="button" onClick={() => setIncomes([...incomes, { gross: '', kind: 'job' }])} className="justify-self-start rounded-lg border border-green-600 bg-white text-green-700 text-sm font-semibold px-4 py-2">+ {t(S.add)}</button>}
      </div>
      <div>
        <Check label={t(S.single)} checked={single} onChange={setSingle} />
        <Check label={t(S.disabled)} checked={disabled} onChange={setDisabled} />
      </div>
      <section className="rounded-2xl border-2 border-green-300 bg-white p-5" aria-live="polite">
        <h2 className="text-sm font-bold text-gray-700">{t(S.result)}</h2>
        {amount > 0
          ? <p className="mt-1"><span className="text-4xl font-black text-green-700" dir="ltr">{euro(amount)}</span> <span className="text-gray-700">{t(S.month)}</span></p>
          : <><p className="text-xl font-bold text-gray-900 mt-1">{t(S.none)}</p><p className="text-sm text-gray-700 mt-2">{income > limit ? t(S.tooMuch, { people, limit: euro(limit), income: euro(income) }) : t(S.lowRent)}</p></>}
        <p className="text-sm text-gray-700 mt-2">{t(S.counted, { income: euro(income), rent: euro(rentCap(people, level)) })}</p>
        {amount > 0 && income + amount < 500 + 250 * (people - 1) + num(rent) && <p className="text-sm text-gray-800 mt-3 rounded-lg bg-gray-50 border border-gray-200 p-3">{t(S.lowIncome)}</p>}
        <p className="text-xs text-gray-500 mt-3">{t(S.estimate)}</p>
      </section>
    </div>
  )
}

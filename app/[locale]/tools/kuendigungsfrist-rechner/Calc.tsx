'use client'
import { useState } from 'react'
import { parse } from '@/lib/calc/dates'
import { flatNotice, jobNotice, type By, type Period } from '@/lib/calc/notice'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import { CheckField, DateField, Fields, Line, Note, num, NumberField, Result, SelectField, Tabs, useToday } from '@/components/tools/calc/fields'
import { formats } from '@/components/tools/calc/format'

const S = {
  job: { en: 'Job' } as L3,
  flat: { en: 'Flat' } as L3,
  who: { en: 'Who ends the contract?' } as L3,
  employee: { en: 'I do (employee)' } as L3,
  employer: { en: 'The employer' } as L3,
  tenant: { en: 'I do (tenant)' } as L3,
  landlord: { en: 'The landlord' } as L3,
  jobStart: { en: 'First day in this job' } as L3,
  flatStart: { en: 'Start of the rental' } as L3,
  arrives: { en: 'Day the written notice arrives' } as L3,
  rule: { en: 'Which notice period applies?' } as L3,
  law: { en: 'The law (nothing special agreed)' } as L3,
  contract: { en: 'My contract says something else' } as L3,
  public: { en: 'Public service (TVöD or TV-L)' } as L3,
  probation: { en: 'The probation period (Probezeit, up to 6 months) is still running' } as L3,
  length: { en: 'Notice period in the contract' } as L3,
  unit: { en: 'Unit' } as L3,
  week: { en: 'weeks' } as L3,
  month: { en: 'months' } as L3,
  to: { en: 'The contract can end' } as L3,
  any: { en: 'on any day' } as L3,
  mid: { en: 'on the 15th or at the end of a month' } as L3,
  monthEnd: { en: 'at the end of a month' } as L3,
  quarter: { en: 'at the end of a quarter' } as L3,
  lastJob: { en: 'Last day of the job' } as L3,
  lastFlat: { en: 'Last day of the rental' } as L3,
  period: { en: 'Notice period' } as L3,
  weeks: { en: '{n} weeks' } as L3,
  months: { en: '{n} month(s)' } as L3,
  years: { en: 'Full years so far' } as L3,
  limit: { en: 'Third working day of that month' } as L3,
  longer: { en: 'The period in your contract is shorter than the law allows for this case, so the legal period is used.' } as L3,
  late: { en: 'The notice arrives after the third working day, so this month no longer counts.' } as L3,
  reason: { en: 'A landlord also needs a legal reason, such as needing the flat for themselves (Eigenbedarf).' } as L3,
  paper: { en: 'A notice only counts on paper with a handwritten signature. Email, WhatsApp or a scan is not enough.' } as L3,
  weeks3: { en: 'Were you dismissed? You have only three weeks from the day the letter arrives to go to the labour court.' } as L3,
  order: { en: 'Please check the dates: the notice must arrive after the start.' } as L3,
}
export default function Calc({ locale }: { locale: string }) {
  const t = (v: L3) => pick3(locale, v)
  const f = formats(locale)
  const today = useToday()
  const [mode, setMode] = useState<'job' | 'flat'>('job')
  const [by, setBy] = useState<By>('employee')
  const [start, setStart] = useState('2023-04-01')
  const [own, setOwn] = useState('')
  const [rule, setRule] = useState<'law' | 'contract' | 'public'>('law')
  const [probation, setProbation] = useState(false)
  const [n, setN] = useState('3')
  const [unit, setUnit] = useState<Period['unit']>('month')
  const [to, setTo] = useState<Period['to']>('month')

  const arrives = parse(own || today || '2027-01-04'), begin = parse(start)
  const ok = arrives && begin && begin <= arrives
  const job = ok && mode === 'job' ? jobNotice({ by, start: begin, arrives, rule, probation, contract: { n: Math.max(1, Math.min(rule === 'contract' && unit === 'week' ? 104 : 24, Math.round(num(n)))), unit, to } }) : null
  const flat = ok && mode === 'flat' ? flatNotice(by === 'employee' ? 'tenant' : 'landlord', begin, arrives) : null
  const end = job?.end ?? flat?.end
  const length = job ? job.period : { n: flat?.months ?? 0, unit: 'month' as const }

  return (
    <div>
      <Tabs value={mode} onChange={setMode} tabs={[{ v: 'job', label: t(S.job) }, { v: 'flat', label: t(S.flat) }]} />
      <Fields>
        <SelectField wide name={t(S.who)} value={by} onChange={setBy} options={[{ v: 'employee', label: t(mode === 'job' ? S.employee : S.tenant) }, { v: 'employer', label: t(mode === 'job' ? S.employer : S.landlord) }]} />
        <DateField name={t(mode === 'job' ? S.jobStart : S.flatStart)} value={start} onChange={setStart} />
        <DateField name={t(S.arrives)} value={own || today} onChange={setOwn} />
        {mode === 'job' && (
          <>
            <SelectField wide name={t(S.rule)} value={rule} onChange={setRule} options={[{ v: 'law', label: t(S.law) }, { v: 'contract', label: t(S.contract) }, { v: 'public', label: t(S.public) }]} />
            {rule === 'contract' && (
              <>
                <NumberField name={t(S.length)} value={n} onChange={setN} />
                <SelectField name={t(S.unit)} value={unit} onChange={setUnit} options={[{ v: 'week', label: t(S.week) }, { v: 'month', label: t(S.month) }]} />
                <SelectField wide name={t(S.to)} value={to} onChange={setTo} options={[{ v: 'any', label: t(S.any) }, { v: 'mid', label: t(S.mid) }, { v: 'month', label: t(S.monthEnd) }, { v: 'quarter', label: t(S.quarter) }]} />
              </>
            )}
            {rule !== 'public' && <CheckField name={t(S.probation)} checked={probation} onChange={setProbation} />}
          </>
        )}
      </Fields>
      {end ? (
        <Result title={t(mode === 'job' ? S.lastJob : S.lastFlat)} value={f.date(end)} ltr={false}>
          <Line name={t(S.period)} value={fill(t(length.unit === 'week' ? S.weeks : S.months), { n: length.n })} ltr={false} />
          <Line name={t(S.years)} value={String(job?.years ?? flat?.years ?? 0)} />
          {flat && <Line name={t(S.limit)} value={f.date(flat.limit)} ltr={false} />}
        </Result>
      ) : <Note tone="warn">{t(S.order)}</Note>}
      {job?.longerLaw && <Note tone="warn">{t(S.longer)}</Note>}
      {flat && !flat.inTime && <Note tone="warn">{t(S.late)}</Note>}
      {flat && by === 'employer' && <Note>{t(S.reason)}</Note>}
      {job && by === 'employer' && <Note tone="warn">{t(S.weeks3)}</Note>}
      <Note>{t(S.paper)}</Note>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import { MIN_REPORTS, MISSIONS, OFFICIAL, VISAS, type Visa, type Wait } from '@/lib/visaWaits'
import ToolHero from '@/components/tools/ToolHero'
import { TextField } from '@/components/tools/fields'
import { officialDate, officialKind, officialWait, regionNames } from './official'

const S = {
  eyebrow: { en: 'Visa for Germany' } as L3,
  title: { en: 'German embassy waiting times: how long for a visa appointment?' } as L3,
  sub: { en: 'See how many weeks other applicants waited at your embassy, and add your own dates. It takes one minute, without a name or an account.' } as L3,
  country: { en: 'Country where you apply' } as L3,
  choose: { en: 'Please choose' } as L3,
  mission: { en: 'Embassy or consulate' } as L3,
  visa: { en: 'Type of visa' } as L3,
  work: { en: 'Work or Blue Card' } as L3,
  ausbildung: { en: 'Ausbildung' } as L3,
  study: { en: 'Studies or language course' } as L3,
  family: { en: 'Family reunification' } as L3,
  chancenkarte: { en: 'Chancenkarte (Opportunity Card)' } as L3,
  other: { en: 'Other national visa' } as L3,
  official: { en: 'Official number for a family visa' } as L3,
  waits: { en: 'Reported by applicants in {country}' } as L3,
  toAppointment: { en: 'Until the appointment' } as L3,
  toDecision: { en: 'From the appointment to the decision' } as L3,
  about: { en: 'about {n} weeks' } as L3,
  range: { en: 'between {min} and {max} weeks' } as L3,
  reports: { en: 'Reports: {n}' } as L3,
  few: { en: 'A number appears from {n} reports. So far: {have}.' } as L3,
  none: { en: 'There are no reports for {country} yet. Your dates can be the first.' } as L3,
  addTitle: { en: 'Add your waiting time' } as L3,
  asked: { en: 'When did you ask for the appointment?' } as L3,
  askedHint: { en: 'The day you sent the online application, joined the waiting list or booked the appointment.' } as L3,
  met: { en: 'When was your appointment?' } as L3,
  decided: { en: 'When did you get the decision?' } as L3,
  decidedHint: { en: 'Leave this empty if you are still waiting.' } as L3,
  send: { en: 'Send my waiting time' } as L3,
  sending: { en: 'Sending …' } as L3,
  thanks: { en: 'Thank you. Your waiting time helps other applicants and will be counted here within an hour.' } as L3,
  invalid: { en: 'Please check your entries: all dates must be in the past and in the right order, and the appointment must be within the last 18 months.' } as L3,
  limit: { en: 'You have already sent several reports today. Please come back tomorrow.' } as L3,
  failed: { en: 'That did not work. Please try again later.' } as L3,
  privacy: { en: 'We store only the embassy, the visa type, the month and the number of weeks. No name, no e-mail and no exact dates.' } as L3,
  docs: { en: 'Which documents do I need? →' } as L3,
  practice: { en: 'Practise the visa interview →' } as L3,
  disclaimer: { en: 'The reports come from visitors of this page, not from the embassies. We check them only roughly. The embassy’s own website and your appointment confirmation are what counts.' } as L3,
}
const VISA_NAMES: Record<Visa, L3> = { work: S.work, ausbildung: S.ausbildung, study: S.study, family: S.family, chancenkarte: S.chancenkarte, other: S.other }

// Where most readers of a language apply; everyone can change it.
const HOME: Partial<Record<AppLocale, string>> = { ar: 'MA', fr: 'MA', tr: 'TR', fa: 'IR', hi: 'IN', ur: 'PK', ru: 'RU', uk: 'UA', sq: 'AL', id: 'ID', zh: 'CN', pt: 'BR', es: 'CO' }
const select = 'w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-base text-gray-900 bg-white focus:outline-none focus:border-green-500'

export default function VisaWaits({ locale, waits }: { locale: AppLocale; waits: Wait[] }) {
  const t = (v: L3, values: Record<string, string | number> = {}) => fill(pick3(locale, v), values)
  const nameOf = regionNames(locale)
  const [country, setCountry] = useState(HOME[locale] ?? 'IN')
  const [mission, setMission] = useState('')
  const [visa, setVisa] = useState<Visa | ''>('')
  const [asked, setAsked] = useState('')
  const [met, setMet] = useState('')
  const [decided, setDecided] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'' | 'sending' | 'thanks' | 'invalid' | 'limit' | 'failed'>('')

  const cities = MISSIONS[country], place = cities.length === 1 ? cities[0] : mission
  const here = waits.filter((w) => w.country === country), official = OFFICIAL.filter((o) => o.country === country)

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      const res = await fetch('/api/visa-wait', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ country, mission: place, visa, asked, met, decided, website }),
      })
      if (res.ok) { setAsked(''); setMet(''); setDecided('') }
      setStatus(res.ok ? 'thanks' : res.status === 400 ? 'invalid' : res.status === 429 ? 'limit' : 'failed')
    } catch {
      setStatus('failed')
    }
  }

  const value = (v?: [number, number, number]) => v && (
    <>
      <strong className="block text-lg text-green-700">{t(S.about, { n: v[0] })}</strong>
      <span className="text-xs text-gray-500">{t(S.range, { min: v[1], max: v[2] })}</span>
    </>
  )

  return (
    <div className="min-h-screen bg-[var(--bg)]" dir={dirFor(locale)}>
      <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <label className="block">
          <span className="block text-sm font-bold text-gray-900 mb-1">{t(S.country)}</span>
          <select className={select} value={country} onChange={(e) => { setCountry(e.target.value); setMission(''); setStatus('') }}>
            {Object.keys(MISSIONS).sort((a, b) => nameOf(a).localeCompare(nameOf(b), locale)).map((c) => <option key={c} value={c}>{nameOf(c)}</option>)}
          </select>
        </label>

        <section className="mt-6" aria-live="polite">
          {official.length > 0 && (
            <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-5">
              <h2 className="text-lg font-bold text-gray-900">{t(S.official)}</h2>
              <ul className="grid gap-2 mt-2 text-sm text-gray-700">
                {official.map((o) => (
                  <li key={o.mission + o.weeks}><bdi>{o.mission}</bdi>{o.kind && ` (${officialKind(locale, o)})`}: <strong className="text-gray-900">{officialWait(locale, o)}</strong> <span className="text-xs text-gray-500">({officialDate(locale, o)})</span></li>
                ))}
              </ul>
            </div>
          )}
          <h2 className="text-lg font-bold text-gray-900">{t(S.waits, { country: nameOf(country) })}</h2>
          {here.length === 0 && <p className="mt-2 rounded-2xl border border-gray-200 bg-white p-5 text-sm text-gray-700">{t(S.none, { country: nameOf(country) })}</p>}
          <div className="grid gap-3 mt-3">
            {here.map((w) => (
              <div key={w.mission + w.visa} className="rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="font-bold text-gray-900"><bdi>{w.mission}</bdi> · {t(VISA_NAMES[w.visa])}</h3>
                {w.appointment ? (
                  <dl className="grid gap-3 mt-3 sm:grid-cols-2 text-sm text-gray-600">
                    <div><dt>{t(S.toAppointment)}</dt><dd>{value(w.appointment)}</dd></div>
                    {w.decision && <div><dt>{t(S.toDecision)}</dt><dd>{value(w.decision)}</dd></div>}
                  </dl>
                ) : <p className="text-sm text-gray-600 mt-2">{t(S.few, { n: MIN_REPORTS, have: w.reports })}</p>}
                {w.appointment && <p className="text-xs text-gray-500 mt-2">{t(S.reports, { n: w.reports })}</p>}
              </div>
            ))}
          </div>
        </section>

        <form onSubmit={send} className="mt-8 rounded-2xl border-2 border-green-300 bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-gray-900">{t(S.addTitle)}</h2>
          {cities.length > 1 && (
            <label className="block mt-4">
              <span className="block text-sm font-bold text-gray-900 mb-1">{t(S.mission)}</span>
              <select required className={select} value={mission} onChange={(e) => setMission(e.target.value)}>
                <option value="">{t(S.choose)}</option>
                {cities.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
          )}
          <label className="block mt-4">
            <span className="block text-sm font-bold text-gray-900 mb-1">{t(S.visa)}</span>
            <select required className={select} value={visa} onChange={(e) => setVisa(e.target.value as Visa)}>
              <option value="">{t(S.choose)}</option>
              {VISAS.map((v) => <option key={v} value={v}>{t(VISA_NAMES[v])}</option>)}
            </select>
          </label>
          <TextField type="date" label={t(S.asked)} hint={t(S.askedHint)} value={asked} onChange={setAsked} />
          <TextField type="date" label={t(S.met)} value={met} onChange={setMet} />
          <TextField type="date" label={t(S.decided)} hint={t(S.decidedHint)} value={decided} onChange={setDecided} />
          {/* Robots fill in every field; people never see this one. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" />
          <button type="submit" disabled={status === 'sending' || !asked || !met || !visa || !place} className="mt-5 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-6 py-3 disabled:opacity-50">{t(status === 'sending' ? S.sending : S.send)}</button>
          {status && status !== 'sending' && <p role="status" className={`mt-3 text-sm font-semibold ${status === 'thanks' ? 'text-green-700' : 'text-red-700'}`}>{t(S[status])}</p>}
          <p className="text-xs text-gray-500 mt-3 leading-relaxed">{t(S.privacy)}</p>
        </form>

        <div className="flex gap-2 flex-wrap mt-6">
          <Link href="/tools/document-checklist" className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2">{t(S.docs)}</Link>
          <Link href="/tools/visa-interview-practice" className="rounded-lg border border-green-600 text-green-700 hover:bg-green-50 text-xs font-bold px-4 py-2">{t(S.practice)}</Link>
        </div>
        <p className="text-xs text-gray-500 mt-6 leading-relaxed">{t(S.disclaimer)}</p>
      </div>
    </div>
  )
}

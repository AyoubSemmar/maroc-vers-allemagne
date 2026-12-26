import type { Metadata } from 'next'
import CalcPage, { calcMetadata, CalcTable, loadCalcTexts, type CalcContent } from '@/components/tools/CalcPage'
import type { AppLocale } from '@/i18n/routing'
import { GUIDE, guideIds } from '@/lib/calc/list'
import { EMPLOYER_STEPS } from '@/lib/calc/notice'
import { fill, pick3, type L3 } from '@/lib/toolStrings'
import Calc from './Calc'

export const revalidate = 86400
type Props = { params: Promise<{ locale: AppLocale }> }

const C: CalcContent = {
  slug: 'kuendigungsfrist-rechner',
  tool: 'noticePeriod',
  kind: 'BusinessApplication',
  metaTitle: { en: 'Notice Period Calculator Germany: Job & Flat (2027)' } as L3,
  metaText: { en: 'When does your job or rental contract end? Enter the day the notice arrives and see the last day. With probation, long service, TVöD and flats.' } as L3,
  eyebrow: { en: 'Notice period (Kündigungsfrist)' } as L3,
  title: { en: 'Notice period calculator for job and flat (Kündigungsfrist-Rechner)' } as L3,
  sub: { en: 'Enter the day on which the notice arrives. You see the last day of the contract.' } as L3,
  answer: { en: 'Employees in Germany can leave with 4 weeks’ notice to the 15th or to the end of a month. For employers the period grows with the years of service, up to 7 months after 20 years. In an agreed probation period it is 2 weeks. Tenants of a flat have 3 months, if the notice arrives by the third working day of the month.' } as L3,
  sections: [
    {
      h: { en: 'How is the notice period for a job calculated?' } as L3,
      p: [
        { en: 'What counts is the day on which the letter arrives, not the date on it. This day itself is not counted. 4 weeks are exactly 28 days, not one month.' } as L3,
        { en: 'Example: your notice arrives on 1 March 2027. 28 days later is 29 March, so your job ends on 31 March 2027. If it arrives on 4 March, 28 days later is 1 April and the job ends on 15 April 2027.' } as L3,
      ],
      list: [
        { en: 'Look into your contract and the collective agreement first: they can set longer periods, and collective agreements also shorter ones.' } as L3,
        { en: 'The period for you may not be longer than the one for your employer.' } as L3,
        { en: 'A mini-job has the same notice periods as any other job.' } as L3,
      ],
    },
    {
      h: { en: 'How long is the notice period for a flat?' } as L3,
      p: [
        { en: 'The notice must reach the landlord by the third working day of a month. Then the contract ends at the end of the month after next. If it arrives on 1 March 2027, the rental ends on 31 May 2027. If it arrives on 4 March 2027, it ends on 30 June 2027.' } as L3,
        { en: 'A landlord needs a legal reason and has 3 months, 6 months after 5 years and 9 months after 8 years. The calculator counts Saturday as a working day, so you are on the safe side.' } as L3,
      ],
    },
    {
      h: { en: 'What does a valid notice look like?' } as L3,
      list: [
        { en: 'On paper, with a handwritten signature. An email, a photo or a chat message is not enough.' } as L3,
        { en: 'With the date, both names and the sentence that you end the contract at the next possible date.' } as L3,
        { en: 'Hand it over with a witness or put it into the letter box with a witness, so you can prove the day.' } as L3,
        { en: 'For a flat, everybody named in the contract has to sign.' } as L3,
      ],
    },
  ],
  faq: [
    { q: { en: 'What is the notice period in the probation period?' } as L3, a: { en: 'If a probation period (Probezeit) is agreed, both sides can end the contract with 2 weeks’ notice to any day. It may last 6 months at most.' } as L3 },
    { q: { en: 'I was dismissed. How long do I have to go to court?' } as L3, a: { en: 'Three weeks from the day the written notice arrives. After that the dismissal normally counts as valid, even if it was wrong. Get advice quickly, for example from a trade union or a lawyer for labour law.' } as L3 },
    { q: { en: 'What happens to my residence permit when my job ends?' } as L3, a: { en: 'If you have a permit for work or training, you must tell the immigration office within 2 weeks after you learn that the job ends early. The office can shorten the permit or give you time to look for a new job.' } as L3 },
    { q: { en: 'Do I get unemployment benefit if I quit myself?' } as L3, a: { en: 'Often only after a block of 12 weeks (Sperrzeit), unless you had a serious reason. Register as looking for work as soon as you know the end date.' } as L3 },
    { q: { en: 'What is the notice period in public service?' } as L3, a: { en: 'Under TVöD and TV-L it is 2 weeks to the end of the month in the first 6 months and 1 month to the end of the month in the first year. After that it is 6 weeks to the end of the quarter, rising to 6 months from 12 years.' } as L3 },
    { q: { en: 'Can a tenant leave earlier with a new tenant?' } as L3, a: { en: 'There is no general right to that. Even if you find three people who want the flat, the landlord does not have to accept one. Many landlords agree if you ask, so ask in writing.' } as L3 },
  ],
  sources: [
    ['§ 622 BGB: Kündigungsfristen bei Arbeitsverhältnissen', 'https://www.gesetze-im-internet.de/bgb/__622.html'],
    ['§ 573c BGB: Fristen der ordentlichen Kündigung (Wohnung)', 'https://www.gesetze-im-internet.de/bgb/__573c.html'],
    ['§ 34 TV-L: Kündigung des Arbeitsverhältnisses', 'https://www.gesetze-bayern.de/Content/Document/TV_L-34'],
    ['§ 4 KSchG: Klage in drei Wochen', 'https://www.gesetze-im-internet.de/kschg/__4.html'],
  ],
  guides: guideIds(34, GUIDE.endLease, GUIDE.severance, 509, 572, 111),
}
const S = {
  table: { en: 'Table: legal notice periods for employers' } as L3,
  note: { en: 'Always to the end of a month, from 2 years of service on.' } as L3,
  years: { en: 'Time in the company' } as L3,
  period: { en: 'Notice period' } as L3,
  under: { en: 'less than 2 years' } as L3,
  weeks: { en: '4 weeks to the 15th or the end of a month' } as L3,
  from: { en: 'from {n} years' } as L3,
  months: { en: '{n} month(s)' } as L3,
  public: { en: 'Table: notice periods in public service (TVöD, TV-L)' } as L3,
  p1: { en: 'first 6 months' } as L3,
  p2: { en: 'up to 1 year' } as L3,
  p3: { en: 'more than 1 year' } as L3,
  w2: { en: '2 weeks to the end of a month' } as L3,
  m1: { en: '1 month to the end of a month' } as L3,
  w6: { en: '6 weeks to the end of a quarter' } as L3,
  q: { en: '{n} months to the end of a quarter' } as L3,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return calcMetadata((await params).locale, C)
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  loadCalcTexts(locale, C.slug)
  const t = (v: L3) => pick3(locale, v)
  const head = [t(S.years), t(S.period)]
  return (
    <CalcPage locale={locale} content={C} tables={
      <>
        <CalcTable title={t(S.table)} note={t(S.note)} head={head} rows={[[t(S.under), t(S.weeks)], ...EMPLOYER_STEPS.map(([y, m]) => [fill(t(S.from), { n: y }), fill(t(S.months), { n: m })])]} />
        <CalcTable title={t(S.public)} head={head} rows={[[t(S.p1), t(S.w2)], [t(S.p2), t(S.m1)], [t(S.p3), t(S.w6)], ...[[5, 3], [8, 4], [10, 5], [12, 6]].map(([y, m]) => [fill(t(S.from), { n: y }), fill(t(S.q), { n: m })])]} />
      </>
    }>
      <Calc locale={locale} />
    </CalcPage>
  )
}

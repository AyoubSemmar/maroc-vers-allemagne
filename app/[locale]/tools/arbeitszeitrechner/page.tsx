import type { Metadata } from 'next'
import CalcPage, { calcMetadata, CalcTable, loadCalcTexts, type CalcContent } from '@/components/tools/CalcPage'
import type { AppLocale } from '@/i18n/routing'
import { GUIDE, guideIds } from '@/lib/calc/list'
import { decimal } from '@/lib/calc/time'
import { toolIntl, pick3, type L3 } from '@/lib/toolStrings'
import Calc from './Calc'

export const revalidate = 86400
type Props = { params: Promise<{ locale: AppLocale }> }

const C: CalcContent = {
  slug: 'arbeitszeitrechner',
  tool: 'workingHours',
  kind: 'BusinessApplication',
  metaTitle: { en: 'Working Hours Calculator with Breaks (Arbeitszeitrechner)' } as L3,
  metaText: { en: 'Enter start, end and break: the calculator shows your working hours in hours and as a decimal number, for one day, a week or a month. Free.' } as L3,
  eyebrow: { en: 'Time calculator' } as L3,
  title: { en: 'Working hours calculator with breaks (Arbeitszeitrechner)' } as L3,
  sub: { en: 'Enter start, end and break. You see your hours at once, also as decimal hours for your pay slip.' } as L3,
  answer: { en: 'Working time is the time between start and end minus the break. From 8:00 to 16:30 with a 30-minute break makes 8 hours. For your pay you often need decimal hours: 7 hours 45 minutes are 7.75 hours, not 7.45.' } as L3,
  sections: [
    {
      h: { en: 'How do you calculate working hours?' } as L3,
      p: [{ en: 'Take the end time, subtract the start time and then the unpaid break. If you work past midnight, the calculator counts the end on the next day by itself.' } as L3],
      formula: [
        { en: 'Working time = end - start - break' } as L3,
        { en: 'Decimal hours = hours + minutes / 60' } as L3,
      ],
      list: [
        { en: 'Example day: 22:00 to 6:00 with a 30-minute break = 7 hours 30 minutes = 7.5 hours.' } as L3,
        { en: 'Example week: 5 days from 8:00 to 16:30 with a 30-minute break = 40 hours.' } as L3,
      ],
    },
    {
      h: { en: 'How many hours are allowed in Germany?' } as L3,
      p: [{ en: 'The Working Hours Act (Arbeitszeitgesetz) allows 8 hours per working day. Up to 10 hours are possible if the average over 6 months or 24 weeks stays at 8 hours. Saturday is a working day, so the limit is 48 hours a week on average. After work you need 11 hours of rest, in hospitals, restaurants and hotels at least 10. The missing hour must be made up later.' } as L3],
    },
    {
      h: { en: 'How long does the break have to be?' } as L3,
      p: [{ en: 'The law sets a minimum. You may split the break into parts of at least 15 minutes, and nobody may work more than 6 hours without a break. The break is normally not paid.' } as L3],
      list: [
        { en: 'Up to 6 hours of work: no break required' } as L3,
        { en: 'More than 6 and up to 9 hours: at least 30 minutes' } as L3,
        { en: 'More than 9 hours: at least 45 minutes' } as L3,
      ],
    },
  ],
  faq: [
    { q: { en: 'How do I convert minutes into decimal hours?' } as L3, a: { en: 'Divide the minutes by 60. 15 minutes are 0.25 hours, 30 minutes are 0.5 hours and 45 minutes are 0.75 hours. German firms call this industrial minutes (Industrieminuten).' } as L3 },
    { q: { en: 'Is the break part of my working time?' } as L3, a: { en: 'No. Breaks do not count as working time and are normally not paid, unless your contract or collective agreement says so.' } as L3 },
    { q: { en: 'Does the way to work count as working time?' } as L3, a: { en: 'Normally not. The time between your home and your usual workplace is private time. Trips during the working day, for example from one customer to the next, normally count.' } as L3 },
    { q: { en: 'I have two jobs. Are the hours added together?' } as L3, a: { en: 'Yes. The limits of the Working Hours Act apply to all jobs together. If you work 8 hours in one job, little time is left for a second job on the same day.' } as L3 },
    { q: { en: 'Do I have to write down my hours?' } as L3, a: { en: 'Your employer must make sure that working time is recorded. Keep your own list as well: it helps if there is a dispute about overtime.' } as L3 },
  ],
  sources: [
    ['§ 3 ArbZG: Arbeitszeit', 'https://www.gesetze-im-internet.de/arbzg/__3.html'],
    ['§ 4 ArbZG: Ruhepausen', 'https://www.gesetze-im-internet.de/arbzg/__4.html'],
    ['§ 5 ArbZG: Ruhezeit', 'https://www.gesetze-im-internet.de/arbzg/__5.html'],
  ],
  guides: guideIds(508, 181, 110, 17, GUIDE.vacation),
}
const S = {
  table: { en: 'Table: minutes as decimal hours' } as L3,
  minutes: { en: 'Minutes' } as L3,
  hours: { en: 'Decimal hours' } as L3,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return calcMetadata((await params).locale, C)
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  loadCalcTexts(locale, C.slug)
  const n = new Intl.NumberFormat(toolIntl(locale), { minimumFractionDigits: 2 })
  const rows = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60].map((m) => [String(m), n.format(decimal(m))])
  return (
    <CalcPage locale={locale} content={C} tables={<CalcTable title={pick3(locale, S.table)} head={[pick3(locale, S.minutes), pick3(locale, S.hours)]} rows={rows} />}>
      <Calc locale={locale} />
    </CalcPage>
  )
}

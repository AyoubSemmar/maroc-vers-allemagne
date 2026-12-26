import type { Metadata } from 'next'
import CalcPage, { calcMetadata, CalcTable, loadCalcTexts, type CalcContent } from '@/components/tools/CalcPage'
import type { AppLocale } from '@/i18n/routing'
import { GUIDE, guideIds } from '@/lib/calc/list'
import { legalDays } from '@/lib/calc/vacation'
import { pick3, type L3 } from '@/lib/toolStrings'
import Calc from './Calc'

export const revalidate = 86400
type Props = { params: Promise<{ locale: AppLocale }> }

const C: CalcContent = {
  slug: 'urlaubsanspruch-rechner',
  tool: 'vacationDays',
  kind: 'BusinessApplication',
  metaTitle: { en: 'Vacation Days Calculator Germany 2027 (Urlaubsrechner)' } as L3,
  metaText: { en: 'How many vacation days do you have? For full-time, part-time, mini-jobs, a new job or when you leave. With the value of days that are paid out.' } as L3,
  eyebrow: { en: 'Vacation days (Urlaubsanspruch)' } as L3,
  title: { en: 'Vacation days calculator 2027 (Urlaubsrechner)' } as L3,
  sub: { en: 'For full-time, part-time and mini-jobs, also when you start or leave during the year.' } as L3,
  answer: { en: 'The legal minimum in Germany is 4 weeks of vacation: 20 days in a 5-day week, 16 days in a 4-day week and 12 days in a 3-day week. Many contracts give more, often 28 to 30 days. Part-time and mini-jobs count by working days per week, not by hours.' } as L3,
  sections: [
    {
      h: { en: 'How are vacation days calculated?' } as L3,
      p: [{ en: 'The law speaks of 24 working days, but it means a 6-day week. For other weeks you convert the number.' } as L3],
      formula: [
        { en: 'Legal minimum = 24 / 6 x working days per week' } as L3,
        { en: 'Part-time = days for full-time / full-time days per week x your days per week' } as L3,
        { en: 'Part of a year = days per year / 12 x full months' } as L3,
      ],
      list: [
        { en: 'Example part-time: 30 days in a 5-day week. With 3 working days a week you have 30 / 5 x 3 = 18 days.' } as L3,
        { en: 'Example new job from 1 April with 30 days: 30 / 12 x 9 months = 22.5, rounded up to 23 days.' } as L3,
      ],
    },
    {
      h: { en: 'What happens to my vacation when I leave the job?' } as L3,
      list: [
        { en: 'You leave by 30 June: one twelfth of the yearly days for each full month.' } as L3,
        { en: 'You leave from 1 July on, after more than 6 months in the company: at least the full legal minimum. Extra days from the contract can be reduced if the contract says so.' } as L3,
        { en: 'Days you can no longer take are paid out. The value of a day is your pay of the last 13 weeks divided by the working days in these weeks.' } as L3,
        { en: 'Your new employer can ask for a paper that shows how many days you have already taken.' } as L3,
      ],
    },
    {
      h: { en: 'Which special rules are there?' } as L3,
      list: [
        { en: 'Severely disabled people get one extra week, 5 days in a 5-day week.' } as L3,
        { en: 'Young people under 18 get more: 25 to 30 days in a 6-day week, depending on their age.' } as L3,
        { en: 'If you are ill during your vacation and have a sick note, these days are not lost.' } as L3,
        { en: 'Public holidays on a working day do not use up a vacation day.' } as L3,
      ],
    },
  ],
  faq: [
    { q: { en: 'Do I get vacation in a mini-job?' } as L3, a: { en: 'Yes, paid vacation like everyone else. What counts is the number of days per week. If you work 2 days a week, the legal minimum is 8 days a year, no matter how many hours you work on these days.' } as L3 },
    { q: { en: 'When can I take my full vacation in a new job?' } as L3, a: { en: 'The full claim exists after 6 months. Before that you collect one twelfth for each full month and can ask for these days earlier.' } as L3 },
    { q: { en: 'Do my vacation days run out?' } as L3, a: { en: 'You should take them in the same year. For urgent reasons they move to 31 March of the next year. They normally only run out if your employer has told you clearly and in time to take them.' } as L3 },
    { q: { en: 'What happens during parental leave?' } as L3, a: { en: 'The employer may cut your vacation by one twelfth for each full calendar month of parental leave, unless you work part-time for the same employer during it. During maternity protection nothing is cut.' } as L3 },
    { q: { en: 'Can I have my vacation paid out while I still work there?' } as L3, a: { en: 'Not the legal minimum. It may only be paid out when the job ends. For extra days from the contract another agreement is possible.' } as L3 },
  ],
  sources: [
    ['§ 3 BUrlG: Dauer des Urlaubs', 'https://www.gesetze-im-internet.de/burlg/__3.html'],
    ['§ 5 BUrlG: Teilurlaub', 'https://www.gesetze-im-internet.de/burlg/__5.html'],
    ['§ 7 BUrlG: Übertragung und Abgeltung', 'https://www.gesetze-im-internet.de/burlg/__7.html'],
    ['§ 19 JArbSchG: Urlaub für Jugendliche', 'https://www.gesetze-im-internet.de/jarbschg/__19.html'],
    ['§ 208 SGB IX: Zusatzurlaub', 'https://www.gesetze-im-internet.de/sgb_9_2018/__208.html'],
  ],
  guides: guideIds(GUIDE.vacation, 510, 105, 34, 28),
}
const S = {
  table: { en: 'Table: vacation days by working days per week' } as L3,
  week: { en: 'Working days per week' } as L3,
  legal: { en: 'Legal minimum' } as L3,
  c28: { en: 'With 28 days for full-time' } as L3,
  c30: { en: 'With 30 days for full-time' } as L3,
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return calcMetadata((await params).locale, C)
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  loadCalcTexts(locale, C.slug)
  const t = (v: L3) => pick3(locale, v)
  const n = (x: number) => new Intl.NumberFormat(locale === 'fa' || locale === 'ar' ? 'en' : locale, { maximumFractionDigits: 1 }).format(x)
  const rows = [5, 4, 3, 2, 1].map((w) => [String(w), n(legalDays(w)), n((28 * w) / 5), n((30 * w) / 5)])
  return (
    <CalcPage locale={locale} content={C} tables={<CalcTable title={t(S.table)} head={[t(S.week), t(S.legal), t(S.c28), t(S.c30)]} rows={rows} />}>
      <Calc locale={locale} />
    </CalcPage>
  )
}

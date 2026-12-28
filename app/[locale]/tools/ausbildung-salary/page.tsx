import type { Metadata } from 'next'
import type { AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import SalaryExplorer from './SalaryExplorer'
import ToolTexts from '@/components/tools/ToolTexts'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Ausbildung Salary in Germany per Month 2027: 52 Jobs Compared | GoGermany', d: 'Which Ausbildung pays best in Germany? Monthly pay in year 1, 2 and 3 for 52 jobs, net pay, and what you earn after the training.' },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/ausbildung-salary', title: m.t, description: m.d, indexLocales: toolLocales('ausbildung-salary') })
}

export const SEO = {
  heading: { en: 'How much does an Ausbildung pay in Germany?' } as L3,
  paragraphs: [
    { en: 'Trainees in Germany earn money from the first day. The pay is called Ausbildungsvergütung and rises every year. How much you get depends on the job, the region and the company. Banks, insurance companies, hospitals and construction pay the most. Hairdressers, farmers and painters start lowest.' } as L3,
    { en: 'There is a legal minimum. If your training in a company starts in 2027, you get at least 764 € per month in year 1, 902 € in year 2, 1,031 € in year 3 and 1,070 € in year 4. A collective agreement can set other amounts, and most agreements pay more.' } as L3,
    { en: 'About 20 to 22 percent of the training pay goes to health, care, pension and unemployment insurance. Most trainees pay little or no income tax. Training at a school, for example for physiotherapists or childcare workers, is often unpaid.' } as L3,
    { en: 'Do not choose a job only for the training pay. Look at the last column too: it shows what people earn later in the job. For the visa it also matters: if your training pay is too low to live on, you must show more money, for example in a blocked account.' } as L3,
  ],
}

export default async function AusbildungSalaryPage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'ausbildung-salary')
  if (book) addToolTexts(locale, book)
  return (
    <>
      <ToolTexts locale={locale} tool="ausbildung-salary"><SalaryExplorer locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="ausbSalary" />
    </>
  )
}

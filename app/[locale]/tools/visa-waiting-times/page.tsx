import type { Metadata } from 'next'
import { createClient } from '@supabase/supabase-js'
import type { AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales } from '@/lib/toolTexts'
import { summarise, type Report, type Wait } from '@/lib/visaWaits'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolTexts from '@/components/tools/ToolTexts'
import OfficialWaits from './official'
import VisaWaits from './VisaWaits'

// New reports are counted within an hour.
export const revalidate = 3600

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'German Embassy Visa Appointment Waiting Times 2027 | GoGermany', d: 'Official waiting times for a visa appointment at German embassies in 2026, and what applicants report for each embassy and visa type. Add yours.' },
}

const SEO = {
  heading: { en: 'How long does a German visa take?' } as L3,
  paragraphs: [
    { en: 'There are two waiting times. First you wait for the appointment at the embassy or its service centre. This time is very different from country to country: from a few days to more than a year. Then the embassy checks your application and often asks the immigration office in Germany.' } as L3,
    { en: 'Apply for the appointment as soon as you have an admission, a contract or your certificate, and collect the other documents while you wait. For many visas you apply online in the Consular Services Portal of the Federal Foreign Office. The embassy checks your documents there and gives you an appointment afterwards.' } as L3,
    { en: 'If you have a job offer, your employer in Germany can use the fast-track procedure for skilled workers (beschleunigtes Fachkräfteverfahren). It costs 411 euros. After the approval the embassy has to give you an appointment within three weeks and normally decides within three more weeks.' } as L3,
    { en: 'Never pay an agent for an appointment. The embassies give appointments free of charge, and bought appointments can be cancelled.' } as L3,
  ],
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/visa-waiting-times', title: m.t, description: m.d, indexLocales: toolLocales('visa-waiting-times') })
}

/** Reports about appointments of the last twelve months. */
async function loadWaits(): Promise<Wait[]> {
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false, autoRefreshToken: false } })
  const since = new Date()
  since.setUTCFullYear(since.getUTCFullYear() - 1, since.getUTCMonth(), 1)
  const { data, error } = await sb
    .from('visa_wait_reports')
    .select('country,mission,visa,weeks_appointment,weeks_decision')
    .eq('hidden', false)
    .gte('month', since.toISOString().slice(0, 10))
    .order('id', { ascending: false })
    .limit(5000)
  if (error) {
    console.error('[visa-waits]', error.message)
    return []
  }
  return summarise(data as Report[]).sort((a, b) => a.mission.localeCompare(b.mission) || b.reports - a.reports)
}

export default async function VisaWaitingTimesPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="visa-waiting-times"><VisaWaits locale={locale} waits={await loadWaits()} /></ToolTexts>
      <OfficialWaits locale={locale} />
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="visaWaits" />
    </>
  )
}

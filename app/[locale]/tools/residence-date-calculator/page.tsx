import type { Metadata } from 'next'
import type { AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales } from '@/lib/toolTexts'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolTexts from '@/components/tools/ToolTexts'
import ResidenceDates from './ResidenceDates'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'When Can I Get Permanent Residence in Germany? Calculator | GoGermany', d: 'Calculate the earliest date for permanent residence (21, 24, 27, 36 or 60 months) and for German citizenship (5 years, or 3 as a spouse).' },
  fr: { t: 'Séjour permanent et nationalité allemande : calculez la date | GoGermany', d: 'Calculez le premier jour possible pour le séjour permanent (21, 24, 27, 36 ou 60 mois) et pour la nationalité allemande (5 ans, ou 3 pour les conjoints).' },
  ar: { t: 'متى أحصل على الإقامة الدائمة والجنسية الألمانية؟ حاسبة | GoGermany', d: 'احسب أقرب موعد للإقامة الدائمة (21 أو 24 أو 27 أو 36 أو 60 شهراً) وللجنسية الألمانية (5 سنوات، أو 3 للأزواج).' },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/residence-date-calculator', title: m.t, description: m.d, indexLocales: toolLocales('residence-date-calculator') })
}

const SEO = {
  heading: {
    en: 'How many years until permanent residence and citizenship',
    fr: 'Combien d’années jusqu’au séjour permanent et à la nationalité',
    ar: 'كم سنة حتى الإقامة الدائمة والجنسية',
  } as L3,
  paragraphs: [
    {
      en: 'Permanent residence (Niederlassungserlaubnis) depends on your permit. With the Blue Card it takes 21 months with German B1, or 27 months with A1. Skilled workers need 3 years, or 2 years with an Ausbildung or degree from Germany. Spouses of Germans need 3 years. For most other permits it is 5 years.',
      fr: 'Le séjour permanent (Niederlassungserlaubnis) dépend de votre titre. Avec la Carte bleue, il faut 21 mois avec l’allemand B1, ou 27 mois avec A1. Les travailleurs qualifiés ont besoin de 3 ans, ou de 2 ans avec une Ausbildung ou un diplôme allemand. Les conjoints d’Allemands ont besoin de 3 ans. Pour la plupart des autres titres, il faut 5 ans.',
      ar: 'تتوقف الإقامة الدائمة (Niederlassungserlaubnis) على نوع إقامتك. مع البطاقة الزرقاء تحتاج إلى 21 شهراً بمستوى B1 في الألمانية أو 27 شهراً بمستوى A1. يحتاج العمال المهرة إلى 3 سنوات، أو سنتين إذا كان لديهم Ausbildung أو شهادة من ألمانيا. ويحتاج أزواج الألمان إلى 3 سنوات. أما معظم الإقامات الأخرى فتحتاج إلى 5 سنوات.',
    } as L3,
    {
      en: 'Citizenship is possible after 5 years of legal residence, and after 3 years for spouses of Germans who have been married for 2 years. The faster way after 3 years for special integration ended in October 2025. You do not need permanent residence first: the Blue Card and most work permits are enough.',
      fr: 'La nationalité est possible après 5 ans de séjour légal, et après 3 ans pour les conjoints d’Allemands mariés depuis 2 ans. La voie rapide après 3 ans pour intégration particulière a pris fin en octobre 2025. Le séjour permanent n’est pas nécessaire avant : la Carte bleue et la plupart des titres de travail suffisent.',
      ar: 'يمكن الحصول على الجنسية بعد 5 سنوات من الإقامة القانونية، وبعد 3 سنوات لأزواج الألمان إذا مضت على الزواج سنتان. انتهى المسار السريع بعد 3 سنوات للاندماج المتميز في أكتوبر 2025. لا تحتاج إلى الإقامة الدائمة أولاً: تكفي البطاقة الزرقاء ومعظم إقامات العمل.',
    } as L3,
  ],
}

export default async function ResidenceDateCalculatorPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="residence-date-calculator"><ResidenceDates locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="residenceDates" />
    </>
  )
}

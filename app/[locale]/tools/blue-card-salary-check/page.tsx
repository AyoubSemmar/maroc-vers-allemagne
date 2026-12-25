import type { Metadata } from 'next'
import type { AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales } from '@/lib/toolTexts'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import ToolTexts from '@/components/tools/ToolTexts'
import BlueCardCheck from './BlueCardCheck'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Blue Card Salary Check 2027: Is Your Offer Enough? | GoGermany', d: 'EU Blue Card Germany 2027: 53,100 € a year, or 48,108.60 € in shortage jobs, for new graduates and IT. Check your offer and see your net salary.' },
  fr: { t: 'Carte bleue Allemagne 2027 : votre salaire suffit-il ? | GoGermany', d: 'Carte bleue 2027 : 53 100 € par an, ou 48 108,60 € pour les métiers en tension, jeunes diplômés et informaticiens. Testez votre offre et votre net.' },
  ar: { t: 'راتب البطاقة الزرقاء ألمانيا 2027: هل عرضك كافٍ؟ | GoGermany', d: 'البطاقة الزرقاء 2027: 53,100 € سنوياً، أو 48,108.60 € للمهن المطلوبة والخريجين الجدد وتقنية المعلومات. افحص عرضك وراتبك الصافي.' },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({ locale, path: '/tools/blue-card-salary-check', title: m.t, description: m.d, indexLocales: toolLocales('blue-card-salary-check') })
}

const SEO = {
  heading: {
    en: 'How the Blue Card salary limit works in 2027',
    fr: 'Comment fonctionne le seuil de salaire de la Carte bleue en 2027',
    ar: 'كيف يعمل حد راتب البطاقة الزرقاء في 2027',
  } as L3,
  paragraphs: [
    {
      en: 'Germany sets the Blue Card limit every January. In 2027 the normal limit is 53,100 € gross per year (4,425 € per month). A lower limit of 48,108.60 € (about 4,010 € per month) applies to shortage professions, to everybody whose degree is no more than three years old, and to IT specialists without a degree who have three years of experience.',
      fr: 'L’Allemagne fixe le seuil de la Carte bleue chaque année en janvier. En 2027, le seuil normal est de 53 100 € brut par an (4 425 € par mois). Un seuil réduit de 48 108,60 € (environ 4 010 € par mois) s’applique aux métiers en tension, aux personnes diplômées depuis trois ans au plus et aux informaticiens sans diplôme qui ont trois ans d’expérience.',
      ar: 'تحدد ألمانيا حد البطاقة الزرقاء كل سنة في يناير. في 2027 يبلغ الحد العادي 53,100 € إجمالياً في السنة (4,425 € في الشهر). ويسري حد مخفَّض قدره 48,108.60 € (نحو 4,010 € في الشهر) على المهن المطلوبة، وعلى من لم يمضِ على شهادته أكثر من ثلاث سنوات، وعلى مختصي تقنية المعلومات بدون شهادة ممن لديهم خبرة ثلاث سنوات.',
    } as L3,
    {
      en: 'Only the salary promised in the contract counts. A guaranteed 13th salary counts, a voluntary bonus does not. If your offer is a little too low, ask the employer before you sign: a difference of 100 € per month decides about a much faster way to permanent residence.',
      fr: 'Seul le salaire garanti par le contrat compte. Un 13e mois garanti compte, une prime volontaire non. Si votre offre est un peu trop basse, parlez-en à l’employeur avant de signer : 100 € par mois peuvent ouvrir une voie bien plus rapide vers le séjour permanent.',
      ar: 'لا يُحتسب إلا الراتب الذي يضمنه العقد. راتب الشهر الثالث عشر المضمون يُحتسب، أما المكافأة الاختيارية فلا. إذا كان عرضك أقل بقليل فتحدث مع صاحب العمل قبل التوقيع: فرق 100 € في الشهر قد يفتح لك طريقاً أسرع بكثير إلى الإقامة الدائمة.',
    } as L3,
  ],
}

export default async function BlueCardSalaryCheckPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="blue-card-salary-check"><BlueCardCheck locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="blueCard" />
    </>
  )
}

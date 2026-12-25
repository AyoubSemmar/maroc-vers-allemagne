import type { Metadata } from 'next'
import type { AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales } from '@/lib/toolTexts'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import SperrkontoCalculator from './SperrkontoCalculator'
import ToolTexts from '@/components/tools/ToolTexts'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Sperrkonto Calculator 2027 — Blocked Account Amount for Germany | GoGermany', d: 'How much money do you need for your German visa? 2027 blocked-account calculator: 992 €/month for students, plus visa, insurance and one-time costs.' },
  fr: { t: 'Calculateur Sperrkonto 2027 — Montant du compte bloqué Allemagne | GoGermany', d: 'De combien avez-vous besoin pour votre visa allemand ? Calculateur 2027 du compte bloqué : 992 €/mois pour étudiants + frais uniques.' },
  ar: { t: 'حاسبة الحساب المجمّد 2027 — المبلغ المطلوب لتأشيرة ألمانيا | GoGermany', d: 'كم تحتاج من المال لتأشيرة ألمانيا؟ حاسبة الحساب المجمّد 2027: 992 € شهرياً للطلبة + التكاليف لمرة واحدة.' },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({
    locale,
    path: '/tools/sperrkonto-calculator',
    title: m.t,
    description: m.d,
    indexLocales: toolLocales('sperrkonto-calculator'),
  })
}

export const SEO = {
  heading: {
    en: 'Why you need a blocked account (Sperrkonto) for your German visa',
    fr: 'Pourquoi un compte bloqué (Sperrkonto) pour votre visa allemand',
    ar: 'لماذا تحتاج حساباً مجمّداً (Sperrkonto) لتأشيرتك الألمانية؟',
  } as L3,
  paragraphs: [
    {
      en: 'German embassies require proof of financing for student, language-course and job-seeker visas — and for most applicants that means a Sperrkonto (blocked account). In 2027 the reference amount is 992 € per month for students (11,904 € for 12 months) and 1,091 € per month for language courses and the Chancenkarte. Trainees in a company-based Ausbildung need no blocked account if they earn at least 1,048 € gross a month; if they earn less, they only cover the gap. This Sperrkonto calculator computes your exact blocked amount for any duration and visa type.',
      fr: 'Les ambassades allemandes exigent une preuve de financement pour les visas d’études, de cours de langue et de recherche d’emploi — c’est le rôle du Sperrkonto (compte bloqué). En 2027, le montant de référence est de 992 € par mois pour les étudiants (11 904 € pour 12 mois) et de 1 091 € par mois pour les cours de langue et la Chancenkarte. Pour une Ausbildung en entreprise, aucun compte bloqué n’est nécessaire à partir de 1 048 € brut par mois ; en dessous, vous couvrez seulement la différence. Ce calculateur détermine votre montant bloqué exact selon la durée et le type de visa.',
      ar: 'تشترط السفارات الألمانية إثبات التمويل لتأشيرات الدراسة ودورات اللغة والبحث عن عمل — وهذا هو دور الحساب المجمّد (Sperrkonto). في 2027 يبلغ المبلغ المرجعي 992 € شهرياً للطلبة (11,904 € لاثني عشر شهراً) و1,091 € شهرياً لدورات اللغة وبطاقة الفرص. أما متدربو الأوسبيلدونغ في الشركات فلا يحتاجون إلى حساب مجمّد إذا بلغ راتبهم 1,048 € إجمالي شهرياً على الأقل، وإلا يغطون الفرق فقط. تحسب هذه الأداة مبلغك المجمّد الدقيق حسب المدة ونوع التأشيرة.',
    } as L3,
    {
      en: 'Beyond the blocked amount, the tool adds the real one-time costs applicants forget: the 75 € D-visa fee, health insurance until enrolment, certified translations, flights and your first weeks in Germany — giving you the total budget to plan before you transfer a single euro to a provider such as Fintiba or Expatrio. The Federal Foreign Office recommends no provider, so check the page of your embassy first.',
      fr: 'Au-delà du montant bloqué, l’outil ajoute les frais uniques souvent oubliés : les 75 € du visa D, l’assurance santé jusqu’à l’inscription, les traductions assermentées, les vols et les premières semaines en Allemagne — pour un budget total à planifier avant de virer le moindre euro vers un prestataire comme Fintiba ou Expatrio. Le ministère allemand des Affaires étrangères ne recommande aucun prestataire : consultez d’abord la page de votre ambassade.',
      ar: 'إضافةً إلى مبلغ التجميد، تجمع الأداة التكاليف لمرة واحدة التي ينساها المتقدمون: رسوم تأشيرة D البالغة 75 €، التأمين الصحي حتى التسجيل، الترجمات المحلفة، الطيران والأسابيع الأولى في ألمانيا — لتحصل على الميزانية الإجمالية قبل تحويل أي يورو إلى مزوّد مثل Fintiba أو Expatrio. وزارة الخارجية الألمانية لا توصي بأي مزوّد، لذا راجع أولاً صفحة سفارتك.',
    } as L3,
  ],
}

export default async function SperrkontoPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="sperrkonto-calculator"><SperrkontoCalculator locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="sperrkonto" />
    </>
  )
}

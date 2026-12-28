import type { Metadata } from 'next'
import type { AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales } from '@/lib/toolTexts'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import TaxRefund from './TaxRefund'
import ToolTexts from '@/components/tools/ToolTexts'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Germany Tax Refund Calculator 2026: How Much Comes Back? | GoGermany', d: 'Started working in Germany during the year? See how much wage tax you get back for 2026, with the official tax formula. Free, no sign-up.' },
  fr: { t: 'Remboursement d’impôts Allemagne 2026 : calculateur gratuit | GoGermany', d: 'Arrivé·e en Allemagne en cours d’année ? Calculez l’impôt qui vous revient pour 2026 avec la formule officielle. Gratuit, sans inscription.' },
  ar: { t: 'حاسبة استرجاع الضرائب في ألمانيا 2026 | GoGermany', d: 'بدأت العمل في ألمانيا خلال السنة؟ احسب كم تسترجع من ضريبة الأجر لسنة 2026 وفق المعادلة الرسمية. مجاناً ودون تسجيل.' },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({
    locale,
    path: '/tools/tax-refund-calculator',
    title: m.t,
    description: m.d,
    indexLocales: toolLocales('tax-refund-calculator'),
  })
}

export const SEO = {
  heading: {
    en: 'Why most employees in Germany get money back from taxes',
    fr: 'Pourquoi la plupart des salariés en Allemagne récupèrent de l’impôt',
    ar: 'لماذا يسترجع معظم الموظفين في ألمانيا جزءاً من ضرائبهم؟',
  } as L3,
  paragraphs: [
    {
      en: 'Your employer takes wage tax every month as if you earned the same salary for twelve months. If you started in the middle of the year, you earned less than that, and the difference comes back when you file a tax return (Steuererklärung). Example: a start on 1 September 2026 with €3,500 a month and a move for the job brings back about €1,600.',
      fr: 'Votre employeur retient l’impôt chaque mois comme si vous touchiez le même salaire douze mois. Si vous avez commencé en cours d’année, vous avez gagné moins, et la différence vous revient avec la déclaration d’impôts (Steuererklärung). Exemple : un début le 1er septembre 2026 à 3 500 € par mois, avec un déménagement pour ce travail, rapporte environ 1 600 €.',
      ar: 'يقتطع صاحب العمل ضريبة الأجر كل شهر كأنك تتقاضى الراتب نفسه اثني عشر شهراً. فإذا بدأت في منتصف السنة كان دخلك أقل من ذلك، ويعود الفرق إليك عند تقديم التصريح الضريبي (Steuererklärung). مثال: من بدأ في 1 سبتمبر 2026 براتب 3500 € شهرياً وانتقل من أجل العمل يسترجع نحو 1600 €.',
    } as L3,
    {
      en: 'Job costs lower your tax too, but only above the €1,230 every employee gets automatically: €0.38 per kilometre one way for each day you travelled to work (since 2026 from the first kilometre), €6 per home-office day, equipment, job training and a flat rate for moving. People who got money back for 2022 received €1,240 on average, according to the Federal Statistical Office.',
      fr: 'Les frais professionnels réduisent aussi l’impôt, mais seulement au-delà des 1 230 € accordés à chaque salarié : 0,38 € par kilomètre aller et par jour de déplacement (dès le premier kilomètre depuis 2026), 6 € par jour de télétravail, matériel, formations et forfait de déménagement. Selon l’Office fédéral de la statistique, les personnes remboursées pour 2022 ont reçu en moyenne 1 240 €.',
      ar: 'المصاريف المهنية تخفّض الضريبة أيضاً، لكن فقط ما زاد على 1230 € التي يحصل عليها كل موظف تلقائياً: 0.38 € لكل كيلومتر ذهاباً عن كل يوم تنقّل (ابتداءً من الكيلومتر الأول منذ 2026)، و6 € عن كل يوم عمل من المنزل، والمعدات والدورات المهنية ومبلغ جزافي للانتقال. وبحسب المكتب الاتحادي للإحصاء حصل من استرجعوا الضريبة عن سنة 2022 على 1240 € في المتوسط.',
    } as L3,
    {
      en: 'Did you earn money abroad in the same year, before you came to Germany? You must state it. It is not taxed a second time, but it raises your German tax rate, so the refund gets smaller, and filing is then usually compulsory.',
      fr: 'Avez-vous gagné de l’argent à l’étranger la même année, avant votre arrivée ? Vous devez le déclarer. Ce revenu n’est pas imposé une seconde fois, mais il augmente votre taux allemand : le remboursement diminue et la déclaration devient en général obligatoire.',
      ar: 'هل كسبت مالاً خارج ألمانيا في السنة نفسها قبل قدومك؟ يجب أن تصرّح به. لا تُفرض عليه ضريبة مرة ثانية، لكنه يرفع نسبة ضريبتك في ألمانيا، فيقل المبلغ المسترجع ويصبح التصريح إلزامياً عادةً.',
    } as L3,
  ],
}

export default async function TaxRefundPage({ params }: Props) {
  const { locale } = await params
  return (
    <>
      <ToolTexts locale={locale} tool="tax-refund-calculator"><TaxRefund locale={locale} /></ToolTexts>
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="taxRefund" />
    </>
  )
}

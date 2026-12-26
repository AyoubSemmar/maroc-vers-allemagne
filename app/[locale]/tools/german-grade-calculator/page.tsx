import type { Metadata } from 'next'
import type { AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { addToolTexts, pick3, type L3 } from '@/lib/toolStrings'
import { dirFor } from '@/i18n/routing'
import JsonLd from '@/components/seo/JsonLd'
import { cutGrade, germanGrade, PRESETS, SAMPLES } from './grades'
import { toolLocales, toolTexts } from '@/lib/toolTexts'
import RelatedTools from '@/components/seo/RelatedTools'
import Tool3Seo from '@/components/seo/Tool3Seo'
import GradeCalculator from './GradeCalculator'
import ToolTexts from '@/components/tools/ToolTexts'

type Props = { params: Promise<{ locale: AppLocale }> }

const META: L3<{ t: string; d: string }> = {
  en: { t: 'German Grade Calculator — Convert Your Grades (Bavarian Formula) | GoGermany', d: 'Convert grades from Morocco, India, USA, UK, Turkey and more into the German 1.0–4.0 scale with the Modified Bavarian Formula that uni-assist uses.' },
  fr: { t: 'Convertisseur de notes allemandes — Formule bavaroise | GoGermany', d: 'Convertissez vos notes (Maroc 0–20, GPA, pourcentage…) vers l’échelle allemande 1,0–4,0 avec la formule bavaroise modifiée utilisée par uni-assist.' },
  ar: { t: 'حاسبة المعدل الألماني — حوّل معدلك (المعادلة البافارية) | GoGermany', d: 'حوّل معدلك من المغرب (0–20) أو أي نظام عالمي إلى السلم الألماني 1.0–4.0 بالمعادلة البافارية المعدلة التي تعتمدها uni-assist.' },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({
    locale,
    path: '/tools/german-grade-calculator',
    title: m.t,
    description: m.d,
    indexLocales: toolLocales('german-grade-calculator'),
  })
}

export const SEO = {
  heading: {
    en: 'How German grade conversion works (Modified Bavarian Formula)',
    fr: 'Comment fonctionne la conversion de notes allemandes (formule bavaroise)',
    ar: 'كيف يعمل تحويل المعدل إلى النظام الألماني (المعادلة البافارية)؟',
  } as L3,
  paragraphs: [
    {
      en: 'German universities grade from 1.0 (best) to 4.0 (minimum pass) — the reverse of most systems. To compare foreign grades, uni-assist and admissions offices apply the Modified Bavarian Formula: 1 + 3 × (best grade − your grade) / (best grade − pass grade). This calculator implements exactly that formula with presets for Morocco and France (0–20), India (percentage and CGPA), the US GPA, the UK system, Turkey, China, Russia and more.',
      fr: 'Les universités allemandes notent de 1,0 (meilleure note) à 4,0 (minimum) — l’inverse de la plupart des systèmes. Pour comparer les notes étrangères, uni-assist et les services d’admission appliquent la formule bavaroise modifiée : 1 + 3 × (note max − votre note) / (note max − seuil de réussite). Ce convertisseur implémente exactement cette formule avec des préréglages pour le Maroc et la France (0–20), l’Inde, le GPA américain, le système britannique, la Turquie, la Chine, la Russie et plus.',
      ar: 'تمنح الجامعات الألمانية علامات من 1.0 (الأفضل) إلى 4.0 (حد النجاح) — عكس معظم الأنظمة. ولمقارنة المعدلات الأجنبية تطبق uni-assist ومكاتب القبول المعادلة البافارية المعدلة: 1 + 3 × (أعلى علامة − علامتك) / (أعلى علامة − حد النجاح). تنفذ هذه الحاسبة المعادلة نفسها مع إعدادات جاهزة للمغرب وفرنسا (0–20) والهند وGPA الأمريكي والنظام البريطاني وتركيا والصين وروسيا وغيرها.',
    } as L3,
    {
      en: 'Your converted grade decides real outcomes: NC-restricted programs, DAAD and Deutschlandstipendium scholarships, and Fachkraft recognition all read the German scale. A 1.x is excellent, up to 2.5 competitive, and anything at or below 4.0 passes. The official number for applications remains uni-assist’s VPD — use this tool to know where you stand before you pay for it.',
      fr: 'Votre note convertie décide de résultats concrets : cursus à NC, bourses DAAD et Deutschlandstipendium, reconnaissance de Fachkraft — tout se lit sur l’échelle allemande. Un 1,x est excellent, jusqu’à 2,5 compétitif, et tout ce qui est ≤ 4,0 est validé. Le chiffre officiel reste le VPD d’uni-assist — utilisez cet outil pour savoir où vous en êtes avant de le payer.',
      ar: 'معدلك المحوَّل يحسم نتائج حقيقية: التخصصات محدودة القبول (NC)، ومنح DAAD وDeutschlandstipendium، والاعتراف كعامل مؤهل — كلها تُقرأ بالسلم الألماني. فدرجة 1.x ممتازة، وحتى 2.5 تنافسية، وكل ما هو 4.0 فأقل ناجح. يبقى الرقم الرسمي للطلبات هو VPD من uni-assist — استخدم هذه الأداة لتعرف موقعك قبل دفع رسومه.',
    } as L3,
  ],
}

const T = {
  tables: { en: 'Grade tables: your grade in German grades' } as L3,
  tablesText: { en: 'Calculated with the formula above. If your university has another pass mark, use the calculator.' } as L3,
  yours: { en: 'Your grade' } as L3,
  german: { en: 'German' } as L3,
  faq: { en: 'Questions about grade conversion' } as L3,
}
const FAQ: { q: L3; a: L3 }[] = [
  { q: { en: 'What is a 14 out of 20 in Germany?' } as L3, a: { en: 'A 14 out of 20 with a pass mark of 10 is a 2.8 in the German system, which is “befriedigend”. A 16 is a 2.2 and a 12 is a 3.4.' } as L3 },
  { q: { en: 'What is an 80 percent average from India in Germany?' } as L3, a: { en: 'With 100 as the best mark and 40 as the pass mark, 80 percent is a 2.0. With a pass mark of 50 it is a 2.2, and with 35 it is a 1.9. That is why the pass mark in your transcript matters.' } as L3 },
  { q: { en: 'Is the result rounded?' } as L3, a: { en: 'No. The official rule keeps one decimal and cuts off the rest. A 2.49 becomes a 2.4, not a 2.5.' } as L3 },
  { q: { en: 'Which grade do universities use in the end?' } as L3, a: { en: 'Only the one that the university or uni-assist calculates itself, often in a preliminary review document (VPD). Some count single subjects differently. Use this calculator to plan where to apply.' } as L3 },
]

export default async function GradeCalculatorPage({ params }: Props) {
  const { locale } = await params
  const book = toolTexts(locale, 'german-grade-calculator')
  if (book) addToolTexts(locale, book)
  const t = (v: L3) => pick3(locale, v)
  return (
    <>
      <ToolTexts locale={locale} tool="german-grade-calculator"><GradeCalculator locale={locale} /></ToolTexts>
      <div className="bg-[var(--bg)]" dir={dirFor(locale)}>
        <div className="max-w-2xl mx-auto px-4 pb-4">
          <h2 className="text-xl font-bold text-gray-900">{t(T.tables)}</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-gray-700">{t(T.tablesText)}</p>
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            {PRESETS.filter((p) => SAMPLES[p.key]).map((p) => (
              <section key={p.key} className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
                <h3 className="px-4 py-3 text-sm font-bold text-gray-900 bg-gray-50"><span aria-hidden>{p.flag}</span> {t(p.label)}</h3>
                <table className="w-full text-sm text-gray-800">
                  <thead><tr><th scope="col" className="text-start font-semibold px-4 py-2">{t(T.yours)}</th><th scope="col" className="text-start font-semibold px-4 py-2">{t(T.german)}</th></tr></thead>
                  <tbody>{SAMPLES[p.key].map((x) => <tr key={x} className="border-t border-gray-100"><td className="px-4 py-1.5"><span dir="ltr">{x}</span></td><td className="px-4 py-1.5 font-semibold"><span dir="ltr">{cutGrade(germanGrade(p.max, p.pass, x) ?? 5)}</span></td></tr>)}</tbody>
                </table>
              </section>
            ))}
          </div>
          <h2 className="text-xl font-bold text-gray-900 mt-10">{t(T.faq)}</h2>
          <div className="tool-seo-faq-list mt-4">
            {FAQ.map((f, i) => <details key={i} className="tool-seo-faq-item"><summary>{t(f.q)}</summary><p>{t(f.a)}</p></details>)}
          </div>
        </div>
      </div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: locale, mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: t(f.q), acceptedAnswer: { '@type': 'Answer', text: t(f.a) } })) }} />
      <Tool3Seo locale={locale} heading={SEO.heading} paragraphs={SEO.paragraphs} />
      <RelatedTools locale={locale} current="gradeConverter" />
    </>
  )
}

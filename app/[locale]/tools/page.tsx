import { Fragment } from 'react'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'
import { pick3, type L3 } from '@/lib/toolStrings'
import { toolLocales } from '@/lib/toolTexts'
import AdSlot from '@/components/ads/AdSlot'

type Props = { params: Promise<{ locale: AppLocale }> }

// The hub for all interactive tools. Fixes two things at once: the nav
// dropdown got too long to show everything, and the tools had no single
// crawlable index page. Labels come from landing.tools.* (all 12 locales).
// `gated: true` tools require a free account (they redirect to /login), so
// they carry a small badge — the hub otherwise implies most tools need no
// sign-up, and silently sending users to a login wall was misleading.
const TOOLS: { key: string; href: string; icon: string; gated?: boolean }[] = [
  { key: 'chancenkarte', href: '/tools/chancenkarte-calculator', icon: '🃏' },
  { key: 'sperrkonto', href: '/tools/sperrkonto-calculator', icon: '🔒' },
  { key: 'bruttoNetto', href: '/tools/brutto-netto-rechner', icon: '🧮' },
  { key: 'blueCard', href: '/tools/blue-card-salary-check', icon: '💼' },
  { key: 'residenceDates', href: '/tools/residence-date-calculator', icon: '🗓️' },
  { key: 'visaInterview', href: '/tools/visa-interview-practice', icon: '🎙️' },
  { key: 'gradeConverter', href: '/tools/german-grade-calculator', icon: '🎓' },
  { key: 'anerkennung', href: '/tools/anerkennung-wizard', icon: '📜' },
  { key: 'livingCost', href: '/tools/living-cost-calculator', icon: '💶' },
  { key: 'eligibilityChecker', href: '/tools/eligibility-checker', icon: '✅' },
  { key: 'documentChecklist', href: '/tools/document-checklist', icon: '📋' },
  { key: 'germanLetters', href: '/tools/german-letters', icon: '✉️' },
  { key: 'furnishedHousing', href: '/tools/furnished-housing', icon: '🛋️' },
  { key: 'cv', href: '/cv-builder', icon: '📄', gated: true },
  { key: 'anschreiben', href: '/anschreiben-generator', icon: '✍️', gated: true },
  { key: 'ausbSalary', href: '/tools/ausbildung-salary', icon: '💶' },
  { key: 'license', href: '/tools/driving-license-germany', icon: '🚗' },
  { key: 'healthInsurance', href: '/tools/health-insurance-germany', icon: '🏥' },
  { key: 'taxRefund', href: '/tools/tax-refund-calculator', icon: '💰' },
]

const META: L3<{ t: string; d: string }> = {
  en: { t: 'Free Tools for Moving to Germany — Calculators & Checklists | GoGermany', d: '19 free interactive tools: Chancenkarte points, Sperrkonto, salary & tax refund, health insurance, driving licence conversion, grade conversion and more.' },
  fr: { t: 'Outils gratuits pour partir en Allemagne — Calculateurs & checklists | GoGermany', d: '19 outils interactifs gratuits : points Chancenkarte, Sperrkonto, salaire & remboursement d’impôts, assurance santé, échange de permis, conversion de notes…' },
  ar: { t: 'أدوات مجانية للانتقال إلى ألمانيا — حاسبات وقوائم | GoGermany', d: '19 أداة تفاعلية مجانية: نقاط بطاقة الفرص، الحساب المجمّد، الراتب واسترجاع الضرائب، التأمين الصحي، تبديل رخصة السياقة، تحويل المعدل وغيرها.' },
}

const HEAD: L3<{ h1: string; sub: string }> = {
  en: { h1: 'Free tools for your move to Germany', sub: 'Calculators, checklists and wizards — every number and decision on your Germany journey, computed in seconds. Most need no sign-up.' },
  fr: { h1: 'Outils gratuits pour votre départ en Allemagne', sub: 'Calculateurs, checklists et assistants — chaque chiffre et chaque décision de votre parcours vers l’Allemagne, en quelques secondes. La plupart sans inscription.' },
  ar: { h1: 'أدوات مجانية لرحلتك إلى ألمانيا', sub: 'حاسبات وقوائم ومساعدون أذكياء — كل رقم وقرار في مسارك نحو ألمانيا محسوب في ثوانٍ، معظمها دون تسجيل.' },
}

// Badge shown on tools that require a free account (gated: true).
const ACCOUNT_BADGE: L3 = { en: 'Account', fr: 'Compte', ar: 'حساب' }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const m = pick3(locale, META)
  return buildLocaleMetadata({
    locale,
    path: '/tools',
    title: m.t,
    description: m.d,
    indexLocales: toolLocales('hub'),
  })
}

export default async function ToolsHubPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'landing.tools' })
  const h = pick3(locale, HEAD)

  return (
    <div className="min-h-screen bg-gray-50" dir={dirFor(locale)}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">🧰 {h.h1}</h1>
        <p className="mt-2 text-gray-600 max-w-2xl">{h.sub}</p>

        <div className="grid sm:grid-cols-2 gap-3 mt-8">
          {TOOLS.map((tool, i) => (
            <Fragment key={tool.key}>
            {i === 8 && <div className="sm:col-span-2"><AdSlot placement="mid" /></div>}
            <Link href={tool.href}
              className="bg-white rounded-2xl border border-gray-200 p-5 hover:border-green-400 hover:shadow-md transition-all flex gap-4 items-start">
              <span className="text-2xl shrink-0" aria-hidden>{tool.icon}</span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-gray-900">{t(`${tool.key}.name`)}</span>
                  {tool.gated && (
                    <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide rounded-full bg-gray-100 text-gray-500 px-2 py-0.5">
                      🔑 {pick3(locale, ACCOUNT_BADGE)}
                    </span>
                  )}
                </span>
                <span className="block text-sm text-gray-500 mt-0.5 leading-relaxed">{t(`${tool.key}.desc`)}</span>
              </span>
            </Link>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}

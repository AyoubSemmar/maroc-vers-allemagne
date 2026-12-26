import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { AppLocale } from '@/i18n/routing'
import Breadcrumbs from '@/components/seo/Breadcrumbs'

/**
 * "You might also need…" cross-link block at the bottom of every tool
 * page. Tool pages were near-orphan in the internal link graph — Google
 * uses internal links to allocate crawl budget, and pages with no
 * inbound links are deprioritised. This block fixes that and also
 * keeps the user moving when they finish one tool.
 *
 * Each tool curates 3 sibling tools that make sense as the next step.
 * All labels come from the landing.tools.* message keys
 * (the 2026-07 tools were injected into all 12 files).
 */
export type ToolKey =
  | 'cv'
  | 'anschreiben'
  | 'eligibilityChecker'
  | 'documentChecklist'
  | 'livingCost'
  | 'chancenkarte'
  | 'sperrkonto'
  | 'bruttoNetto'
  | 'anerkennung'
  | 'gradeConverter'
  | 'ausbSalary'
  | 'license'
  | 'healthInsurance'
  | 'taxRefund'
  | 'furnishedHousing'
  | 'blueCard'
  | 'residenceDates'
  | 'visaInterview'
  | 'citizenshipTest'
  | 'visaWaits'
  | 'minimumWage'
  | 'prayerTimes'
  | 'ramadanCalendar'
  | 'kindergeldDates'
  | 'holidays'
  | 'timeInGermany'
  | 'goldPrice'
  | 'wohngeld'
  | 'practiceTest'
  | 'germanLetters'
  | 'workingHours'
  | 'hourlyWage'
  | 'vacationDays'
  | 'sickPay'
  | 'noticePeriod'
  | 'severance'
  | 'vat'
  | 'compoundInterest'
  | 'etfPlan'
  | 'fuelCost'

const HREF: Record<ToolKey, string> = {
  cv: '/cv-builder',
  anschreiben: '/anschreiben-generator',
  eligibilityChecker: '/tools/eligibility-checker',
  documentChecklist: '/tools/document-checklist',
  livingCost: '/tools/living-cost-calculator',
  chancenkarte: '/tools/chancenkarte-calculator',
  sperrkonto: '/tools/sperrkonto-calculator',
  bruttoNetto: '/tools/brutto-netto-rechner',
  anerkennung: '/tools/anerkennung-wizard',
  gradeConverter: '/tools/german-grade-calculator',
  ausbSalary: '/tools/ausbildung-salary',
  license: '/tools/driving-license-germany',
  healthInsurance: '/tools/health-insurance-germany',
  taxRefund: '/tools/tax-refund-calculator',
  furnishedHousing: '/tools/furnished-housing',
  blueCard: '/tools/blue-card-salary-check',
  residenceDates: '/tools/residence-date-calculator',
  visaInterview: '/tools/visa-interview-practice',
  citizenshipTest: '/tools/citizenship-test',
  visaWaits: '/tools/visa-waiting-times',
  minimumWage: '/tools/minimum-wage-calculator',
  prayerTimes: '/tools/prayer-times',
  ramadanCalendar: '/tools/ramadan-calendar',
  kindergeldDates: '/tools/kindergeld-dates',
  holidays: '/tools/holidays-germany',
  timeInGermany: '/tools/time-in-germany',
  goldPrice: '/tools/gold-price-germany',
  wohngeld: '/tools/wohngeld-calculator',
  practiceTest: '/tools/german-practice-test',
  germanLetters: '/tools/german-letters',
  workingHours: '/tools/arbeitszeitrechner',
  hourlyWage: '/tools/stundenlohnrechner',
  vacationDays: '/tools/urlaubsanspruch-rechner',
  sickPay: '/tools/krankengeld-rechner',
  noticePeriod: '/tools/kuendigungsfrist-rechner',
  severance: '/tools/abfindungsrechner',
  vat: '/tools/mwst-rechner',
  compoundInterest: '/tools/zinseszinsrechner',
  etfPlan: '/tools/etf-sparplan-rechner',
  fuelCost: '/tools/spritrechner',
}

const ICON: Record<ToolKey, string> = {
  cv: '📄',
  anschreiben: '✍️',
  eligibilityChecker: '✅',
  documentChecklist: '📋',
  livingCost: '💶',
  chancenkarte: '🃏',
  sperrkonto: '🔒',
  bruttoNetto: '🧮',
  anerkennung: '📜',
  gradeConverter: '🎓',
  ausbSalary: '💶',
  license: '🚗',
  healthInsurance: '🏥',
  taxRefund: '💰',
  furnishedHousing: '🏠',
  blueCard: '💼',
  residenceDates: '🗓️',
  visaInterview: '🎙️',
  citizenshipTest: '📝',
  visaWaits: '⏳',
  minimumWage: '⏱️',
  prayerTimes: '🕌',
  ramadanCalendar: '🌙',
  kindergeldDates: '👶',
  holidays: '📅',
  timeInGermany: '🕒',
  goldPrice: '🪙',
  wohngeld: '🏘️',
  practiceTest: '🎧',
  germanLetters: '✉️',
  workingHours: '⏰',
  hourlyWage: '💵',
  vacationDays: '🏖️',
  sickPay: '🤒',
  noticePeriod: '📆',
  severance: '🤝',
  vat: '🧾',
  compoundInterest: '📈',
  etfPlan: '📊',
  fuelCost: '⛽',
}

// Each tool's three most logical follow-up tools.
const RELATIONS: Record<ToolKey, [ToolKey, ToolKey, ToolKey]> = {
  cv:                 ['anschreiben', 'eligibilityChecker', 'bruttoNetto'],
  anschreiben:        ['cv', 'eligibilityChecker', 'documentChecklist'],
  eligibilityChecker: ['chancenkarte', 'documentChecklist', 'livingCost'],
  documentChecklist:  ['visaWaits', 'visaInterview', 'sperrkonto'],
  livingCost:         ['furnishedHousing', 'bruttoNetto', 'sperrkonto'],
  chancenkarte:       ['sperrkonto', 'anerkennung', 'bruttoNetto'],
  sperrkonto:         ['healthInsurance', 'documentChecklist', 'chancenkarte'],
  bruttoNetto:        ['hourlyWage', 'minimumWage', 'taxRefund'],
  anerkennung:        ['gradeConverter', 'blueCard', 'chancenkarte'],
  gradeConverter:     ['anerkennung', 'documentChecklist', 'eligibilityChecker'],
  ausbSalary:         ['bruttoNetto', 'healthInsurance', 'eligibilityChecker'],
  license:            ['ausbSalary', 'livingCost', 'documentChecklist'],
  healthInsurance:    ['sperrkonto', 'bruttoNetto', 'livingCost'],
  taxRefund:          ['bruttoNetto', 'healthInsurance', 'ausbSalary'],
  furnishedHousing:   ['livingCost', 'germanLetters', 'sperrkonto'],
  blueCard:           ['bruttoNetto', 'residenceDates', 'anerkennung'],
  residenceDates:     ['citizenshipTest', 'blueCard', 'germanLetters'],
  visaInterview:      ['visaWaits', 'documentChecklist', 'sperrkonto'],
  citizenshipTest:    ['practiceTest', 'residenceDates', 'germanLetters'],
  visaWaits:          ['documentChecklist', 'visaInterview', 'sperrkonto'],
  minimumWage:        ['hourlyWage', 'workingHours', 'bruttoNetto'],
  prayerTimes:        ['ramadanCalendar', 'citizenshipTest', 'minimumWage'],
  ramadanCalendar:    ['prayerTimes', 'holidays', 'citizenshipTest'],
  kindergeldDates:    ['wohngeld', 'holidays', 'taxRefund'],
  holidays:           ['timeInGermany', 'kindergeldDates', 'minimumWage'],
  timeInGermany:      ['holidays', 'visaWaits', 'prayerTimes'],
  goldPrice:          ['minimumWage', 'prayerTimes', 'taxRefund'],
  wohngeld:           ['livingCost', 'bruttoNetto', 'kindergeldDates'],
  practiceTest:       ['citizenshipTest', 'residenceDates', 'ausbSalary'],
  germanLetters:      ['residenceDates', 'furnishedHousing', 'anschreiben'],
  workingHours:       ['hourlyWage', 'vacationDays', 'minimumWage'],
  hourlyWage:         ['workingHours', 'bruttoNetto', 'minimumWage'],
  vacationDays:       ['holidays', 'noticePeriod', 'workingHours'],
  sickPay:            ['healthInsurance', 'bruttoNetto', 'vacationDays'],
  noticePeriod:       ['severance', 'germanLetters', 'vacationDays'],
  severance:          ['noticePeriod', 'taxRefund', 'bruttoNetto'],
  vat:                ['bruttoNetto', 'fuelCost', 'taxRefund'],
  compoundInterest:   ['etfPlan', 'goldPrice', 'bruttoNetto'],
  etfPlan:            ['compoundInterest', 'taxRefund', 'bruttoNetto'],
  fuelCost:           ['license', 'livingCost', 'taxRefund'],
}

export default async function RelatedTools({
  locale,
  current,
}: {
  locale: AppLocale
  current: ToolKey
}) {
  const t = await getTranslations({ locale, namespace: 'landing.tools' })
  const headT = await getTranslations({ locale, namespace: 'relatedTools' })
  const others = RELATIONS[current]

  const label = (key: ToolKey): { name: string; desc: string } => ({ name: t(`${key}.name`), desc: t(`${key}.desc`) })

  return (
    <>
      {/* Breadcrumb trail for this tool — every tool page renders RelatedTools,
          so this gives them all a BreadcrumbList without per-page edits. */}
      <Breadcrumbs
        items={[
          { name: 'GoGermany', path: `/${locale}` },
          { name: t('allTools.name'), path: `/${locale}/tools` },
          { name: t(`${current}.name`), path: `/${locale}${HREF[current]}` },
        ]}
      />
    <section className="related-tools">
      <div className="wrap">
        <h2 className="related-tools-title">{headT('title')}</h2>
        <p className="related-tools-sub">{headT('subtitle')}</p>
        <div className="related-tools-grid">
          {others.map((key) => {
            const { name, desc } = label(key)
            return (
              <Link key={key} href={HREF[key]} className="related-tools-card">
                <div className="related-tools-icon" aria-hidden>{ICON[key]}</div>
                <div className="related-tools-text">
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </div>
                <span className="related-tools-arrow" aria-hidden>→</span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
    </>
  )
}

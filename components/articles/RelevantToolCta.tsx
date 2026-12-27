import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { AppLocale } from '@/i18n/routing'
import articleTools from '@/lib/articleTools.json'

// Which free tool fits which article: lib/articleTools.json names one per
// article (made by scripts/content/article-tools.py); newer articles use their
// category. The names and texts are landing.tools.<key>.{name,desc}.
const TOOLS = {
  anerkennung: ['/tools/anerkennung-wizard', '📜'],
  anschreiben: ['/anschreiben-generator', '✍️'],
  ausbSalary: ['/tools/ausbildung-salary', '💶'],
  blueCard: ['/tools/blue-card-salary-check', '💼'],
  bruttoNetto: ['/tools/brutto-netto-rechner', '🧮'],
  citizenshipTest: ['/tools/citizenship-test', '📝'],
  chancenkarte: ['/tools/chancenkarte-calculator', '🃏'],
  cv: ['/cv-builder', '📄'],
  documentChecklist: ['/tools/document-checklist', '📋'],
  eligibilityChecker: ['/tools/eligibility-checker', '✅'],
  furnishedHousing: ['/tools/furnished-housing', '🏠'],
  germanLetters: ['/tools/german-letters', '✉️'],
  gradeConverter: ['/tools/german-grade-calculator', '🎓'],
  healthInsurance: ['/tools/health-insurance-germany', '🏥'],
  interviewPrep: ['/interview-prep', '🎤'],
  learnGerman: ['/learn-german', '🇩🇪'],
  license: ['/tools/driving-license-germany', '🚗'],
  livingCost: ['/tools/living-cost-calculator', '💶'],
  residenceDates: ['/tools/residence-date-calculator', '🗓️'],
  sperrkonto: ['/tools/sperrkonto-calculator', '🔒'],
  taxRefund: ['/tools/tax-refund-calculator', '💰'],
  visaWaits: ['/tools/visa-waiting-times', '⏳'],
  minimumWage: ['/tools/minimum-wage-calculator', '⏱️'],
  prayerTimes: ['/tools/prayer-times', '🕌'],
  ramadanCalendar: ['/tools/ramadan-calendar', '🌙'],
  kindergeldDates: ['/tools/kindergeld-dates', '👶'],
  holidays: ['/tools/holidays-germany', '📅'],
  timeInGermany: ['/tools/time-in-germany', '🕒'],
  goldPrice: ['/tools/gold-price-germany', '🪙'],
  wohngeld: ['/tools/wohngeld-calculator', '🏘️'],
  workingHours: ['/tools/arbeitszeitrechner', '⏰'],
  hourlyWage: ['/tools/stundenlohnrechner', '💵'],
  vacationDays: ['/tools/urlaubsanspruch-rechner', '🏖️'],
  sickPay: ['/tools/krankengeld-rechner', '🤒'],
  noticePeriod: ['/tools/kuendigungsfrist-rechner', '📆'],
  severance: ['/tools/abfindungsrechner', '🤝'],
  vat: ['/tools/mwst-rechner', '🧾'],
  compoundInterest: ['/tools/zinseszinsrechner', '📈'],
  etfPlan: ['/tools/etf-sparplan-rechner', '📊'],
  fuelCost: ['/tools/spritrechner', '⛽'],
  practiceTest: ['/tools/german-practice-test', '🎧'],
  visaInterview: ['/tools/visa-interview-practice', '🎙️'],
} as const
type Tool = keyof typeof TOOLS

const BY_CATEGORY: Record<string, Tool> = {
  visa: 'eligibilityChecker',
  jobs: 'bruttoNetto',
  work: 'bruttoNetto',
  ausbildung: 'ausbSalary',
  studium: 'sperrkonto',
  universities: 'gradeConverter',
  housing: 'furnishedHousing',
  banking: 'sperrkonto',
  money: 'bruttoNetto',
  taxes: 'taxRefund',
  healthcare: 'healthInsurance',
  bureaucracy: 'documentChecklist',
  'driving-transport': 'license',
  'career-growth': 'residenceDates',
  'work-culture': 'ausbSalary',
}

const westernDigits = (s: string) => s.replace(/[۰-۹٠-٩०-९]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩०१२३४५६७८९'.indexOf(d) % 10))

export default async function RelevantToolCta({
  locale,
  id,
  category,
  title,
}: {
  locale: AppLocale
  id: string | number
  category: string
  title: string
}) {
  const key = (articleTools as Record<string, string>)[id] as Tool | undefined ?? BY_CATEGORY[category] ?? 'livingCost'
  const [path, icon] = TOOLS[key]
  // "Nurse Salary in Germany 2027: €4,587 Median": the salary tool opens with
  // that amount. It travels behind a #, so no second address is created.
  const amount = key === 'bruttoNetto' ? westernDigits(title).match(/\d[.,\u00a0\u202f ٬]?\d{3}(?!\d)/g)?.map((n) => Number(n.replace(/\D/g, ''))).find((n) => n > 2100 && n < 10000) : undefined
  const href = amount ? `${path}#gross=${amount}` : path

  const tA = await getTranslations({ locale, namespace: 'articles' })
  const tT = await getTranslations({ locale, namespace: 'landing.tools' })
  const tG = await getTranslations({ locale, namespace: 'learnGerman' })
  const row = 'flex items-center gap-4 px-5 hover:bg-green-100 transition-colors no-underline'

  return (
    <div className="not-prose my-8 rounded-2xl border border-green-200 bg-green-50 overflow-hidden divide-y divide-green-200">
    <Link href={href} className={`${row} py-5`}>
      <div className="flex-none w-12 h-12 rounded-xl bg-white grid place-items-center text-2xl" aria-hidden>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-green-700">
          {tA('tryTool')}
        </p>
        <p className="font-bold text-gray-900">{tT(`${key}.name`)}</p>
        <p className="text-sm text-gray-600 line-clamp-1">{tT(`${key}.desc`)}</p>
      </div>
      <span className="flex-none text-green-700 font-bold text-lg rtl:-scale-x-100" aria-hidden>→</span>
    </Link>
    {/* The free course keeps readers best (Clarity, December 2026). */}
    {key !== 'learnGerman' && (
      <Link href="/learn-german" className={`${row} py-3`}>
        <div className="flex-none w-12 text-center text-2xl" aria-hidden>🇩🇪</div>
        <p className="min-w-0 flex-1 text-sm text-gray-600">
          <span className="font-bold text-gray-900">{tT('learnGerman.name')}</span>
          {' · '}{tT('learnGerman.desc')}{' · '}{tG('badgeFree')}
        </p>
        <span className="flex-none text-green-700 font-bold text-lg rtl:-scale-x-100" aria-hidden>→</span>
      </Link>
    )}
    </div>
  )
}

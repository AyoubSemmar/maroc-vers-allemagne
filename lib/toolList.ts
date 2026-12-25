// All interactive tools, for the hub page and the site search. Names: landing.tools.<key>.
// `gated: true` tools require a free account (they redirect to /login), so
// they carry a small badge — the hub otherwise implies most tools need no
// sign-up, and silently sending users to a login wall was misleading.
export const TOOLS: { key: string; href: string; icon: string; gated?: boolean }[] = [
  { key: 'chancenkarte', href: '/tools/chancenkarte-calculator', icon: '🃏' },
  { key: 'sperrkonto', href: '/tools/sperrkonto-calculator', icon: '🔒' },
  { key: 'bruttoNetto', href: '/tools/brutto-netto-rechner', icon: '🧮' },
  { key: 'blueCard', href: '/tools/blue-card-salary-check', icon: '💼' },
  { key: 'residenceDates', href: '/tools/residence-date-calculator', icon: '🗓️' },
  { key: 'citizenshipTest', href: '/tools/citizenship-test', icon: '📝' },
  { key: 'visaWaits', href: '/tools/visa-waiting-times', icon: '⏳' },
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

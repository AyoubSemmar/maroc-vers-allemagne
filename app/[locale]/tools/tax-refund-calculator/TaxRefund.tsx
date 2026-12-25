'use client'

import { useState } from 'react'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { refund2026, EMPLOYEE_ALLOWANCE } from '@/lib/germanPayroll'
import ToolHero from '@/components/tools/ToolHero'

// Partner links — env-swappable once affiliate accounts are approved.
const APPS = [
  { name: 'Taxfix', url: process.env.NEXT_PUBLIC_AFF_TAXFIX_URL || 'https://taxfix.de/' },
  { name: 'Wundertax', url: process.env.NEXT_PUBLIC_AFF_WUNDERTAX_URL || 'https://wundertax.de/' },
]

// Job costs 2026: €0.38 per km one way from the first km (since 1 January
// 2026), €6 per home-office day up to €1,260, flat rate for a move €964.
const PER_KM = 0.38
const HOME_OFFICE_DAY = 6
const HOME_OFFICE_MAX = 1260
const MOVING = 964

const T = {
  eyebrow: { en: 'Tax refund', fr: 'Remboursement d’impôts', ar: 'استرجاع الضرائب' } as L3,
  title: { en: 'German Tax Refund Estimator 2026', fr: 'Estimateur de remboursement d’impôts allemand 2026', ar: 'حاسبة استرجاع الضرائب في ألمانيا 2026' } as L3,
  sub: {
    en: 'Did you start working in Germany during the year? Then a large part of your wage tax may come back. Enter your numbers for 2026.',
    fr: 'Vous avez commencé à travailler en Allemagne en cours d’année ? Une grande partie de l’impôt retenu peut vous revenir. Entrez vos chiffres de 2026.',
    ar: 'هل بدأت العمل في ألمانيا خلال السنة؟ قد يعود إليك جزء كبير من ضريبة الأجر. أدخل أرقامك لسنة 2026.',
  } as L3,
  start: { en: 'When did you start working in Germany?', fr: 'Quand avez-vous commencé à travailler en Allemagne ?', ar: 'متى بدأت العمل في ألمانيا؟' } as L3,
  before: { en: 'Before 2026 (worked all year)', fr: 'Avant 2026 (toute l’année)', ar: 'قبل 2026 (عملت السنة كلها)' } as L3,
  gross: { en: 'Gross salary per month (€)', fr: 'Salaire brut par mois (€)', ar: 'الراتب الإجمالي الشهري (€)' } as L3,
  cls: { en: 'Tax class', fr: 'Classe d’impôt', ar: 'الفئة الضريبية' } as L3,
  c1: { en: 'I: single', fr: 'I : célibataire', ar: 'I: أعزب' } as L3,
  c2: { en: 'II: single parent', fr: 'II : parent isolé', ar: 'II: والد وحيد' } as L3,
  c3: { en: 'III: married, spouse without income', fr: 'III : marié·e, conjoint sans revenu', ar: 'III: متزوج والزوج دون دخل' } as L3,
  c4: { en: 'IV: married, similar incomes', fr: 'IV : marié·e, revenus proches', ar: 'IV: متزوج بدخلين متقاربين' } as L3,
  foreign: { en: 'Income abroad in 2026 before you came (€)', fr: 'Revenus à l’étranger en 2026 avant votre arrivée (€)', ar: 'دخلك خارج ألمانيا في 2026 قبل قدومك (€)' } as L3,
  foreignHint: { en: 'Not taxed again, but it raises your tax rate.', fr: 'Pas imposés une seconde fois, mais ils augmentent votre taux.', ar: 'لا تُفرض عليه ضريبة ثانية، لكنه يرفع نسبة ضريبتك.' } as L3,
  costs: { en: 'Your job costs in 2026', fr: 'Vos frais professionnels en 2026', ar: 'مصاريفك المهنية في 2026' } as L3,
  commute: { en: 'Way to work, one way (km)', fr: 'Trajet vers le travail, aller (km)', ar: 'المسافة إلى العمل، ذهاباً فقط (كلم)' } as L3,
  days: { en: 'Days you travelled to work', fr: 'Jours de déplacement au travail', ar: 'عدد أيام الذهاب إلى العمل' } as L3,
  homeoffice: { en: 'Home-office days', fr: 'Jours de télétravail', ar: 'أيام العمل من المنزل' } as L3,
  equipment: { en: 'Work equipment (€): laptop, tools, work clothes', fr: 'Matériel de travail (€) : ordinateur, outils, vêtements de travail', ar: 'معدات العمل (€): حاسوب، أدوات، ملابس عمل' } as L3,
  education: { en: 'Job training you paid for (€)', fr: 'Formations professionnelles payées (€)', ar: 'دورات مهنية دفعت ثمنها (€)' } as L3,
  educationHint: { en: 'General German classes usually do not count.', fr: 'Les cours d’allemand généraux ne comptent en principe pas.', ar: 'دروس الألمانية العامة لا تُحتسب عادةً.' } as L3,
  moved: { en: 'I moved home for this job (flat rate €964)', fr: 'J’ai déménagé pour ce travail (forfait 964 €)', ar: 'انتقلت إلى سكن جديد من أجل هذا العمل (مبلغ جزافي 964 €)' } as L3,
  result: { en: 'Estimated refund for 2026', fr: 'Remboursement estimé pour 2026', ar: 'الاسترجاع المقدَّر لسنة 2026' } as L3,
  withheld: { en: 'Wage tax taken from your pay', fr: 'Impôt retenu sur vos salaires', ar: 'ضريبة الأجر المقتطعة من راتبك' } as L3,
  due: { en: 'Tax you really owe', fr: 'Impôt réellement dû', ar: 'الضريبة المستحقة فعلاً' } as L3,
  jobCosts: { en: 'Job costs counted', fr: 'Frais professionnels pris en compte', ar: 'المصاريف المهنية المحتسبة' } as L3,
  flat: { en: 'flat allowance', fr: 'forfait', ar: 'مبلغ جزافي' } as L3,
  whyPart: {
    en: 'Your employer took tax every month as if you earned this salary for twelve months. You did not, so the difference comes back.',
    fr: 'Votre employeur a retenu l’impôt chaque mois comme si vous touchiez ce salaire douze mois. Ce n’est pas le cas : la différence vous revient.',
    ar: 'اقتطع صاحب العمل الضريبة كل شهر كأنك تتقاضى هذا الراتب اثني عشر شهراً. وبما أن ذلك لم يحدث، يعود الفرق إليك.',
  } as L3,
  whyNone: {
    en: 'Your costs are below the €1,230 every employee gets automatically. More can still come back, for example with church tax, a job change, bonuses or insurance.',
    fr: 'Vos frais sont inférieurs aux 1 230 € accordés à chaque salarié. Un remboursement reste possible, par exemple avec l’impôt d’église, un changement d’emploi, des primes ou des assurances.',
    ar: 'مصاريفك أقل من 1230 € التي يحصل عليها كل موظف تلقائياً. ومع ذلك قد تسترجع مبلغاً، مثلاً بسبب ضريبة الكنيسة أو تغيير العمل أو المكافآت أو التأمينات.',
  } as L3,
  owe: { en: 'With these numbers you may have to pay about', fr: 'Avec ces chiffres, vous pourriez devoir payer environ', ar: 'بهذه الأرقام قد يتوجب عليك دفع نحو' } as L3,
  must: {
    en: 'In your case filing is usually compulsory. The date for 2026 is 2 August 2027.',
    fr: 'Dans votre cas, la déclaration est en général obligatoire. Date limite pour 2026 : le 2 août 2027.',
    ar: 'في حالتك يكون تقديم التصريح إلزامياً عادةً. الموعد الأخير لسنة 2026 هو 2 أغسطس 2027.',
  } as L3,
  cta: { en: 'File your tax return with an app', fr: 'Déclarez vos impôts avec une application', ar: 'قدّم تصريحك الضريبي عبر تطبيق' } as L3,
  net: { en: 'Check your net salary →', fr: 'Calculez votre salaire net →', ar: 'احسب راتبك الصافي ←' } as L3,
  disclaimer: {
    en: 'Estimate for employees with the official 2026 tax formula, without church tax. Not tax advice. If filing is voluntary, you have four years: until 31 December 2030 for 2026.',
    fr: 'Estimation pour salariés avec la formule fiscale officielle 2026, hors impôt d’église. Pas un conseil fiscal. Si la déclaration est facultative, vous avez quatre ans : jusqu’au 31 décembre 2030 pour 2026.',
    ar: 'تقدير للموظفين وفق معادلة الضريبة الرسمية لسنة 2026، دون ضريبة الكنيسة. ليس استشارة ضريبية. إذا كان التصريح اختيارياً فلديك أربع سنوات: حتى 31 ديسمبر 2030 لسنة 2026.',
  } as L3,
}

const FIELD = 'w-full mt-1 border border-gray-300 rounded-xl px-4 py-3 text-sm bg-white text-gray-900'
const LABEL = 'text-xs font-semibold text-gray-500'

export default function TaxRefund({ locale }: { locale: AppLocale }) {
  const t = <V,>(v: L3<V>) => pick3(locale, v)
  const nf = new Intl.NumberFormat(toolIntl(locale), { maximumFractionDigits: 0 })
  const monthName = new Intl.DateTimeFormat(toolIntl(locale), { month: 'long', year: 'numeric', timeZone: 'UTC' })

  const [start, setStart] = useState(7) // 1 = worked the whole year
  const [gross, setGross] = useState(3000)
  const [cls, setCls] = useState<1 | 2 | 3 | 4>(1)
  const [foreign, setForeign] = useState(0)
  const [km, setKm] = useState(10)
  const [ownDays, setOwnDays] = useState<number | null>(null)
  const [ho, setHo] = useState(0)
  const [equipment, setEquipment] = useState(0)
  const [education, setEducation] = useState(0)
  const [moved, setMoved] = useState(false)

  const months = 13 - start
  const days = ownDays ?? Math.round((210 / 12) * months)
  const costs = Math.round(km * PER_KM * days + Math.min(ho * HOME_OFFICE_DAY, HOME_OFFICE_MAX) + equipment + education + (moved ? MOVING : 0))
  const abroad = start > 1 ? foreign : 0
  const r = refund2026({ grossMonth: gross, months, cls, children: cls === 2 ? 1 : 0, costs, foreignIncome: abroad })
  const compulsory = abroad > 410 || cls === 3

  const num = (set: (n: number) => void, max = 1e6) => (
    (e: React.ChangeEvent<HTMLInputElement>) => set(Math.min(max, Math.max(0, Number(e.target.value) || 0)))
  )

  return (
    <div className="min-h-screen bg-[var(--bg)]" dir={dirFor(locale)}>
      <ToolHero eyebrow={t(T.eyebrow)} title={t(T.title)} subtitle={t(T.sub)} />
      <div className="max-w-2xl mx-auto px-4 py-8">

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mt-6 grid sm:grid-cols-2 gap-4">
          <label className="block sm:col-span-2">
            <span className={LABEL}>{t(T.start)}</span>
            <select value={start} onChange={(e) => setStart(Number(e.target.value))} className={FIELD}>
              <option value={1}>{t(T.before)}</option>
              {Array.from({ length: 11 }, (_, i) => i + 2).map((m) => (
                <option key={m} value={m}>{monthName.format(new Date(Date.UTC(2026, m - 1, 1)))}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={LABEL}>{t(T.gross)}</span>
            <input type="number" inputMode="numeric" min={0} value={gross} onChange={num(setGross)} className={FIELD} />
          </label>
          <label className="block">
            <span className={LABEL}>{t(T.cls)}</span>
            <select value={cls} onChange={(e) => setCls(Number(e.target.value) as 1 | 2 | 3 | 4)} className={FIELD}>
              <option value={1}>{t(T.c1)}</option><option value={2}>{t(T.c2)}</option><option value={3}>{t(T.c3)}</option><option value={4}>{t(T.c4)}</option>
            </select>
          </label>
          {start > 1 && (
            <label className="block sm:col-span-2">
              <span className={LABEL}>{t(T.foreign)}</span>
              <input type="number" inputMode="numeric" min={0} value={foreign} onChange={num(setForeign)} className={FIELD} />
              <span className="block text-xs text-gray-500 mt-1">{t(T.foreignHint)}</span>
            </label>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mt-4 grid sm:grid-cols-2 gap-4">
          <h2 className="sm:col-span-2 text-sm font-bold text-gray-900">{t(T.costs)}</h2>
          <label className="block">
            <span className={LABEL}>{t(T.commute)}</span>
            <input type="number" inputMode="numeric" min={0} value={km} onChange={num(setKm, 1000)} className={FIELD} />
          </label>
          <label className="block">
            <span className={LABEL}>{t(T.days)}</span>
            <input type="number" inputMode="numeric" min={0} value={days} onChange={num(setOwnDays, 366)} className={FIELD} />
          </label>
          <label className="block">
            <span className={LABEL}>{t(T.homeoffice)}</span>
            <input type="number" inputMode="numeric" min={0} value={ho} onChange={num(setHo, 366)} className={FIELD} />
          </label>
          <label className="block">
            <span className={LABEL}>{t(T.equipment)}</span>
            <input type="number" inputMode="numeric" min={0} value={equipment} onChange={num(setEquipment)} className={FIELD} />
          </label>
          <label className="block sm:col-span-2">
            <span className={LABEL}>{t(T.education)}</span>
            <input type="number" inputMode="numeric" min={0} value={education} onChange={num(setEducation)} className={FIELD} />
            <span className="block text-xs text-gray-500 mt-1">{t(T.educationHint)}</span>
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer sm:col-span-2">
            <input type="checkbox" checked={moved} onChange={(e) => setMoved(e.target.checked)} className="w-4 h-4 accent-green-700" />
            {t(T.moved)}
          </label>
        </div>

        <div className="bg-gradient-to-br from-green-700 to-emerald-800 rounded-2xl p-6 mt-4 text-white" aria-live="polite">
          <p className="text-sm font-semibold text-green-100">{t(T.result)}</p>
          <p className="text-4xl font-black mt-1" data-testid="refund">≈ <span dir="ltr">{nf.format(Math.max(0, r.refund))} €</span></p>
          {r.refund < -20 && <p className="text-sm font-semibold mt-2">{t(T.owe)} <span dir="ltr">{nf.format(-r.refund)} €</span>.</p>}
          <dl className="text-sm text-green-50 mt-4 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
            <dt>{t(T.withheld)}</dt><dd dir="ltr">{nf.format(r.withheld)} €</dd>
            <dt>{t(T.due)}</dt><dd dir="ltr">{nf.format(r.due)} €</dd>
            <dt>{t(T.jobCosts)}{costs < EMPLOYEE_ALLOWANCE ? ` (${t(T.flat)})` : ''}</dt><dd dir="ltr">{nf.format(Math.max(EMPLOYEE_ALLOWANCE, costs))} €</dd>
          </dl>
          {start > 1 && r.refund > 0 && <p className="text-sm text-green-50 mt-3 leading-relaxed">{t(T.whyPart)}</p>}
          {start === 1 && costs <= EMPLOYEE_ALLOWANCE && <p className="text-sm text-green-50 mt-3 leading-relaxed">{t(T.whyNone)}</p>}
          {compulsory && <p className="text-sm font-semibold mt-3 leading-relaxed">{t(T.must)}</p>}
          <p className="text-sm font-bold mt-5">{t(T.cta)}</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {APPS.map((a) => (
              <a key={a.name} href={a.url} target="_blank" rel="noopener sponsored"
                className="bg-white/15 hover:bg-white/25 text-white text-sm font-semibold rounded-full px-4 py-2 transition-colors">
                {a.name} ↗
              </a>
            ))}
          </div>
        </div>

        <Link href="/tools/brutto-netto-rechner" className="inline-block mt-4 rounded-lg border border-green-600 text-green-700 hover:bg-green-50 text-xs font-semibold px-4 py-2 bg-white">{t(T.net)}</Link>
        <p className="text-xs text-gray-500 mt-4 leading-relaxed">{t(T.disclaimer)}</p>
      </div>
    </div>
  )
}

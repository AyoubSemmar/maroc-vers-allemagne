'use client'

import { useEffect, useMemo, useState } from 'react'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import ToolHero from '@/components/tools/ToolHero'
import { pick3, fill, toolIntl, type L3 } from '@/lib/toolStrings'
import { payroll2027, RATES, type TaxClass } from '@/lib/germanPayroll'

const S = {
  eyebrow: { en: 'Net salary', fr: 'Salaire net', ar: 'الراتب الصافي' } as L3,
  title: { en: 'Brutto → Netto Calculator (Germany)', fr: 'Calculateur Brut → Net (Allemagne)', ar: 'حاسبة الراتب الإجمالي ← الصافي (ألمانيا)' } as L3,
  sub: {
    en: 'What is really left of your German salary after taxes and social insurance? Estimate your net pay in seconds.',
    fr: 'Que reste-t-il vraiment de votre salaire allemand après impôts et cotisations ? Estimez votre net en quelques secondes.',
    ar: 'كم يتبقى فعلاً من راتبك الألماني بعد الضرائب والتأمينات؟ قدّر صافي راتبك في ثوانٍ.',
  } as L3,
  gross: { en: 'Gross salary', fr: 'Salaire brut', ar: 'الراتب الإجمالي' } as L3,
  perMonth: { en: '€ / month', fr: '€ / mois', ar: '€ / شهر' } as L3,
  perYear: { en: '€ / year', fr: '€ / an', ar: '€ / سنة' } as L3,
  taxClass: { en: 'Tax class (Steuerklasse)', fr: 'Classe d’impôt (Steuerklasse)', ar: 'فئة الضريبة (Steuerklasse)' } as L3,
  cls1: { en: 'I — single', fr: 'I — célibataire', ar: 'I — أعزب' } as L3,
  cls2: { en: 'II — single parent', fr: 'II — parent isolé', ar: 'II — والد وحيد' } as L3,
  cls3: { en: 'III — married (higher earner)', fr: 'III — marié·e (revenu principal)', ar: 'III — متزوج (الدخل الأعلى)' } as L3,
  cls4: { en: 'IV — married (similar incomes)', fr: 'IV — marié·e (revenus proches)', ar: 'IV — متزوج (دخلان متقاربان)' } as L3,
  cls5: { en: 'V — married (lower earner)', fr: 'V — marié·e (revenu secondaire)', ar: 'V — متزوج (الدخل الأدنى)' } as L3,
  cls6: { en: 'VI — second job', fr: 'VI — deuxième emploi', ar: 'VI — وظيفة ثانية' } as L3,
  church: { en: 'I am registered as a church member', fr: 'Je suis inscrit·e comme membre d’une église', ar: 'أنا مسجّل كعضو في كنيسة' } as L3,
  children: { en: 'Children under 25', fr: 'Enfants de moins de 25 ans', ar: 'الأطفال دون 25 سنة' } as L3,
  under23: { en: 'I am younger than 23', fr: 'J’ai moins de 23 ans', ar: 'عمري أقل من 23 سنة' } as L3,
  place: { en: 'Where do you work?', fr: 'Où travaillez-vous ?', ar: 'أين تعمل؟' } as L3,
  placeOther: { en: 'Any other state', fr: 'Un autre Land', ar: 'ولاية أخرى' } as L3,
  placeSouth: { en: 'Bavaria or Baden-Württemberg', fr: 'Bavière ou Bade-Wurtemberg', ar: 'بافاريا أو بادن-فورتمبيرغ' } as L3,
  placeSaxony: { en: 'Saxony', fr: 'Saxe', ar: 'ساكسونيا' } as L3,
  miniPension: { en: 'I pay into the pension fund (3.6%)', fr: 'Je cotise à la retraite (3,6 %)', ar: 'أساهم في صندوق التقاعد (3.6%)' } as L3,
  miniNote: {
    en: 'Up to €{limit} a month this is a mini-job: no tax and no health or care contributions. You need health insurance from somewhere else, for example student or family insurance.',
    fr: 'Jusqu’à {limit} € par mois, c’est un mini-job : ni impôt, ni cotisation maladie ou dépendance. Votre assurance maladie doit venir d’ailleurs, par exemple assurance étudiante ou familiale.',
    ar: 'حتى {limit} € شهرياً يُعدّ العمل Minijob: دون ضريبة ودون اشتراكات التأمين الصحي أو الرعاية. ويجب أن يكون لديك تأمين صحي من مصدر آخر، مثل تأمين الطلاب أو التأمين العائلي.',
  } as L3,
  midiNote: {
    en: 'Up to €2,000 a month you pay reduced contributions (midi-job), with full insurance.',
    fr: 'Jusqu’à 2 000 € par mois, vos cotisations sont réduites (midi-job), avec une couverture complète.',
    ar: 'حتى 2000 € شهرياً تدفع اشتراكات مخفّضة (Midijob) مع تأمين كامل.',
  } as L3,
  net: { en: 'Net salary', fr: 'Salaire net', ar: 'الراتب الصافي' } as L3,
  month: { en: 'per month', fr: 'par mois', ar: 'شهرياً' } as L3,
  year: { en: 'per year', fr: 'par an', ar: 'سنوياً' } as L3,
  breakdown: { en: 'Where your money goes (monthly)', fr: 'Où va votre argent (mensuel)', ar: 'أين تذهب أموالك (شهرياً)' } as L3,
  lTax: { en: 'Income tax (Lohnsteuer)', fr: 'Impôt sur le revenu (Lohnsteuer)', ar: 'ضريبة الدخل (Lohnsteuer)' } as L3,
  lSoli: { en: 'Solidarity surcharge (Soli)', fr: 'Contribution de solidarité (Soli)', ar: 'ضريبة التضامن (Soli)' } as L3,
  lChurch: { en: 'Church tax', fr: 'Impôt d’église', ar: 'ضريبة الكنيسة' } as L3,
  lPension: { en: 'Pension (Rentenversicherung)', fr: 'Retraite (Rentenversicherung)', ar: 'التقاعد (Rentenversicherung)' } as L3,
  lHealth: { en: 'Health insurance (GKV)', fr: 'Assurance maladie (GKV)', ar: 'التأمين الصحي (GKV)' } as L3,
  lCare: { en: 'Long-term care (Pflege)', fr: 'Dépendance (Pflege)', ar: 'تأمين الرعاية (Pflege)' } as L3,
  lUnemp: { en: 'Unemployment (AV)', fr: 'Chômage (AV)', ar: 'البطالة (AV)' } as L3,
  effective: { en: 'Total deductions', fr: 'Prélèvements totaux', ar: 'إجمالي الاقتطاعات' } as L3,
  disclaimer: {
    en: 'Contributions use the 2027 rates and limits. The wage tax uses the official 2026 plan, which employers may keep using until the 2027 plan is published; your tax may then go down slightly. Your insurer’s own extra rate can change the result by a few euros. An estimate, not tax advice.',
    fr: 'Cotisations : taux et plafonds 2027. Impôt : barème officiel 2026, que les employeurs peuvent garder jusqu’à la publication de celui de 2027 ; votre impôt pourrait alors baisser légèrement. Le taux propre à votre caisse peut changer le résultat de quelques euros. Estimation, pas un conseil fiscal.',
    ar: 'الاشتراكات وفق نسب وسقوف 2027. أما ضريبة الأجر فوفق الجدول الرسمي لسنة 2026، الذي يحق لأصحاب العمل الاستمرار في استخدامه حتى صدور جدول 2027، وقد تنخفض ضريبتك قليلاً بعد ذلك. وقد تغيّر النسبة الخاصة بصندوقك الصحي النتيجة ببضعة يوروهات. هذا تقدير وليس استشارة ضريبية.',
  } as L3,
  ctaCompare: { en: 'Compare cities’ living costs →', fr: 'Comparez le coût de la vie des villes →', ar: 'قارن تكلفة المعيشة بين المدن ←' } as L3,
  ctaRefund: { en: 'Started mid-year? Estimate your tax refund →', fr: 'Arrivé·e en cours d’année ? Estimez votre remboursement →', ar: 'بدأت في منتصف السنة؟ احسب استرجاع الضريبة ←' } as L3,
}

const CLASSES: { v: TaxClass; label: L3 }[] = [
  { v: 1, label: S.cls1 }, { v: 2, label: S.cls2 }, { v: 3, label: S.cls3 }, { v: 4, label: S.cls4 }, { v: 5, label: S.cls5 }, { v: 6, label: S.cls6 },
]

export default function BruttoNetto({ locale }: { locale: AppLocale }) {
  const t = <T,>(v: L3<T>) => pick3(locale, v)
  const dir = dirFor(locale)
  const fmt = useMemo(() => new Intl.NumberFormat(toolIntl(locale), { maximumFractionDigits: 0 }), [locale])

  const [grossMonth, setGrossMonth] = useState(3200)
  // Salary articles open this page with their amount: …#gross=4587
  useEffect(() => {
    const n = Number(/^#gross=(\d{3,5})$/.exec(window.location.hash)?.[1])
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is only known in the browser
    if (n) setGrossMonth(n)
  }, [])
  const [period, setPeriod] = useState<'month' | 'year'>('month')
  const [cls, setCls] = useState<TaxClass>(1)
  const [church, setChurch] = useState(false)
  const [children, setChildren] = useState(0)
  const [under23, setUnder23] = useState(false)
  const [place, setPlace] = useState<'other' | 'south' | 'saxony'>('other')
  const [miniPension, setMiniPension] = useState(true)

  const churchRate = place === 'south' ? 0.08 : 0.09
  const r = useMemo(() => payroll2027({
    gross: grossMonth, cls, children, under23, miniPension,
    saxony: place === 'saxony', church: church ? churchRate : 0,
  }), [grossMonth, cls, children, under23, miniPension, place, church, churchRate])

  const rows = [
    { label: S.lTax, v: r.tax, color: 'bg-red-400' },
    ...(r.soli > 0 ? [{ label: S.lSoli, v: r.soli, color: 'bg-red-300' }] : []),
    ...(church ? [{ label: S.lChurch, v: r.church, color: 'bg-red-300' }] : []),
    { label: S.lPension, v: r.pension, color: 'bg-blue-400' },
    { label: S.lHealth, v: r.health, color: 'bg-teal-400' },
    { label: S.lCare, v: r.care, color: 'bg-teal-300' },
    { label: S.lUnemp, v: r.unemployment, color: 'bg-blue-300' },
  ]

  return (
    <div className="min-h-screen bg-[var(--bg)]" dir={dir}>
      <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Gross input */}
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wide mt-8 mb-3">{t(S.gross)}</h2>
        <div className="flex gap-2">
          <input
            type="number" min={0} step={50}
            value={period === 'month' ? grossMonth : grossMonth * 12}
            onChange={(e) => { const v = Math.max(0, Number(e.target.value) || 0); setGrossMonth(period === 'month' ? v : v / 12) }}
            className="flex-1 min-w-0 border-2 border-gray-200 rounded-xl px-4 py-3 text-lg font-bold text-gray-900 focus:outline-none focus:border-green-500"
            dir="ltr"
          />
          <div className="flex rounded-xl border-2 border-gray-200 overflow-hidden shrink-0">
            {(['month', 'year'] as const).map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-3 text-xs font-semibold ${period === p ? 'bg-green-600 text-white' : 'bg-white text-gray-500'}`}>
                {p === 'month' ? t(S.perMonth) : t(S.perYear)}
              </button>
            ))}
          </div>
        </div>

        {/* Tax class */}
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wide mt-8 mb-3">{t(S.taxClass)}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {CLASSES.map(({ v, label }) => (
            <button key={v} onClick={() => setCls(v)}
              className={`rounded-xl border-2 px-4 py-2.5 text-sm text-start transition-colors ${cls === v ? 'border-green-500 bg-green-50 text-green-800 font-semibold' : 'border-gray-200 bg-white text-gray-700 hover:border-green-300'}`}>
              {t(label)}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mt-4">
          <label className="block">
            <span className="text-xs font-semibold text-gray-500">{t(S.place)}</span>
            <select value={place} onChange={(e) => setPlace(e.target.value as typeof place)} className="w-full mt-1 border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white text-gray-800">
              <option value="other">{t(S.placeOther)}</option>
              <option value="south">{t(S.placeSouth)}</option>
              <option value="saxony">{t(S.placeSaxony)}</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-gray-500">{t(S.children)}</span>
            <select value={children} onChange={(e) => setChildren(Number(e.target.value))} className="w-full mt-1 border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white text-gray-800">
              {[0, 1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n === 5 ? '5+' : n}</option>)}
            </select>
          </label>
        </div>
        <div className="flex flex-col gap-2 mt-3">
          {children === 0 && (
            <label className={`flex items-center gap-3 rounded-xl border-2 px-4 py-2.5 cursor-pointer text-sm ${under23 ? 'border-green-400' : 'border-gray-200'} bg-white`}>
              <input type="checkbox" checked={under23} onChange={(e) => setUnder23(e.target.checked)} className="accent-green-600" />
              <span className="text-gray-800">{t(S.under23)}</span>
            </label>
          )}
          <label className={`flex items-center gap-3 rounded-xl border-2 px-4 py-2.5 cursor-pointer text-sm ${church ? 'border-green-400' : 'border-gray-200'} bg-white`}>
            <input type="checkbox" checked={church} onChange={(e) => setChurch(e.target.checked)} className="accent-green-600" />
            <span className="text-gray-800">{t(S.church)} (<span dir="ltr">{churchRate * 100} %</span>)</span>
          </label>
          {r.kind === 'mini' && (
            <label className={`flex items-center gap-3 rounded-xl border-2 px-4 py-2.5 cursor-pointer text-sm ${miniPension ? 'border-green-400' : 'border-gray-200'} bg-white`}>
              <input type="checkbox" checked={miniPension} onChange={(e) => setMiniPension(e.target.checked)} className="accent-green-600" />
              <span className="text-gray-800">{t(S.miniPension)}</span>
            </label>
          )}
        </div>
        {r.kind !== 'normal' && r.gross > 0 && (
          <p className="text-sm text-gray-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3 mt-3 leading-relaxed">{r.kind === 'mini' ? fill(t(S.miniNote), { limit: RATES[2027].miniJob }) : t(S.midiNote)}</p>
        )}

        {/* Result */}
        <div className="mt-8 rounded-2xl border-2 border-green-300 bg-white p-6 text-center">
          <p className="text-sm text-gray-500">{t(S.net)}</p>
          <p className="text-4xl font-black text-green-700 mt-1" dir="ltr">{fmt.format(Math.round(r.net))} €</p>
          <p className="text-xs text-gray-400">{t(S.month)} · <span dir="ltr">{fmt.format(Math.round(r.net * 12))} €</span> {t(S.year)}</p>
          {/* gross→net bar */}
          <div className="w-full bg-red-100 rounded-full h-3 mt-4 overflow-hidden" dir="ltr">
            <div className="bg-green-500 h-3" style={{ width: `${r.gross > 0 ? (r.net / r.gross) * 100 : 0}%` }} />
          </div>
          <p className="text-xs text-gray-400 mt-1">{t(S.effective)}: {fmt.format(Math.round(r.deductions))} € ({r.gross > 0 ? Math.round((r.deductions / r.gross) * 100) : 0} %)</p>
        </div>

        {/* Breakdown */}
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wide mt-8 mb-3">{t(S.breakdown)}</h2>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 flex flex-col gap-3">
          {rows.map((row, i) => (
            <div key={i}>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-600">{t(row.label)}</span>
                <span className="font-semibold text-gray-800" dir="ltr">−{fmt.format(Math.round(row.v))} €</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2" dir="ltr">
                <div className={`${row.color} h-2 rounded-full`} style={{ width: `${r.gross > 0 ? Math.min(100, (row.v / r.gross) * 100 * 3) : 0}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2 flex-wrap mt-6">
          <Link href="/tools/living-cost-calculator" className="rounded-lg border border-green-600 text-green-700 hover:bg-green-50 text-xs font-semibold px-4 py-2 bg-white">{t(S.ctaCompare)}</Link>
          <Link href="/tools/tax-refund-calculator" className="rounded-lg border border-green-600 text-green-700 hover:bg-green-50 text-xs font-semibold px-4 py-2 bg-white">{t(S.ctaRefund)}</Link>
        </div>
        <p className="text-xs text-gray-400 mt-6">{t(S.disclaimer)}</p>
      </div>
    </div>
  )
}

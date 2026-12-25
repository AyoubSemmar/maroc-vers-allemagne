'use client'

import { useMemo, useState } from 'react'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { OVER_45_2027, checkBlueCard, type Job } from '@/lib/residenceRules'
import { payroll2027 } from '@/lib/germanPayroll'
import ToolHero from '@/components/tools/ToolHero'
import { Check, Choice, TextField } from '@/components/tools/fields'

const S = {
  eyebrow: { en: 'Work visa 2027', fr: 'Visa de travail 2027', ar: 'تأشيرة العمل 2027' } as L3,
  title: { en: 'Blue Card salary check', fr: 'Salaire et Carte bleue : le test', ar: 'هل يكفي راتبك للبطاقة الزرقاء؟' } as L3,
  sub: {
    en: 'Is your job offer high enough for the EU Blue Card in Germany? Answer five questions and see your limit, the gap and your net salary.',
    fr: 'Votre offre d’emploi suffit-elle pour la Carte bleue européenne en Allemagne ? Cinq questions, et vous voyez votre seuil, l’écart et votre salaire net.',
    ar: 'هل عرض العمل كافٍ للحصول على البطاقة الزرقاء الأوروبية في ألمانيا؟ أجب عن خمسة أسئلة لترى الحد المطلوب والفارق وراتبك الصافي.',
  } as L3,
  salary: { en: 'Gross salary in the offer (€)', fr: 'Salaire brut de l’offre (€)', ar: 'الراتب الإجمالي في العرض (€)' } as L3,
  period: { en: 'This amount is', fr: 'Ce montant est', ar: 'هذا المبلغ' } as L3,
  perYear: { en: 'per year', fr: 'par an', ar: 'في السنة' } as L3,
  perMonth12: { en: 'per month, paid 12 times', fr: 'par mois, versé 12 fois', ar: 'في الشهر، يُدفع 12 مرة' } as L3,
  perMonth13: { en: 'per month, paid 13 times (guaranteed in the contract)', fr: 'par mois, versé 13 fois (garanti par le contrat)', ar: 'في الشهر، يُدفع 13 مرة (مضمون في العقد)' } as L3,
  degree: { en: 'Your qualification', fr: 'Votre qualification', ar: 'مؤهلك' } as L3,
  degreeYes: { en: 'University degree, recognised or comparable in Germany', fr: 'Diplôme universitaire, reconnu ou comparable en Allemagne', ar: 'شهادة جامعية معترف بها أو معادَلة في ألمانيا' } as L3,
  degreeNo: { en: 'No university degree', fr: 'Pas de diplôme universitaire', ar: 'لا توجد شهادة جامعية' } as L3,
  job: { en: 'The job', fr: 'Le poste', ar: 'الوظيفة' } as L3,
  jobShortage: { en: 'Shortage profession', fr: 'Métier en tension', ar: 'مهنة تعاني نقصاً' } as L3,
  jobShortageSub: {
    en: 'Engineering, science, maths, architecture; doctors, dentists, pharmacists, vets; academic nurses and midwives; teachers; managers in production, construction, logistics, childcare and health care',
    fr: 'Ingénierie, sciences, mathématiques, architecture ; médecins, dentistes, pharmaciens, vétérinaires ; infirmiers et sages-femmes diplômés du supérieur ; enseignants ; cadres de la production, de la construction, de la logistique, de la petite enfance et de la santé',
    ar: 'الهندسة والعلوم والرياضيات والعمارة؛ الأطباء وأطباء الأسنان والصيادلة والأطباء البيطريون؛ التمريض والقبالة بشهادة جامعية؛ المعلمون؛ مديرو الإنتاج والبناء والخدمات اللوجستية ورعاية الأطفال والصحة',
  } as L3,
  jobIt: { en: 'IT', fr: 'Informatique', ar: 'تقنية المعلومات' } as L3,
  jobOther: { en: 'Another profession', fr: 'Un autre métier', ar: 'مهنة أخرى' } as L3,
  recent: { en: 'I completed my degree less than three years ago', fr: 'J’ai obtenu mon diplôme il y a moins de trois ans', ar: 'حصلت على شهادتي قبل أقل من ثلاث سنوات' } as L3,
  itExp: { en: 'At least 3 years of IT work at degree level in the last 7 years', fr: 'Au moins 3 ans de travail en informatique de niveau universitaire sur les 7 dernières années', ar: 'خبرة 3 سنوات على الأقل في تقنية المعلومات بمستوى جامعي خلال آخر 7 سنوات' } as L3,
  six: { en: 'The contract runs for at least 6 months', fr: 'Le contrat dure au moins 6 mois', ar: 'مدة العقد 6 أشهر على الأقل' } as L3,
  yes: { en: 'Yes, the salary is high enough', fr: 'Oui, le salaire suffit', ar: 'نعم، الراتب كافٍ' } as L3,
  no: { en: 'Not enough yet', fr: 'Pas encore suffisant', ar: 'غير كافٍ بعد' } as L3,
  short: { en: 'The contract is too short', fr: 'Le contrat est trop court', ar: 'مدة العقد قصيرة جداً' } as L3,
  shortText: { en: 'The Blue Card needs a job offer for at least 6 months.', fr: 'La Carte bleue exige une offre d’emploi d’au moins 6 mois.', ar: 'تشترط البطاقة الزرقاء عرض عمل لمدة 6 أشهر على الأقل.' } as L3,
  none: { en: 'No Blue Card without a degree in this case', fr: 'Pas de Carte bleue sans diplôme dans ce cas', ar: 'لا بطاقة زرقاء بدون شهادة جامعية في هذه الحالة' } as L3,
  noneText: {
    en: 'Without a degree the Blue Card is only possible in IT, with at least 3 years of experience at degree level. With a recognised vocational qualification you can get a work permit for skilled workers instead.',
    fr: 'Sans diplôme universitaire, la Carte bleue n’est possible qu’en informatique, avec au moins 3 ans d’expérience de niveau universitaire. Avec une formation professionnelle reconnue, vous pouvez obtenir à la place un titre de séjour pour travailleurs qualifiés.',
    ar: 'بدون شهادة جامعية لا تُمنح البطاقة الزرقاء إلا في تقنية المعلومات وبخبرة 3 سنوات على الأقل بمستوى جامعي. أما مع مؤهل مهني معترف به فيمكنك الحصول على تصريح عمل للعمال المهرة.',
  } as L3,
  limit: { en: 'Your minimum in 2027', fr: 'Votre minimum en 2027', ar: 'الحد الأدنى لك في 2027' } as L3,
  yourSalary: { en: 'Your offer per year', fr: 'Votre offre par an', ar: 'عرضك في السنة' } as L3,
  missing: { en: 'Missing', fr: 'Il manque', ar: 'المبلغ الناقص' } as L3,
  year: { en: '{amount} € per year', fr: '{amount} € par an', ar: '{amount} € في السنة' } as L3,
  month: { en: '{amount} € per month', fr: '{amount} € par mois', ar: '{amount} € في الشهر' } as L3,
  net: { en: 'Your net salary, single, no children', fr: 'Votre salaire net, célibataire sans enfant', ar: 'راتبك الصافي (أعزب بلا أطفال)' } as L3,
  approval: {
    en: 'You use the lower limit, so the Federal Employment Agency must approve the job. The embassy or the immigration office asks for this; you do not apply yourself.',
    fr: 'Vous passez par le seuil réduit : l’Agence fédérale pour l’emploi doit donc approuver le poste. L’ambassade ou le service des étrangers le demande, vous n’avez pas à le faire vous-même.',
    ar: 'أنت تستفيد من الحد المخفَّض، لذلك يجب أن توافق وكالة العمل الاتحادية على الوظيفة. تطلب السفارة أو مكتب الأجانب هذه الموافقة، ولا تقدّم الطلب بنفسك.',
  } as L3,
  noApproval: { en: 'The Federal Employment Agency does not need to approve the job.', fr: 'L’accord de l’Agence fédérale pour l’emploi n’est pas nécessaire.', ar: 'لا حاجة إلى موافقة وكالة العمل الاتحادية.' } as L3,
  after: {
    en: 'With the Blue Card you can get permanent residence after 21 months with German B1, or after 27 months with A1.',
    fr: 'Avec la Carte bleue, la carte de séjour permanente est possible après 21 mois avec l’allemand B1, ou après 27 mois avec A1.',
    ar: 'مع البطاقة الزرقاء يمكنك الحصول على الإقامة الدائمة بعد 21 شهراً بمستوى B1 في الألمانية، أو بعد 27 شهراً بمستوى A1.',
  } as L3,
  other: {
    en: 'Another way: with a recognised degree or vocational qualification you can also get the normal work permit for skilled workers. It has no fixed minimum salary, but the pay must be usual for the job. If you are 45 or older and come for the first time, you need about {amount} € per year or proof of a pension.',
    fr: 'Autre voie : avec un diplôme ou une formation professionnelle reconnus, vous pouvez aussi obtenir le titre de séjour normal pour travailleurs qualifiés. Il n’a pas de salaire minimum fixe, mais la rémunération doit être habituelle pour le poste. Si vous avez 45 ans ou plus et venez pour la première fois, il faut environ {amount} € par an ou une preuve de retraite.',
    ar: 'طريق آخر: بشهادة أو مؤهل مهني معترف به يمكنك أيضاً الحصول على تصريح العمل العادي للعمال المهرة. ليس له حد أدنى ثابت للراتب، لكن يجب أن يكون الأجر معتاداً لهذه الوظيفة. إذا كان عمرك 45 سنة أو أكثر وتأتي لأول مرة، فتحتاج إلى نحو {amount} € في السنة أو إثبات معاش تقاعدي.',
  } as L3,
  ctaNet: { en: 'Net salary in detail →', fr: 'Salaire net en détail →', ar: 'تفاصيل الراتب الصافي ←' } as L3,
  ctaDates: { en: 'When can I get permanent residence? →', fr: 'Quand aurai-je le séjour permanent ? →', ar: 'متى أحصل على الإقامة الدائمة؟ ←' } as L3,
  ctaRecognition: { en: 'Is my degree recognised? →', fr: 'Mon diplôme est-il reconnu ? →', ar: 'هل شهادتي معترف بها؟ ←' } as L3,
  disclaimer: {
    en: 'Limits for 2027 from § 18g of the Residence Act: 50% and 45.3% of the pension contribution ceiling of 106,200 €. A bonus counts only if the contract guarantees it. This is not legal advice.',
    fr: 'Seuils 2027 selon le § 18g de la loi sur le séjour : 50 % et 45,3 % du plafond de cotisation retraite de 106 200 €. Une prime ne compte que si le contrat la garantit. Ceci n’est pas un conseil juridique.',
    ar: 'حدود 2027 وفق المادة 18g من قانون الإقامة: 50% و45.3% من سقف اشتراكات التقاعد البالغ 106,200 €. لا تُحتسب المكافأة إلا إذا ضمنها العقد. هذه المعلومات ليست استشارة قانونية.',
  } as L3,
}

export default function BlueCardCheck({ locale }: { locale: AppLocale }) {
  const t = <T,>(v: L3<T>) => pick3(locale, v)
  const money = useMemo(() => new Intl.NumberFormat(toolIntl(locale), { maximumFractionDigits: 0 }), [locale])
  const [amount, setAmount] = useState('4100')
  const [period, setPeriod] = useState<'1' | '12' | '13'>('12')
  const [degree, setDegree] = useState<'yes' | 'no'>('yes')
  const [job, setJob] = useState<Job>('shortage')
  const [recent, setRecent] = useState(false)
  const [itExperience, setItExperience] = useState(false)
  const [sixMonths, setSixMonths] = useState(true)

  const grossYear = (Number(amount) || 0) * Number(period)
  const r = checkBlueCard({ grossYear, job, degree: degree === 'yes', recent, itExperience, sixMonths })
  const net = payroll2027({ gross: grossYear / 12, cls: 1, children: 0, under23: false, miniPension: true, saxony: false, church: 0 }).net
  // Limits are rounded up, so nobody stops a few cents short.
  const up = (n: number) => money.format(Math.ceil(n))
  const tone = r.ok ? 'border-green-300 bg-green-50' : 'border-amber-300 bg-amber-50'
  const heading = r.threshold === null ? S.none : r.missingYear > 0 ? S.no : sixMonths ? S.yes : S.short

  return (
    <div className="min-h-screen bg-[var(--bg)]" dir={dirFor(locale)}>
      <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <TextField type="number" dir="ltr" label={t(S.salary)} value={amount} onChange={setAmount} />
        <Choice label={t(S.period)} value={period} onChange={setPeriod} options={[
          { value: '12', label: t(S.perMonth12) }, { value: '13', label: t(S.perMonth13) }, { value: '1', label: t(S.perYear) },
        ]} />
        <Choice label={t(S.degree)} value={degree} onChange={setDegree} options={[{ value: 'yes', label: t(S.degreeYes) }, { value: 'no', label: t(S.degreeNo) }]} />
        <Choice label={t(S.job)} value={job} onChange={setJob} options={[
          { value: 'shortage', label: t(S.jobShortage), sub: t(S.jobShortageSub) }, { value: 'it', label: t(S.jobIt) }, { value: 'other', label: t(S.jobOther) },
        ]} />
        {degree === 'yes' && job === 'other' && <Check label={t(S.recent)} checked={recent} onChange={setRecent} />}
        {degree === 'no' && job === 'it' && <Check label={t(S.itExp)} checked={itExperience} onChange={setItExperience} />}
        <Check label={t(S.six)} checked={sixMonths} onChange={setSixMonths} />

        <div className={`mt-8 rounded-2xl border-2 p-6 ${tone}`} aria-live="polite">
          <p className={`text-xl font-black ${r.ok ? 'text-green-800' : 'text-amber-800'}`}>{r.ok ? '✓' : '✕'} {t(heading)}</p>
          {r.threshold === null && <p className="text-sm text-amber-900 mt-2 leading-relaxed">{t(S.noneText)}</p>}
          {r.threshold !== null && !sixMonths && <p className="text-sm text-amber-900 mt-2 leading-relaxed">{t(S.shortText)}</p>}
          <dl className="mt-4 grid gap-2 text-sm text-gray-700">
            {[
              ...(r.threshold === null ? [] : [[S.limit, `${fill(t(S.year), { amount: up(r.threshold) })} (${fill(t(S.month), { amount: up(r.threshold / 12) })})`] as const]),
              [S.yourSalary, fill(t(S.year), { amount: money.format(Math.round(grossYear)) })] as const,
              ...(r.missingYear > 0 ? [[S.missing, `${fill(t(S.year), { amount: up(r.missingYear) })} (${fill(t(S.month), { amount: up(r.missingYear / 12) })})`] as const] : []),
              ...(grossYear > 0 ? [[S.net, fill(t(S.month), { amount: money.format(Math.round(net)) })] as const] : []),
            ].map(([label, value], i) => (
              <div key={i} className="flex flex-wrap justify-between gap-x-4 border-t border-gray-200/70 pt-2">
                <dt>{t(label)}</dt><dd className="font-bold text-gray-900">{value}</dd>
              </div>
            ))}
          </dl>
          {r.ok && <p className="text-sm text-green-800 mt-4 leading-relaxed">{t(r.approval ? S.approval : S.noApproval)} {t(S.after)}</p>}
          <div className="flex gap-2 flex-wrap mt-5">
            <Link href={r.ok ? '/tools/residence-date-calculator' : '/tools/anerkennung-wizard'} className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2">{t(r.ok ? S.ctaDates : S.ctaRecognition)}</Link>
            <Link href="/tools/brutto-netto-rechner" className="rounded-lg border border-green-600 text-green-700 hover:bg-green-50 text-xs font-semibold px-4 py-2 bg-white">{t(S.ctaNet)}</Link>
          </div>
        </div>
        {!r.ok && <p className="text-sm text-gray-600 mt-4 leading-relaxed">{fill(t(S.other), { amount: money.format(OVER_45_2027) })}</p>}
        <p className="text-xs text-gray-400 mt-6 leading-relaxed">{t(S.disclaimer)}</p>
      </div>
    </div>
  )
}

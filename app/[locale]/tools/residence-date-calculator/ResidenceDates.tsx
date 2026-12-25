'use client'

import { useMemo, useState } from 'react'
import { Link } from '@/i18n/navigation'
import { dirFor, type AppLocale } from '@/i18n/routing'
import { fill, pick3, toolIntl, type L3 } from '@/lib/toolStrings'
import { residenceDates, type Permit } from '@/lib/residenceRules'
import ToolHero from '@/components/tools/ToolHero'
import { Check, Choice, TextField } from '@/components/tools/fields'

const S = {
  eyebrow: { en: 'Staying in Germany', fr: 'Rester en Allemagne', ar: 'البقاء في ألمانيا' } as L3,
  title: { en: 'When can I get permanent residence and citizenship?', fr: 'Quand aurai-je le séjour permanent et la nationalité ?', ar: 'متى أحصل على الإقامة الدائمة والجنسية؟' } as L3,
  sub: {
    en: 'Enter two dates and your permit. You see the earliest day for permanent residence and for the German passport, and what you need by then.',
    fr: 'Indiquez deux dates et votre titre de séjour. Vous voyez le premier jour possible pour le séjour permanent et pour le passeport allemand, et ce qu’il vous faut d’ici là.',
    ar: 'أدخل تاريخين ونوع إقامتك لترى أقرب يوم للإقامة الدائمة وللجواز الألماني، وما تحتاجه حتى ذلك الحين.',
  } as L3,
  permit: { en: 'Your residence permit today', fr: 'Votre titre de séjour actuel', ar: 'نوع إقامتك الحالية' } as L3,
  blue: { en: 'EU Blue Card', fr: 'Carte bleue européenne', ar: 'البطاقة الزرقاء الأوروبية' } as L3,
  skilled: { en: 'Work permit for skilled workers', fr: 'Titre de séjour pour travailleurs qualifiés', ar: 'تصريح إقامة للعمال المهرة' } as L3,
  skilledSub: { en: 'With a recognised vocational qualification or degree (§§ 18a, 18b, 18d)', fr: 'Avec une formation professionnelle ou un diplôme reconnus (§§ 18a, 18b, 18d)', ar: 'بمؤهل مهني أو شهادة جامعية معترف بها (المواد 18a و18b و18d)' } as L3,
  spouse: { en: 'Married to a German citizen', fr: 'Marié·e à une personne de nationalité allemande', ar: 'متزوج من شخص يحمل الجنسية الألمانية' } as L3,
  other: { en: 'Another permit, for example family or other work', fr: 'Un autre titre, par exemple famille ou autre travail', ar: 'إقامة أخرى، مثلاً لمّ الشمل أو عمل آخر' } as L3,
  study: { en: 'Studies, Ausbildung, Chancenkarte or job search', fr: 'Études, Ausbildung, Chancenkarte ou recherche d’emploi', ar: 'دراسة أو Ausbildung أو بطاقة الفرص أو البحث عن عمل' } as L3,
  protection: { en: 'Temporary protection (§ 24, people from Ukraine)', fr: 'Protection temporaire (§ 24, personnes venues d’Ukraine)', ar: 'الحماية المؤقتة (المادة 24، القادمون من أوكرانيا)' } as L3,
  switchProtection: {
    en: 'On the day of the decision you need a different permit, for example a work permit. Ask your office whether it counts all the years with § 24.',
    fr: 'Au moment de la décision, il vous faut un autre titre, par exemple un titre de travail. Demandez à votre administration si elle compte toutes les années passées avec le § 24.',
    ar: 'تحتاج عند اتخاذ القرار إلى إقامة أخرى، مثل إقامة عمل. اسأل المكتب المختص هل تُحتسب كل السنوات بموجب المادة 24.',
  } as L3,
  arrival: { en: 'Living legally in Germany since', fr: 'Séjour légal en Allemagne depuis', ar: 'أقيم قانونياً في ألمانيا منذ' } as L3,
  arrivalHint: { en: 'Usually the day you arrived with your visa. Time as a student or trainee counts for citizenship.', fr: 'En général le jour de votre arrivée avec le visa. Le temps d’études ou d’Ausbildung compte pour la nationalité.', ar: 'عادةً يوم وصولك بالتأشيرة. تُحتسب مدة الدراسة أو التدريب المهني للحصول على الجنسية.' } as L3,
  start: { en: 'Working with this permit since', fr: 'Vous travaillez avec ce titre depuis', ar: 'أعمل بهذه الإقامة منذ' } as L3,
  startOther: { en: 'I have had this kind of permit since', fr: 'J’ai ce type de titre depuis', ar: 'أحمل هذا النوع من الإقامة منذ' } as L3,
  marriage: { en: 'Date of marriage', fr: 'Date du mariage', ar: 'تاريخ الزواج' } as L3,
  training: { en: 'I completed an Ausbildung or a degree in Germany', fr: 'J’ai terminé une Ausbildung ou des études en Allemagne', ar: 'أنهيت Ausbildung أو دراسة جامعية في ألمانيا' } as L3,
  settle: { en: 'Permanent residence', fr: 'Séjour permanent', ar: 'الإقامة الدائمة' } as L3,
  citizen: { en: 'German citizenship', fr: 'Nationalité allemande', ar: 'الجنسية الألمانية' } as L3,
  from: { en: 'from {date}', fr: 'à partir du {date}', ar: 'ابتداءً من {date}' } as L3,
  reached: { en: 'You have already reached this date', fr: 'Cette date est déjà atteinte', ar: 'لقد بلغت هذا التاريخ بالفعل' } as L3,
  withB1: { en: 'With German B1', fr: 'Avec l’allemand B1', ar: 'بمستوى B1 في الألمانية' } as L3,
  withA1: { en: 'With German A1', fr: 'Avec l’allemand A1', ar: 'بمستوى A1 في الألمانية' } as L3,
  noSettle: {
    en: 'Not directly with this permit. First change to a work permit, for example after your Ausbildung or degree. From then on it takes 2 years as a skilled worker with a German qualification.',
    fr: 'Pas directement avec ce titre. Il faut d’abord passer à un titre de travail, par exemple après votre Ausbildung ou vos études. Il faut ensuite 2 ans comme travailleur qualifié avec un diplôme allemand.',
    ar: 'غير ممكن مباشرة بهذه الإقامة. عليك أولاً الانتقال إلى إقامة عمل، مثلاً بعد التدريب المهني أو الدراسة. وبعد ذلك تحتاج إلى سنتين من العمل كعامل ماهر بمؤهل ألماني.',
  } as L3,
  switchFirst: {
    en: 'Your years count, but on the day of the decision you need a different permit, for example a work permit or permanent residence.',
    fr: 'Vos années comptent, mais au moment de la décision il vous faut un autre titre, par exemple un titre de travail ou le séjour permanent.',
    ar: 'تُحتسب سنواتك، لكنك تحتاج عند اتخاذ القرار إلى إقامة أخرى، مثل إقامة عمل أو الإقامة الدائمة.',
  } as L3,
  need: { en: 'What you need', fr: 'Ce qu’il vous faut', ar: 'ما تحتاجه' } as L3,
  pension: { en: 'Pension contributions for {months} months', fr: '{months} mois de cotisations retraite', ar: 'اشتراكات في التقاعد لمدة {months} شهراً' } as L3,
  settleNeeds: {
    en: ['Income that covers your living costs', 'Enough living space for your family', 'Basic knowledge of law and life in Germany (integration course or the test “Leben in Deutschland”)'],
    fr: ['Un revenu qui couvre vos dépenses', 'Un logement assez grand pour votre famille', 'Des connaissances de base sur le droit et la vie en Allemagne (cours d’intégration ou test « Leben in Deutschland »)'],
    ar: ['دخل يغطي تكاليف معيشتك', 'سكن كافٍ لعائلتك', 'معرفة أساسية بالقانون والحياة في ألمانيا (دورة الاندماج أو اختبار «Leben in Deutschland»)'],
  } as L3<string[]>,
  citizenNeeds: {
    en: ['German B1', 'The naturalisation test (33 questions, 17 correct answers)', 'You pay for your living without Bürgergeld or social assistance', 'No serious criminal record and a proven identity', 'You may keep your other passport if your country allows it'],
    fr: ['Allemand B1', 'Le test de naturalisation (33 questions, 17 bonnes réponses)', 'Vous vivez sans Bürgergeld ni aide sociale', 'Pas de condamnation grave et une identité prouvée', 'Vous pouvez garder votre autre passeport si votre pays l’accepte'],
    ar: ['مستوى B1 في الألمانية', 'اختبار التجنيس (33 سؤالاً، 17 إجابة صحيحة)', 'تغطي معيشتك دون Bürgergeld أو مساعدة اجتماعية', 'لا سوابق جنائية خطيرة وهوية مثبتة', 'يمكنك الاحتفاظ بجوازك الآخر إذا سمح بلدك بذلك'],
  } as L3<string[]>,
  tip: { en: 'Processing takes many months in most cities. Ask your office how early you may apply and book the B1 exam in time.', fr: 'Le traitement dure de nombreux mois dans la plupart des villes. Demandez à votre administration à partir de quand déposer le dossier et réservez l’examen B1 à temps.', ar: 'تستغرق المعاملة أشهراً كثيرة في معظم المدن. اسأل المكتب المختص عن أقرب وقت لتقديم الطلب واحجز امتحان B1 مبكراً.' } as L3,
  ctaB1: { en: 'Learn German to B1, free →', fr: 'Apprendre l’allemand jusqu’au B1, gratuitement →', ar: 'تعلّم الألمانية حتى B1 مجاناً ←' } as L3,
  ctaBlue: { en: 'Is my salary enough for a Blue Card? →', fr: 'Mon salaire suffit-il pour la Carte bleue ? →', ar: 'هل يكفي راتبي للبطاقة الزرقاء؟ ←' } as L3,
  invalid: { en: 'Please check the dates.', fr: 'Vérifiez les dates.', ar: 'يرجى التحقق من التواريخ.' } as L3,
  disclaimer: {
    en: 'Based on §§ 9, 18c and 28 of the Residence Act and §§ 9 and 10 of the Nationality Act, as of December 2026. Long stays abroad can move the dates. The office decides in each case; this is not legal advice.',
    fr: 'Selon les §§ 9, 18c et 28 de la loi sur le séjour et les §§ 9 et 10 de la loi sur la nationalité, état décembre 2026. De longs séjours à l’étranger peuvent décaler les dates. L’administration décide au cas par cas ; ceci n’est pas un conseil juridique.',
    ar: 'وفق المواد 9 و18c و28 من قانون الإقامة والمادتين 9 و10 من قانون الجنسية، حتى ديسمبر 2026. قد تؤخر الإقامات الطويلة خارج ألمانيا هذه التواريخ. القرار للمكتب المختص في كل حالة، وهذه المعلومات ليست استشارة قانونية.',
  } as L3,
}

const parse = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return y > 1950 && m && d ? new Date(y, m - 1, d) : null
}

export default function ResidenceDates({ locale }: { locale: AppLocale }) {
  const t = <T,>(v: L3<T>) => pick3(locale, v)
  const date = useMemo(() => new Intl.DateTimeFormat(toolIntl(locale), { day: 'numeric', month: 'long', year: 'numeric' }), [locale])
  const [permit, setPermit] = useState<Permit>('skilled')
  const [arrival, setArrival] = useState('2024-09-01')
  const [start, setStart] = useState('2025-03-01')
  const [marriage, setMarriage] = useState('2024-06-01')
  const [germanTraining, setGermanTraining] = useState(false)
  const [today] = useState(() => new Date())

  const a = parse(arrival), needsStart = permit !== 'study' && permit !== 'protection', b = needsStart ? parse(start) : a, m = parse(marriage)
  const valid = a && b && b >= a && (permit !== 'spouse' || m)
  const r = valid ? residenceDates({ permit, arrival: a, permitStart: b, germanTraining, marriage: m ?? undefined }) : null
  const when = (d: Date) => (d <= today ? t(S.reached) : fill(t(S.from), { date: date.format(d) }))

  const list = (items: string[]) => (
    <>
      <h3 className="text-sm font-bold text-gray-900 mt-4">{t(S.need)}</h3>
      <ul className="mt-2 grid gap-1.5 text-sm text-gray-600 list-disc ps-5">{items.map((x) => <li key={x}>{x}</li>)}</ul>
    </>
  )

  return (
    <div className="min-h-screen bg-[var(--bg)]" dir={dirFor(locale)}>
      <ToolHero eyebrow={t(S.eyebrow)} title={t(S.title)} subtitle={t(S.sub)} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Choice label={t(S.permit)} value={permit} onChange={setPermit} options={[
          { value: 'skilled', label: t(S.skilled), sub: t(S.skilledSub) }, { value: 'blue', label: t(S.blue) }, { value: 'spouse', label: t(S.spouse) },
          { value: 'other', label: t(S.other) }, { value: 'study', label: t(S.study) },
          { value: 'protection', label: t(S.protection) },
        ]} />
        <TextField type="date" label={t(S.arrival)} hint={t(S.arrivalHint)} value={arrival} onChange={setArrival} />
        {needsStart && <TextField type="date" label={t(permit === 'blue' || permit === 'skilled' ? S.start : S.startOther)} value={start} onChange={setStart} />}
        {permit === 'spouse' && <TextField type="date" label={t(S.marriage)} value={marriage} onChange={setMarriage} />}
        {permit === 'skilled' && <Check label={t(S.training)} checked={germanTraining} onChange={setGermanTraining} />}

        {!r ? <p className="mt-8 rounded-2xl border-2 border-amber-300 bg-amber-50 p-5 text-sm font-semibold text-amber-900">{t(S.invalid)}</p> : (
          <div className="mt-8 grid gap-4" aria-live="polite">
            <section className="rounded-2xl border-2 border-green-300 bg-white p-6">
              <h2 className="text-sm font-bold text-gray-500">{t(S.settle)}</h2>
              {r.settlement ? (
                <>
                  <p className="text-2xl font-black text-green-700 mt-1">{when(r.settlement)}</p>
                  <p className="text-sm text-gray-600 mt-1">{t(S.withB1)}</p>
                  {r.settlementA1 && <p className="text-sm text-gray-600 mt-2"><strong className="text-gray-900">{when(r.settlementA1)}</strong> · {t(S.withA1)}</p>}
                  {list([
                    ...(permit === 'spouse' ? [] : [fill(t(S.pension), { months: r.settlementMonths! })]),
                    ...t(S.settleNeeds),
                  ])}
                </>
              ) : <p className="text-sm text-gray-700 mt-2 leading-relaxed">{t(S.noSettle)}</p>}
            </section>
            <section className="rounded-2xl border-2 border-green-300 bg-white p-6">
              <h2 className="text-sm font-bold text-gray-500">{t(S.citizen)}</h2>
              <p className="text-2xl font-black text-green-700 mt-1">{when(r.citizenship)}</p>
              {r.switchFirst && <p className="text-sm text-amber-800 mt-2 leading-relaxed">{t(permit === 'protection' ? S.switchProtection : S.switchFirst)}</p>}
              {list(t(S.citizenNeeds))}
            </section>
          </div>
        )}
        <p className="text-sm text-gray-700 mt-4 leading-relaxed">💡 {t(S.tip)}</p>
        <div className="flex gap-2 flex-wrap mt-4">
          <Link href="/learn-german/b1" className="rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2">{t(S.ctaB1)}</Link>
          {permit === 'skilled' && <Link href="/tools/blue-card-salary-check" className="rounded-lg border border-green-600 text-green-700 hover:bg-green-50 text-xs font-semibold px-4 py-2 bg-white">{t(S.ctaBlue)}</Link>}
        </div>
        <p className="text-xs text-gray-400 mt-6 leading-relaxed">{t(S.disclaimer)}</p>
      </div>
    </div>
  )
}

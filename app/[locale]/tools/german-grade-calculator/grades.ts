import type { L3 } from '@/lib/toolStrings'

// Modified Bavarian Formula (modifizierte bayerische Formel) — the conversion
// German universities and uni-assist use:
//   x = 1 + 3 · (Nmax − Nd) / (Nmax − Nmin)
// Nmax = best grade of the foreign system, Nmin = minimum pass, Nd = yours.
// Result: 1.0 (best) … 4.0 (minimum pass); below pass = failed (5.0).

export type Preset = { key: string; flag: string; label: L3; max: number; pass: number; note?: L3 }

const M = (en: string, fr: string, ar: string): L3 => ({ en, fr, ar })

export const PRESETS: Preset[] = [
  { key: 'ma20', flag: '🇲🇦', label: M('Morocco / France / Tunisia / Algeria (0–20)', 'Maroc / France / Tunisie / Algérie (0–20)', 'المغرب / فرنسا / تونس / الجزائر (0–20)'), max: 20, pass: 10 },
  { key: 'iran20', flag: '🇮🇷', label: M('Iran (0–20)', 'Iran (0–20)', 'إيران (0–20)'), max: 20, pass: 10 },
  { key: 'pct40', flag: '🇮🇳', label: M('India / Pakistan — percentage (pass 40%)', 'Inde / Pakistan — pourcentage (seuil 40 %)', 'الهند / باكستان — نسبة مئوية (نجاح 40%)'), max: 100, pass: 40 },
  { key: 'cgpa10', flag: '🇮🇳', label: M('India — CGPA out of 10', 'Inde — CGPA sur 10', 'الهند — معدل من 10'), max: 10, pass: 4 },
  { key: 'gpa4', flag: '🇺🇸', label: M('USA / Canada — GPA 4.0', 'USA / Canada — GPA 4.0', 'أمريكا / كندا — GPA 4.0'), max: 4, pass: 2,
    note: M('Some universities count D (1.0) as the pass mark — edit the pass field if yours does.', 'Certaines universités prennent D (1,0) comme seuil — modifiez le champ si c’est votre cas.', 'بعض الجامعات تعتبر D (1.0) عتبة النجاح — عدّل الحقل إن كان ذلك ينطبق عليك.') },
  { key: 'uk70', flag: '🇬🇧', label: M('UK — percentage (First = 70)', 'Royaume-Uni — pourcentage (First = 70)', 'بريطانيا — نسبة مئوية (First = 70)'), max: 70, pass: 40,
    note: M('UK marks above 70 are rare, so 70 is used as the best grade — a First converts to 1.0.', 'Au-dessus de 70 les notes UK sont rares : 70 sert de note maximale — un First devient 1,0.', 'النقاط فوق 70 نادرة في بريطانيا، لذا تُعتمد 70 كأفضل علامة — درجة First تعادل 1.0.') },
  { key: 'id4', flag: '🇮🇩', label: M('Indonesia — IPK (0–4)', 'Indonésie — IPK (0–4)', 'إندونيسيا — IPK (0–4)'), max: 4, pass: 2,
    note: M('Check the pass mark in your university’s rules: 2.0 is usual for a bachelor’s degree. Edit the field if yours is different.', 'Vérifiez le seuil dans le règlement de votre université : 2,0 est courant en licence. Modifiez le champ si besoin.', 'تحقق من حد النجاح في لوائح جامعتك: 2.0 هو المعتاد للبكالوريوس. عدّل الحقل إن كان مختلفاً.') },
  { key: 'tr4', flag: '🇹🇷', label: M('Turkey — GPA 4.0', 'Turquie — GPA 4.0', 'تركيا — GPA 4.0'), max: 4, pass: 2 },
  { key: 'cn100', flag: '🇨🇳', label: M('China (100, pass 60)', 'Chine (100, seuil 60)', 'الصين (100، نجاح 60)'), max: 100, pass: 60 },
  { key: 'ru5', flag: '🇷🇺', label: M('Russia / Ukraine / CIS (5-point)', 'Russie / Ukraine / CEI (sur 5)', 'روسيا / أوكرانيا (من 5)'), max: 5, pass: 3 },
  { key: 'br10', flag: '🇧🇷', label: M('Brazil / Spain / LatAm (0–10)', 'Brésil / Espagne / AmLat (0–10)', 'البرازيل / إسبانيا / أمريكا اللاتينية (0–10)'), max: 10, pass: 5 },
  { key: 'eg100', flag: '🇪🇬', label: M('Egypt / MENA — percentage (pass 50)', 'Égypte / MENA — pourcentage (seuil 50)', 'مصر / الشرق الأوسط — نسبة مئوية (نجاح 50)'), max: 100, pass: 50 },
  { key: 'custom', flag: '⚙️', label: M('Custom system', 'Système personnalisé', 'نظام مخصص'), max: 100, pass: 50 },
]

export function germanGrade(max: number, pass: number, grade: number): number | null {
  if (!(max > pass)) return null
  if (grade > max || grade < 0) return null
  if (grade < pass) return 5
  return Math.min(4, Math.max(1, 1 + 3 * ((max - grade) / (max - pass))))
}

/** One decimal, cut and never rounded: the rule of the education ministers' conference. */
export function cutGrade(g: number): string {
  return (Math.floor(g * 10 + 1e-9) / 10).toFixed(1).replace('.', ',')
}


/** Grades for the tables on the page, best first. */
export const SAMPLES: Record<string, number[]> = {
  ma20: [20, 18, 16, 15, 14, 13, 12, 11, 10],
  pct40: [100, 90, 80, 75, 70, 65, 60, 50, 40],
  cgpa10: [10, 9.5, 9, 8.5, 8, 7.5, 7, 6, 5],
  gpa4: [4, 3.7, 3.5, 3.3, 3, 2.7, 2.5, 2.3, 2],
  tr4: [4, 3.7, 3.5, 3.3, 3, 2.7, 2.5, 2.3, 2],
  eg100: [100, 95, 90, 85, 80, 75, 70, 60, 50],
}

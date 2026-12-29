import type { AppLocale } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { addToolTexts, pick3 } from '@/lib/toolStrings'
import { toolTexts } from '@/lib/toolTexts'
import Icon from '@/components/ui/Icon'
import { EXAMS } from '@/app/[locale]/tools/german-practice-test/exams'

const BY_LEVEL: Record<string, string[]> = { A1: ['a1', 'a1-2', 'a1-3'], A2: ['a2', 'a2-2', 'dtz'], B1: ['b1', 'b1-2', 'dtz'], B2: ['b2'] }

/** Links to the full practice exams of a level. */
export default function PracticeExams({ level, locale }: { level: string; locale: AppLocale }) {
  const ids = BY_LEVEL[level]
  if (!ids) return null
  const book = toolTexts(locale, 'german-practice-test')
  if (book) addToolTexts(locale, book)
  return (
    <ul className="mt-8 grid gap-3">
      {ids.map((id) => (
        <li key={id}>
          <Link href={`/tools/german-practice-test/${id}`} className="flex items-center gap-3 rounded-2xl border-2 border-gray-200 bg-white p-4 font-semibold text-gray-900 hover:border-green-400">
            <Icon name="target" size={20} /> {pick3(locale, EXAMS[id].title)}
          </Link>
        </li>
      ))}
    </ul>
  )
}

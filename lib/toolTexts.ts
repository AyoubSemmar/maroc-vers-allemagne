// Server only: all translations of the tools. Client components get just their
// own block through components/tools/ToolTexts.tsx.
import ar from './tool-i18n/ar.json'
import de from './tool-i18n/de.json'
import es from './tool-i18n/es.json'
import fa from './tool-i18n/fa.json'
import fr from './tool-i18n/fr.json'
import hi from './tool-i18n/hi.json'
import id from './tool-i18n/id.json'
import pt from './tool-i18n/pt.json'
import ru from './tool-i18n/ru.json'
import sq from './tool-i18n/sq.json'
import tr from './tool-i18n/tr.json'
import uk from './tool-i18n/uk.json'
import ur from './tool-i18n/ur.json'
import zh from './tool-i18n/zh.json'
import { addToolTexts } from './toolStrings'
import type { AppLocale } from '@/i18n/routing'

type Book = Record<string, Record<string, string>>
const BOOKS: Partial<Record<AppLocale, Book>> = { fr, ar, tr, fa, ru, es, de, pt, uk, ur, sq, id, hi, zh }

for (const [locale, book] of Object.entries(BOOKS)) {
  for (const texts of Object.values(book)) addToolTexts(locale, texts)
}

/** Translations of one tool plus the shared ones, or null if the tool file has them itself. */
export function toolTexts(locale: string, tool: string): Record<string, string> | null {
  const book = BOOKS[locale as AppLocale]
  return book?.[tool] ? { ...book.shared, ...book[tool] } : null
}

/** Languages in which a tool is really translated, so Google may list it. */
export function toolLocales(tool: string): AppLocale[] {
  const more = Object.entries(BOOKS).filter(([, book]) => book[tool]).map(([l]) => l as AppLocale)
  // French and Arabic are complete either in the tool file or in their book.
  return [...new Set<AppLocale>(['en', 'fr', 'ar', ...more])]
}

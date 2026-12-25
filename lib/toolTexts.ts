// Server only: all translations of the tools. Client components get just their
// own block through components/tools/ToolTexts.tsx.
import es from './tool-i18n/es.json'
import fa from './tool-i18n/fa.json'
import ru from './tool-i18n/ru.json'
import tr from './tool-i18n/tr.json'
import { addToolTexts } from './toolStrings'
import type { AppLocale } from '@/i18n/routing'

type Book = Record<string, Record<string, string>>
const BOOKS: Partial<Record<AppLocale, Book>> = { tr, fa, ru, es }

for (const [locale, book] of Object.entries(BOOKS)) {
  for (const texts of Object.values(book)) addToolTexts(locale, texts)
}

/** Translations of one tool plus the shared ones, or null for en, fr and ar. */
export function toolTexts(locale: string, tool: string): Record<string, string> | null {
  const book = BOOKS[locale as AppLocale]
  return book?.[tool] ? { ...book.shared, ...book[tool] } : null
}

/** Languages in which a tool is really translated, so Google may list it. */
export function toolLocales(tool: string): AppLocale[] {
  const more = Object.entries(BOOKS).filter(([, book]) => book[tool]).map(([l]) => l as AppLocale)
  return ['en', 'fr', 'ar', ...more]
}

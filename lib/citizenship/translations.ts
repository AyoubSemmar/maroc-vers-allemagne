// Server only. The practice tool loads its one language in the browser instead.
import all from './questions.json'
import ar from './t-ar.json'
import en from './t-en.json'
import es from './t-es.json'
import fa from './t-fa.json'
import fr from './t-fr.json'
import ru from './t-ru.json'
import tr from './t-tr.json'
import type { Question, Translations } from './test'

const BOOKS: Record<string, Translations> = { ar, en, es, fa, fr, ru, tr }

export const QUESTIONS = all as unknown as Question[]

/** Language of the translations: languages without their own get English, German needs none. */
export const helpLocale = (locale: string) => (locale === 'de' ? null : locale in BOOKS ? locale : 'en')

export function questionTexts(locale: string): Translations {
  const help = helpLocale(locale)
  return help ? BOOKS[help] : {}
}

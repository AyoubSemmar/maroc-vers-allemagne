/**
 * Lightweight Supabase select for article list pages.
 *
 * Background: every list page (homepage, /articles, /ausbildung, /studium,
 * etc.) used to do `.select('..., translations')`, which pulls the entire
 * translations JSONB blob — title + summary + full content (long markdown)
 * + faqs, ×3 locales — for every article. That's roughly 5-10 KB per row
 * of payload that the page never displays.
 *
 * On a Supabase free tier (5 GB egress/month), this single oversight ate
 * the whole quota inside the first weeks of launch. The fix below pulls
 * only the JSON paths the list actually renders (title + summary per
 * locale) using PostgREST's `alias:column->key->>field` syntax, then
 * rebuilds the minimal translations shape the localizer expects.
 */
import type { TranslatableRow } from './i18n-content'

/**
 * Locales that carry EVERY article (Morocco-specific + global). The Arabic
 * source lives in the row's own columns; fr/en/de are always present. Other
 * locales only hold `global` articles (see memory article-locale-policy), so
 * a list query for them must filter to rows that actually have that locale.
 */
export const BASE_LOCALES = ['ar', 'fr', 'en', 'de'] as const

const BASE_JSON_LOCALES = ['fr', 'en', 'de'] as const

/** JSON title/summary projection for one locale. */
function localeFields(loc: string): string {
  return `${loc}_title:translations->${loc}->>title, ${loc}_summary:translations->${loc}->>summary`
}

/**
 * Build the lightweight list projection for a given locale: only that
 * locale's title and summary. Postgres unpacks the whole translations blob
 * once per extracted path, so asking for fr/en/de as well made the list
 * query run past the statement timeout in most languages (found 2026-12-25:
 * /articles was empty in 8 of 15). applyLocaleAvailability() already
 * guarantees that the locale exists, and Arabic lives in the row itself.
 */
export function articleListFields(locale?: string): string {
  const locs = new Set<string>(
    locale ? (locale === 'ar' ? [] : [locale]) : (BASE_JSON_LOCALES as readonly string[]),
  )
  return (
    'id, title, summary, category, date, image_url, featured, ' +
    [...locs].map(localeFields).join(', ')
  ).replace(/, $/, '')
}

/**
 * Run a list query, retry it, and throw when it keeps failing. List pages are
 * cached for a day, so rendering an ignored error as "0 articles" would store
 * an empty page. Throwing keeps the last good copy (and stops a bad deploy).
 */
export async function loadArticleRows(
  run: () => PromiseLike<{ data: unknown; error: { message: string } | null }>,
): Promise<any[]> {
  let message = ''
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 1500 * attempt))
    const { data, error } = await run()
    if (!error) return (data as any[] | null) ?? []
    message = error.message
  }
  throw new Error(`Article list query failed: ${message}`)
}

// NOTE: there is no `read_time` column on `articles` — selecting it made the
// query error and return zero rows (the homepage, /ausbildung and /studium
// silently showed no articles). Read time is computed from content where
// needed; cards fall back to "read more" when it's absent. Kept for callers.
export function articleListFieldsWithReadTime(locale?: string): string {
  return articleListFields(locale)
}

/** Back-compat constants (fr/en/de only) for callers that are locale-agnostic. */
export const ARTICLE_LIST_FIELDS = articleListFields()
export const ARTICLE_LIST_FIELDS_WITH_READ_TIME = ARTICLE_LIST_FIELDS

/**
 * Restrict a list query to articles available in `locale`, driven by each
 * article's `translations._meta.locales` array (set per the locale policy:
 * global → all 12, morocco → ar/fr/en/de, country-specific → that country's
 * languages + en + de). This is uniform across every locale, so a country
 * article never leaks into a listing for a language it wasn't written for.
 *
 * Requires every article to carry `_meta.locales` (backfilled). Usage:
 *   applyLocaleAvailability(supabase.from('articles').select(...), locale)
 */
export function applyLocaleAvailability<Q extends { filter: (col: string, op: string, val: unknown) => Q }>(
  query: Q,
  locale: string,
): Q {
  return query.filter('translations->_meta->locales', 'cs', JSON.stringify([locale]))
}

type FlatRow = {
  id: number
  title: string | null
  summary: string | null
  fr_title?: string | null
  fr_summary?: string | null
  en_title?: string | null
  en_summary?: string | null
  de_title?: string | null
  de_summary?: string | null
  [k: string]: any
}

/**
 * Rebuild the `translations` shape that `localizeRow()` expects from
 * the flat `xx_title` / `xx_summary` columns we selected. Only includes
 * locales that actually have a non-empty title to keep the payload tiny.
 * Pass `locale` so the current locale's flat columns are rehydrated too.
 */
export function rehydrateTranslations(row: FlatRow, locale?: string): TranslatableRow {
  const langs = new Set<string>(['fr', 'en', 'de'])
  if (locale && locale !== 'ar') langs.add(locale)

  const translations: Record<string, { title?: string; summary?: string }> = {}
  const rest: Record<string, any> = {}
  for (const [k, v] of Object.entries(row)) {
    const m = k.match(/^([a-z]{2})_(title|summary)$/)
    if (m) continue // drop flat locale columns
    rest[k] = v
  }
  for (const lang of langs) {
    const t = row[`${lang}_title`]
    const s = row[`${lang}_summary`]
    if (t || s) {
      translations[lang] = {
        ...(t ? { title: String(t) } : {}),
        ...(s ? { summary: String(s) } : {}),
      }
    }
  }
  return {
    ...rest,
    translations: Object.keys(translations).length ? translations : null,
  } as TranslatableRow
}

export function rehydrateTranslationsList<T extends FlatRow>(
  rows: T[] | null | undefined,
  locale?: string,
): TranslatableRow[] {
  if (!rows) return []
  return rows.map((r) => rehydrateTranslations(r, locale))
}

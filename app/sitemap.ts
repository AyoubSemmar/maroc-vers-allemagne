import { toolLocales } from '@/lib/toolTexts'
import type { MetadataRoute } from 'next'
import { routing } from '@/i18n/routing'
import { supabase } from '@/lib/supabase'
import { COUNTRIES, COUNTRY_ORDER, type CountryKey } from '@/lib/documentChecklistData'
import { levels } from '@/lib/german-data'
import { grammarTopics } from '@/lib/german-data/grammar-topics'
import { STATES } from '@/lib/citizenship/test'
import { PRAYER_CITIES } from '@/lib/prayerCities'
import { STATE_CODES } from '@/lib/holidays'
import { TRAININGS } from '@/lib/trainingPay'

const VISA_SLUGS = ['ausbildung', 'studium', 'tourist', 'family-reunification'] as const

// Checklist pages are indexed only in the locales their long-tail queries come
// in, and only for combos where a visa is actually required — the rest are
// noindex (see the [country]/[visa-type] page). Keep the sitemap in lockstep:
// listing noindexed URLs makes Google distrust the file. This cut ~5k
// near-duplicate URLs that were drowning the site's crawl budget.
const CHECKLIST_LOCALES = routing.locales.filter((l) => ['en', 'fr', 'ar'].includes(l))
function checklistIndexable(country: CountryKey, visaSlug: (typeof VISA_SLUGS)[number]): boolean {
  if (country === 'other') return false
  const rule = COUNTRIES[country]
  if (!rule) return false
  return visaSlug === 'tourist' ? rule.touristVisaRequired : rule.nationalDVisaRequired
}

// www is the canonical host — the bare domain 307-redirects to it, and a
// sitemap full of redirecting URLs makes Google distrust the whole file.
const SITE = 'https://www.gogermany.ma'

// Build the hreflang alternates map for a URL, including an x-default that
// points at the primary locale (fr, else en, else the first available) so
// Google has a single fallback for unmatched languages.
function langAlternates(locales: readonly string[], hrefFor: (l: string) => string) {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, hrefFor(l)]),
  )
  const def = locales.includes('fr') ? 'fr' : locales.includes('en') ? 'en' : locales[0]
  if (def) languages['x-default'] = hrefFor(def)
  return { languages }
}

// Static routes that exist in every locale. Auth pages intentionally
// excluded — they're noindex (see app/[locale]/login + signup metadata).
const STATIC_PATHS = [
  '',
  '/about',
  '/contact',
  '/articles',
  '/ausbildung',
  '/ausbildung-jobs',
  '/studium',
  '/universities',
  '/learn-german',
  '/interview-prep',
  '/learn-german/a1',
  '/learn-german/a2',
  '/learn-german/b1',
  '/learn-german/b2',
  '/learn-german/c1',
  '/learn-german/grammar',
  '/jobs',
  '/housing',
  '/banking',
  '/simcards',
  '/visa',
  '/visa/ausbildung',
  '/visa/studium',
  '/tools/eligibility-checker',
  '/tools/document-checklist',
  '/tools/living-cost-calculator',
  '/cv-builder',
  '/anschreiben-generator',
  '/useful-links',
  // '/documents' redirects to /profile and '/categories' has no index
  // page (only /categories/[name]) — listing them fed Google a redirect
  // and a 404 straight from the sitemap.
]

// These tools are listed only in the languages they are really translated into
// (lib/tool-i18n), the same as indexLocales on their pages.
const TOOLS3_PATHS = [
  '/tools/chancenkarte-calculator',
  '/tools/sperrkonto-calculator',
  '/tools/brutto-netto-rechner',
  '/tools/anerkennung-wizard',
  '/tools/german-grade-calculator',
  '/tools/ausbildung-salary',
  ...TRAININGS.map((x) => `/tools/ausbildung-salary/${x.slug}`),
  '/tools/german-practice-test',
  ...['a1', 'a1-2', 'a1-3', 'a2', 'a2-2', 'b1', 'b1-2', 'b2', 'dtz'].map((x) => `/tools/german-practice-test/${x}`),
  '/tools/driving-license-germany',
  '/tools/health-insurance-germany',
  '/tools/blue-card-salary-check',
  '/tools/residence-date-calculator',
  '/tools/visa-interview-practice',
  '/tools/german-letters',
  '/tools/citizenship-test',
  '/tools/citizenship-test/questions',
  ...Object.keys(STATES).map((slug) => `/tools/citizenship-test/${slug}`),
  '/tools/visa-waiting-times',
  '/tools/minimum-wage-calculator',
  '/tools/arbeitszeitrechner',
  '/tools/stundenlohnrechner',
  '/tools/urlaubsanspruch-rechner',
  '/tools/krankengeld-rechner',
  '/tools/kuendigungsfrist-rechner',
  '/tools/abfindungsrechner',
  '/tools/mwst-rechner',
  '/tools/zinseszinsrechner',
  '/tools/etf-sparplan-rechner',
  '/tools/spritrechner',
  '/tools/prayer-times',
  ...Object.keys(PRAYER_CITIES).map((slug) => `/tools/prayer-times/${slug}`),
  '/tools/ramadan-calendar',
  '/tools/kindergeld-dates',
  '/tools/holidays-germany',
  ...Object.keys(STATE_CODES).map((slug) => `/tools/holidays-germany/${slug}`),
  '/tools/time-in-germany',
  '/tools/gold-price-germany',
  '/tools/wohngeld-calculator',
  '/tools/tax-refund-calculator',
  '/tools/furnished-housing',
]

// Metadata routes are cached at build time by default, so articles added
// straight to the database stayed out of the sitemap until the next deploy.
// Regenerate once a day instead.
export const revalidate = 86400

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages don't have a natural lastModified, so use the deploy
  // time. We pin it to midnight UTC of *yesterday* so it doesn't drift
  // by milliseconds on every request and so Google doesn't see the
  // sitemap claim "updated today" on every fetch — that signal makes
  // Google deprioritise the URLs.
  const yesterday = new Date()
  yesterday.setUTCDate(yesterday.getUTCDate() - 1)
  yesterday.setUTCHours(0, 0, 0, 0)

  // Build per-locale entries for static paths with hreflang alternates.
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.flatMap((path) =>
    routing.locales.map((loc) => ({
      url: `${SITE}/${loc}${path}`,
      lastModified: yesterday,
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1 : 0.7,
      alternates: langAlternates(routing.locales, (l) => `${SITE}/${l}${path}`),
    })),
  )

  // Articles from Supabase, one entry per locale — same hreflang
  // grouping as static paths so Google understands these are
  // translations of each other rather than separate pages. Without
  // this, GSC's "Discovered – currently not indexed" pile fills up
  // with locale duplicates that Google rations crawl budget on.
  // Each article is emitted only for the locales it's actually available in
  // (translations._meta.locales — see memory article-locale-policy). Emitting
  // a locale URL or hreflang alternate for a language the article wasn't
  // written for would point Google at fallback/duplicate content.
  const ALL_LOCALES = [...routing.locales]
  let articleEntries: MetadataRoute.Sitemap = []
  try {
    const { data: articles, error } = await supabase
      .from('articles')
      .select('id, date, locales:translations->_meta->locales')
      .order('date', { ascending: false })
      .limit(2000)
    if (error) throw error
    if (articles) {
      articleEntries = articles.flatMap((a: any) => {
        const metaLocs: string[] = Array.isArray(a.locales) ? a.locales : ALL_LOCALES
        const locs = routing.locales.filter((l) => metaLocs.includes(l))
        return locs.map((loc) => ({
          url: `${SITE}/${loc}/articles/${a.id}`,
          lastModified: a.date ? new Date(a.date) : yesterday,
          changeFrequency: 'monthly' as const,
          priority: 0.6,
          alternates: langAlternates(locs, (l) => `${SITE}/${l}/articles/${a.id}`),
        }))
      })
    }
  } catch (e) {
    // At build time, fall back to the static entries. On a daily refresh, throw
    // so Next keeps serving the last good sitemap instead of one without articles.
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw e
  }

  // Checklist entries: only indexable combos (visa actually required, not the
  // 'other' fallback) and only the indexed locales — mirrors the page-level
  // noindex rules exactly.
  const checklistEntries: MetadataRoute.Sitemap = COUNTRY_ORDER.flatMap((country) =>
    VISA_SLUGS.filter((visaSlug) => checklistIndexable(country, visaSlug)).flatMap((visaSlug) =>
      CHECKLIST_LOCALES.map((loc) => ({
        url: `${SITE}/${loc}/tools/document-checklist/${country}/${visaSlug}`,
        lastModified: yesterday,
        changeFrequency: 'monthly' as const,
        priority: 0.65,
        alternates: langAlternates(
          CHECKLIST_LOCALES,
          (l) => `${SITE}/${l}/tools/document-checklist/${country}/${visaSlug}`,
        ),
      })),
    ),
  )

  const tools3Entries: MetadataRoute.Sitemap = TOOLS3_PATHS.flatMap((path) => {
    const locales = toolLocales(path.split('/')[2])
    return locales.map((loc) => ({
      url: `${SITE}/${loc}${path}`,
      lastModified: yesterday,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: langAlternates(locales, (l) => `${SITE}/${l}${path}`),
    }))
  })

  // Grammar reference: one indexable page per grammar topic, in every locale
  // (genuinely translated deep content — see grammar-topics.ts). hreflang groups
  // the 15 locale variants of each topic as translations of one another.
  const grammarEntries: MetadataRoute.Sitemap = grammarTopics.flatMap((topic) =>
    routing.locales.map((loc) => ({
      url: `${SITE}/${loc}/learn-german/grammar/${topic.slug}`,
      lastModified: yesterday,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: langAlternates(routing.locales, (l) => `${SITE}/${l}/learn-german/grammar/${topic.slug}`),
    })),
  )

  // The lessons themselves: explained in every language of the site.
  const lessonEntries: MetadataRoute.Sitemap = levels.flatMap((level) =>
    level.lessons.flatMap((lesson) => {
      const path = `/learn-german/${level.id.toLowerCase()}/${lesson.id}`
      return routing.locales.map((loc) => ({
        url: `${SITE}/${loc}${path}`,
        lastModified: yesterday,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
        alternates: langAlternates(routing.locales, (l) => `${SITE}/${l}${path}`),
      }))
    }),
  )

  return [...staticEntries, ...tools3Entries, ...checklistEntries, ...articleEntries, ...grammarEntries, ...lessonEntries]
}

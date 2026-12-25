import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { supabase } from '@/lib/supabase'
import RihlaLanding from '@/components/landing/RihlaLanding'
import { localizeRows } from '@/lib/i18n-content'
import { articleListFieldsWithReadTime, applyLocaleAvailability, loadArticleRows, rehydrateTranslationsList } from '@/lib/article-list-select'
import { routing, type AppLocale } from '@/i18n/routing'
import { buildLocaleMetadata } from '@/lib/seo/buildLocaleMetadata'

// 1 day (was 10 min, 2026-10-31): new and edited articles refresh these
// lists on demand (revalidateArticleLists), so the timer is only a backstop.
export const revalidate = 86400

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}
  const tCommon = await getTranslations({ locale, namespace: 'common' })
  const tLanding = await getTranslations({ locale, namespace: 'landing.hero' })
  // Title: "GoGermany — <hero subline>" so the homepage stops sharing
  // the same generic <title> across all locales.
  const title = `${tCommon('appName')} — ${tLanding('eyebrow')}`
  return buildLocaleMetadata({
    locale,
    path: '',
    title,
    description: tLanding('sub'),
  })
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: AppLocale }>
}) {
  const { locale } = await params
  // /anything.txt lands here with the file name as "locale": answer 404, not 500.
  if (!hasLocale(routing.locales, locale)) notFound()
  // Lightweight select: title/summary per locale via JSONB selectors
  // (not the full translations blob). See lib/article-list-select.ts.
  const rawArticles = await loadArticleRows(() => applyLocaleAvailability(
    supabase
      .from('articles')
      .select(articleListFieldsWithReadTime(locale))
      .order('date', { ascending: false })
      .limit(20),
    locale,
  ))

  const localized = localizeRows(rehydrateTranslationsList(rawArticles as any, locale), locale) as any[]
  const featured = localized.filter((a) => a.featured)
  const picked = featured.length > 0 ? featured.slice(0, 3) : localized.slice(0, 3)
  // Drop `translations` after localization — title is already overridden,
  // and the JSONB blob (content/summary per locale) is no longer needed.
  const list = picked.map(({ translations, ...rest }) => rest)

  return <RihlaLanding articles={list} />
}

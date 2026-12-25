import { getTranslations } from 'next-intl/server'
import { supabase } from '@/lib/supabase'
import { localizeRows } from '@/lib/i18n-content'
import { articleListFields, applyLocaleAvailability, loadArticleRows, rehydrateTranslationsList } from '@/lib/article-list-select'
import { catLabelFrom } from '@/lib/article-cat'
import { TOOLS } from '@/lib/toolList'
import { levels } from '@/lib/german-data'
import { localizeLevel } from '@/lib/german-data/localize'
import { routing, type AppLocale } from '@/i18n/routing'
import type { SearchEntry } from '@/lib/siteSearch'

/** Everything a reader can find, in one language. Loaded when the search opens. */
export const dynamic = 'force-static'
export const revalidate = 86400

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!routing.locales.includes(raw as AppLocale)) return Response.json([], { status: 404 })
  const locale = raw as AppLocale
  const [tTools, tFoot, tArt, tNav] = await Promise.all([
    getTranslations({ locale, namespace: 'landing.tools' }),
    getTranslations({ locale, namespace: 'footer.sections' }),
    getTranslations({ locale, namespace: 'articles' }),
    getTranslations({ locale, namespace: 'nav' }),
  ])
  const rows = await loadArticleRows(() => applyLocaleAvailability(
    supabase.from('articles').select(articleListFields(locale)).order('date', { ascending: false }),
    locale,
  ))
  const articles = localizeRows(rehydrateTranslationsList(rows as any, locale), locale) as any[]

  const index: SearchEntry[] = [
    ...(['ausbildung', 'ausbJobs', 'studium', 'universities', 'visa', 'jobs', 'housing', 'banking', 'simcards'] as const).map((k) => ({
      k: 'page' as const, h: k === 'ausbJobs' ? '/ausbildung-jobs' : `/${k}`, t: tFoot(`guides.${k}`),
    })),
    { k: 'page', h: '/learn-german', t: tNav('learnGerman') },
    ...TOOLS.map((x) => ({ k: 'tool' as const, h: x.href, t: tTools(`${x.key}.name` as any), d: tTools(`${x.key}.desc` as any) })),
    { k: 'tool', h: '/interview-prep', t: tTools('interviewPrep.name'), d: tTools('interviewPrep.desc') },
    ...levels.flatMap((lv) => localizeLevel(lv, locale).lessons.map((l) => ({
      k: 'lesson' as const, h: `/learn-german/${lv.id.toLowerCase()}/${l.id}`, t: l.title, c: lv.id,
    }))),
    ...articles.map((a) => ({
      k: 'guide' as const, h: `/articles/${a.id}`, t: a.title as string, d: (a.summary as string | null) ?? '', c: catLabelFrom(tArt as any, a.category),
    })),
  ]
  return Response.json(index, { headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400' } })
}

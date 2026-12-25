import { articlePhoto } from '@/lib/articleImage'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { supabase } from '@/lib/supabase'
import { Link } from '@/i18n/navigation'
import { dirFor, routing, type AppLocale } from '@/i18n/routing'
import { localizeRow, localizeRows } from '@/lib/i18n-content'
import { articleListFields, applyLocaleAvailability, rehydrateTranslationsList } from '@/lib/article-list-select'
import { catLabelFrom } from '@/lib/article-cat'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import RelevantToolCta from '@/components/articles/RelevantToolCta'
import AdSlot from '@/components/ads/AdSlot'
import ArticleContent from '@/components/ArticleContent'
import ArticleComments from '@/components/ArticleComments'
import HelpfulButton from '@/components/HelpfulButton'
import FAQAccordion from '@/components/FAQAccordion'
import ShareButtons from '@/components/ShareButtons'

// 7-day ISR for individual articles (was 1 hour until 2026-10-31). ~3,400
// article×locale pages of ~380 KB each: at 1 hour, every crawler pass rewrote
// them — 2.3M ISR write units in October, the largest line of this project's
// Vercel bill. Edits refresh their pages on demand (lib/revalidateLocalized).
export const revalidate = 604800

// A dynamic [id] segment with NO generateStaticParams renders fully dynamic
// (Cache-Control: no-store) on EVERY request — that was the bulk of the
// site's edge-request cost, since articles are the most-visited pages.
// Exporting generateStaticParams (even empty) with dynamicParams=true turns
// the route into ISR: each article is server-rendered once on first visit,
// then CDN-cached for `revalidate` seconds. We prebuild none at build time to
// keep builds fast — all ~5,700 article×locale pages cache lazily on demand.
export const dynamicParams = true
export function generateStaticParams(): { id: string }[] {
  return []
}

const SITE_URL = 'https://www.gogermany.ma'

/** Per-article metadata pulls the localised title/summary/image straight
 *  from the DB row so each article × locale gets a unique <title>,
 *  description, OG image and canonical. Hreflang alternates are declared
 *  ONLY for the locales the article was actually written in
 *  (translations._meta.locales); a locale it wasn't translated into renders
 *  a fallback for UX but is marked noindex so Google doesn't index the
 *  duplicate. Without the per-locale title, Google saw many pages with the
 *  same generic GoGermany title — none of them ranked. */
export async function generateMetadata({
  params,
}: { params: Promise<{ id: string; locale: AppLocale }> }): Promise<Metadata> {
  const { id, locale } = await params

  const { data: row } = await supabase
    .from('articles')
    .select('id, title, summary, image_url, date, category, translations')
    .eq('id', id)
    .single()

  if (!row) {
    return { title: 'Article not found — GoGermany' }
  }

  const article: any = localizeRow(row as any, locale)
  const title       = `${article.title} — GoGermany`
  const description = (article.summary as string)?.slice(0, 158) || `Read on GoGermany — guides for moving to Germany.`
  const image       = article.image_url || `${SITE_URL}/og-default.png`

  // Locales this article was actually written in (see memory
  // article-locale-policy). Older articles with no _meta predate the policy
  // and are treated as available in every locale, matching sitemap.ts.
  const metaLocs: string[] = Array.isArray((row as any)?.translations?._meta?.locales)
    ? (row as any).translations._meta.locales
    : [...routing.locales]
  const available = routing.locales.filter((l) => metaLocs.includes(l))
  const isAvailable = available.includes(locale)

  // Hreflang must list ONLY the locales the article exists in — otherwise
  // every country-specific article advertises 12 URLs, 8 of which serve
  // duplicate fallback content and self-canonicalise. Google then can't pick
  // a canonical → "duplicate without user-selected canonical" in GSC.
  const languages: Record<string, string> = {}
  for (const l of available) {
    languages[l] = `${SITE_URL}/${l}/articles/${id}`
  }

  // For a locale the article was NOT translated into, the page still renders
  // a fallback (English/Arabic) for UX, but it must NOT be indexed — it's a
  // duplicate. Point its canonical at the primary available locale and mark
  // it noindex,follow so Google drops the duplicate while still crawling out.
  const primaryLocale = available.includes('en') ? 'en' : available.includes('ar') ? 'ar' : available[0] ?? locale
  // x-default → the primary available locale, so Google has a single fallback
  // for unmatched languages (mirrors buildLocaleMetadata for the rest of the site).
  languages['x-default'] = `${SITE_URL}/${primaryLocale}/articles/${id}`
  const canonical = isAvailable
    ? `${SITE_URL}/${locale}/articles/${id}`
    : `${SITE_URL}/${primaryLocale}/articles/${id}`

  return {
    title,
    description,
    ...(isAvailable ? {} : { robots: { index: false, follow: true } }),
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'article',
      siteName: 'GoGermany',
      locale,
      images: image ? [{ url: image, width: 1200, height: 630, alt: article.title }] : undefined,
      publishedTime: article.date || undefined,
      section: article.category || undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string; locale: AppLocale }> }) {
  const { id, locale } = await params
  const t = await getTranslations({ locale, namespace: 'articles' })

  const { data: rawArticle } = await supabase
    .from('articles')
    .select('*')
    .eq('id', id)
    .single()

  const article: any = rawArticle ? localizeRow(rawArticle as any, locale) : null

  if (!article) {
    return (
      <div data-no-ads className="min-h-screen bg-gray-50 flex items-center justify-center" dir={dirFor(locale)}>
        <p className="text-gray-500">{t('notFound')}</p>
      </div>
    )
  }

  // Internal linking is a key SEO lever on a low-authority site: more relevant
  // cross-links = more crawl paths + equity spread + engagement, and fewer
  // orphaned older articles. Pull a wider related set (up to 8), and mix newest
  // with a deterministic-by-id spread so older articles in a big category also
  // get linked, not just the most recent few.
  const { data: rawRelated } = await applyLocaleAvailability(
    supabase
      .from('articles')
      .select(articleListFields(locale))
      .eq('category', article.category)
      .neq('id', id)
      .order('date', { ascending: false })
      .limit(60),
    locale,
  )
  const relatedRows = rehydrateTranslationsList(rawRelated as any, locale) as any[]
  // Rotate the pick by this article's id so different articles surface
  // different neighbours (spreading internal links across the whole category),
  // while staying stable per-article for ISR caching.
  const RELATED_COUNT = 8
  let relatedPick = relatedRows
  if (relatedRows.length > RELATED_COUNT) {
    const seed = Number(id) || 0
    const start = seed % relatedRows.length
    const rotated = [...relatedRows.slice(start), ...relatedRows.slice(0, start)]
    // Keep the 3 newest (most relevant/fresh) + a spread of others.
    const newest = relatedRows.slice(0, 3)
    const rest = rotated.filter((r) => !newest.some((n) => n.id === r.id))
    relatedPick = [...newest, ...rest].slice(0, RELATED_COUNT)
  }
  const related = localizeRows(relatedPick, locale)

  // Cross-cluster topical links: connect the same subject across clusters
  // (e.g. nurse salary ↔ nurse recognition ↔ nurse visa) by matching other-
  // category articles that share a distinctive keyword in the English slug
  // (slug is English + stable across locales). Wrapped in try/catch so a query
  // issue can never break the page — it just yields no cross-links.
  let crossTopic: any[] = []
  try {
    const SLUG_STOP = new Set(['working', 'about', 'after', 'best', 'germany', 'german', 'guide', 'salary', 'visa', 'demand', 'jobs', 'work', 'what', 'when', 'where', 'which', 'your', 'step', 'steps', 'cost', 'costs', 'much', 'need', 'needs', 'getting', 'complete', 'ultimate', 'explained', 'everything', 'without', 'should', 'versus', 'from', 'with', 'this', 'that', 'into', 'over', 'between'])
    const rawSlug: string = ((rawArticle as any)?.translations?._meta?.slug || '').replace(/^g-/, '')
    const kws = Array.from(
      new Set(rawSlug.split('-').filter((w: string) => w.length >= 4 && !SLUG_STOP.has(w))),
    ).slice(0, 3)
    if (kws.length) {
      const orExpr = kws.map((k) => `translations->_meta->>slug.ilike.*${k}*`).join(',')
      const { data: rawCross } = await applyLocaleAvailability(
        supabase
          .from('articles')
          .select(articleListFields(locale))
          .or(orExpr)
          .neq('id', id)
          .neq('category', article.category)
          .limit(8),
        locale,
      )
      const crossRows = rehydrateTranslationsList((rawCross || []) as any, locale) as any[]
      crossTopic = localizeRows(crossRows, locale)
    }
  } catch {
    crossTopic = []
  }
  // Merge up to a few cross-topic links into the related set (dedup by id) so
  // every article also reaches its siblings in other clusters, not just the
  // same category. Each card still shows its own category badge.
  const relatedAll = [
    ...related,
    ...crossTopic.filter((c: any) => !related.some((r: any) => r.id === c.id)),
  ].slice(0, 10)

  function catLabel(cat: string): string {
    return catLabelFrom(t as any, cat)
  }

  // One in-content ad, at the section break nearest 40% of the text. The
  // second ad of the page is in the layout, above the footer.
  // The matching tool comes after the first full section, where readers still are.
  function renderBody(md: string) {
    const tool = <RelevantToolCta locale={locale} id={article.id} category={article.category} title={article.title} />
    const sections = (md ?? '').split(/(?=\n## )/g) // keep each "## …" with its section
    if (sections.length < 2) {
      return <><ArticleContent content={md} />{tool}<AdSlot placement="mid" /></>
    }
    const target = md.length * 0.4
    let breakAt = 1
    let best = Infinity
    let length = 0
    for (let i = 1; i < sections.length; i++) {
      length += sections[i - 1].length
      const distance = Math.abs(length - target)
      if (distance < best) {
        best = distance
        breakAt = i
      }
    }
    // Never directly above the ad if there is another place.
    const toolAt = Math.max(1, Math.min(2, breakAt - 1))
    return (
      <>
        <ArticleContent content={sections.slice(0, toolAt).join('')} />
        {tool}
        {toolAt < breakAt && <ArticleContent content={sections.slice(toolAt, breakAt).join('')} />}
        <AdSlot placement="mid" />
        <ArticleContent content={sections.slice(breakAt).join('')} />
      </>
    )
  }

  // ── JSON-LD: Article + FAQPage rich-result schema ────────────
  const SITE = 'https://www.gogermany.ma'
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    datePublished: article.date,
    dateModified: article.date,
    image: article.image_url ? [article.image_url] : undefined,
    inLanguage: locale,
    // Named-person authorship for E-E-A-T: a real author with an external
    // profile (sameAs → LinkedIn) is a stronger expertise/trust signal than a
    // generic editorial team. url points to the on-site about page.
    author: {
      '@type': 'Person',
      name: 'Ayoub Semmar',
      url: `${SITE}/${locale}/about`,
      sameAs: ['https://www.linkedin.com/in/ayoub-semmar-02304b320/'],
    },
    publisher: {
      '@type': 'Organization',
      name: 'GoGermany.ma',
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/icon.svg` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}/${locale}/articles/${article.id}` },
    articleSection: catLabel(article.category),
  }
  // NB: the FAQ JSON-LD is emitted by <FAQAccordion> (co-located with the
  // visible FAQ). Don't duplicate it here — two FAQPage nodes on one page
  // make Google discard both.

  return (
    <div className="min-h-screen bg-gray-50" dir={dirFor(locale)}>
      {/* eslint-disable react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Breadcrumbs
            visible
            items={[
              { name: 'GoGermany', path: `/${locale}` },
              { name: catLabel(article.category), path: `/${locale}/categories/${encodeURIComponent(article.category)}` },
              { name: article.title, path: `/${locale}/articles/${article.id}` },
            ]}
          />
        </div>

        {article.image_url && (
          <img
            {...articlePhoto(article.image_url, 'hero')}
            alt={article.title}
            fetchPriority="high"
            className="w-full h-72 object-cover rounded-xl mb-6"
          />
        )}

        <span className="text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded-full">
          {catLabel(article.category)}
        </span>

        <h1 className="text-3xl font-bold text-gray-900 mt-4 mb-2">
          {article.title}
        </h1>

        {/* Visible byline — E-E-A-T authorship signal, links to the
            editorial team's about page. */}
        <p className="text-xs text-gray-400 mb-6">
          <Link href="/about" className="hover:underline">{t('byline')}</Link>
          {' · '}{article.date}
        </p>

        <p className="text-lg text-gray-600 mb-8 border-r-4 border-green-500 pr-4">
          {article.summary}
        </p>

        {renderBody(article.content)}

        <FAQAccordion faqs={article.faqs || []} />

        <ShareButtons title={article.title} />

        <HelpfulButton
          articleId={article.id}
          initialYes={article.helpful_yes ?? 0}
          initialNo={article.helpful_no ?? 0}
        />

        <ArticleComments articleId={article.id} />

        {relatedAll && relatedAll.length > 0 && (
          <div className="mt-12 border-t border-gray-200 pt-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">{t('related')}</h2>
            <div className="flex flex-col gap-4">
              {relatedAll.map((r: any) => (
                <Link
                  key={r.id}
                  href={`/articles/${r.id}`}
                  className="bg-white rounded-xl border border-gray-200 hover:shadow-md transition-shadow flex items-center gap-4 p-4"
                >
                  <div className="flex-1">
                    <span className="text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded-full">
                      {catLabel(r.category)}
                    </span>
                    <h3 className="font-semibold text-gray-900 mt-2">{r.title}</h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{r.summary}</p>
                    <p className="text-xs text-gray-400 mt-2">{r.date}</p>
                  </div>
                  {r.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img {...articlePhoto(r.image_url, 'thumb')} alt={r.title} loading="lazy" decoding="async" width={96} height={64} className="w-24 h-16 object-cover rounded-lg flex-shrink-0" />
                  )}
                </Link>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}

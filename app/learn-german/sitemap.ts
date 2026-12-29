import type { MetadataRoute } from 'next'
import { routing } from '@/i18n/routing'
import { levels } from '@/lib/german-data'
import { grammarTopics } from '@/lib/german-data/grammar-topics'
import { SITE, langAlternates, yesterdayUtc } from '@/lib/sitemapUrls'

// The course has its own list (/learn-german/sitemap.xml, named in robots.txt),
// because one list of all pages is over the 20 MB that Vercel accepts.
export default function sitemap(): MetadataRoute.Sitemap {
  const yesterday = yesterdayUtc()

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

  return [...grammarEntries, ...lessonEntries]
}

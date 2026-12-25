import { getLevel } from '@/lib/german-data'
import { localizeLevel } from '@/lib/german-data/localize'
import { coreWords } from '@/lib/learn-german/coreWords'
import { routing, type AppLocale } from '@/i18n/routing'

/** The most important words of every lesson of a level, for the daily words. */
export const dynamic = 'force-static'

export async function GET(_req: Request, { params }: { params: Promise<{ level: string; locale: string }> }) {
  const { level: id, locale } = await params
  const raw = getLevel(id)
  if (!raw || !routing.locales.includes(locale as AppLocale)) return Response.json([], { status: 404 })
  const seen = new Set<string>()
  const words = localizeLevel(raw, locale as AppLocale).lessons.flatMap((l) =>
    coreWords(l).filter((v) => !seen.has(v.german) && seen.add(v.german)).map((v) => ({ lesson: l.id, de: v.german, tr: v.arabic }))
  )
  return Response.json(words, { headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800' } })
}

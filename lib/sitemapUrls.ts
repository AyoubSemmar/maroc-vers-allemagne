// www is the canonical host — the bare domain 307-redirects to it, and a
// sitemap full of redirecting URLs makes Google distrust the whole file.
export const SITE = 'https://www.gogermany.ma'

// Build the hreflang alternates map for a URL, including an x-default that
// points at the primary locale (fr, else en, else the first available) so
// Google has a single fallback for unmatched languages.
export function langAlternates(locales: readonly string[], hrefFor: (l: string) => string) {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, hrefFor(l)]),
  )
  const def = locales.includes('fr') ? 'fr' : locales.includes('en') ? 'en' : locales[0]
  if (def) languages['x-default'] = hrefFor(def)
  return { languages }
}

export function yesterdayUtc(): Date {
  // Static pages don't have a natural lastModified, so use the deploy
  // time. We pin it to midnight UTC of *yesterday* so it doesn't drift
  // by milliseconds on every request and so Google doesn't see the
  // sitemap claim "updated today" on every fetch — that signal makes
  // Google deprioritise the URLs.
  const yesterday = new Date()
  yesterday.setUTCDate(yesterday.getUTCDate() - 1)
  yesterday.setUTCHours(0, 0, 0, 0)
  return yesterday
}

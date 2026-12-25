import type { Metadata } from 'next'
import SearchPageClient from './SearchPageClient'

// Search result pages are infinite query-string permutations of content
// that already lives at canonical URLs — never index them.
export const metadata: Metadata = {
  title: 'Search — GoGermany',
  robots: { index: false, follow: true },
}

/** The page is the same for everybody; the browser reads ?q= and searches. */
export default function SearchPage() {
  return <SearchPageClient />
}

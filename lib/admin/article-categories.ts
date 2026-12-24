/** The category keys articles use today (articles.category). */
export const ARTICLE_CATEGORIES = [
  'visa', 'jobs', 'work', 'ausbildung', 'universities', 'banking', 'money', 'taxes', 'housing', 'healthcare',
  'bureaucracy', 'integration', 'family', 'simcards', 'driving-transport', 'career-growth', 'work-culture',
  'religion-community', 'culture',
]
export const categoryName = (key: string) => (/^[a-z-]+$/.test(key) ? key[0].toUpperCase() + key.slice(1).replace(/-/g, ' ') : key)

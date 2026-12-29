// Checks that the important pages work. Used by .github/workflows/site-check.yml
// (GitHub e-mails the owner when it fails) and by hand:
//   node scripts/site-check.mjs [http://localhost:3000]
const BASE = (process.argv[2] || 'https://www.gogermany.ma').replace(/\/$/, '')
const LOCALES = ['ar', 'fr', 'en', 'de', 'es', 'tr', 'fa', 'pt', 'ru', 'hi', 'ur', 'zh', 'uk', 'sq', 'id']

const count = (html, re) => new Set(html.match(re) || []).size
const articles = (n) => (h) => count(h, /\/articles\/\d+/g) >= n || `only ${count(h, /\/articles\/\d+/g)} article links`
const lessons = (h) => count(h, /\/learn-german\/a1\/a1-\d+/g) >= 10 || 'lesson links missing'

/** Every phone-size photo on the page must exist (they are separate files, made when an article is added). */
const photos = async (h) => {
  const urls = [...new Set(h.match(/https:\/\/[^" ,]+\/article-images\/w\/[^" ,]+-480\.webp/g) || [])].slice(0, 40)
  if (!urls.length) return 'no photos'
  const bad = (await Promise.all(urls.map(async (u) => (await fetch(u, { method: 'HEAD', signal: AbortSignal.timeout(15000) })).ok))).filter((ok) => !ok).length
  return !bad || `${bad} of ${urls.length} photos missing`
}

/** [path, extra check]. A check returns true or the problem in words. */
const PAGES = [
  ...LOCALES.map((l) => [`/${l}`]),
  ...LOCALES.map((l) => [`/${l}/articles`, articles(10)]),
  ['/en/ausbildung', articles(5)], ['/ar/ausbildung', articles(5)],
  ['/en/studium', articles(5)], ['/fr/studium', articles(5)],
  ['/en/learn-german/a1', lessons], ['/ar/learn-german/a1', lessons],
  ['/en/learn-german/a1/a1-02'], ['/tr/learn-german/grammar'],
  ['/en/ausbildung-jobs'], ['/ar/ausbildung-jobs'],
  ['/en/tools/eligibility-checker'], ['/en/tools/document-checklist/ma/ausbildung'],
  ['/ar/tools/sperrkonto-calculator'], ['/en/tools/brutto-netto-rechner'], ['/de/tools/minimum-wage-calculator'], ['/ar/tools/prayer-times'], ['/tr/tools/prayer-times/berlin'], ['/id/tools/ramadan-calendar'], ['/de/tools/kindergeld-dates'], ['/de/tools/wohngeld-calculator'], ['/ru/tools/holidays-germany'], ['/ar/tools/holidays-germany/nordrhein-westfalen'], ['/pt/tools/time-in-germany'], ['/ar/tools/gold-price-germany'], ['/en/tools/living-cost-calculator'], ['/de/tools/german-practice-test'], ['/ar/tools/german-practice-test/b1'], ['/en/tools/german-practice-test/dtz'], ['/de/tools/ausbildung-salary/friseur'], ['/tr/tools/ausbildung-salary/pflegefachkraft'],
  ['/en/tools/chancenkarte-calculator'], ['/en/tools/blue-card-salary-check'], ['/ar/tools/residence-date-calculator'], ['/en/tools/visa-interview-practice'], ['/en/tools/german-letters'], ['/en/tools/citizenship-test'], ['/tr/tools/citizenship-test/questions'], ['/de/tools/citizenship-test/berlin'], ['/ar/tools/visa-waiting-times'], ['/en/search'], ['/en/tools/german-grade-calculator'],
  ['/en/articles/325'], ['/ar/articles/325'],
  ...['/en/jobs', '/ar/visa', '/tr/banking', '/fr/simcards', '/en/housing'].map((p) => [p, articles(5)]),
  ['/en/articles?photos', photos], ['/en/visa?photos', photos],
  ['/en/universities'], ['/en/visa/ausbildung'], ['/en/login'],
]
const FILES = [
  ...['ar', 'en', 'uk'].map((l) => [`/api/search-index/${l}`, (t) => JSON.parse(t).length > 150 || 'search list too short']),
  ['/favicon.ico'],
  ['/api/gold-price', (t) => JSON.parse(t).gold > 20 || 'no gold price'],
  ['/ads.txt', (t) => t.includes('pub-4265650830157827') || 'publisher id missing'],
  ['/robots.txt', (t) => /sitemap/i.test(t) || 'no sitemap line'],
  ['/learn-german/sitemap.xml', (t) => count(t, /<loc>[^<]*\/learn-german\/b1\/b1-\d+/g) >= 585 || 'lessons missing'],
  ['/sitemap.xml', (t) => count(t, /<loc>[^<]*\/articles\/\d+/g) > 1000 || 'articles missing'],
]

async function check([path, extra], isPage) {
  for (let attempt = 1; ; attempt++) {
    let problem
    try {
      const res = await fetch(BASE + path, { signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'site-check' } })
      const body = await res.text()
      if (res.status !== 200) problem = `status ${res.status}`
      else if (isPage) {
        const visible = body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')
        // next-intl prints the key itself when a text is missing.
        const key = visible.match(/\b(?:landing|articles|learnGerman|documentChecklist|eligibilityChecker|livingCost|ausbJobs|visaGuide|static|migrationTimeline)\.[a-z]\w*\.\w[\w.]*/)
        if (!/<title>[^<]{5,}/.test(body)) problem = 'no title'
        else if (key) problem = `text key shown: ${key[0]}`
      }
      if (!problem && extra) { const r = await extra(body); if (r !== true) problem = r }
    } catch (e) { problem = e.name === 'TimeoutError' ? 'no answer in 20 s' : e.message }
    if (!problem) return null
    if (attempt === 2) return `${path}: ${problem}`
    await new Promise((r) => setTimeout(r, 5000))
  }
}

const jobs = [...PAGES.map((p) => [p, true]), ...FILES.map((p) => [p, false])]
const problems = []
await Promise.all(Array.from({ length: 5 }, async () => {
  for (let j; (j = jobs.shift());) { const r = await check(...j); if (r) problems.push(r) }
}))
console.log(`${PAGES.length + FILES.length} addresses checked on ${BASE}, ${problems.length} with a problem`)
for (const p of problems) console.log('  ' + p)
process.exit(problems.length ? 1 : 0)

// Opens every calculator in every language on the local site: status, title and description length, canonical, languages, leftover English.
const base = process.argv[2] ?? 'http://localhost:3106', only = process.argv[3]?.split(',')
const T = ['arbeitszeitrechner', 'stundenlohnrechner', 'kuendigungsfrist-rechner', 'krankengeld-rechner', 'abfindungsrechner', 'urlaubsanspruch-rechner', 'mwst-rechner', 'zinseszinsrechner', 'etf-sparplan-rechner', 'spritrechner']
const L = only ?? 'en de fr ar es tr fa ru uk pt sq id hi ur zh'.split(' ')
const un = (s = '') => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')
let en = {}, bad = 0
const jobs = (['en', ...L.filter((l) => l !== 'en')]).map((l) => T.map((t) => [l, t]))
for (const list of jobs) await Promise.all([0, 1, 2].map(async (w) => {
  for (let i = w; i < list.length; i += 3) {
    const [l, t] = list[i], r = await fetch(`${base}/${l}/tools/${t}`), h = await r.text()
    const title = un(h.match(/<title>([^<]*)/)?.[1]), d = un(h.match(/name="description" content="([^"]*)/)?.[1]), alt = (h.match(/hrefLang="/gi) ?? []).length, h1 = un(h.match(/<h1[^>]*>([^<]*)/)?.[1])
    const body = [...h.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/<(?:h2|h3|p|li|th|td|span|summary)[^>]*>([^<]{12,})/g)].map((m) => un(m[1]).trim())
    if (l === 'en') { en[t] = new Set(body); en[t].title = title }
    const same = l === 'en' ? [] : body.filter((x) => en[t].has(x) && /[a-z]{3} [a-z]{3}/.test(x))
    const max = l === 'zh' ? [32, 80] : [62, 160], n = (s) => [...s].length
    const wrong = [r.status !== 200 && r.status, n(title) > max[0] && `title ${n(title)}`, n(d) > max[1] && `desc ${n(d)}`, alt < 16 && `langs ${alt}`, l !== 'en' && title === en[t].title && 'English title', same.length && `English: ${[...new Set(same)].slice(0, 3).join(' | ')}`].filter(Boolean)
    if (wrong.length) { bad++; console.log(l, t, wrong.join('; ')) }
    if (process.env.SHOW) console.log(l, title, '|', h1)
  }
}))
console.log('checked', L.length * T.length, 'pages,', bad, 'to look at')

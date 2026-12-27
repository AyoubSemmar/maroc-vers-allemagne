// Are there buttons or links that cannot be tapped? Opens the phone menu and the search window and
// checks that every control in them is really on top. (Found in December 2026: both ignored all taps.)
// node scripts/dead-taps.mjs <path to puppeteer-core> <base url>
import { pathToFileURL } from 'node:url'
const [lib, base] = process.argv.slice(2)
const m = await import(pathToFileURL(lib + '/lib/esm/puppeteer/puppeteer-core.js').href)
const browser = await (m.default?.launch ? m.default : m).launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const count = (page, box) => page.evaluate((b) => {
  const all = [...document.querySelectorAll(`${b} a, ${b} button, ${b} input, ${b} select`)].filter((x) => x.getBoundingClientRect().height)
  const dead = all.filter((x) => { x.scrollIntoView({ block: 'center' }); const r = x.getBoundingClientRect(); const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !(t === x || x.contains(t)) })
  return [all.length, dead.length]
}, box)
let bad = 0
const check = async (path, phone) => {
  const page = await (await browser.createBrowserContext()).newPage()
  await page.setViewport(phone ? { width: 390, height: 844, isMobile: true, hasTouch: true } : { width: 1366, height: 768 })
  await page.evaluateOnNewDocument(() => localStorage.setItem('cookie-consent', 'essential'))
  await page.goto(`${base}/${path}`, { waitUntil: 'load' }); await wait(2500)
  const say = ([n, d], what) => { if (!n || d) bad++; console.log(`${phone ? 'phone' : 'pc'} ${path} ${what}: ${n - d} work, ${d} dead`) }
  if (phone) { await page.click('.nav-menu-btn'); await wait(500); say(await count(page, '.nav-sheet'), 'menu'); await page.evaluate(() => document.querySelector('.nav-sheet').close()) }
  await page.evaluate(() => dispatchEvent(new Event('gg-open-search'))); await wait(1500); say(await count(page, '.nav-search'), 'search')
}
await Promise.all([check('en/articles/325', true), check('ar/learn-german', true), check('en/tools', false), check('ar/articles/325', false)])
await browser.close()
console.log(bad ? `${bad} PROBLEMS` : '0 problems'); process.exit(bad ? 1 : 0)

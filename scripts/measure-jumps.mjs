// How much does a page jump while it loads, and how fast is it?  (Core Web Vitals, first visit, slowed like a middling phone)
// node scripts/measure-jumps.mjs <path to puppeteer-core> <base url> <phone|pc> <page> [page …]
import { pathToFileURL } from 'node:url'
const [lib, base, kind, ...pages] = process.argv.slice(2)
const m = await import(pathToFileURL(lib + '/lib/esm/puppeteer/puppeteer-core.js').href).catch(() => import(pathToFileURL(lib + '/lib/puppeteer/puppeteer-core.js').href))
const puppeteer = m.default?.launch ? m.default : m
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const phone = kind === 'phone'
for (const p of pages) {
  const ctx = await browser.createBrowserContext(); const page = await ctx.newPage()
  await page.setViewport(phone ? { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { width: 1366, height: 768 })
  if (phone) { await page.emulateCPUThrottling(4); await page.emulateNetworkConditions({ download: 1.2e6, upload: 5e5, latency: 80 }) }
  await page.evaluateOnNewDocument(() => {
    window.__j = []; window.__lcp = 0
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__j.push([e.value, Math.round(e.startTime), e.sources.slice(0, 2).map((s) => `${String(s.node?.className?.baseVal ?? s.node?.className ?? '') .slice(0, 30) || s.node?.nodeName} ${Math.round(s.previousRect.y)}>${Math.round(s.currentRect.y)}`).join(' | ')]) }).observe({ type: 'layout-shift', buffered: true })
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true })
  })
  await page.goto(base + '/' + p, { waitUntil: 'load', timeout: 60000 }); await new Promise((r) => setTimeout(r, 5000))
  const r = await page.evaluate(() => ({ j: window.__j, lcp: window.__lcp }))
  console.log(`${kind} ${p}  jump ${r.j.reduce((s, x) => s + x[0], 0).toFixed(3)}  main content ${(r.lcp / 1000).toFixed(1)}s ${r.j.filter((x) => x[0] > 0.004).map((x) => `\n     ${x[0].toFixed(3)} at ${x[1]}ms ${x[2]}`).join('')}`)
  await ctx.close()
}
await browser.close()

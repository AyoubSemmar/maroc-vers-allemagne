// Work files for the translators: scripts/content/calc/todo-<lang>.json = tool -> English texts without a translation.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
const { out, onlyEn } = await import('../tool-i18n/extract.mjs')
const CALC = ['arbeitszeitrechner', 'stundenlohnrechner', 'kuendigungsfrist-rechner', 'krankengeld-rechner', 'abfindungsrechner', 'urlaubsanspruch-rechner', 'mwst-rechner', 'zinseszinsrechner', 'etf-sparplan-rechner', 'spritrechner', 'german-grade-calculator', 'shared', 'hub']
for (const l of 'de ar fr tr fa ru es pt uk ur sq id hi zh'.split(' ')) {
  const f = `lib/tool-i18n/${l}.json`, book = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}
  const todo = {}
  for (const tool of [...CALC, ...(['de', 'uk'].includes(l) ? ['brutto-netto-rechner', 'residence-date-calculator'] : [])]) {
    const list = (/^(fr|ar)$/.test(l) ? onlyEn : out)[tool] ?? []
    const miss = list.filter((s) => !book[tool]?.[s])
    if (miss.length) todo[tool] = miss
  }
  writeFileSync(`scripts/content/calc/todo-${l}.json`, JSON.stringify(todo, null, 1))
  console.log(l, Object.values(todo).flat().length, 'texts', JSON.stringify(todo).length, 'characters', Object.keys(todo).slice(10).join(' '))
}

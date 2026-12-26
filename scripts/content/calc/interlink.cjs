/* Puts the calculators and new guides into existing articles, in every language.
 * Run only when the calculators and guides are live.
 *   node scripts/content/calc/interlink.cjs            dry run
 *   node scripts/content/calc/interlink.cjs --apply    writes; old rows go to scripts/content/calc/backups/ */
const fs = require('fs')
const env = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter((l) => l.includes('=')).map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')] }))
const sb = require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
const APPLY = process.argv.includes('--apply'), BK = 'scripts/content/calc/backups'
const HREF = { workingHours: 'arbeitszeitrechner', hourlyWage: 'stundenlohnrechner', noticePeriod: 'kuendigungsfrist-rechner', sickPay: 'krankengeld-rechner', severance: 'abfindungsrechner', vacationDays: 'urlaubsanspruch-rechner', compoundInterest: 'zinseszinsrechner', etfPlan: 'etf-sparplan-rechner', vat: 'mwst-rechner', fuelCost: 'spritrechner' }
// article: [calculators, guides]
const PLAN = {
  34: [['noticePeriod'], [682, 680]], 17: [['noticePeriod', 'vacationDays'], [682, 684]], 111: [['noticePeriod'], []], 181: [['noticePeriod', 'hourlyWage'], [684]],
  508: [['workingHours'], [684]], 110: [['workingHours'], []], 510: [['vacationDays', 'sickPay'], [684, 683]], 105: [['vacationDays'], [684]],
  81: [['sickPay'], [683]], 106: [['sickPay'], [683]], 26: [['hourlyWage'], [685]], 635: [['hourlyWage'], [685]], 28: [['hourlyWage', 'vacationDays'], [684]], 31: [['hourlyWage'], [683]],
  509: [['severance', 'noticePeriod'], [682]], 23: [['severance', 'vat'], [686]], 42: [['compoundInterest', 'fuelCost'], [686]],
  38: [['compoundInterest'], [687]], 39: [['etfPlan'], [687]], 138: [['etfPlan'], [687]], 139: [['etfPlan', 'compoundInterest'], [687]], 399: [['etfPlan'], [687]],
  673: [['fuelCost'], []], 664: [['fuelCost'], []],
  572: [['noticePeriod'], [680]], 568: [['noticePeriod'], [680, 681]], 566: [[], [680]], 580: [[], [681]], 574: [[], [681]], 404: [[], [681, 680]],
  419: [[], [679]], 149: [[], [679]], 147: [[], [679]], 157: [[], [679]], 131: [[], [688, 689, 690]], 609: [[], [688]], 611: [[], [689]], 613: [[], [690]],
}
const ONLY = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',')
const MORE = { en: 'Calculators and guides that help here:', de: 'Passende Rechner und Ratgeber:', fr: 'Calculateurs et guides utiles :', ar: 'حاسبات وأدلة مفيدة:', es: 'Calculadoras y guías útiles:', tr: 'Yararlı hesaplayıcılar ve rehberler:', fa: 'ماشین‌حساب‌ها و راهنماهای مفید:', pt: 'Calculadoras e guias úteis:', ru: 'Полезные калькуляторы и статьи:', hi: 'काम के कैलकुलेटर और गाइड:', ur: 'مفید کیلکولیٹر اور گائیڈز:', zh: '相关计算器和指南：', uk: 'Корисні калькулятори та статті:', sq: 'Llogaritës dhe udhëzues të dobishëm:', id: 'Kalkulator dan panduan yang membantu:' }
const messages = {}
const tools = (l) => (messages[l] ??= JSON.parse(fs.readFileSync(`messages/${l}.json`, 'utf8')).landing.tools)
const wait = () => new Promise((r) => setTimeout(r, 220))
;(async () => {
  const titles = {}
  for (const id of [...new Set(Object.values(PLAN).flatMap((p) => p[1]))]) {
    const { data } = await sb.from('articles').select('title,translations').eq('id', id).maybeSingle()
    if (data) titles[id] = Object.fromEntries((data.translations._meta.locales).map((l) => [l, data.translations[l]?.title ?? data.title]))
    else console.log(`guide ${id} is not published yet`)
    await wait()
  }
  let n = 0
  for (const [id, [calcs, guides]] of Object.entries(PLAN)) {
    if (ONLY && !ONLY.includes(id)) continue
    const { data: r, error } = await sb.from('articles').select('id,content,translations').eq('id', id).single()
    if (error) { console.log(id, error.message); continue }
    const locales = r.translations?._meta?.locales ?? [], base = locales.find((l) => !r.translations[l]?.content)
    const done = []
    const put = (text, l) => {
      const lines = [
        ...calcs.filter((k) => !text.includes(`/tools/${HREF[k]})`)).map((k) => `- [${tools(l)[k].name}](/tools/${HREF[k]})${l === 'de' ? '' : `: ${tools(l)[k].desc}`}`),
        ...guides.filter((g) => titles[g]?.[l] && !text.includes(`/articles/${g})`)).map((g) => `- [${titles[g][l].replace(/[[\]]/g, '')}](/articles/${g})`),
      ]
      const at = text.search(/\n## /)
      if (!lines.length || at < 0) return text
      done.push(l)
      return `${text.slice(0, at).trimEnd()}\n\n**${MORE[l]}**\n\n${lines.join('\n')}\n${text.slice(at)}`
    }
    const patch = { content: base ? put(r.content, base) : r.content, translations: { ...r.translations } }
    for (const l of locales) if (r.translations[l]?.content) patch.translations[l] = { ...r.translations[l], content: put(r.translations[l].content, l) }
    if (!done.length) { console.log(`#${id} nothing to add`); await wait(); continue }
    n++
    console.log(`#${id} ${done.length}/${locales.length} languages${base ? `, base ${base}` : ''}`)
    if (APPLY) {
      fs.mkdirSync(BK, { recursive: true }); fs.writeFileSync(`${BK}/${id}.json`, JSON.stringify(r))
      const { error: e } = await sb.from('articles').update(patch).eq('id', id); if (e) console.log('  failed', e.message)
    }
    await wait()
  }
  console.log(`${n} articles ${APPLY ? 'updated' : 'would change'}`)
})()

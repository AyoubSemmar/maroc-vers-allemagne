// node scripts/content/salary-table.cjs <folder with names.json and texts.json> [--live]
// Adds "What is the monthly salary by job?" to article 506, before its fourth section, in every language.
// Medians: Entgeltatlas 2025 data, the same figures as in each salary article.
const fs = require('fs'), path = require('path'), D = process.argv[2], LIVE = process.argv.includes('--live')
const names = JSON.parse(fs.readFileSync(D + '/names.json', 'utf8')), texts = JSON.parse(fs.readFileSync(D + '/texts.json', 'utf8'))
const PAY = {
  health: { 261: 7450, 265: 6152, 267: 5404, 472: 5336, 284: 5205, 468: 4890, 271: 4846, 467: 4670, 264: 4587, 273: 4447, 275: 4438, 466: 4259, 470: 3695, 471: 3576, 269: 3452, 469: 3335, 277: 3329, 465: 3316, 464: 3277, 282: 3063, 280: 2841 },
  office: { 444: 7922, 446: 7420, 473: 7295, 288: 7238, 286: 7084, 297: 6702, 447: 6680, 450: 6578, 294: 6301, 290: 6038, 445: 5924, 448: 5864, 449: 5839, 474: 5731, 301: 5702, 452: 5546, 299: 5189, 305: 4997, 292: 4950, 453: 4572, 309: 4451, 303: 4314, 478: 4180, 451: 4149 },
  trades: { 320: 4573, 462: 4195, 323: 4105, 308: 3935, 463: 3935, 460: 3894, 311: 3884, 315: 3843, 461: 3783, 322: 3755, 313: 3355, 345: 3327 },
  service: { 475: 8050, 330: 4251, 327: 3733, 340: 3382, 325: 3196, 457: 3069, 332: 3018, 334: 2980, 476: 2977, 455: 2976, 458: 2943, 338: 2942, 454: 2922, 336: 2904, 459: 2776, 477: 2652, 456: 2580, 342: 2236 },
}
const sep = (n, c) => String(n).replace(/(\d)(\d{3})$/, `$1${c}$2`)
const fmt = (n, l) => (['de', 'es', 'tr'].includes(l) ? sep(n, '.') + ' €' : ['fr', 'ru', 'uk'].includes(l) ? sep(n, '\u00a0') + ' €' : l === 'pt' ? '€' + sep(n, '.') : l === 'ar' ? sep(n, ',') + ' €' : ['fa', 'ur'].includes(l) ? sep(n, ',') + ' یورو' : '€' + sep(n, ','))
const section = (l) => {
  const t = texts[l], out = [`## ${t.h2}`, '', t.intro, '']
  for (const [f, jobs] of Object.entries(PAY)) {
    const rows = Object.entries(jobs).sort((a, b) => b[1] - a[1]).filter(([id]) => names[id]?.[l])
    if (rows.length) out.push(`### ${t[f]}`, '', `| ${t.col1} | ${t.col2} |`, '|---|---|', ...rows.map(([id, n]) => `| [${names[id][l]}](/articles/${id}) | ${id === '475' ? '> ' : ''}${fmt(n, l)} |`), '')
  }
  return out.concat(`*${t.note}*`, '').join('\n')
}
const env = Object.fromEntries(fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).filter((l) => l.includes('=')).map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')] }))
const sb = require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
;(async () => {
  const { data: r, error } = await sb.from('articles').select('id,content,translations').eq('id', 506).single()
  if (error) throw error
  const tr = { ...r.translations }, up = {}
  for (const l of tr._meta.locales) {
    const src = tr[l]?.content || r.content, parts = src.split(/\n(?=## )/)
    // The first run adds the table as the fifth part, later runs replace it.
    if (parts.length !== 9 && !(parts.length === 10 && parts[4].split('\n')[0] === section(l).split('\n')[0])) throw new Error(`${l}: ${parts.length} parts, table not found`)
    parts.splice(4, parts.length - 9, section(l))
    const content = parts.join('\n')
    if (tr[l]?.content) tr[l] = { ...tr[l], content }; else up.content = content
    console.log(l, (section(l).match(/\]\(\/articles/g) || []).length, 'jobs')
  }
  fs.writeFileSync(D + '/section-check.md', ['en', 'ar', 'ru', 'fa'].map(section).join('\n\n'))
  if (!LIVE) return console.log('dry run')
  const B = path.join(require('os').homedir(), 'OneDrive/Bureau/GoGermany backups/articles-before-set-titles')
  fs.writeFileSync(path.join(B, `506-table-${Date.now()}.json`), JSON.stringify(r))
  const { error: e } = await sb.from('articles').update({ ...up, translations: tr }).eq('id', 506)
  console.log(e ? 'NOT SAVED ' + e.message : 'saved')
})()

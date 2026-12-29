// B1 lessons and homework through the Claude API (approved by the owner on 2026-12-29, promotional credit only, hard limit below).
//   node --env-file=.env.local scripts/content/course/plan/api-b1.mjs terms uk,hi
//   … one    translate uk b1-30          direct call (test)
//   … submit translate uk,hi 4,5         batch (half price); parts as in B1-PARTS.md, or lesson ids
//   … submit homework uk,hi all
//   … collect                            fetches every finished batch and writes the files
//   … cost
import fs from 'node:fs'
import Anthropic from '@anthropic-ai/sdk'

const LIMIT = 90
const P = 'scripts/content/course/plan/', D = 'lib/german-data/deep/', H = 'scripts/content/course/homework/B1/'
const LEDGER = P + 'api-ledger.json'
const NAMES = { ar: 'Arabic', fr: 'French', es: 'Spanish', tr: 'Turkish', fa: 'Persian', de: 'German (very simple German, the learner reads the explanations in German)', pt: 'Portuguese (Brazil)', ru: 'Russian', uk: 'Ukrainian', hi: 'Hindi', ur: 'Urdu', zh: 'Simplified Chinese', sq: 'Albanian', id: 'Indonesian' }
const PRICE = { 'claude-opus-5-6': [4, 20, 0.2], 'claude-sonnet-5-6': [2, 10, 0.1] }
const STRONG = ['fa', 'de', 'tr', 'ar']
const read = (f) => fs.readFileSync(f, 'utf8')
const json = (f) => JSON.parse(read(f))
const load = () => (fs.existsSync(LEDGER) ? json(LEDGER) : { spent: 0, batches: [], calls: [] })
let ledger = load()
const save = () => fs.writeFileSync(LEDGER, JSON.stringify(ledger, null, 1) + '\n')
// several calls can run at the same time: always add to the newest state of the file
const paid = (entry) => { ledger = load(); ledger.spent += entry.cost; ledger.calls.push(entry); save() }
const client = new Anthropic({ maxRetries: 3, timeout: 20 * 60 * 1000 })
const PARTS = Object.fromEntries([...read(P + 'B1-PARTS.md').matchAll(/^- (\d): (.*)$/gm)].map((m) => [m[1], m[2].match(/b1-\d\d/g)]))
const ALL = Object.values(PARTS).flat()
const ids = (s) => s === 'all' ? ALL : s.split(',').flatMap((x) => PARTS[x] ?? [x])
const cost = (model, u, half) => {
  const [i, o, c] = PRICE[model]
  const w = u.cache_creation ?? {}
  const write = (w.ephemeral_1h_input_tokens ?? 0) * i * 2 + (w.ephemeral_5m_input_tokens ?? 0) * i * 1.25
  return ((u.input_tokens * i + write + (u.cache_read_input_tokens ?? 0) * c + u.output_tokens * o) / 1e6) * (half ? 0.5 : 1)
}

// every text of a file with its place
function strings(o, at = '', out = []) {
  if (typeof o === 'string') { if (o) out.push({ at, text: o }) }
  else if (Array.isArray(o)) o.forEach((v, i) => strings(v, `${at}[${i}]`, out))
  else if (o && typeof o === 'object') for (const k of Object.keys(o)) strings(o[k], at ? `${at}.${k}` : k, out)
  return out
}
const steps = (at) => at.match(/[^.[\]]+/g).map((x) => (/^\d+$/.test(x) ? +x : x))
const get = (o, at) => steps(at).reduce((a, k) => a?.[k], o)
function put(o, at, v) {
  const s = steps(at), last = s.pop(), box = s.reduce((a, k) => a[k], o)
  if (v === '' && last === 'note') delete box[last]
  else box[last] = v
}

const PLACES = `How the places (at="…") are to be read:
- checks[n] = [task, why the right answer is right, why wrong option 1 is wrong, why wrong option 2 is wrong]; the wrong options stand in the German file in the order of its "options", the right answer left out.
- practice[n] = [task, explanation]; words[n] = [meaning, translation of the example]; tableCells and head = table texts; note = comparison with the learner's own language.`
const rules = (loc) => `${read(P + 'TRANSLATE.md').replace(/Write each file with a script[\s\S]*?## Homework/, '## Homework')}
${loc === 'ar' ? read(P + 'TRANSLATE-AR.md') : ''}
# What is special to B1
${read(P + 'B1-PARTS.md').match(/Mistakes that were found[\s\S]*?The German sentence decides[^\n]*/)[0]}

# Fixed terms for ${NAMES[loc]}
${read(`${P}terms-${loc}.md`)}

${PLACES}
You work without files or tools here: everything you need is in this conversation. Ignore instructions above about scripts, checkers, folders, git and final messages.`

const MODES = {
  translate: {
    src: (id) => D + id + '.en.json', out: (id, l) => `${D}${id}.${l}.json`, base: (id) => D + id + '.json',
    model: (l) => (STRONG.includes(l) ? 'claude-opus-5-6' : 'claude-sonnet-5-6'), guess: 26000,
    sample: true,
    ask: (l) => `Write this lesson in ${NAMES[l]}. Answer only with every text of the English file, in the same order, each as <s id="…">text</s>, nothing before, between or after. No text may be missing. Texts that are only German stay as they are. A "note" without use for speakers of your language: <s id="…"></s>. Before you answer, compare each text with the German lesson: meaning, person, who is meant.`,
  },
  check: {
    src: (id) => D + id + '.en.json', out: (id, l) => `${D}${id}.${l}.json`, base: (id) => D + id + '.json',
    model: () => 'claude-opus-5-6', guess: 14000,
    ask: (l) => `You are a native speaker of ${NAMES[l]} who teaches German. A weaker model wrote the ${l} texts. Read all of them critically next to the German lesson and the English original and correct what is wrong: meaning, a "why wrong" text on the wrong option, wrong or inconsistent terms, wrong agreement, form of address, sentences only for men, word-for-word sentences that a learner would not understand or that nobody would say, untrue notes about ${l}, a task or hint that gives the answer away, German that was changed or translated, English left over, German not in „…“ or bold as in the original. Do not rewrite what is already good. Answer only with the corrected texts, each complete, as <s id="…">whole corrected text</s>, and at the end <report>number of real mistakes; the worst one in at most 25 words; a mistake in the German or English original if you are sure, with its place</report>.`,
  },
  homework: {
    src: (id) => H + id + '.en.json', out: (id, l) => `${H}${id}.${l}.json`, base: (id) => H + id + '.json',
    model: (l) => (STRONG.includes(l) ? 'claude-opus-5-6' : 'claude-sonnet-5-6'), guess: 5000,
    ask: (l) => `Translate this homework into ${NAMES[l]} (section "Homework" of the rules). Answer only with every text of the English file, in the same order, each as <s id="…">text</s>, nothing before, between or after. No text may be missing.`,
  },
  homeworkcheck: {
    src: (id) => H + id + '.en.json', out: (id, l) => `${H}${id}.${l}.json`, base: (id) => H + id + '.json',
    model: () => 'claude-opus-5-6', guess: 5000,
    ask: (l) => `You are a native speaker of ${NAMES[l]} who teaches German. A weaker model wrote the ${l} texts of this homework. Read them critically next to the German and the English and correct what is wrong: meaning, who is meant, terms, agreement, form of address, word-for-word sentences, a question that gives the answer away or can be misunderstood, a missing point of the writing task. Answer only with the corrected texts, each complete, as <s id="…">whole corrected text</s>, and at the end <report>number of real mistakes; the worst one in at most 25 words</report>.`,
  },
}

function request(mode, loc, id) {
  const m = MODES[mode], list = strings(json(m.src(id)))
  const system = [{ type: 'text', text: rules(loc) }]
  if (m.sample) system[0].text += `\n\n# Model of style: a finished lesson in ${NAMES[loc]}\n${read(`${D}b1-20.${loc}.json`)}`
  system[0].cache_control = { type: 'ephemeral', ttl: '1h' }
  const now = mode.endsWith('check') ? json(m.out(id, loc)) : null
  const body = list.map((s, i) => now
    ? `<s id="${i}" at="${s.at}"><en>${s.text}</en><${loc}>${get(now, s.at) ?? ''}</${loc}></s>`
    : `<s id="${i}" at="${s.at}">${s.text}</s>`).join('\n')
  return {
    model: m.model(loc), max_tokens: 64000, output_config: { effort: process.env.EFFORT ?? (mode.endsWith('check') ? 'high' : 'medium') }, system,
    messages: [{ role: 'user', content: `<german_lesson id="${id}">\n${read(m.base(id))}\n</german_lesson>\n\n<texts>\n${body}\n</texts>\n\n${m.ask(loc)}` }],
  }
}
const guess = (mode, loc, r) => {
  const [i, o] = PRICE[r.model]
  return (((r.system[0].text.length + r.messages[0].content.length) / 2.6) * i + MODES[mode].guess * o) / 1e6
}

function apply(mode, loc, id, msg) {
  if (msg.stop_reason !== 'end_turn') return `stop: ${msg.stop_reason}`
  const text = msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('')
  const m = MODES[mode], en = json(m.src(id)), list = strings(en)
  const got = new Map([...text.matchAll(/<s id="(\d+)"[^>]*>([\s\S]*?)<\/s>/g)].map((x) => [+x[1], x[2]]))
  const check = mode.endsWith('check')
  const out = check ? json(m.out(id, loc)) : structuredClone(en)
  let n = 0
  for (const [i, s] of list.entries()) {
    if (!got.has(i)) { if (check) continue; return `text ${i} (${s.at}) is missing` }
    const v = got.get(i)
    if (v === '' && !s.at.endsWith('.note')) return `text ${i} (${s.at}) is empty`
    if (check && get(out, s.at) === undefined && !s.at.endsWith('.note')) return `place ${s.at} does not exist`
    if (/<\/?(en|s|[a-z]{2})>/.test(v)) return `text ${i} contains a tag`
    if (get(out, s.at) !== v) n++
    put(out, s.at, v)
  }
  fs.writeFileSync(m.out(id, loc), JSON.stringify(out, null, 1) + '\n')
  return `ok, ${n} texts${check ? ' corrected; ' + (text.match(/<report>([\s\S]*?)<\/report>/)?.[1].replace(/\s+/g, ' ').trim() ?? 'no report') : ''}`
}

const [cmd, a, b, c] = process.argv.slice(2)
// owner, 2026-12-29: the API only translates; planning, original lessons and checks run in the normal session
if (cmd === 'terms' || (['one', 'submit'].includes(cmd) && !['translate', 'homework'].includes(a))) { console.log('not allowed: the API is only for translation'); process.exit(1) }
const reserved = () => ledger.batches.filter((x) => !x.done).reduce((s, x) => s + x.guess, 0)
const room = (need) => { if (ledger.spent + reserved() + need > LIMIT) { console.log(`STOP: limit. spent ${ledger.spent.toFixed(2)}, reserved ${reserved().toFixed(2)}, this ${need.toFixed(2)}`); process.exit(1) } }

if (cmd === 'cost') console.log(`spent $${ledger.spent.toFixed(2)}, reserved $${reserved().toFixed(2)}, limit $${LIMIT}`)

if (cmd === 'one') {
  const r = request(a, b, c), g = guess(a, b, r); room(g)
  const msg = await client.messages.stream(r).finalMessage()
  const cc = cost(r.model, msg.usage, false); paid({ mode: a, loc: b, id: c, cost: cc })
  fs.writeFileSync(P + 'tmp-api-last.txt', msg.content.filter((x) => x.type === 'text').map((x) => x.text).join(''))
  console.log(a, b, c, apply(a, b, c, msg), `| in ${msg.usage.input_tokens} cached ${msg.usage.cache_read_input_tokens} written ${msg.usage.cache_creation_input_tokens} out ${msg.usage.output_tokens} | $${cc.toFixed(3)} (guess ${g.toFixed(3)})`)
}

if (cmd === 'terms') {
  room(0.2 * a.split(',').length)
  const b1 = (l) => read(`${P}terms-${l}.md`).split('\n').filter((x) => /B1/.test(x) || /^- /.test(x)).slice(-45).join('\n')
  await Promise.all(a.split(',').map(async (l) => {
    const msg = await client.messages.stream({
      model: 'claude-opus-5-6', max_tokens: 16000, output_config: { effort: 'medium' },
      messages: [{ role: 'user', content: `Several people translate a German course (level B1) into ${NAMES[l]} at the same time and must use the same terms. Fixed so far for ${NAMES[l]}:\n<terms>\n${read(`${P}terms-${l}.md`)}\n</terms>\n\nThese are the lines other languages needed for B1:\n<french>\n${b1('fr')}\n</french>\n<spanish>\n${b1('es')}\n</spanish>\n<turkish>\n${b1('tr')}\n</turkish>\n\nWrite the lines still missing for ${NAMES[l]}: grammar terms, exam words (Modul, Antwortbogen, Aufgabenblatt, bestehen, Sprachbausteine, Lückentext), and words for offices, flat, job, payslip, contract, hospital, nursing, school, recognition of qualifications, citizenship. One line per group, "- B1: German = ${l}; German = ${l}; …", the usual word of the country, German kept where no word exists (Jobcenter, Familienkasse) with a short explanation. At most 14 lines, only the lines, no comments.` }],
    }).finalMessage()
    const cc = cost('claude-opus-5-6', msg.usage, false); paid({ mode: 'terms', loc: l, cost: cc })
    const t = msg.content.filter((x) => x.type === 'text').map((x) => x.text).join('').trim()
    fs.appendFileSync(`${P}terms-${l}.md`, `\n\n## B1, fixed for all later lessons\n${t}\n`)
    console.log(l, msg.stop_reason, t.split('\n').length, 'lines', `$${cc.toFixed(3)}`)
  }))
}

if (cmd === 'submit') {
  const jobs = b.split(',').flatMap((l) => ids(c).map((id) => ({ l, id })))
    .filter(({ l, id }) => a.endsWith('check') ? fs.existsSync(MODES[a].out(id, l)) : !fs.existsSync(MODES[a].out(id, l)))
  const requests = jobs.map(({ l, id }) => ({ custom_id: `${a}_${l}_${id}`, params: request(a, l, id) }))
  if (!requests.length) { console.log('nothing to do'); process.exit() }
  const g = requests.reduce((s, r, i) => s + guess(a, jobs[i].l, r.params), 0) / 2
  room(g)
  const batch = await client.messages.batches.create({ requests })
  ledger.batches.push({ id: batch.id, mode: a, locs: b, what: c, n: requests.length, guess: g, at: new Date().toISOString() }); save()
  console.log(`${batch.id}: ${requests.length} requests, estimate $${g.toFixed(2)}, spent so far $${ledger.spent.toFixed(2)}`)
}

if (cmd === 'collect') {
  for (const x of ledger.batches.filter((y) => !y.done)) {
    const s = await client.messages.batches.retrieve(x.id)
    if (s.processing_status !== 'ended') { console.log(x.mode, x.locs, x.what, s.processing_status, JSON.stringify(s.request_counts)); continue }
    let sum = 0; x.results = []
    for await (const r of await client.messages.batches.results(x.id)) {
      const [mode, l, id] = r.custom_id.split('_')
      if (r.result.type !== 'succeeded') { x.results.push(`${l} ${id}: ${r.result.type} ${JSON.stringify(r.result.error ?? '').slice(0, 200)}`); continue }
      sum += cost(MODES[mode].model(l), r.result.message.usage, true)
      x.results.push(`${l} ${id}: ${apply(mode, l, id, r.result.message)}`)
    }
    x.done = true; x.cost = sum; ledger.spent += sum; save()
    console.log(`${x.mode} ${x.locs} ${x.what}: $${sum.toFixed(2)} (estimate ${x.guess.toFixed(2)})`)
    for (const r of x.results) if (!/: ok, \d+ texts$/.test(r)) console.log('  ' + r.slice(0, 330))
  }
  console.log(`spent $${ledger.spent.toFixed(2)} of $${LIMIT}`)
}

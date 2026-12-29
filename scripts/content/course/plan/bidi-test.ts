import { splitDirections } from '../../../../components/learn-german/BidiText'
import { readFileSync } from 'node:fs'
const t = JSON.parse(readFileSync(`lib/german-data/deep/${process.argv[2]}.ar.json`, 'utf8'))
for (const s of t.steps.slice(0, 5)) console.log(splitDirections(s.text.replace(/\*\*/g, '')).filter((p) => p.ltr).map((p) => `[${p.text}]`).join(' '), '\n')

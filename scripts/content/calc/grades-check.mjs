import { createJiti } from 'jiti'
const g = await createJiti(import.meta.url, { alias: { '@': process.cwd() } }).import('../../../app/[locale]/tools/german-grade-calculator/grades.ts')
const c = (m, p, x) => g.cutGrade(g.germanGrade(m, p, x))
console.log('14/16/12 of 20:', c(20, 10, 14), c(20, 10, 16), c(20, 10, 12), '| 80%:', c(100, 40, 80), c(100, 50, 80), c(100, 35, 80))
for (const k of Object.keys(g.SAMPLES)) { const p = g.PRESETS.find((x) => x.key === k); console.log(k, p.max, p.pass, g.SAMPLES[k].map((x) => c(p.max, p.pass, x)).join(' ')) }

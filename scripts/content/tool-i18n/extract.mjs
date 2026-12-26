// Collects every English text of the en/fr/ar tools, per tool.
//   node scripts/content/tool-i18n/extract.mjs > <file>   (prints JSON)
// Texts are found in objects that have en, fr and ar, and in calls of small
// helpers that take exactly three texts, such as M('..', '..', '..').
import ts from 'typescript'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const TOOLS = 'app/[locale]/tools'
// onlyEn: texts without French and Arabic beside them (the newer tools).
const out = {}, onlyEn = {}, problems = []
const add = (tool, s) => { if (s.trim() && !/^[a-z]{2}-[A-Z]{2}$/.test(s) && !out[tool].includes(s)) out[tool].push(s) }

function texts(tool, node, file, src) {
  if (ts.isAsExpression(node) || ts.isParenthesizedExpression(node)) return texts(tool, node.expression, file, src)
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return add(tool, node.text)
  if (ts.isObjectLiteralExpression(node)) return node.properties.forEach((p) => p.initializer && texts(tool, p.initializer, file, src))
  if (ts.isArrayLiteralExpression(node)) return node.elements.forEach((e) => texts(tool, e, file, src))
  problems.push(`${file}:${src.getLineAndCharacterOfPosition(node.getStart()).line + 1} ${node.getText().slice(0, 110).replace(/\s+/g, ' ')}`)
}
function scan(tool, file) {
  const src = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const visit = (n) => {
    if (ts.isObjectLiteralExpression(n)) {
      const by = Object.fromEntries(n.properties.filter((p) => p.name && p.initializer).map((p) => [p.name.getText(), p.initializer]))
      if (by.en && by.fr && by.ar) return texts(tool, by.en, file, src)
      if (by.en && n.properties.length === 1) {
        const before = new Set(out[tool])
        texts(tool, by.en, file, src)
        onlyEn[tool] = [...(onlyEn[tool] ?? []), ...out[tool].filter((s) => !before.has(s))]
        return
      }
    }
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text.length <= 2 && n.arguments.length === 3
      && n.arguments.every((a) => ts.isStringLiteral(a) || ts.isNoSubstitutionTemplateLiteral(a))) return add(tool, n.arguments[0].text)
    ts.forEachChild(n, visit)
  }
  visit(src)
}
for (const d of readdirSync(TOOLS, { withFileTypes: true })) {
  if (!d.isDirectory()) continue
  const files = readdirSync(join(TOOLS, d.name), { recursive: true }).filter((f) => /\.tsx?$/.test(f)).map((f) => join(TOOLS, d.name, f))
  if (!files.some((f) => readFileSync(f, 'utf8').includes('pick3'))) continue
  out[d.name] = []
  files.forEach((f) => scan(d.name, f))
}
out.shared = []
for (const f of ['lib/toolStrings.ts', 'components/tools/ToolHero.tsx', 'components/seo/Tool3Seo.tsx', 'components/tools/CalcPage.tsx', 'components/tools/calc/YearTable.tsx']) if (existsSync(f)) scan('shared', f)
out.hub = []
scan('hub', join(TOOLS, 'page.tsx'))
export { out, onlyEn, problems }
if (process.argv[1].endsWith('extract.mjs')) {
console.log(JSON.stringify(out, null, 1))
console.error(Object.entries(out).map(([k, v]) => `${k}: ${v.length} texts, ${v.join(' ').length} characters`).join('\n'))
if (problems.length) console.error('NOT PLAIN TEXT:\n' + problems.join('\n'))
}

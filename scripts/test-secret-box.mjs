// Checks lib/admin/secret-box.ts. Run: node scripts/test-secret-box.mjs
process.env.AFFILIATE_SECRET_KEY = 'test-key-one'
const { seal, open } = await import('../lib/admin/secret-box.ts')
let bad = 0
const is = (name, ok) => { if (!ok) { bad++; console.log('WRONG', name) } }
for (const text of ['simple', ' spaces kept ', 'üöä كلمة 密码 🔑', 'x'.repeat(500), 'a:b:c']) is(text.slice(0, 12), open(seal(text, 'row-1'), 'row-1') === text)
const s = seal('hello-password', 'row-1')
is('text is hidden', !s.includes('hello') && !Buffer.from(s.split(':')[3], 'base64').toString().includes('hello'))
is('differs every time', s !== seal('hello-password', 'row-1'))
is('other row is refused', open(s, 'row-2') === null)
is('changed text is refused', open(s.slice(0, -4) + (s.endsWith('AAA=') ? 'BBB=' : 'AAA='), 'row-1') === null)
is('nonsense is refused', open('nonsense', 'row-1') === null)
process.env.AFFILIATE_SECRET_KEY = 'test-key-two'
is('other key is refused', open(s, 'row-1') === null)
console.log(bad ? `${bad} WRONG` : 'all password checks passed')

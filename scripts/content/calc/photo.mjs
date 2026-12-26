// Pick a guide photo by eye.  node --env-file=.env.local scripts/content/calc/photo.mjs find "<query>" out.jpg   |   set <articleId> "<query>" <photoId>
import sharp from 'sharp'
import { createClient } from '@supabase/supabase-js'
import { makePexelsImage, pexelsIdFromUrl } from '../../pexels-image.mjs'
const [mode, a, b, c] = process.argv.slice(2), sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const search = async (q) => (await (await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=80&orientation=landscape`, { headers: { Authorization: process.env.PEXELS_API_KEY } })).json()).photos
const { data } = await sb.from('articles').select('image_url'), used = new Set(data.map((r) => pexelsIdFromUrl(r.image_url)).filter(Boolean))
if (mode === 'find') {
  const list = (await search(a)).filter((p) => !used.has(String(p.id))).slice(0, 12)
  const tiles = await Promise.all(list.map(async (p, i) => ({ input: await sharp(Buffer.from(await (await fetch(p.src.medium)).arrayBuffer())).resize(300, 170).toBuffer(), left: (i % 4) * 305, top: Math.floor(i / 4) * 175 })))
  await sharp({ create: { width: 1220, height: 525, channels: 3, background: '#fff' } }).composite(tiles).jpeg().toFile(b)
  console.log(list.map((p, i) => `${i + 1}:${p.id}`).join(' '))
} else {
  // Everything except the chosen photo counts as used, so the normal upload step takes exactly this one.
  const all = await search(b); if (!all.some((p) => String(p.id) === c)) throw new Error('photo not in the first 80 results')
  for (const p of all) if (String(p.id) !== c) used.add(String(p.id))
  const url = await makePexelsImage({ slug: `guide-${a}`, title: b, imageQuery: b, category: 'x' }, sb, { usedIds: used })
  if (pexelsIdFromUrl(url) !== c) throw new Error('other photo taken: ' + url)
  const { error } = await sb.from('articles').update({ image_url: url }).eq('id', a); console.log(a, error?.message ?? url.split('/').pop())
}

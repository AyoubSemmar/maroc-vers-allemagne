// Guide 688: the shop's halal certificate dates from 2020, say so.  node --env-file=.env.local scripts/content/calc/fix-688.mjs [--apply]
import fs from 'node:fs'
import { createClient } from '@supabase/supabase-js'
const FIX = {
  en: ['Shows a halal certificate of its döner producer', 'Shows a 2020 halal certificate of its döner producer; ask for the current one'],
  de: ['Zeigt ein Halal-Zertifikat seines Dönerproduzenten', 'Zeigt ein Halal-Zertifikat seines Dönerproduzenten von 2020; fragen Sie nach dem aktuellen'],
  fr: ['Affiche un certificat halal de son producteur de döner', 'Affiche un certificat halal de 2020 de son producteur de döner ; demandez le certificat actuel'],
  tr: ['Döner üreticisinin helal sertifikasını gösteriyor', 'Döner üreticisinin 2020 tarihli helal sertifikasını gösteriyor; güncel olanı sorun'],
  ar: ['يعرض شهادة حلال لمنتج الدونر الخاص به', 'يعرض شهادة حلال من عام 2020 لمنتج الدونر الخاص به؛ اسأل عن الشهادة الحالية'],
  ur: ['اپنے döner بنانے والے کا حلال سرٹیفکیٹ دکھاتا ہے', 'اپنے döner بنانے والے کا 2020 کا حلال سرٹیفکیٹ دکھاتا ہے؛ موجودہ سرٹیفکیٹ کا پوچھیں'],
}
const apply = process.argv.includes('--apply')
const swap = (text, l) => { const [a, b] = FIX[l]; if (text.split(a).length !== 2) throw new Error(`${l}: sentence not found exactly once`); return text.replace(a, () => b) }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
const { data, error } = await sb.from('articles').select('content,translations').eq('id', 688).single()
if (error) throw error
const content = swap(data.content, 'ar'), translations = structuredClone(data.translations)
for (const l of Object.keys(FIX)) if (translations[l]?.content) { translations[l].content = swap(translations[l].content, l); console.log(l, 'ok') }
if (apply) {
  fs.mkdirSync('scripts/content/calc/backups', { recursive: true }); fs.writeFileSync('scripts/content/calc/backups/688.json', JSON.stringify(data))
  const r = await sb.from('articles').update({ content, translations }).eq('id', 688); if (r.error) throw r.error
}
console.log(apply ? 'updated' : 'dry run, nothing changed')

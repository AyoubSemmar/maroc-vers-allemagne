// node dump.cjs <ids> <locales> <outDir>: one article at a time, writes <outDir>/<id>/<loc>.json (title, summary, content, faqs)
const fs=require('fs'),{createClient}=require('@supabase/supabase-js')
for(const l of fs.readFileSync('.env.local','utf8').split(/\r?\n/)){const i=l.indexOf('=');if(i>0)process.env[l.slice(0,i).trim()]=l.slice(i+1).trim().replace(/^["']|["']$/g,'')}
const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
const [ids,locs,out]=process.argv.slice(2)
;(async()=>{for(const id of ids.split(',')){const {data:a,error}=await db.from('articles').select('*').eq('id',id).single();if(error){console.log(id,error.message);continue}
 const tr=a.translations||{};fs.mkdirSync(`${out}/${id}`,{recursive:true})
 for(const l of locs.split(',')){const t=tr[l]?.content?tr[l]:(l==='ar'||l==='en')?{title:a.title,summary:a.summary,content:a.content,faqs:a.faqs}:null
  if(t)fs.writeFileSync(`${out}/${id}/${l}.json`,JSON.stringify({title:t.title,summary:t.summary,content:t.content,faqs:t.faqs},null,1))}
 console.log(id,JSON.stringify(tr._meta).slice(0,200),Object.keys(tr).join(),'| base:',a.title.slice(0,50));await new Promise(r=>setTimeout(r,250))}})()

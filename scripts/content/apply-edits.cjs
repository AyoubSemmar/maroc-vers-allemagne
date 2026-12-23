// node scripts/out/map/jan/apply.cjs [--live] [--only=1,2]   find/replace edits, one row at a time, backup first
const fs=require('fs');const D='scripts/out/map/jan/';const LIVE=process.argv.includes('--live');const only=(process.argv.find(a=>a.startsWith('--only='))||'').slice(7).split(',').filter(Boolean);
const env=Object.fromEntries(fs.readFileSync('.env.local','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>{const i=l.indexOf('=');return[l.slice(0,i).trim(),l.slice(i+1).trim().replace(/^["']|["']$/g,'')]}));
const sb=require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
const isAr=s=>{const l=(s.match(/\p{L}/gu)||[]).length||1;return (s.match(/[\u0600-\u06FF]/g)||[]).length/l>.3};
const by={};for(const p of[1,2,3])for(const e of JSON.parse(fs.readFileSync(D+`en/out-${p}.json`)))(by[e.id]??=[]).push({...e,loc:'en'});
for(const f of fs.readdirSync(D+'loc').filter(f=>/^out-.*\.json$/.test(f)))for(const e of JSON.parse(fs.readFileSync(D+'loc/'+f)))(by[e.id]??=[]).push(e);
const edit=(o,e)=>{const r=t=>{const n=String(t).split(e.find).length-1;if(n!==1)throw new Error(`${e.loc}/${e.key} find x${n}`);return String(t).replace(e.find,()=>e.replace)};const k=e.key;
 if(k==='title'||k==='summary'){o[k]=r(o[k]);return}const i=+k.slice(1);if(k[0]==='c'){const L=o.content.split('\n');L[i]=r(L[i]);o.content=L.join('\n');return}
 const f={...o.faqs[i]};const kk=k[0]==='q'?(f.q!=null?'q':'question'):(f.a!=null?'a':'answer');f[kk]=r(f[kk]);o.faqs=o.faqs.slice();o.faqs[i]=f};
(async()=>{fs.mkdirSync(D+'backups',{recursive:true});let ok=0,bad=0,ne=0;for(const id of Object.keys(by).filter(i=>!only.length||only.includes(i))){
 const{data:r,error}=await sb.from('articles').select('id,title,summary,content,faqs,translations').eq('id',id).single();if(error){console.log(id,error.message);bad++;continue}
 try{const b=isAr(r.content)?'ar':'en';const base={title:r.title,summary:r.summary,content:r.content,faqs:r.faqs};const tr={...r.translations};const locs=new Set();
  for(const e of by[id]){let o=e.loc===b?base:(tr[e.loc]&&(tr[e.loc]=locs.has(e.loc)?tr[e.loc]:{...tr[e.loc]}));if(!o||!o.content)throw new Error('no locale '+e.loc);locs.add(e.loc);edit(o,e);ne++}
  const up={};if(locs.has(b))Object.assign(up,base);if([...locs].some(l=>l!==b))up.translations=tr;
  if(LIVE){const bf=D+'backups/'+id+'.json';if(!fs.existsSync(bf))fs.writeFileSync(bf,JSON.stringify(r));const{error:e2}=await sb.from('articles').update(up).eq('id',id);if(e2)throw new Error(e2.message);await new Promise(s=>setTimeout(s,250))}
  ok++;console.log(`#${id} ${LIVE?'ok':'[dry]'} ${by[id].length} edits [${[...locs].join(',')}]`)}catch(x){bad++;console.log(`#${id} FAIL ${x.message}`)}}
 console.log('DONE ok',ok,'fail',bad,'edits',ne)})();

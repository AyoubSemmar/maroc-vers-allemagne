// node scripts/content/errata/apply.cjs [--live]   puts out/<lang>.json and the English lines into the articles; backup first, one row at a time
const fs=require('fs');const D='scripts/content/errata/',LIVE=process.argv.includes('--live');const env=Object.fromEntries(fs.readFileSync('.env.local','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>{const i=l.indexOf('=');return[l.slice(0,i).trim(),l.slice(i+1).trim().replace(/^["']|["']$/g,'')]}));
const sb=require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
const by={};for(const f of fs.readdirSync(D+'tasks')){const L=f.slice(0,-5),t=JSON.parse(fs.readFileSync(D+'tasks/'+f)),o=JSON.parse(fs.readFileSync(D+'out/'+f));
 for(const x of t){const n=o.find(y=>y.id===x.id&&y.key===x.key).new;(by[x.id]??=[]).push({L,key:x.key,old:x.old,new:n});if(L==='de')by[x.id].push({L:'en',key:x.key,old:x.en_old,new:x.en_new})}}
const set=(o,e)=>{const i=+e.key.slice(1);if(e.key[0]==='c'){const l=o.content.split('\n');if(l[i]!==e.old)throw new Error(`${e.L}/${e.key} changed meanwhile`);l[i]=e.new;o.content=l.join('\n');return}
 const f={...o.faqs[i]},k=f.a!=null?'a':'answer';if(f[k]!==e.old)throw new Error(`${e.L}/${e.key} changed meanwhile`);f[k]=e.new;o.faqs=o.faqs.slice();o.faqs[i]=f};
(async()=>{fs.mkdirSync(D+'backups',{recursive:true});let ok=0,bad=0,n=0;for(const id of Object.keys(by)){const{data:r,error}=await sb.from('articles').select('id,title,summary,content,faqs,translations').eq('id',id).single();if(error){console.log(id,error.message);bad++;continue}
 try{const base={content:r.content,faqs:r.faqs},tr={...r.translations},seen=new Set();
  for(const e of by[id]){let o;if(e.L==='ar')o=base;else{if(!seen.has(e.L))tr[e.L]={...tr[e.L]};o=tr[e.L]}seen.add(e.L);set(o,e);n++}
  if(LIVE){const b=D+'backups/'+id+'.json';if(!fs.existsSync(b))fs.writeFileSync(b,JSON.stringify(r));const{error:e2}=await sb.from('articles').update({content:base.content,faqs:base.faqs,translations:tr}).eq('id',id);if(e2)throw new Error(e2.message)}
  await new Promise(s=>setTimeout(s,250));ok++;console.log(`#${id} ${LIVE?'ok':'dry'} [${[...seen].join(',')}]`)}catch(x){bad++;console.log(`#${id} FAIL ${x.message}`)}}
 console.log('DONE ok',ok,'fail',bad,'lines',n)})();

// node scripts/content/course/apply-homework.cjs <wrong-overlays.json> <backup.json> [--live] : homework corrections, one row at a time.
// Ukrainian, Albanian and Indonesian questions that belong to another task are replaced by the English ones until they are translated.
const fs=require('fs');const LIVE=process.argv.includes('--live');const env=Object.fromEntries(fs.readFileSync('.env.local','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>{const i=l.indexOf('=');return[l.slice(0,i).trim(),l.slice(i+1).trim().replace(/^["']|["']$/g,'')]}));
const sb=require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
const F=JSON.parse(fs.readFileSync('scripts/content/course/homework-fixes.json')),wrong=new Set(JSON.parse(fs.readFileSync(process.argv[2])).map(x=>x.id)),NEW=['uk','sq','id'];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),noNum=s=>typeof s==='string'?s.replace(/\d+(\s*[–-]\s*\d+)?(\s*W[öo]rter)/g,'N$2').trim():s;
(async()=>{const by={};for(const f of F)(by[f.id]??=[]).push(f);const{data:sch,error}=await sb.from('assignments').select('id').eq('skill','schreiben');if(error)throw error;const writing=new Set(sch.map(x=>x.id));
const ids=[...new Set([...Object.keys(by),...wrong,...writing])],backup=[];let ok=0,bad=0,n=0;
for(const id of ids){const{data:r,error:e}=await sb.from('assignments').select('id,title,instructions,content,answer_key,content_i18n,answer_key_i18n').eq('id',id).single();if(e)throw e;const o=JSON.parse(JSON.stringify(r));
 for(const f of by[id]??[]){const ks=f.path.split('.');if(NEW.includes(ks[1])&&(wrong.has(id)||writing.has(id)))continue;let p=r;for(const k of ks.slice(0,-1))p=p?.[k];const k=ks.at(-1);
  if(Array.isArray(f.new)&&f.new[0]?.find!==undefined){let t=p[k],good=true;for(const x of f.new){if(t.split(x.find).length!==2){good=false;break}t=t.replace(x.find,()=>x.replace)}if(good){p[k]=t;ok++}else{bad++;console.log('NO',r.title,f.path)}continue}
  if(p&&eq(p[k],f.old)){p[k]=f.new;ok++}else if(p&&noNum(p[k])===noNum(f.old)){const nums=p[k].match(/\d+(\s*[–-]\s*\d+)?(?=\s*W[öo]rter)/g)||[];let i=0;p[k]=f.new.replace(/\d+(\s*[–-]\s*\d+)?(?=\s*W[öo]rter)/g,m=>nums[i++]??m);ok++}else{bad++;console.log('NO',r.title,f.path,JSON.stringify(p?.[k])?.slice(0,80))}}
 for(const l of NEW){if(writing.has(id)){if(r.content_i18n)delete r.content_i18n[l];if(r.answer_key_i18n)delete r.answer_key_i18n[l]}else if(wrong.has(id)){if(r.content_i18n?.en)r.content_i18n[l]=r.content_i18n.en;if(r.answer_key_i18n?.en)r.answer_key_i18n[l]=r.answer_key_i18n.en}}
 const patch={};for(const k of['instructions','content','answer_key','content_i18n','answer_key_i18n'])if(!eq(r[k],o[k]))patch[k]=r[k];
 if(!Object.keys(patch).length)continue;n++;backup.push(o);if(LIVE){fs.writeFileSync(process.argv[3],JSON.stringify(backup));const{error:u}=await sb.from('assignments').update(patch).eq('id',id);if(u)throw u}await new Promise(z=>setTimeout(z,60))}
console.log(ids.length,'rows read,',n,'changed,',ok,'corrections fit,',bad,'not',LIVE?'(saved)':'(dry run)')})();

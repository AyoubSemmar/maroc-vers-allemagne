// Cache the English text of every live article locally, one row at a time (never bulk-select translations).
// node scripts/content/cache-live-en.cjs → scripts/out/map/live-en/<id>.json
const fs=require('fs');const env=Object.fromEntries(fs.readFileSync('.env.local','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>{const i=l.indexOf('=');return[l.slice(0,i).trim(),l.slice(i+1).trim().replace(/^["']|["']$/g,'')]}));
const sb=require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
const ids=fs.readFileSync('scripts/out/map/link-targets.tsv','utf8').split(/\r?\n/).map(l=>l.split('\t')[0]).filter(x=>/^\d+$/.test(x));const D='scripts/out/map/live-en';fs.mkdirSync(D,{recursive:true});
(async()=>{let n=0,bad=0;for(const id of ids){const{data,error}=await sb.from('articles').select('id,title,summary,content,faqs,en:translations->en').eq('id',id).single();if(error){bad++;console.log(id,error.message);if(bad>5)break;continue}
const e=data.en||data;fs.writeFileSync(`${D}/${id}.json`,JSON.stringify({title:e.title,summary:e.summary,content:e.content,faqs:e.faqs}));n++;await new Promise(r=>setTimeout(r,250))}console.log('cached',n,'errors',bad)})();

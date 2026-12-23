// node scripts/content/set-category.cjs <id>=<category> …   prints old and new value
const fs=require('fs');const env=Object.fromEntries(fs.readFileSync('.env.local','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>{const i=l.indexOf('=');return[l.slice(0,i).trim(),l.slice(i+1).trim().replace(/^["']|["']$/g,'')]}));
const sb=require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
(async()=>{for(const a of process.argv.slice(2)){const[id,c]=a.split('=');const o=await sb.from('articles').select('category').eq('id',id).single();const u=await sb.from('articles').update({category:c}).eq('id',id).select('id,category').single();console.log(id,o.data?.category,'→',u.data?.category||u.error?.message)}})();

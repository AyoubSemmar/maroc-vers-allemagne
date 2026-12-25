// node scripts/content/views.cjs [days] : page views per article from our own counts (one database call)
const fs=require('fs');const env=Object.fromEntries(fs.readFileSync('.env.local','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>{const i=l.indexOf('=');return[l.slice(0,i).trim(),l.slice(i+1).trim().replace(/^["']|["']$/g,'')]}));
const sb=require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
(async()=>{const{data,error}=await sb.rpc('analytics_top_pages',{p_days:+(process.argv[2]||60),p_limit:1000});if(error){console.log(error.message);process.exit(1)}
const v={};for(const r of data){const m=/\/articles\/(\d+)$/.exec(r.path);if(m)v[m[1]]=(v[m[1]]||0)+Number(r.views)}
if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(v));
console.log(data.length,'paths',Object.keys(v).length,'articles');
const G=[[2,47,72,141,46],[540,541,542],[12,522,523,606],[131,394],[13,528],[93,121,442],[73,525],[190,428],[154,317,153,427],[113,91,621],[414,425,208],[84,401,554],[102,559],[103,562]];
for(const g of G)console.log(g.map(i=>i+':'+(v[i]||0)).join('  '))})();

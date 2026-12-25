// node scripts/content/unlink-merged.cjs <groups.json> [--live] : in each kept article, remove the sentence that links to the page merged into it (all languages)
const fs=require('fs');const LIVE=process.argv.includes('--live');const env=Object.fromEntries(fs.readFileSync('.env.local','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>{const i=l.indexOf('=');return[l.slice(0,i).trim(),l.slice(i+1).trim().replace(/^["']|["']$/g,'')]}));
const sb=require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
// Sentence ends: . ! ? ؟ ۔ । 。 followed by a space or the end (Chinese: no space). Links and "z. B."-like dots stay whole.
function cut(text,ids){const re=new RegExp(`\\]\\(/articles/(${ids.join('|')})\\)`);const gone=[];
 const out=text.split('\n').map(line=>{if(!re.test(line))return line;const m=line.match(/^(\s*(?:[-*]|\d+\.)\s+)?(.*)$/);const parts=m[2].split(/(?<=[!?؟۔।]\s|[。]|(?<![\s.][\p{L}]{1,3})\.\s)/u);
  const keep=parts.filter(p=>{if(re.test(p)){gone.push(p.trim());return false}return true}).join('').trimEnd();return keep?(m[1]||'')+keep:null}).filter(l=>l!==null).join('\n').replace(/\n{3,}/g,'\n\n');return[out,gone]}
(async()=>{for(const g of JSON.parse(fs.readFileSync(process.argv[2]))){const{data:r,error}=await sb.from('articles').select('id,content,faqs,translations').eq('id',g.keep).single();if(error)throw error;
 const tr={...r.translations};let n=0;const[c,gone]=cut(r.content||'',g.merge);if(gone.length)console.log(g.keep,'base',gone.join(' ## '));n+=gone.length;
 for(const l of Object.keys(tr)){if(!tr[l]||!tr[l].content)continue;const[t,x]=cut(tr[l].content,g.merge);if(x.length){console.log(g.keep,l,x.join(' ## '));tr[l]={...tr[l],content:t};n+=x.length}}
 if(LIVE&&n){const d='scripts/out/map/b1/backups';fs.mkdirSync(d,{recursive:true});fs.writeFileSync(`${d}/${g.keep}.unlink.json`,JSON.stringify(r));const{error:e}=await sb.from('articles').update({content:c,translations:tr}).eq('id',g.keep);console.log(e?e.message:'saved '+g.keep)}
 await new Promise(s=>setTimeout(s,250))}})();

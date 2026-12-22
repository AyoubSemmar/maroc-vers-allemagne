// Verify translated upgrade files: node scripts/content/verify-upgrade-dir.cjs <dir> <id,id,...>
const fs=require('fs'),path=require('path');
const [dir,ids]=process.argv.slice(2);
const links=s=>[...s.matchAll(/\]\(([^)\s]+)\)/g)].map(m=>m[1]);
const cnt=(s,re)=>(s.match(re)||[]).length;
let bad=0;
for(const id of ids.split(',')){
  const src=JSON.parse(fs.readFileSync(`scripts/out/map/src/${id}.json`,'utf8'));
  const locs=src.translations?._meta?.locales||[];
  const en=JSON.parse(fs.readFileSync(path.join(dir,id,'en.json'),'utf8'));
  const L=links(en.content),H=cnt(en.content,/^## /gm),T=cnt(en.content,/^\|/gm);
  const missing=[],probs=[];
  for(const l of locs){
    const f=path.join(dir,id,l+'.json');
    if(!fs.existsSync(f)){missing.push(l);continue}
    let a;try{a=JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){probs.push(l+':parse');continue}
    const p=[];
    if(!a.title||!a.summary||!a.content)p.push('fields');
    if(!Array.isArray(a.faqs)||a.faqs.length!==6)p.push('faqs='+(a.faqs||[]).length);
    if(JSON.stringify(links(a.content))!==JSON.stringify(L))p.push('links');
    if(cnt(a.content,/^## /gm)!==H)p.push('h2 '+cnt(a.content,/^## /gm)+'/'+H);
    if(cnt(a.content,/^\|/gm)!==T)p.push('tbl '+cnt(a.content,/^\|/gm)+'/'+T);
    if(!/Ayoub Semmar/.test(a.content))p.push('author');
    if(/أيوب|ایوب|Аюб|अयूब|阿尤布/.test(JSON.stringify(a)))p.push('translit');
    const tl=l==='zh'?32:65,sl=l==='zh'?80:155;
    if([...a.title].length>tl)p.push('title '+[...a.title].length);
    if([...a.summary].length>sl)p.push('summary '+[...a.summary].length);
    if(p.length)probs.push(l+':'+p.join(','));
  }
  if(missing.length||probs.length)bad++;
  console.log(`#${id} locales=${locs.length} missing=[${missing}] ${probs.length?'PROBLEMS '+probs.join(' | '):'OK'}`);
}
process.exitCode=bad?1:0;

// Build an apply-upgrade file from <dir>/<id>/<loc>.json files.
// node scripts/content/build-upgrade-from-dir.cjs <dir> <ids,comma> <outName> [date]
const fs=require('fs'),path=require('path');
const [dir,ids,outName,date='2026-12-22']=process.argv.slice(2);
const live=new Set(fs.readFileSync('scripts/out/map/link-targets.tsv','utf8').split(/\r?\n/).map(l=>l.split('\t')[0]).filter(Boolean));
const out={};let warn=0;
for(const id of ids.split(',')){
  const locs={};
  for(const f of fs.readdirSync(path.join(dir,id)).filter(f=>/^[a-z]{2}\.json$/.test(f))){
    const a=JSON.parse(fs.readFileSync(path.join(dir,id,f),'utf8'));
    locs[f.slice(0,2)]={title:a.title,summary:a.summary,content:a.content,faqsReplace:a.faqs};
  }
  for(const m of locs.en.content.matchAll(/\/articles\/(\d+)/g)) if(!live.has(m[1])){console.log(`#${id} links to non-live /articles/${m[1]}`);warn++}
  out[id]={date,locales:locs};
}
fs.mkdirSync(path.join(dir,'upgrades'),{recursive:true});
fs.writeFileSync(path.join(dir,'upgrades',outName),JSON.stringify(out));
console.log('wrote',Object.keys(out).length,'articles; warnings',warn);

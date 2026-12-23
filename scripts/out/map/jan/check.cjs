// node check.cjs en <input.json> <edits.json>   |   node check.cjs loc <input.json> <edits.json>
const fs=require('fs');const [,,mode,inp,outp]=process.argv;const I=JSON.parse(fs.readFileSync(inp,'utf8')),E=JSON.parse(fs.readFileSync(outp,'utf8'));
const get=(e)=>mode==='en'?I[e.id]?.[e.key]:I[e.id]?.[e.key]?.[e.loc];let bad=0;const seen={};
const dig=s=>(s.match(/\d+/g)||[]);
for(const e of E){const k=[e.id,e.key,e.loc||''].join('/');let t=seen[k]??get(e);if(t==null){console.log('NO PASSAGE',k);bad++;continue}
 if(t.split(e.find).length!==2){console.log('FIND x'+(t.split(e.find).length-1),k,JSON.stringify(e.find).slice(0,80));bad++;continue}
 t=t.replace(e.find,()=>e.replace);seen[k]=t}
for(const k in seen){const [id,key,loc]=k.split('/');const o=get({id,key,loc}),n=seen[k];
 const links=s=>(s.match(/\]\([^)]+\)/g)||[]).join();if(links(o)!==links(n)){console.log('LINKS',k);bad++}
 if((n.match(/\*\*/g)||[]).length%2){console.log('BOLD',k);bad++}
 const od=dig(o),nd=dig(n);const rest=[...od];const add=nd.filter(d=>{const i=rest.indexOf(d);if(i<0)return true;rest.splice(i,1);return false});if(add.length||rest.length)console.log('digits',k,'added',add.join(' '),'removed',rest.join(' '));
 if((key==='title'&&n.length>65)||(key==='summary'&&n.length>155)){console.log('LENGTH',k,n.length);bad++}
 if(/ {2}|\( |,\s*\)| \.|\s;/.test(n)&&!/ {2}|\( |,\s*\)| \.|\s;/.test(o)&&!(/^(fr)$/.test(loc)))console.log('spacing?',k)}
if(mode==='loc'){const want=[];for(const id in I)for(const key in I[id])for(const l in I[id][key])if(!['en_old','en_new'].includes(l)&&!seen[[id,key,l].join('/')])want.push([id,key,l].join('/'));if(want.length){console.log('NOT EDITED',want.length,want.slice(0,40).join(' '))}}
else{const want=[];for(const id in I)for(const key in I[id])if(!seen[[id,key,''].join('/')])want.push(id+'/'+key);console.log('untouched',want.join(' '))}
console.log(bad?'PROBLEMS '+bad:'OK','edited passages',Object.keys(seen).length);

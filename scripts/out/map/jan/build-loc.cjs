// node build-loc.cjs <rowsDir> : builds loc/in-<group>.json from the approved English edits
const fs=require('fs');const R=process.argv[2],D='scripts/out/map/jan/';
const G={ar:['ar'],fr:['fr'],de:['de'],espt:['es','pt'],tr:['tr'],faru:['fa','ru'],hiur:['hi','ur'],zhuksqid:['zh','uk','sq','id']};
const ar=s=>{const l=(s.match(/\p{L}/gu)||[]).length||1;return (s.match(/[\u0600-\u06FF]/g)||[]).length/l>.3};
const seg=(e,k)=>k==='title'||k==='summary'?e[k]:k[0]==='c'?String(e.content).split('\n')[+k.slice(1)]:(f=>k[0]==='q'?(f.q||f.question):(f.a||f.answer))(e.faqs[+k.slice(1)]);
const N={};for(const p of[1,2,3]){const I=JSON.parse(fs.readFileSync(D+`en/in-${p}.json`)),E=JSON.parse(fs.readFileSync(D+`en/out-${p}.json`));for(const e of E){const o=(N[e.id]??={});const c=(o[e.key]??={en_old:I[e.id][e.key],en_new:I[e.id][e.key]});c.en_new=c.en_new.replace(e.find,()=>e.replace)}}
fs.writeFileSync(D+'en/final.json',JSON.stringify(N,null,1));const cnt={};
for(const g in G){const out={};let n=0;for(const id in N){const r=JSON.parse(fs.readFileSync(`${R}/${id}.json`));const b=ar(r.content)?'ar':'en';for(const l of G[g]){const e=l===b?r:r.translations?.[l];if(!e||!e.content)continue;for(const k in N[id]){const t=seg(e,k);if(!t){console.log('missing',id,l,k);continue}((out[id]??={})[k]??={...N[id][k]})[l]=t;n++}}}
fs.writeFileSync(D+`loc/in-${g}.json`,JSON.stringify(out,null,1));cnt[g]=n+' passages, '+Math.round(JSON.stringify(out).length/1000)+'k'}console.log(cnt);

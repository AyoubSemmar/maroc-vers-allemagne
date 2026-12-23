const s=require('../src/207.json');const fs=require('fs');const S='[.,٬\\s\\u202f\\u00a0]?';
const re=(a,b)=>new RegExp('(?<![\\d.,])'+a+'('+S+')'+b+'(?!\\d)','g');
const out={};const log=[];
const fix=(x)=>{ // one line
 const has=(a,b)=>re(a,b).test(x);const o=x;const d1340=has('1','340');
 if(d1340){const one=has('1','500')&&/^\|/.test(x)&&has('1','400');
  if(one){x=x.replace(re('1','500'),'1$1650').replace(re('1','400'),'1$1550').replace(re('1','340'),'1$1490')}
  else if(has('1','500'))x=x.replace(re('1','340'),'1$1420');
  else x=x.replace(re('1','340'),'1$1490').replace(re('1','050'),'1$1165');}
 else if(has('1','050')&&/(?<!\d)420(?!\d)/.test(x))x=x.replace(re('1','050'),'1$1165').replace(/(?<!\d)130(?!\d)/g,'245');
 else if(/^\|/.test(x)&&/≈/.test(x)&&/(?<!\d)130(?!\d)/.test(x))x=x.replace(/(?<!\d)130(?!\d)/g,'245');
 else if(/(?<!\d)750(?!\d)/.test(x)&&/(?<!\d)(?<!\d[.,٬\s\u202f\u00a0])200(?!\d)/.test(x)&&!/living-cost-calculator/.test(x))x=x.replace(/(?<!\d)(?<!\d[.,٬\s\u202f\u00a0])200(?!\d)/,'85');
 if(o!==x)log.push([o,x]);return x};
const doc=t=>t.split('\n').map(fix).join('\n');
const locs={ar:s.ar||s.base||s,...s.translations};delete locs._meta;
for(const l in locs){const e=locs[l];if(!e||!e.content)continue;const n0=log.length;
 out[l]={content:doc(e.content),faqsReplace:e.faqs.map(f=>({q:fix(f.q),a:doc(f.a)}))};const sm=doc(e.summary);if(sm!==e.summary)out[l].summary=sm;
 console.log('##',l,log.length-n0);for(const [a,b] of log.slice(n0)){console.log(process.argv[2]===l||process.argv[2]==='all'?'  '+b.slice(0,420):'')}}
fs.writeFileSync(__dirname+'/preview.json',JSON.stringify(out));

fs.writeFileSync(__dirname+'/upgrades/r8fix2.json',JSON.stringify({207:{date:'2026-12-23',locales:out}},null,1));
// Do the reasons stand in the right order (why right, then the wrong options)? The common mistake is
// "in the order of the options". Compares the words of each reason with the options in both orders.
// node scripts/content/course/plan/check-reasons.mjs [en|ar|...] : prints lessons where the wrong order fits better
import fs from 'node:fs'
const D='lib/german-data/deep/', loc=process.argv[2]??'en', show=process.argv[3]
const tok=(s)=>new Set((s.toLowerCase().match(/[a-zäöüß0-9]+/g)??[]).filter(x=>x.length>1))
const hit=(o,r,others)=>{const R=tok(r);let n=0;for(const w of tok(o))if(R.has(w)&&!others.some(x=>tok(x).has(w)))n++;return n}
let bad=0
for(const f of fs.readdirSync(D).filter(x=>/^[abc]\d-\d\d\.json$/.test(x))){
  const id=f.slice(0,-5), t=D+id+'.'+loc+'.json'; if(!fs.existsSync(t)) continue
  const b=JSON.parse(fs.readFileSync(D+f)), x=JSON.parse(fs.readFileSync(t)); let right=0,order=0,n=0; const list=[]
  const one=(where,cs,ts)=>(cs??[]).forEach((c,i)=>{const y=ts?.[i]; if(!y||!c.options||y.length!==c.options.length+1) return
    const k=c.options.indexOf(c.answer); if(k<1) return; n++
    const seq=[c.answer,...c.options.filter(o=>o!==c.answer)], sc=(m)=>m.reduce((s,o,j)=>s+hit(o,y[j+1],c.options.filter(z=>z!==o)),0)
    const a=sc(seq), q=sc(c.options); right+=a; order+=q; if(q>a) list.push(`${where} ${i+1}: ${q}>${a} | ${c.answer} | ${y[1]}`)})
  one('dialogue',b.dialogue?.checks,x.dialogue?.checks)
  b.steps.forEach((s,i)=>one('step '+(i+1),s.checks,x.steps[i]?.checks))
  ;[b.reading].flat().forEach((r,i)=>one('reading '+(i+1),r?.checks,[x.reading].flat()[i]?.checks))
  if(order>right||list.length>=3||show===id){bad++;console.log(id,`right ${right}, option order ${order}, of ${n} checks`);if(show)console.log(list.join('\n'))}
}
console.log(bad+' lessons to look at ('+loc+')')

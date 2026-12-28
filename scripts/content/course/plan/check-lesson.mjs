import fs from 'node:fs'
const D='lib/german-data/deep/',args=process.argv.slice(2);let loc='en';if(args[0]?.startsWith('--loc='))loc=args.shift().slice(6)
const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
let bad=0
for(const id of args){
  const E=m=>{bad++;console.log(id,'ERROR',m)},W=m=>console.log(id,'warn',m)
  let b,t;try{b=JSON.parse(fs.readFileSync(`${D}${id}.json`,'utf8'));t=JSON.parse(fs.readFileSync(`${D}${id}.${loc}.json`,'utf8'))}catch(e){E(e.message);continue}
  const len=(n,a,c)=>{if((a?.length??0)!==(c?.length??0))E(`${n}: base ${a?.length??0}, text ${c?.length??0}`)}
  const checks=(n,a=[],c=[])=>{len(n+' checks',a,c);a.forEach((x,i)=>{if(!x.options?.includes(x.answer))E(`${n} check ${i+1}: answer not in options`);if(new Set(x.options).size!==x.options?.length)E(`${n} check ${i+1}: double option`);if(x.options?.length<2||x.options?.length>4)E(`${n} check ${i+1}: options`);if(c[i]&&c[i].length!==1+x.options.length)E(`${n} check ${i+1}: text needs ${1+x.options.length} parts, has ${c[i].length}`);if(c[i]?.some(s=>!s))E(`${n} check ${i+1}: empty text`)})}
  for(const k of ['title','intro'])if(!t[k])E('no '+k)
  if(!t.goals||t.goals.length<3)E('goals')
  len('dialogue lines',b.dialogue.lines,t.dialogue.lines);checks('dialogue',b.dialogue.checks,t.dialogue.checks)
  len('steps',b.steps,t.steps);if(b.steps.length<4||b.steps.length>9)W('steps '+b.steps.length)
  b.steps.forEach((s,i)=>{const x=t.steps[i];if(!x)return;const n='step '+(i+1);len(n+' examples',s.examples,x.examples);checks(n,s.checks,x.checks);if(!s.checks?.length)E(n+' no checks')
    const w=x.text.split(/\s+/).length;if(loc==='en'&&w>260)W(`${n}: ${w} words`)
    if(s.table){const c=s.table.rows[0].length;if(s.table.rows.some(r=>r.length!==c))E(n+' table: rows differ');if(x.head?.length!==c)E(n+` table: head ${x.head?.length}, columns ${c}`);x.tableCells?.forEach((q,k)=>{if(q&&q.length!==s.table.rows.length)E(n+` tableCells ${k}: ${q.length} of ${s.table.rows.length}`)});if(x.tableCells&&x.tableCells.length>c)E(n+' too many tableCells')
      s.table.rows.forEach((r,ri)=>r.forEach((v,ci)=>{if(!v&&!x.tableCells?.[ci]?.[ri])E(n+` table cell ${ri+1}/${ci+1} is empty`)}))
      if(Array.isArray(s.table.say)&&s.table.say.length!==s.table.rows.length)E(n+' say')}
    else if(x.head||x.tableCells)E(n+' head without table')})
  len('reading',b.reading,t.reading);(b.reading??[]).forEach((r,i)=>{checks('reading '+(i+1),r.checks,t.reading?.[i]?.checks);if(!['sign','ad','mail','chat','note','form'].includes(r.kind))E('reading kind '+r.kind)})
  len('mistakes',b.mistakes,t.mistakes)
  if(loc!=='en'){
    // Compared with the English file, place by place.
    const e=JSON.parse(fs.readFileSync(`${D}${id}.en.json`,'utf8')),flat=(o,k='')=>typeof o==='string'?[[k,o]]:o&&typeof o==='object'?Object.entries(o).flatMap(([q,v])=>q==='note'?[]:flat(v,k+'/'+q)):[]
    const T=new Map(flat(t)),german=JSON.stringify(b);let same=0,bold=0,num=0;const list=flat(e)
    for(const [k,x] of list){const y=T.get(k);if(y===undefined){E('missing '+k);continue}
      if(!y.trim()&&x.trim())E('empty '+k)
      if(x===y&&/[a-z]{4,} [a-z]{3,}/i.test(x)&&!german.includes(x)){same++;if(same<4)W(`like English ${k}: ${x.slice(0,60)}`)}
      const B=s=>(s.match(/\*\*[^*]+\*\*/g)??[]).length;if(B(x)!==B(y)&&++bold<4)W(`bold ${B(x)}/${B(y)} ${k}`)
      if(/[٠-٩۰-۹०-९]/.test(y))E('digits '+k)
      const N=s=>(s.match(/\d+/g)??[]).sort().join();if(N(x)!==N(y)&&++num<4)W(`numbers ${k}: ${N(x)} | ${N(y)}`)}
    if(T.size>list.length)for(const k of T.keys())if(!list.some(q=>q[0]===k)){E('extra '+k);break}
    if(same>3)W(`${same} texts like English`);if(bold>3)W(`${bold} texts with other bold parts`);if(num>3)W(`${num} texts with other numbers`)
    const script={ar:/[\u0600-\u06ff]/,fa:/[\u0600-\u06ff]/,ur:/[\u0600-\u06ff]/,ru:/[\u0400-\u04ff]/,uk:/[\u0400-\u04ff]/,hi:/[\u0900-\u097f]/,zh:/[\u4e00-\u9fff]/}[loc]
    if(script)for(const [k,y] of T)if(/\/(text|intro|goals|scene|task)/.test(k)&&!script.test(y))E('not translated '+k)
  }
  // Found by the reviewers of A1: internal names in texts, and gaps whose answer stands in the same text.
  const inner=JSON.stringify(t).match(/\b[abc][12]-\d\d\b/g);if(inner&&loc==='en')E('internal lesson name in the text: '+[...new Set(inner)])
  if(b.cloze)b.cloze.gaps.forEach(([,a],i)=>{const w=a.trim();if(w.length>4&&new RegExp(`(?<![\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}(?![\\p{L}])`,'u').test(b.cloze.text))W(`cloze gap ${i}: "${w}" stands in the text`)})
  const two=[...b.steps.flatMap(x=>x.checks),...b.dialogue.checks,...(b.reading??[]).flatMap(x=>x.checks)].filter(c=>c.options.length===2)
  if(two.some(c=>c.options.includes('falsch')&&c.options[0]!=='richtig'))E('two options are not mixed: always richtig first, falsch second')
  if(two.length>2&&two.every(c=>c.answer===c.options[0]))W('all right/wrong questions have the first answer')
  if(b.cloze){len('cloze',b.cloze.gaps,t.cloze?.why);b.cloze.gaps.forEach(([o,a],i)=>{if(!o.includes(a))E('cloze '+i);if(!b.cloze.text.includes(`{${i}}`))E('cloze text has no {'+i+'}')});if((b.cloze.text.match(/\{\d+\}/g)??[]).length!==b.cloze.gaps.length)E('cloze gaps and text')}else W('no cloze')
  if(b.produce){len('starts',b.produce.starts,t.produce?.startsText);const n=b.produce.model.split(/\s+/).length;if(n<b.produce.min||n>b.produce.max)E(`model has ${n} words, range ${b.produce.min}-${b.produce.max}`);if(!t.produce?.points?.length||!t.produce?.check?.length)E('produce points/check')}else W('no produce')
  len('words',b.words,t.words);const seen=new Set
  b.words.forEach((w,i)=>{if(w.length<3)E('word '+w[0]);if(seen.has(w[0]))E('word twice '+w[0]);seen.add(w[0]);if(!t.words[i]?.[0]||!t.words[i]?.[1])E('word text '+w[0]);if(!['noun','verb','adjective','adverb','phrase','expression'].includes(w[1]))E('word kind '+w[1]);if(w[1]==='noun'&&!/^(der|die|das) /.test(w[0]))E('noun without article '+w[0])})
  len('practice',b.practice,t.practice);const kinds={};const lesson=norm(JSON.stringify([b.dialogue,b.steps,b.mistakes,b.words]))
  b.practice.forEach((p,i)=>{const n='practice '+(i+1),k=p[0];kinds[k]=(kinds[k]??0)+1;const x=t.practice[i];if(!x?.[0])E(n+' no task');if(!x?.[1]&&k!=='speak')E(n+' no why')
    if(k==='choice'||k==='hear'){const o=k==='choice'?p[1]:p[2],a=p.at(-1);if(!Array.isArray(o)||!o.includes(a)||new Set(o).size!==o.length||o.length<3)E(n+' options')}
    else if(k==='gap'||k==='listen'){const s=k==='gap'?p[1]:p[2];if((s.match(/_{3,}/g)??[]).length!==1)E(n+' needs one ___');const a=p.at(-1);if(k==='gap'){const rest=norm(s.replace(/\([^)]*\)/g,''));if(a.length>3&&(' '+rest+' ').includes(' '+norm(a)+' '))E(n+' shows its answer');const br=s.match(/\(([^)]*)\)/)?.[1];if(br&&norm(br)===norm(a))W(n+' answer = word in brackets')}else if(norm(p[1])!==norm(s.replace(/_{3,}/,a)))W(n+' audio and text differ')}
    else if(k==='match'){if(p[1].length<3||new Set(p[1].map(q=>q[1])).size!==p[1].length)E(n+' match')}
    else if(k==='order'){const c=p[1].split(' ').length;if(c<3||c>10)W(n+' '+c+' words')}
    else if(k!=='rewrite'&&k!=='speak')E(n+' kind '+k)
    const a=k==='match'?'':norm(p.at(-1));if(['choice','order','rewrite'].includes(k)&&a.split(' ').length>3&&lesson.includes(a))W(n+' sentence already in the lesson: '+p.at(-1))})
  if(b.practice.length<24||b.practice.length>34)W('practice '+b.practice.length)
  if((kinds.hear??0)+(kinds.listen??0)<3)W('few listening');if((kinds.choice??0)>10)W('choice '+kinds.choice)
  const plan=`scripts/content/course/plan/${id.slice(0,2).toUpperCase()}.txt`
  if(loc==='en'&&fs.existsSync(plan)){const part=fs.readFileSync(plan,'utf8').split('\n== ').find(x=>x.replace(/^== /,'').startsWith(id+' '));const need=part?[...part.matchAll(/^[WX]: (.*)$/gm)].flatMap(m=>m[1].trim().split('|')).filter(w=>w&&w!=='-'):[];const strip=s=>norm(s.replace(/\(sich\)|\(e\)|\(gramm\)/g,'').replace(/-$/,''));const has=b.words.map(w=>strip(w[0]));const miss=need.filter(w=>!has.some(h=>h===strip(w)||h.split(' ').includes(strip(w))||(/-$/.test(w)&&h.startsWith(strip(w)))));if(miss.length)E('words of the frame without card: '+miss.join('|'))}
  if(/[\u0400-\u04ff\u0600-\u06ff]/.test(JSON.stringify(b)))W('foreign letters in the German file')
  console.log(id,loc,'words',b.words.length,'practice',b.practice.length,JSON.stringify(kinds))
}
console.log(bad?bad+' ERRORS':'no errors');process.exit(bad?1:0)

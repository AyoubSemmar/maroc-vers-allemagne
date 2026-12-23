// Scan scripts/out/map/live-en for outdated facts. node scripts/content/scan-old-figures.cjs [skipIds,comma]
const fs=require('fs');const D='scripts/out/map/live-en/';const skip=new Set((process.argv[2]||'').split(','));
const R={
 'funds 934/861/1027':/€ ?(934|861|1,?027|11,?208)\b|(?<![\d.,])(11,208)\b/,
 'old Blue Card':/48,300|43,759|45,300|41,041|41,042|39,682|43,800/,
 '2027 "expected" Blue Card':/(expect|about|around|not (yet )?(officially )?(published|confirmed)|calculat|once)[^.\n|]{0,140}(53,100|48,108)|(53,100|48,108)[^.\n|]{0,140}(expect|not (yet )?(officially )?(published|confirmed)|calculat|once the)/i,
 'min wage':/€ ?(12\.41|12\.82|12\.00)\b/, 'minijob':/€ ?(520|538|556)\b/,
 '120/240 days':/\b120 (full|days)|240 half/i,
 'D-Ticket':/€ ?(49|58)\b[^.\n]{0,40}(ticket|month)|ticket[^.\n]{0,40}€ ?(49|58)\b/i,
 'remonstration':/remonstrat/i, 'native speaker point':/C1 or (a )?native|native speaker[^.\n]{0,30}(1 )?point/i,
 '12-month job search':/12[- ]months?[^.\n]{0,60}(job[- ]search|to look for a job|to find a job)/i,
 '8 years / 3-year citizenship':/(citizenship|naturali[sz])[^.\n]{0,80}(8|eight|3|three) years/i,
 'ZAB €200':/ZAB[^.\n]{0,60}€ ?200\b|€ ?200\b[^.\n]{0,40}ZAB/, 'Ausbildung min pay':/€ ?(620|649|682|724)\b/,
 'contract + 3 months':/(contract|employment)[^.\n]{0,40}(plus|\+) (3|three) months/i,
 'VAT 22,000':/€ ?22,000\b/, 'banned link':/\/(cv-builder|anschreiben-generator|interview-prep)/, 'DAAD link':/https?:\/\/[^)\s]*(daad\.de|study-in-germany\.de)/,
 'Bürgergeld':/B(ü|ue)rgergeld/, 'broadcast 18.94':/18\.94/,'33 months':/\b33 months/};
const out={};for(const f of fs.readdirSync(D)){const id=f.slice(0,-5);if(skip.has(id))continue;const j=JSON.parse(fs.readFileSync(D+f));const t=[j.title,j.summary,j.content,...(j.faqs||[]).map(q=>(q.q||q.question)+' '+(q.a||q.answer))].join('\n');
 for(const k in R){const m=t.match(R[k]);if(m){(out[k]=out[k]||[]).push([id,t.slice(Math.max(0,m.index-70),m.index+m[0].length+60).replace(/\n/g,' ')])}}}
for(const k in out){console.log(`\n## ${k}: ${out[k].length} → ${out[k].map(x=>x[0]).join(' ')}`);if(process.argv[3])out[k].slice(0,+process.argv[3]).forEach(x=>console.log('  '+x[0]+': …'+x[1]))}

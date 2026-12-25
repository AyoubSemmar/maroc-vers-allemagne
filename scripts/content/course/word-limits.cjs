// node scripts/content/course/word-limits.cjs <homework.json> <order.json> [--live] : word limits that grow from lesson to lesson, the same in the counter and in the task's text
const fs=require('fs');const LIVE=process.argv.includes('--live');const env=Object.fromEntries(fs.readFileSync('.env.local','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>{const i=l.indexOf('=');return[l.slice(0,i).trim(),l.slice(i+1).trim().replace(/^["']|["']$/g,'')]}));
const sb=require('@supabase/supabase-js').createClient(env.NEXT_PUBLIC_SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
// First and last lesson of each level; in between it grows step by step (owner's wish, July 2026). Upper ends follow the Goethe exams.
const RAMP={A1:[8,30],A2:[35,60],B1:[70,110],B2:[110,160],C1:[170,240]},ROOM={A1:12,A2:25,B1:40,B2:50,C1:60};
(async()=>{let n=0;const undo=[],H=JSON.parse(fs.readFileSync(process.argv[2])).filter(h=>h.skill==='schreiben'&&h.content?.lessonOrder!=null),last={};
 const place=h=>LEVEL[h.level_id].indexOf(h.content.lessonId),LEVEL=JSON.parse(fs.readFileSync(process.argv[3]));
 for(const h of H.sort((x,y)=>x.level_id.localeCompare(y.level_id)||place(x)-place(y))){const N=LEVEL[h.level_id].length,k=place(h);if(k<0)throw new Error(h.title);
 const[lo,hi]=RAMP[h.level_id],r=h.level_id==='A1'?2:5,min=Math.round((lo+(hi-lo)*k/(N-1))/r)*r,max=min+ROOM[h.level_id];
 const text=h.instructions.replace(/\d+\s*(?:[–-]|bis)\s*\d+(\s*W[öo]rter)/g,`${min}–${max}$1`).replace(/(^|[^\d–-])\d+(\s*W[öo]rter)/g,(m,p,w)=>`${p}${min}${w}`);
 n++;console.log(h.level_id,h.content.lessonId,`${min}-${max}`,(/[^.\n!•]*W[öo]rter[^.\n!]*/.exec(text)||[''])[0].trim());undo.push({id:h.id,minWords:h.content.minWords,maxWords:h.content.maxWords,instructions:h.instructions});
 if(LIVE){const{data,error:e0}=await sb.from('assignments').select('content').eq('id',h.id).single();if(e0)throw e0;const{error}=await sb.from('assignments').update({instructions:text,content:{...data.content,minWords:min,maxWords:max}}).eq('id',h.id);if(error)throw error;await new Promise(r=>setTimeout(r,120))}}
 if(LIVE)fs.writeFileSync('scripts/content/course/word-limits-undo.json',JSON.stringify(undo));console.log(n,LIVE?'saved':'(dry run)')})();

# python -X utf8 scripts/content/course/merge-packs.py <loc> [...] [--write] : translators' packs into the course files
import json,re,sys
W='--write' in sys.argv; D='lib/german-data/'; P='scripts/content/course/packs/'; LV='a1 a2 b1 b2 c1'.split()
SCRIPT=dict(ar='\u0600-\u06ff',fa='\u0600-\u06ff',ur='\u0600-\u06ff',ru='\u0400-\u04ff',uk='\u0400-\u04ff',hi='\u0900-\u097f',zh='\u4e00-\u9fff')
def style(raw):
    ind=re.search(r'\n( +)["{]',raw); return dict(indent=len(ind[1]) if ind else None,separators=None if ind or '": ' in raw[:200] else (',',':'))
def dump(p,d,raw): open(p,'w',encoding='utf-8',newline='\n').write(json.dumps(d,ensure_ascii=False,**style(raw))+('\n' if raw.endswith('\n') else ''))
def at(o,path):
    ks=path.split('.')
    for k in ks[:-1]: o=o[int(k)] if isinstance(o,list) else o[k]
    return o,(int(ks[-1]) if isinstance(o,list) else ks[-1])
def esc(v): return '`'+v.replace('\\','\\\\').replace('`','\\`').replace('${','\\${').replace('\n','\\n')+'`'
def lit(v,c): return c+v.replace('\\','\\\\').replace(c,'\\'+c).replace('\n','\\n' if c!='`' else '\n')+c
import os
for loc in [a for a in sys.argv[1:] if len(a)==2]:
    bad=[]; ok=same=0
    I={x['n']:x for x in json.load(open(f'{P}{loc}-1.in.json',encoding='utf-8'))}; O={int(k):v for k,v in json.load(open(f'{P}{loc}-1.out.json',encoding='utf-8')).items()}
    if set(I)!=set(O): bad.append(('n differ',sorted(set(I)^set(O))[:5]))
    raws={}; docs={}; idx={}
    if loc!='ar':
        for lv in LV:
            p=f'{D}translations/{lv}.{loc}.json'; raws[p]=open(p,encoding='utf-8').read(); docs[p]=json.loads(raws[p])
            for i,l in docs[p]['lessons'].items(): idx[i]=l
    else:
        p=D+'extra-lessons.json'; raws[p]=open(p,encoding='utf-8').read(); docs[p]=json.loads(raws[p])
        for e in docs[p]: idx[e['lesson']['id']]=e['lesson']
        ts={lv:open(f'{D}{lv}.ts',encoding='utf-8',newline='').read() for lv in LV}; CR={lv:'\r\n' in t for lv,t in ts.items()}; ts={lv:t.replace('\r\n','\n') for lv,t in ts.items()}; base=json.load(open(next(a for a in sys.argv if a.endswith('base.json')),encoding='utf-8'))
    foreign=0
    for n,x in I.items():
        if n not in O: continue
        les,path=x['where'].split(' ',1); v=O[n]; now=x['now']
        if isinstance(v,list):
            new=now
            for f,r in v:
                if new.count(f)!=1: bad.append((les,path,'find',f[:40],new.count(f))); continue
                new=new.replace(f,r)
        else: new=v
        if not isinstance(new,str) or not new.strip(): bad.append((les,path,'empty')); continue
        if new.count('___')!=now.count('___') and new.count('___')!=(x.get('new') or x.get('translate') or '').count('___'): bad.append((les,path,'gaps',new[:60]))
        if loc in SCRIPT and len(new)>60 and not re.search(f'[{SCRIPT[loc]}]',new) and re.search(f'[{SCRIPT[loc]}]',now): foreign+=1; bad.append((les,path,'script',new[:50]))
        if loc not in('ar','fa','ur') and re.search('[\u0600-\u06ff]',new): bad.append((les,path,'arabic',new[:50]))
        if new==now: same+=1; continue
        if loc!='ar' or les in idx:
            o,k=at(idx[les],path)
            if o[k]!=now: bad.append((les,path,'moved',str(o[k])[:40])); continue
            o[k]=new; ok+=1
        else:
            lv=les[:2]; s=ts[lv]; a=re.search(r"id: '%s'"%les,s).start(); z=re.search(r"\n\s*id: '%s-\d\d'"%lv,s[a+10:]); z=a+10+z.start() if z else len(s)
            m=re.match(r'exercise\.questions\.(\d+)\.(.*)',path); w=re.match(r'vocabulary\.(\d+)\.(\w+)',path)
            if m:
                q=base[les]['exercise']['questions'][int(m[1])]['id']; a=a+re.search(r"id: '%s'"%q,s[a:z]).start(); e=re.search(r"id: '%s-q\d+'"%les,s[a+8:z]); z=a+8+e.start() if e else z
            if w:
                g=[t.start() for t in re.finditer(r'\bgerman:',s[a:z])]; b=a+g[int(w[1])]; z=a+g[int(w[1])+1] if int(w[1])+1<len(g) else z; a=b
            hits=[(a+t.start(),l) for l in(lit(now,"'"),lit(now,'"'),lit(now,'`'),'`'+now+'`',esc(now)) for t in re.finditer(re.escape(l),s[a:z])]
            if m and len(hits)>1: hits=[h for h in hits if bool(re.search(r'answer:\s*$',s[a:h[0]]))==(m[2]=='answer')] or hits
            if not hits: bad.append((les,path,'not in ts',now[:40])); continue
            i,l=hits[0]; ts[lv]=s[:i]+(lit(new,l[0]) if l[0]!='`' else esc(new) if l==esc(now) else '`'+new+'`')+s[i+len(l):]; ok+=1
    # every key among its options
    if 'EN' not in globals(): EN={q['id']:q for lv in LV for l in json.load(open(f'{D}translations/{lv}.en.json',encoding='utf-8'))['lessons'].values() for q in l['exercise']['questions']}
    for i,l in idx.items():
        for q in l.get('exercise',{}).get('questions',[]):
            if q['type']=='multiple-choice' and q['answer'] not in q['options']:
                e=EN[q['id']]; q['answer']=q['options'][e['options'].index(e['answer'])]; bad.append((q['id'],'KEY',q['answer'][:30],[o[:30] for o in q['options']]))
    if os.path.exists(f'{P}{loc}-2.out.json'):
        p=D+'extra-vocab.json'; raw=open(p,encoding='utf-8').read(); X=json.loads(raw); A={x['n']:x for x in json.load(open(f'{P}{loc}-2.in.json',encoding='utf-8'))}; B=json.load(open(f'{P}{loc}-2.out.json',encoding='utf-8')); c=0
        look={}
        for x in A.values(): look[(x['german'],x['en'])]=B.get(str(x['n']))
        for ws in X.values():
            for wd in ws:
                for f,g in(('meanings','german'),('exampleTr','example')):
                    if wd.get(f) and wd[f].get(loc) in(None,wd[f].get('en')) and look.get((wd[g],wd[f].get('en'))): wd[f][loc]=look[(wd[g],wd[f]['en'])]; c+=1
        print(loc,'extra words',c,'of',len(A),'missing',sum(1 for x in A if str(x) not in B)); 
        if W: dump(p,X,raw)
    if W:
        for p,d in docs.items(): dump(p,d,raws[p])
        if loc=='ar':
            for lv in LV: open(f'{D}{lv}.ts','w',encoding='utf-8',newline='').write(ts[lv].replace('\n','\r\n') if CR[lv] else ts[lv])
    print(loc,'changed',ok,'same',same,'problems',len(bad)); [print('   ',b) for b in bad[:14]]

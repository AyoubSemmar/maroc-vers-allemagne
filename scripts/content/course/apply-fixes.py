# Puts the editors' corrections (fixes/<level>.json) into every language copy of the course.
# python -X utf8 scripts/content/course/apply-fixes.py <base.json from dump-base.mjs> <todo.json> [--write]
# German pieces are the same in all copies; what differs from language to language goes to todo.json for the translators.
import json,re,sys
W='--write' in sys.argv; base=json.load(open(sys.argv[1],encoding='utf-8')); D='lib/german-data/'
LV='a1 a2 b1 b2 c1'.split(); LOC='en fr de es tr fa pt ru hi ur zh uk sq id'.split()
def walk(o,path):
    ks=path.split('.')
    for k in ks[:-1]: o=o[int(k)] if isinstance(o,list) else o[k]
    k=int(ks[-1]) if isinstance(o,list) else ks[-1]; return o,k
def get(o,path):
    try: a,k=walk(o,path); return a[k]
    except (KeyError,IndexError,TypeError): return None
def style(raw):
    ind=re.search(r'\n( +)["{]',raw); return dict(indent=len(ind[1]) if ind else None,separators=None if ind or '": ' in raw[:200] else (',',':'))
todo=[]; log={'applied':0,'already':0,'extra':0}; FX={}
for lv in LV: FX[lv]=json.load(open(f'scripts/content/course/fixes/{lv}.json',encoding='utf-8'))
def put(o,f,loc,strict):
    v=get(o,f['path'])
    if v is None or not isinstance(v,str): todo.append({**f,'loc':loc,'now':None}); return None
    n=v.count(f['find'])
    if n==0 or (strict and n>1): 
        if f['replace'] and f['replace'] in v: log['already']+=1; return None
        todo.append({**f,'loc':loc,'now':v}); return None
    a,k=walk(o,f['path']); new=v.replace(f['find'],f['replace'])
    if new=='' and k=='plural': del a[k]
    else: a[k]=new
    log['applied']+=1; return v,new
# Word lists are not equally long everywhere: find the word itself, not its place.
WORD={}
def place(L,f,loc):
    m=re.match(r'vocabulary\.(\d+)\.(.*)',f['path'])
    if not m or L is None: return f
    if loc=='en': WORD.setdefault((f['lesson'],m[1]),L['vocabulary'][int(m[1])]['german'])
    w=WORD[(f['lesson'],m[1])]; V=L.get('vocabulary',[]); now=V[int(m[1])]['german'] if int(m[1])<len(V) else None
    if now==w: return f
    at=[i for i,v in enumerate(V) if v['german']==w]
    if at: return {**f,'path':f'vocabulary.{at[0]}.{m[2]}'}
    log.setdefault('word not in this copy',[]).append((loc,f['lesson'],w,now)); return None
# extra words: one file for all languages
raw=open(D+'extra-vocab.json',encoding='utf-8').read(); X=json.loads(raw)
for lv in LV:
    for f in FX[lv]:
        if f['path'].startswith('extra.'):
            p=f['path'][6:]; before=json.dumps(X,ensure_ascii=False)
            if put(X,{**f,'path':p},'extra',False): log['extra']+=1
if W: open(D+'extra-vocab.json','w',encoding='utf-8',newline='\n').write(json.dumps(X,ensure_ascii=False,**style(raw))+('\n' if raw.endswith('\n') else ''))
# translations
for lv in LV:
    F=[f for f in FX[lv] if not f['path'].startswith('extra.')]
    old={(f['lesson'],f['path']):None for f in F}
    for loc in LOC:
        fn=f'{D}translations/{lv}.{loc}.json'; raw=open(fn,encoding='utf-8').read(); d=json.loads(raw)
        for f in F:
            if loc=='en': place(d['lessons'][f['lesson']],f,'en')
        P={}
        for f0 in F:
            key=(f0['lesson'],f0['path'])
            if key not in P: g=place(d['lessons'].get(f0['lesson']),f0,loc); P[key]=g and g['path']
        for f in F:
            L=d['lessons'].get(f['lesson'])
            if P[(f['lesson'],f['path'])] is None: continue
            en_path=f['path']; f={**f,'path':P[(f['lesson'],f['path'])],'en_path':en_path}
            if loc=='en' and old[(f['lesson'],f['path'])] is None: old[(f['lesson'],f['path'])]=get(L,f['path'])
            if loc=='en' or f['kind']=='german': put(L,f,loc,False)
            else: todo.append({**f,'loc':loc,'now':get(L,f['path'])})
        if loc=='en': EN=d
        if W: open(fn,'w',encoding='utf-8',newline='\n').write(json.dumps(d,ensure_ascii=False,**style(raw))+('\n' if raw.endswith('\n') else ''))
    # the Arabic original
    xr=open(D+'extra-lessons.json',encoding='utf-8').read(); xl=json.loads(xr); xd={e['lesson']['id']:e['lesson'] for e in xl}
    ts=open(f'{D}{lv}.ts',encoding='utf-8',newline='').read()
    for f in F:
        if f['kind']!='german':
            todo.append({**f,'loc':'ar','now':get(xd.get(f['lesson']) or base[f['lesson']],f['path'])}); continue
        if f['lesson'] in xd: put(xd[f['lesson']],f,'ar',False); continue
        r=put(base[f['lesson']],f,'ar',False)
        if not r: continue
        a=re.search(r"id: '%s'"%f['lesson'],ts).start(); z=re.search(r"\n\s*id: '%s-\d\d'"%lv,ts[a+10:]); z=a+10+z.start() if z else len(ts)
        m=re.match(r'exercise\.questions\.(\d+)\.(.*)',f['path'])
        if m:
            q=base[f['lesson']]['exercise']['questions'][int(m[1])]['id']; a=a+re.search(r"id: '%s'"%q,ts[a:z]).start(); n=re.search(r"id: '%s-q\d+'"%f['lesson'],ts[a+8:z]); z=a+8+n.start() if n else z
        lits=[c+e.replace('\n','\\n')+c for c,e in (("'",r[0].replace('\\','\\\\').replace("'","\\'")),('"',r[0].replace('\\','\\\\').replace('"','\\"')))]+['`'+r[0]+'`']
        hits=[(a+x.start(),l) for l in lits for x in re.finditer(re.escape(l),ts[a:z])]
        ans=m and m[2]=='answer'
        v=re.match(r'vocabulary\.(\d+)\.(\w+)',f['path'])
        if v and len(hits)>1:
            g=[x.start() for x in re.finditer(r'\bgerman:',ts[a:z])]; b=a+g[int(v[1])]; e=a+g[int(v[1])+1] if int(v[1])+1<len(g) else z; hits=[h for h in hits if b<=h[0]<e]
        if m and len(hits)>1: hits=[h for h in hits if bool(re.search(r'answer:\s*$',ts[a:h[0]]))==bool(ans)]
        if not hits: todo.append({**f,'loc':'ar-ts','now':r[0]}); continue
        if len(hits)>1 and not m: log.setdefault('ts several',[]).append((f['lesson'],f['path'],r[0][:40]))
        i,l=hits[0]; c=l[0]; new=r[1].replace('\\','\\\\').replace(c,'\\'+c) if c!='`' else r[1]
        ts=ts[:i]+c+(new.replace('\n','\\n') if c!='`' else new)+c+ts[i+len(l):]
    if W:
        open(f'{D}{lv}.ts','w',encoding='utf-8',newline='').write(ts); open(D+'extra-lessons.json','w',encoding='utf-8',newline='\n').write(json.dumps(xl,ensure_ascii=False,**style(xr))+('\n' if xr.endswith('\n') else ''))
    for t in todo:
        if 'en_old' not in t and (t['lesson'],t.get('en_path',t['path'])) in old: k=t.get('en_path',t['path']); t['en_old']=old[(t['lesson'],k)]; t['en_new']=get(EN['lessons'][t['lesson']],k)
json.dump(todo,open(sys.argv[2],'w',encoding='utf-8'),ensure_ascii=False)
import collections
print({k:(v if isinstance(v,int) else len(v)) for k,v in log.items()}); print('several',log.get('ts several')); print(log.get('word not in this copy'))
print('todo',collections.Counter((t['loc'],t['kind']) for t in todo))
for t in todo:
    if t['kind']=='german' or t['loc'] in('en','extra'): print(t['loc'],t['lesson'],t['path'],'|',t['find'][:50],'=>',t['replace'][:50],'| now:',str(t['now'])[:90])

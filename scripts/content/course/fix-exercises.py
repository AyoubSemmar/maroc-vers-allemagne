# Repairs in the course exercises, December 2026, in every language copy.  python -X utf8 scripts/content/course/fix-exercises.py <base.json from dump-base.mjs> [--write]
import json,re,sys
W='--write' in sys.argv; D='lib/german-data/'; LV='a1 a2 b1 b2 c1'.split(); LOC='en fr de es tr fa pt ru hi ur zh uk sq id'.split()
# id: [(old, new)] German text, the same in all languages
E={
'a1-14-q13':[('___ Hilfe','___ Lampe')],
'a1-14-q12':[('Wir lieben ___.','Kinder, wir lieben ___!')],
'a1-12-q15':[('Ich übe Deutsch jeden Tag','Ich übe jeden Tag Deutsch')],
'a2-12-q17':[('Ich bin aufgeregt auf die Reise nach Deutschland','Ich freue mich auf die Reise nach Deutschland')],
'a2-14-q13':[('sollen','müssen'),('sollte','musste')],
'a2-15-q14':[('Geben Sie','Können Sie'),('Hätten Sie','Könnten Sie')],
'a1-01-q11':[('Wie ___ Sie','Woher ___ Sie')],
'a1-13-q19':[('Hier ___ man rauchen','___ man hier rauchen')],
'a2-14-q16':[('Wir ___ ins Kino gehen','Ihr ___ nicht ins Kino gehen'),('Wir durften ins Kino gehen','Ihr durftet nicht ins Kino gehen'),('(durften)','(dürfen)')],
'a2-01-q2':[('gestern Deutsch ___','gestern Deutsch gelernt')],
'a1-17-q1':[('___ ich lerne.','___ ich lerne trotzdem.')],
'a2-17-q4':[('damit alle sie hören.','damit sie alle hören.')],
}
A={'a2-14-q16':'durftet','a1-13-q19':'Darf'}
def lessons(path):
    d=json.load(open(path,encoding='utf-8'))
    return d,([x['lesson'] for x in d] if isinstance(d,list) else list(d['lessons'].values()))
en={q['id']:q for lv in LV for l in lessons(f'{D}translations/{lv}.en.json')[1] for q in l.get('exercise',{}).get('questions',[])}
log={}
BASE={q['id']:q for l in json.load(open(next(a for a in sys.argv[1:] if a.endswith('.json')),encoding='utf-8')).values() for q in l['exercise']['questions']}
def fix(q,loc):
    i=q['id']; b=json.dumps(q,ensure_ascii=False)
    if i in E:
        t=b
        for o,n in E[i]:
            if o in t: t=t.replace(o,n)
            elif n not in t and o not in('sollte','Wir durften ins Kino gehen','(durften)'): log.setdefault('not found',[]).append((loc,i,o))
        q.update(json.loads(t))
    if i in A: q['answer']=A[i]
    if i=='a2-14-q16' and q.get('hint'): q['hint']=re.sub(r'\bwir\b','ihr',q['hint'])
    if i=='a2-14-q20': q['options'][2]='mochte = Futur, möchte = Perfekt'
    if i=='b2-18-q7' and sum(w.lower()=='sie' for w in q['words'])<2: q['words'].insert(3,'sie')
    if loc=='fa' and i in('b1-05-q5','b1-05-q6'): q['words']=en[i]['words']; q['answer']=en[i]['answer']
    # German options (the same in Arabic and English) must be the same everywhere
    if q['type']=='multiple-choice' and i not in E and i!='a2-14-q20' and BASE[i].get('options')==en[i]['options'] and not re.search('[\u0600-\u06ff]',str(en[i]['options'])) and q['options']!=en[i]['options']:
        log.setdefault('german options restored',[]).append((loc,i,q['options'][:2],en[i]['options'][:2])); q['options']=en[i]['options']; q['answer']=en[i]['answer']
    if q['type']=='multiple-choice' and q['answer'] not in q['options']:
        n=en[i]['options'].index(en[i]['answer']); assert n==BASE[i]['options'].index(BASE[i]['answer']),i; log.setdefault('key set',[]).append((loc,i,q['answer'][:30],q['options'][n][:50])); q['answer']=q['options'][n]
    if loc=='pt' and i=='a2-08-q9': q['options']=[('Eu não tinha permissão para sair.' if o=='Eu não era permitido sair.' else o) for o in q['options']]; q['answer']='Eu não tinha permissão para sair.'
    return json.dumps(q,ensure_ascii=False)!=b
total=0
files=[(f'{D}translations/{lv}.{l}.json',l) for lv in LV for l in LOC]+[(D+'extra-lessons.json','ar')]
for f,l in files:
    raw=open(f,encoding='utf-8').read(); d,ls=lessons(f); n=sum(fix(q,l) for x in ls for q in x.get('exercise',{}).get('questions',[])); total+=n
    if n and W:
        ind=re.search(r'\n( +)"',raw); s=json.dumps(d,ensure_ascii=False,indent=len(ind[1]) if ind else None,separators=None if ind else ((',',':') if '": ' not in raw[:200] else None)); open(f,'w',encoding='utf-8',newline='\n').write(s+('\n' if raw.endswith('\n') else ''))
# the Arabic original (TypeScript)
for lv in LV:
    f=f'{D}{lv}.ts'; s=open(f,encoding='utf-8',newline='').read(); o=s
    for i in list(E)+['a2-14-q20']+list(A):
        if not i.startswith(lv): continue
        m=re.search(r"id: '%s'"%i,s)
        if not m: continue
        e=re.search(r"\n\s*\{\s*\r?\n?\s*(type|id):|\n\s*\],\s*\r?\n\s*\}",s[m.end():]); a,z=m.start(),m.end()+e.start(); t=s[a:z]; t0=t
        for x,y in E.get(i,[]): t=t.replace(x,y)
        if i in A: t=re.sub(r"(answer: )(['\"]).*?\2",lambda k:k[1]+"'"+A[i]+"'",t)
        if i=='a2-14-q16': t=re.sub(r'\bwir\b','ihr',t)
        if i=='a2-14-q20': opts=re.findall(r"'(?:[^'\\]|\\.)*'",t[t.index('options'):t.index(']',t.index('options'))]); t=t.replace(opts[2],"'mochte = Futur, möchte = Perfekt'",1)
        if t!=t0: total+=1
        elif i in E: log.setdefault('ts unchanged',[]).append(i)
        s=s[:a]+t+s[z:]
    if s!=o and W: open(f,'w',encoding='utf-8',newline='').write(s)
for k,v in log.items(): print(k,len(v)); [print('  ',x) for x in v[:140]]
print('changed',total,'(written)' if W else '(dry run)')

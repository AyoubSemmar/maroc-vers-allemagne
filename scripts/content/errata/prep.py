# Checks the English corrections and writes one task file per language: the old line in that language beside the English change.
import json,sys,os,collections
sys.path.insert(0,'scripts/content/errata'); from en import E
D='scripts/content/errata/'; LOCS='ar de es fa fr hi id pt ru sq tr uk ur zh'.split()
def rows(o):
    d={'title':o['title'],'summary':o['summary']}
    for i,l in enumerate(o['content'].split('\n')): d[f'c{i}']=l
    for i,f in enumerate(o.get('faqs') or []): d[f'q{i}']=f.get('q') or f.get('question'); d[f'a{i}']=f.get('a') or f.get('answer')
    return d
arts={}; bad=0; task=collections.defaultdict(list); new={}
for i,k,a,b in E:
    if i not in arts:
        r=json.load(open(f'{D}src/{i}.json',encoding='utf-8')); t={x:rows(y) for x,y in (r.get('translations') or {}).items() if x!='_meta' and y and y.get('content')}
        base='en' if 'en' not in t else 'ar'; t[base]=rows(r); arts[i]=t
    l=new.get((i,k)) or arts[i]['en'][k]
    if l.count(a)!=1: print('EN',i,k,l.count(a),a[:50]); bad+=1; continue
    new[i,k]=l.replace(a,b)
for (i,k),n in new.items():
    for L in LOCS:
        if L not in arts[i]: continue
        task[L].append({'id':i,'key':k,'en_old':arts[i]['en'][k],'en_new':n,'old':arts[i][L].get(k)})
os.makedirs(D+'tasks',exist_ok=True)
for L,x in task.items(): json.dump(x,open(f'{D}tasks/{L}.json','w',encoding='utf-8',newline='\n'),ensure_ascii=False,indent=1)
print('bad',bad,{L:len(x) for L,x in task.items()})

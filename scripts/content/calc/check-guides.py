# Compares every translated guide with its English version: links, headings, tables, questions, lengths, numbers.
import json,re,sys,os
from collections import Counter
sys.stdout.reconfigure(encoding='utf8')
D='scripts/out/map/calc';n=bad=miss=0
W={'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'eleven':11,'twelve':12}
def nums(s):
    s=re.sub(r'\]\([^)]*\)',']',s); s=re.sub(r'(?<=\d)[  \u202f](?=\d{3}\b)','',s)
    return Counter(re.sub(r'[.,٫٬]','',x) for x in re.findall(r'\d[\d.,٫٬]*\d|\d',s))
for t in json.load(open(f'{D}/topics.json',encoding='utf8')):
    e=json.load(open(f"{D}/articles/{t['slug']}/en.json",encoding='utf8'))
    full=lambda a:a['content']+'\n'+'\n'.join(q['q']+'\n'+q['a'] for q in a['faqs'])
    L=lambda s:re.findall(r'\]\(([^)]+)\)',s); en=full(e); words=Counter(W[w] for w in re.findall(r'[a-z]+',en.lower()) if w in W)
    for l in t['locales']:
        if l=='en': continue
        p=f"{D}/articles/{t['slug']}/{l}.json"
        if not os.path.exists(p): miss+=1; continue
        n+=1;a=json.load(open(p,encoding='utf8'));s=full(a);w=[]
        if len(a['title'])>65: w.append(f"title {len(a['title'])}")
        if len(a['summary'])>155: w.append(f"summary {len(a['summary'])}")
        if len(a['faqs'])!=len(e['faqs']): w.append('faqs')
        if L(s)!=L(en): w.append(f"links {len(L(s))}/{len(L(en))}"+(' same set' if Counter(L(s))==Counter(L(en)) else ' '+str(list((Counter(L(en))-Counter(L(s))).keys())[:3])))
        for k,r in (('h2',r'(?m)^## '),('h3',r'(?m)^### '),('rows',r'(?m)^\|'),('bullets',r'(?m)^\s*(?:-|\d+\.) ')):
            x,y=len(re.findall(r,a['content'])),len(re.findall(r,e['content']))
            if x!=y: w.append(f'{k} {x}/{y}')
        if s.count('**')%2: w.append('odd **')
        if 'Ayoub Semmar' not in s: w.append('author')
        m=[k for k in (nums(en)-nums(s)) if len(k)>2]
        if m: w.append('numbers missing '+' '.join(m[:8]))
        x=[k for k in (nums(s)-nums(en)) if len(k)>2]
        if x: w.append('numbers new '+' '.join(x[:8]))
        if w: bad+=1; print(t['slug'][:22],l,'; '.join(w))
print(n,'files,',bad,'to look at,',miss,'not there yet')

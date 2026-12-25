# python scripts/content/course/add-words.py : adds the new beginner words with 15 languages to extra-vocab.json (once).
import json
L=['ar','fr','en','de','es','tr','fa','pt','ru','hi','ur','zh','uk','sq','id']
d='scripts/content/course/'
new=json.load(open(d+'new-a1-words.json',encoding='utf-8')); W=json.load(open(d+'packs/words.in.json',encoding='utf-8'))
for loc in L:
    if loc=='en': continue
    o=json.load(open(f'{d}packs/{loc}-words.out.json',encoding='utf-8'))
    for w in W:
        if not w['where'].startswith('word '): continue
        _,l,i,k=w['where'].split(); t=o[str(w['n'])].strip(); assert t; new[l][int(i)][k][loc]=t
p='lib/german-data/extra-vocab.json'; raw=open(p,encoding='utf-8',newline='').read(); x=json.loads(raw); n=0
for l,ws in new.items():
    have={(w['german'],w['meanings'].get('en')) for w in x.get(l,[])}
    for w in ws:
        if (w['german'],w['meanings']['en']) in have: print('already',l,w['german']); continue
        for k in('meanings','exampleTr'): w[k]={a:w[k][a] for a in L}
        x.setdefault(l,[]).append(w); n+=1
eol='\r\n' if '\r\n' in raw else '\n'
open(p,'w',encoding='utf-8',newline='').write(json.dumps(x,ensure_ascii=False,indent=2).replace('\n',eol)+(eol if raw.endswith('\n') else '')); print(n,'words added')

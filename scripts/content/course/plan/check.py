import re,sys
L=sys.argv[1];wl=[w.strip() for w in open(f'scripts/content/course/audit/wordlist-{L}.txt',encoding='utf8') if w.strip()]
have={};ls=None;n=0;cnt={}
for r in open(f'scripts/content/course/plan/{L}.txt',encoding='utf8'):
    if r.startswith('== '): ls=r[3:].split(' | ')[0];n+=1
    elif r[:2] in('W:','T:','X:'):
        for w in r[2:].strip().split('|'):
            w=w.strip()
            if w and w!='-': have.setdefault(w,[]).append(ls)
            if r[0]=='W': cnt[ls]=cnt.get(ls,0)+1
print(n,'lessons; list',len(wl),'covered',sum(w in have for w in wl))
print('MISSING:','|'.join(w for w in wl if w not in have))
print('TWICE:','|'.join(f'{w}({",".join(v)})' for w,v in have.items() if len(v)>1))
print(cnt)

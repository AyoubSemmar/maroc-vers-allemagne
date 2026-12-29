# python check.py A2 [A1 ...]  the levels after the first one count as known (without them: every lower level that has a plan)
import re,sys,os
P='scripts/content/course/plan/';LV=['A1','A2','B1','B2','C1']
SPLIT={'eigeneigentlich':['eigen','eigentlich']} # two lines of the official list that were glued together
L=sys.argv[1];wl=[x for w in open(f'scripts/content/course/audit/wordlist-{L}.txt',encoding='utf8') if w.strip() for x in SPLIT.get(w.strip(),[w.strip()])]
def read(l):
    have={};ls=None;n=0;cnt={};x={}
    for r in open(f'{P}{l}.txt',encoding='utf8'):
        if r.startswith('== '): ls=r[3:].split(' | ')[0];n+=1
        elif r[:2] in('W:','T:','X:'):
            for w in r[2:].strip().split('|'):
                w=w.strip()
                if w and w!='-':
                    have.setdefault(w,[]).append(ls)
                    if r[0]=='X': x.setdefault(ls,[]).append(w)
                if r[0]=='W': cnt[ls]=cnt.get(ls,0)+1
    return have,n,cnt,x
have,n,cnt,x=read(L);known={}
for k in sys.argv[2:] or [l for l in LV[:LV.index(L)] if os.path.exists(f'{P}{l}.txt')]: known.update(read(k)[0])
print(n,'lessons; list',len(wl),'covered',sum(w in have or w in known for w in wl))
print('MISSING:','|'.join(w for w in wl if w not in have and w not in known))
print('TWICE:','|'.join(f'{w}({",".join(v)})' for w,v in have.items() if len(v)>1))
if known:
    s=set(wl);ext={w for v in x.values() for w in v}
    print('KNOWN BEFORE:','|'.join(f'{w}({",".join(have[w])}, {",".join(known[w])})' for w in have if w in known))
    print('X BUT ON THE LIST:','|'.join(w for w in ext if w in s))
    print('W OR T BUT NOT ON THE LIST:','|'.join(w for w in have if w not in s and w not in ext))
    print('cards (W+X):',{k:cnt.get(k,0)+len(x.get(k,[])) for k in cnt})
print(cnt)

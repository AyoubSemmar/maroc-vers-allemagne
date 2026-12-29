# python check.py B1 [A2 ...]  the levels after the first one count as known (without them: every lower level that has a plan)
import re,sys,os
P='scripts/content/course/plan/';LV=['A1','A2','B1','B2','C1']
# lines of the official lists that were glued together or have a typing mistake
SPLIT={'eigeneigentlich':['eigen','eigentlich'],'irgendirgendein':['irgend-','irgendein'],'überübertreiben':['über-','übertreiben'],'der Hinweise':['der Hinweis']}
# page addresses that are live today: these ids must stay in the plan
KEEP={'B1':[f'b1-{i:02}' for i in range(1,20)]}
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
miss=[w for w in wl if w not in have and w not in known];two=[w for w in have if len(have[w])>1]
print(n,'lessons; list',len(wl),'covered',sum(w in have or w in known for w in wl),'missing',len(miss),'double',len(two))
print('MISSING:','|'.join(miss))
print('TWICE:','|'.join(f'{w}({",".join(have[w])})' for w in two))
if known:
    s=set(wl);ext={w for v in x.values() for w in v}
    print('KNOWN BEFORE:','|'.join(f'{w}({",".join(have[w])}, {",".join(known[w])})' for w in have if w in known))
    print('X BUT ON THE LIST:','|'.join(w for w in ext if w in s))
    print('W OR T BUT NOT ON THE LIST:','|'.join(w for w in have if w not in s and w not in ext))
    c={k:cnt.get(k,0)+len(x.get(k,[])) for k in cnt}
    print('cards (W+X):',c)
    print('total cards',sum(c.values()),'| words without a card (T)',len(have)-sum(c.values()))
    if L not in('A1','A2'): print('CARDS NOT 30 TO 45:',{k:v for k,v in c.items() if not 30<=v<=45})
# form of the file: every lesson has its five lines G E W T X in this order, every id once
b=[y.split('\n') for y in re.split(r'^== ',open(f'{P}{L}.txt',encoding='utf8').read(),flags=re.M)[1:]]
ids=[y[0].split(' | ')[0] for y in b]
if L not in('A1',): print('FORM:','|'.join(y[0].split(' | ')[0] for y in b if [r[:2] for r in y[1:6]]!=['G:','E:','W:','T:','X:'] or ' | ' not in y[0]),'| ids twice:',[i for i in set(ids) if ids.count(i)>1],'| live ids gone:',[i for i in KEEP.get(L,[]) if i not in ids])
print(cnt)

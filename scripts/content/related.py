# Related articles by likeness. Writes lib/relatedArticles.json {id: [ids, nearest first]}.
#   python -X utf8 scripts/content/related.py <folder live-en> <sitemap.xml> <cats.json>
# Every article is among the first 8 of at least 3 others in every language it exists in
# (the last lines show the few that only reach 2).
import json,glob,os,re,sys,math,collections
import numpy as np
SHOW,MIN=8,3
A={int(os.path.basename(f)[:-5]):json.load(open(f,encoding='utf-8')) for f in glob.glob(sys.argv[1]+'/*.json')}
langs=collections.defaultdict(set)
for l,i in re.findall(r'/([a-z]{2})/articles/(\d+)',open(sys.argv[2],encoding='utf-8').read()): langs[int(i)].add(l)
cat={r['id']:r['category'] for r in json.load(open(sys.argv[3],encoding='utf-8'))}
gone=json.load(open('lib/merged-articles.json')); ids=sorted(i for i in A if langs[i] and str(i) not in gone); N=len(ids); pos={i:n for n,i in enumerate(ids)}
stop=set('the a an of to in for and or is are you your with on from by at as it be can if not that this how what when germany german 2027 2026 guide after than more do does will have has must may one per which their they we our about into also only'.split())
words=lambda s:[w for w in re.findall(r"[a-zäöüß]{3,}",(s or '').lower()) if w not in stop]
docs=[]
for i in ids:
    a=A[i]; c=collections.Counter()
    for w in words(a.get('title')): c[w]+=12
    for w in words(a.get('summary')): c[w]+=3
    for h in re.findall(r'^#+ (.*)$',a.get('content') or '',re.M):
        for w in words(h): c[w]+=2
    for w in words(re.sub(r'\]\([^)]*\)',']',a.get('content') or '')): c[w]+=1
    docs.append(c)
df=collections.Counter(w for d in docs for w in d); voc={w:n for n,w in enumerate(w for w in df if 1<df[w]<N*.5)}
M=np.zeros((N,len(voc)),dtype=np.float32)
for r,d in enumerate(docs):
    for w,n in d.items():
        if w in voc: M[r,voc[w]]=(1+math.log(n))*math.log(N/df[w])
M/=np.linalg.norm(M,axis=1,keepdims=True); S=M@M.T
for r,i in enumerate(ids):
    for c,j in enumerate(ids):
        if cat.get(i)==cat.get(j): S[r,c]*=1.12
np.fill_diagonal(S,-1); near=np.argsort(-S,axis=1)
# Big families (salary pages, one Chancenkarte page per country ...) get half
# their links from other subjects: nurse salary -> nurse recognition, nurse CV.
FAM=[r' Salary (in )?Germany',r'^Chancenkarte from',r'Student Visa from',r'^Send Money',r'^Living in',r'Ausbildung 2027: ']
fam={i:next((n for n,p in enumerate(FAM) if re.search(p,A[i]['title'])),None) for i in ids}
R={}
for i in ids:
    own=[ids[c] for c in near[pos[i],:-1] if fam[ids[c]]==fam[i] and fam[i] is not None]
    alien=[ids[c] for c in near[pos[i],:-1] if fam[i] is None or fam[ids[c]]!=fam[i]]
    R[i]=[x for a in zip(own[:7],alien[:7]) for x in a] if len(own)>7 else [ids[c] for c in near[pos[i],:14]]
# at least SHOW in each language of the article
for i in ids:
    for l in langs[i]:
        for c in near[pos[i]]:
            if sum(l in langs[x] for x in R[i])>=SHOW: break
            j=ids[c]
            if l in langs[j] and j not in R[i]: R[i].append(j)
def shown(i,l): return [x for x in R[i] if l in langs[x]][:SHOW]
L=sorted({l for s in langs.values() for l in s})
for go in range(120):
    todo=0
    for l in L:
        inn=collections.Counter(x for i in ids if l in langs[i] for x in shown(i,l))
        for i in ids:
            if l not in langs[i] or inn[i]>=MIN: continue
            for c in near[pos[i]]:
                b=ids[c]; s=shown(b,l) if l in langs[b] else None
                if not s or i in s: continue
                victim=s[-1]                      # leaves the list: must have links to spare
                if inn[victim]<=MIN and len(s)==SHOW:
                    spare=[v for v in s[3:] if inn[v]>MIN]
                    if not spare: continue
                    victim=spare[-1]
                if i in R[b]: R[b].remove(i)
                k=R[b].index(victim); R[b].insert(k,i)
                if victim!=s[-1] or True:
                    if len(s)==SHOW: R[b].remove(victim); R[b].append(victim)
                inn[i]+=1; inn[victim]-=len(s)==SHOW; todo+=1
                if inn[i]>=MIN: break
    if not todo: break
low=0
for l in L:
    inn=collections.Counter(x for i in ids if l in langs[i] for x in shown(i,l)); bad=[i for i in ids if l in langs[i] and inn[i]<MIN]; low+=len(bad)
    print(l,sum(l in langs[i] for i in ids),'articles, fewest links',min(inn[i] for i in ids if l in langs[i]),'below',MIN,':',bad[:6])
print('rounds',go,'| longest list',max(map(len,R.values())))
json.dump({str(i):R[i] for i in ids},open('lib/relatedArticles.json','w',encoding='utf-8',newline='\n'),separators=(',',':'))
for i in (264,304,413,197,567,601,86,540): print('#',i,A[i]['title'][:40],'->',[A[x]['title'][:34] for x in shown(i,'en')])

# corrections of the English original found after the batches were sent; run again after each collect
import json,glob,re
D='lib/german-data/deep/'
for k,s,a,b in (('b1-38',6,r'\bdir\b','du'),('b1-12',4,r'Wären wir … losgefahren','Wenn wir … losgefahren wären')):
    for f in sorted(glob.glob(f'{D}{k}.*.json')):
        d=json.load(open(f,encoding='utf8')); c=d['steps'][s]['checks'][1]; n=re.sub(a,b,c[1])
        if n!=c[1]:
            t=open(f,encoding='utf8',newline='').read(); o=json.dumps(c[1],ensure_ascii=False)[1:-1]; assert t.count(o)==1,f
            open(f,'w',encoding='utf8',newline='').write(t.replace(o,json.dumps(n,ensure_ascii=False)[1:-1])); print(f[-13:],n[:90])

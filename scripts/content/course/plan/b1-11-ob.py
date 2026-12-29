import sys,glob
D='lib/german-data/deep/'
for l in sys.argv[1:]:
    f=D+('b1-11.json' if l=='base' else f'b1-11.{l}.json');s=open(f,encoding='utf8',newline='').read()
    t=s.replace('Meinen Sie, ob','Möchten Sie wissen, ob');print(l,t!=s)
    if t!=s: open(f,'w',encoding='utf8',newline='').write(t)

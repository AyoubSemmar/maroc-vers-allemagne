# reasons whose English original was corrected later; python b1-hw-errata.py <loc> ... (only when nobody works on that language)
import json,sys
H='scripts/content/course/homework/B1/'
Q='„war mir alles zu schwer, und ich fuhr mit dem Bus nach Hause“'; N='„ich fuhr mit dem Bus nach Hause“'
S='„Das geht zu schnell!“'
R={'es':[('b1-08',', '+Q,'. Era demasiado peso: '+N)],
'tr':[('b1-08',': '+Q,'. Hepsi ona çok ağır geldi: '+N)],
'ru':[('b1-08',': '+Q,'. Нести всё это было слишком тяжело: '+N)],
'pt':[('b1-08',', '+Q,'. Era peso demais para ele: '+N)],
'uk':[('b1-08',', і тоді, як він каже, '+Q,'. Нести все це було заважко: '+N)],
'sq':[('b1-08',', '+Q,'. Ishte tepër rëndë për të: '+N)],
'zh':[('b1-08','，'+Q,'，觉得太重了：'+N),('b1-18',S+', haben alle gesagt：','大家都说：'+S+'')],
'id':[('b1-08',', '+Q,'. Semuanya terlalu berat baginya: '+N),('b1-18',S+', haben alle gesagt:','Semua orang berkata: '+S)],
'hi':[('b1-08',', '+Q,'। यह सब उसके लिए बहुत भारी था: '+N),('b1-18',S+', haben alle gesagt:','सबने कहा: '+S)],
'de':[('b1-08',', '+Q,'. Das war zu schwer für ihn: '+N),('b1-18',S+', haben alle gesagt.','Alle haben gesagt: '+S)],
'fa':[('b1-08','، '+Q,'. همه‌چیز برایش خیلی سنگین بود: '+N),('b1-18',S+', haben alle gesagt:','همه گفتند: '+S)],
'ur':[('b1-08','، '+Q,'۔ یہ سب اس کے لیے بہت بھاری تھا: '+N),('b1-18',S+', haben alle gesagt:','سب نے کہا: '+S)]}
for l in sys.argv[1:]:
    for k,a,b in R[l]:
        p=f'{H}{k}.{l}.json';s=open(p,encoding='utf8',newline='').read()
        if s.count(a)!=1: print(l,k,'not found (already changed?)',json.load(open(p,encoding='utf8'))['hoeren' if k=='b1-08' else 'lesen']['why'][3 if k=='b1-08' else 1]);continue
        s=s.replace(a,b);json.loads(s);open(p,'w',encoding='utf8',newline='').write(s);print(l,k,'ok')

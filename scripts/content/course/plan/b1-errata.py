# corrections of the English original found after the batches were sent; run again after each collect
import json,glob,re
D='lib/german-data/deep/'
for k,s,a,b in (('b1-38',6,r'\bdir\b','du'),('b1-12',4,r'Wären wir … losgefahren','Wenn wir … losgefahren wären')):
    for f in sorted(glob.glob(f'{D}{k}.*.json')):
        d=json.load(open(f,encoding='utf8')); c=d['steps'][s]['checks'][1]; n=re.sub(a,b,c[1])
        if n!=c[1]:
            t=open(f,encoding='utf8',newline='').read(); o=json.dumps(c[1],ensure_ascii=False)[1:-1]; assert t.count(o)==1,f
            open(f,'w',encoding='utf8',newline='').write(t.replace(o,json.dumps(n,ensure_ascii=False)[1:-1])); print(f[-13:],n[:90])

# Bekim writes because he knows it, he isn't afraid because he knows it (languages as arguments: only those nobody is working on)
import sys
T={'en':('He is a bit afraid of it, because he knows','He is a bit afraid of it, and he writes to you because he knows'),
'fr':('Cela lui fait un peu peur, parce qu\'il sait','Cela lui fait un peu peur, et il vous écrit parce qu\'il sait'),
'es':('Le da un poco de miedo, porque sabe','Le da un poco de miedo y te escribe porque sabe'),
'tr':('Bundan biraz çekiniyor, çünkü yıllardır sabah vardiyasında çalıştığınızı biliyor.','Bundan biraz çekiniyor ve size yazıyor, çünkü yıllardır sabah vardiyasında çalıştığınızı biliyor.'),
'sq':('Ai ka pak frikë nga kjo, sepse e di','Ai ka pak frikë nga kjo dhe ju shkruan, sepse e di'),
'zh':('他有点担心，因为他知道你上早班已经好几年了。','他有点担心，知道你上早班已经好几年了，所以写信问你。'),
'id':('Ia agak khawatir, karena ia tahu','Ia agak khawatir dan menulis kepada Anda karena ia tahu'),
'ur':('اسے اس بات سے تھوڑا ڈر لگ رہا ہے، کیونکہ وہ جانتا ہے','اسے اس بات سے تھوڑا ڈر لگ رہا ہے، اور وہ آپ کو اس لیے لکھ رہا ہے کیونکہ وہ جانتا ہے')}
for l in sys.argv[1:]:
    if l in T:
        f=f'{D}b1-38.{l}.json';t=open(f,encoding='utf8',newline='').read();a,b=T[l]
        if t.count(a)==1: open(f,'w',encoding='utf8',newline='').write(t.replace(a,b));print(l,'Bekim ok')
        else: print(l,'Bekim: not found, look at', json.load(open(f,encoding='utf8'))['produce']['task'][150:400])

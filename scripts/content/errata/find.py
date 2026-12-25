import json,re,sys
def en(i):
    r=json.load(open(f'scripts/content/errata/src/{i}.json',encoding='utf-8')); t=r.get('translations') or {}
    e=t.get('en') or r
    print(f"\n#### {i} langs {sorted(t)} base {'ar' if re.search('[\u0600-\u06ff]{3}',r['content'][:300]) else 'en'}")
    return e
def rows(o):
    yield 'title',o['title']; yield 'summary',o['summary']
    for i,l in enumerate(o['content'].split('\n')):
        if l.strip(): yield f'c{i}',l
    for i,f in enumerate(o.get('faqs') or []):
        yield f'q{i}',f.get('q') or f.get('question'); yield f'a{i}',f.get('a') or f.get('answer')
P={579:'902|Elif',551:'23',197:'1 January 2025|since 1 January|in force',259:'in force|since September',208:'about 120|early 2027|reform|129',588:'not confirmed|start date|reform|July 2027',96:'announced|freeze|frozen|563',413:'ibuprofen|medicine|Apotheke|pharmac',58:'603|633',566:'700|670|520',509:'30 April|2 May|1 May',408:'3,400|nurse',47:r'10 to 15|15 to 25|GB',207:'we hear most|readers',388:'late 2024|992',166:'reform|July 2027|129'}
for i,p in P.items():
    if len(sys.argv)>1 and str(i) not in sys.argv[1:]: continue
    for k,l in rows(en(i)):
        if re.search(p,l,re.I): print(k,'|',l[:650])

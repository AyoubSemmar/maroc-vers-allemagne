# python -X utf8 scripts/content/errata/check.py de fr ...   compares new lines with old ones
import json,re,sys,difflib
D='scripts/content/errata/'; T=str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩०१२३४५६७८९','0123456789'*3)
def nums(s): return sorted(re.sub(r'\D','',x) for x in re.findall(r'\d+(?:[.,\u00a0\u202f ٬٫]\d+)*',re.sub(r'\]\([^)]*\)',']',s.translate(T))))
v='-v' in sys.argv
for L in [a for a in sys.argv[1:] if a!='-v']:
    t=json.load(open(f'{D}tasks/{L}.json',encoding='utf-8')); o={(x['id'],x['key']):x['new'] for x in json.load(open(f'{D}out/{L}.json',encoding='utf-8'))}; bad=0
    for x in t:
        k=(x['id'],x['key']); n=o.get(k)
        if not n: print(L,k,'missing'); bad+=1; continue
        if n==x['old']: print(L,k,'unchanged'); bad+=1
        if re.findall(r'\]\([^)]*\)',n)!=re.findall(r'\]\([^)]*\)',x['old']): print(L,k,'links changed'); bad+=1
        if n.count('|')!=x['old'].count('|') or n.count('**')!=x['en_new'].count('**') and n.count('**')!=x['old'].count('**'): print(L,k,'marks'); bad+=1
        # numbers: the same ones must go and come as in English
        from collections import Counter as C
        a,b=C(nums(x['en_new'])),C(nums(x['en_old'])); c,d=C(nums(n)),C(nums(x['old']))
        if (a-b,b-a)!=(c-d,d-c): print(L,k,'numbers: English',dict(b-a),'->',dict(a-b),'| here',dict(d-c),'->',dict(c-d))
        if v:
            A,B=x['old'].split(' '),n.split(' ')
            print(L,k,[(' '.join(A[i:j]),' '.join(B[p:q])) for g,i,j,p,q in difflib.SequenceMatcher(None,A,B,False).get_opcodes() if g!='equal'])
    print(L,len(t),'lines,',bad,'problems')

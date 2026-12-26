# Puts the tool names of scripts/content/calc/names-<lang>.json into messages/<lang>.json (English until a language is translated).
import json, os
L = 'ar en fr de es tr fa pt ru hi ur zh uk sq id'.split()
here = os.path.dirname(os.path.abspath(__file__))
en = json.load(open(f'{here}/names-en.json', encoding='utf8'))
for l in L:
    f = f'{here}/names-{l}.json'
    own = json.load(open(f, encoding='utf8')) if os.path.exists(f) else {}
    p = f'messages/{l}.json'
    raw = open(p, 'rb').read(); text = raw.decode('utf8'); cr = '\r\n' in text; text = text.replace('\r\n', '\n')
    m = json.loads(text)
    if json.dumps(m, ensure_ascii=False, indent=2) != text.rstrip('\n'):
        print(l, 'layout differs, not written'); continue
    t = m['landing']['tools']; new = {}
    for k, v in t.items():
        if k in en: continue
        new[k] = v
        if k == 'minimumWage': new.update({x: own.get(x, en[x]) for x in en})
    m['landing']['tools'] = new
    out = json.dumps(m, ensure_ascii=False, indent=2) + ('\n' if text.endswith('\n') else '')
    open(p, 'wb').write((out.replace('\n', '\r\n') if cr else out).encode('utf8'))
    print(l, 'own' if own else 'English')

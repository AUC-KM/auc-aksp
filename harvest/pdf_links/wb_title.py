"""World Bank records without a usable document number: search the documents API by title; only a near-identical title of the same year (+-1) counts."""
import json,re,difflib,unicodedata,sys,concurrent.futures as F
from lib import *
A='https://search.worldbank.org/api/v3/wds?format=json&rows=8&fl=guid,pdfurl,display_title,docdt,lang&'
nm=lambda s:' '.join(re.findall(r'[a-z0-9]+',''.join(c for c in unicodedata.normalize('NFD',(s or '').lower()) if not unicodedata.combining(c)).replace("'",'')))
w=lambda s:set(re.findall(r'[a-z]{4,}',nm(s)))
def same(a,b): a,b=w(a),w(b);return len(a&b)>=.4*max(1,min(len(a),len(b))) and bool(b)
def one(kv):
    h,x=kv;t=nm(x['title']);best=None;n=0
    for q in ('display_title=','qterm='):
        s,_,b,_=get(A+q+up.quote(' '.join(t.split()[:14]),safe=''))
        try: ds=[d for k,d in json.loads(b)['documents'].items() if k!='facets']
        except Exception: continue
        n+=len(ds)
        for d in ds:
            c=nm(d.get('display_title'));r=difflib.SequenceMatcher(None,t,c,autojunk=False).ratio()
            if re.findall(r'\d+',t)!=re.findall(r'\d+',c): continue
            y=(d.get('docdt') or '')[:4];yo=x['date'][:4]
            if r>=.95 and d.get('pdfurl') and y and yo and abs(int(y)-int(yo))<=1 and d.get('lang') in('English','French') and (not best or r>best[0]): best=(r,d)
        if best: break
    return h,dict(best[1],score=round(best[0],3)) if best else None,n
D=json.load(open(W+'wb-api.json',encoding='utf8'));T=[(h,x) for h,x in D.items() if not x['hit'] or not same(x['title'],x['hit']['display_title'])]
if len(sys.argv)>1: T=T[::len(T)//int(sys.argv[1])]
out=open(W+('wb-title-test.jsonl' if len(sys.argv)>1 else 'wb-title.jsonl'),'w',encoding='utf8');k=0
with F.ThreadPoolExecutor(8) as x:
    for h,b,n in x.map(one,T): k+=bool(b);out.write(json.dumps([h,D[h]['title'],D[h]['date'],b,n],ensure_ascii=False)+'\n');out.flush()
print('to search',len(T),'found',k)

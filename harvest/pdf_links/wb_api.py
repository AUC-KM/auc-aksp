"""World Bank: asks the official documents API for the PDF address of each document number, 40 numbers a request."""
import json,re,collections
from lib import *
A='https://search.worldbank.org/api/v3/wds?format=json&fl=guid,pdfurl,url,display_title,docdt,lang'
raw={}
for l in open('D:/AKSP/work/dump-inventory/1842.jsonl',encoding='utf8'):
    r=json.loads(l);raw[r['handle']]=[re.sub(r'\s','',v) for a,v in r['md'] if a in('dc.identifier','dc.source.uri') and 'worldbank.org' in v]
W1={};n=collections.Counter()
for r in map(json.loads,open(W+'all.jsonl',encoding='utf8')):
    g=lambda k:[v for a,v in r['md'] if a==k]
    if g('aksp.source.name')!=['World Bank']: continue
    us=raw.get((g('aksp.source.id') or [''])[0],[])+g('dc.source.uri')+g('dc.relation.uri')
    gs=list(dict.fromkeys(m for u in us for m in re.findall(r'/curated/\w+/(\d{12,20})(?=/|$)',u)));ids=list(dict.fromkeys(m for u in us for m in re.findall(r'/curated/en/(?:19|20)\d\d/\d\d/(\d{5,9})',u)))
    W1[r['h']]=dict(title=g('dc.title')[0],date=(g('dc.date.issued') or [''])[0],src=g('dc.source.uri'),rel=g('dc.relation.uri'),guid=gs,ids=ids);n[('guid' if gs else 'id' if ids else 'none')]+=1
print(n,'sample source ids',[ (h,x['src']) for h,x in W1.items() if not x['guid'] and not x['ids']][:3],flush=True)
got={}
for key,f in(('guid','guid'),('id','ids')):
    al=list(dict.fromkeys(q for x in W1.values() for q in x[f][:2]))
    for i in range(0,len(al),40):
        b=get(f'{A}&rows=100&{key}='+up.quote('^'.join(al[i:i+40]),safe=''))[2]
        try: ds=json.loads(b)['documents']
        except Exception as e: print('bad',i,e,b[:100]);continue
        for k,d in ds.items():
            if k!='facets': got[d.get('guid') if key=='guid' else 'id'+str(d.get('id'))]={a:d.get(a) for a in('pdfurl','display_title','docdt','lang','guid')}
    print(key,len(al),'answers',len(got),flush=True)
for h,x in W1.items(): x['hit']=next((got[q] for q in x['guid']+['id'+i for i in x['ids']] if q in got and got[q].get('pdfurl')),None)
json.dump(W1,open(W+'wb-api.json','w',encoding='utf8'),ensure_ascii=False)
print('with pdf',sum(bool(x['hit']) for x in W1.values()),'of',len(W1))

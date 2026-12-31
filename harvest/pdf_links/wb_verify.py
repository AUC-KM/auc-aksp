"""Opens the first 1 KB of each World Bank PDF. Follows wb-title.jsonl while it is still being written."""
import json,os,sys,concurrent.futures as F
from lib import *
from wb_same import same,cjk
D=json.load(open(W+'wb-api.json',encoding='utf8'));out=open(W+'wb-verify.jsonl','w',encoding='utf8')
def one(a):
    h,u,how=a;u=u.replace('http://','https://');ok,w=is_pdf(u);return dict(h=h,pdf=enc(u),ok=ok,why=how,answer=w)
def run(T):
    with F.ThreadPoolExecutor(6) as x:
        for r in x.map(one,T): out.write(json.dumps(r)+'\n');out.flush()
run([(h,x['hit']['pdfurl'],'document number') for h,x in D.items() if x['hit'] and same(x['title'],x['hit']['display_title'])]);print('numbers done',flush=True)
seen=set()
while True:
    end=os.path.exists(W+'wb-title.done');T=[]
    for l in open(W+'wb-title.jsonl',encoding='utf8'):
        try: h,t,d,b,n=json.loads(l)
        except ValueError: continue
        if h not in seen: seen.add(h);T+=[(h,b['pdfurl'],'title search')] if b else []
    run(T)
    if end: break
    time.sleep(10)
print('done')

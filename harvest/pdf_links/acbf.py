import csv,json,html,re,concurrent.futures as F
from lib import *
def one(r):
    h,t,p,d=r;m=None
    if not d:
        s,_,b,_=get(p);m=re.search(r'<link rel="canonical" href="([^"]+)"',b.decode('utf8','replace'));d=html.unescape(m[1]) if m else ''
        if not d: return dict(h=h,page=p,pdf='',ok=False,why=f'page {s}, no document address')
    d=enc(d);ok,w=is_pdf(d);return dict(h=h,page=p,pdf=d,ok=ok,why=w)
R=list(csv.reader(open('D:/AKSP/work/acbf-links.csv',encoding='utf8')));out=open(W+'acbf.jsonl','w',encoding='utf8')
with F.ThreadPoolExecutor(6) as x:
    for r in x.map(one,R): out.write(json.dumps(r,ensure_ascii=False)+'\n');out.flush()
print('done')

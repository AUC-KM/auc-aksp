"""FAO OpenKnowledge pages name a /bitstreams/ID/download address that opens a web page first; the file itself is at /server/api/core/bitstreams/ID/content."""
import csv,json,re,sys
import fao as X
from lib import *
no={r[0] for r in list(csv.reader(open('D:/AKSP/reports/pdf-links/fao-no-pdf.csv',encoding='utf-8-sig')))[1:] if 'page link' in r[4]}
A={r['h']:r for r in map(json.loads,open(W+'all.jsonl',encoding='utf8'))}
with open(W+'fao2.jsonl','w',encoding='utf8') as out:
    for h in sorted(no):
        u=next(v for a,v in A[h]['md'] if a=='dc.source.uri');s,ct,b,f=get(u);x=b.decode('utf8','replace')
        m=re.search(r'citation_pdf_url[^>]+?bitstreams/([0-9a-f-]{36})/download',x) or re.search(r'bitstreams/([0-9a-f-]{36})/download[^>]+citation_pdf_url',x)
        r=dict(h=h,pdf='',ok=False,why=f'page {s}, no file address')
        if m and 'openknowledge.fao.org' in f:
            p=f'https://openknowledge.fao.org/server/api/core/bitstreams/{m[1]}/content';X.CUR.h=h;ok,w=X.is_pdf(p);r=dict(h=h,pdf=p,ok=ok,why='named on the page' if ok else w)
        out.write(json.dumps(r)+'\n');out.flush()
print('done')

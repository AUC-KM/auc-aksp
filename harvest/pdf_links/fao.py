"""FAO: finds the PDF as others.py does, but reads it once and makes the cover from the same visit."""
import json,os,sys,concurrent.futures as F
sys.path.insert(0,'D:/AKSP/work/covers')
import lib,others as O,pymupdf
from lib import *
C='D:/AKSP/work/covers/jpg/';PL=threading.Lock();CUR=threading.local()
def is_pdf(u):
    s,t,b,f=get(u,limit=80_000_001);ok=b.lstrip()[:5]==b'%PDF-'
    if ok and len(b)<=80_000_000:
        try:
            with PL:
                d=pymupdf.open(stream=b,filetype='pdf');p=d[0];z=300/p.rect.width;j=p.get_pixmap(matrix=pymupdf.Matrix(z,z),alpha=False).tobytes('jpeg',jpg_quality=80);d.close()
            open(C+CUR.h.replace('/','_')+'.jpg','wb').write(j)
        except Exception as e: pass
    return ok,f'{s} {t}'
O.is_pdf=is_pdf
def one(r): CUR.h=r['h'];return O.one(r)


if __name__=='__main__':
    nm=lambda r:[v for a,v in r['md'] if a=='aksp.source.name'][0]
    R=[r for r in map(json.loads,open(W+'all.jsonl',encoding='utf8')) if nm(r)=='FAO'];print(len(R),flush=True)
    with F.ThreadPoolExecutor(12) as x,open(W+'fao.jsonl','w',encoding='utf8') as out:
        for f in F.as_completed([x.submit(one,r) for r in R]): out.write(json.dumps(f.result(),ensure_ascii=False)+'\n');out.flush()
    print('done')

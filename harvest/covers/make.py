"""make.py LIST.jsonl N : saves a 300 px JPEG of page 1 for records with a confirmed PDF. The PDF is held in memory only, never written to disk."""
import sys,json,os,io,concurrent.futures as F
sys.path.insert(0,'D:/AKSP/work/pdf-links')
from lib import *
import pymupdf
C='D:/AKSP/work/covers/jpg/';os.makedirs(C,exist_ok=True)
PL=threading.Lock()
def one(r):
    n=C+r['h'].replace('/','_')+'.jpg'
    if os.path.exists(n): return r['h'],True,'have it'
    s,_,b,_=get(r['pdf'],limit=80_000_001)
    if len(b)>80_000_000: return r['h'],False,'larger than 80 MB'
    if b.lstrip()[:5]!=b'%PDF-': return r['h'],False,f'no PDF ({s})'
    try:
        with PL:
            d=pymupdf.open(stream=b,filetype='pdf');p=d[0];z=300/p.rect.width;j=p.get_pixmap(matrix=pymupdf.Matrix(z,z),alpha=False).tobytes('jpeg',jpg_quality=80);d.close()
        open(n,'wb').write(j);return r['h'],True,f'{len(j)} bytes'
    except Exception as e: return r['h'],False,'cannot read page 1: '+type(e).__name__
if __name__=='__main__':
    R=[r for r in map(json.loads,open(sys.argv[1],encoding='utf8')) if r['ok']];R=R[:int(sys.argv[2])] if len(sys.argv)>2 else R
    with F.ThreadPoolExecutor(8) as x,open(sys.argv[1].replace('pdf-links','covers')+'.covers','w') as o:
        for f in F.as_completed([x.submit(one,r) for r in R]): o.write(json.dumps(f.result())+'\n');o.flush()
    print('done')

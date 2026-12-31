"""Polite helpers: at most one request a second per site (longer where robots.txt asks), a few at a time, never the blocked sites, never whole files."""
import json,re,sys,threading,time,urllib.parse as up,urllib.request as U
sys.stdout.reconfigure(encoding='utf-8')
W='D:/AKSP/work/pdf-links/'
BLOCK=re.compile(r'(^|\.)(au\.int|unesdoc\.unesco\.org)$')
UA={'User-Agent':'Mozilla/5.0 (compatible; library-link-check)','Accept':'*/*'}
L=threading.Lock();NEXT={};DELAY={'openknowledge.fao.org':10,'openknowledge.worldbank.org':10}
class NoBlocked(U.HTTPRedirectHandler):
    def redirect_request(s,req,fp,code,msg,h,new):
        if BLOCK.search(up.urlsplit(new).hostname or ''): raise OSError('blocked site')
        return super().redirect_request(req,fp,code,msg,h,new)
OP=U.build_opener(NoBlocked())
def enc(u): return up.quote(u,safe="%/:=&?~#+!$,;'@()*[]")
def turn(h):
    with L: t=max(time.time(),NEXT.get(h,0));NEXT[h]=t+DELAY.get(h,1)
    time.sleep(max(0,t-time.time()))
def get(u,head=None,limit=3_000_000,tries=2):
    u=enc(u);h=up.urlsplit(u).hostname or ''
    if BLOCK.search(h): return 'blocked','',b'',u
    for k in range(tries):
        turn(h)
        try:
            r=OP.open(U.Request(u,headers=UA|({'Range':'bytes=0-1023'} if head else {})),timeout=40);b=r.read(1024 if head else limit)
            return r.status,r.headers.get('Content-Type',''),b,r.geturl()
        except Exception as e:
            c=getattr(e,'code',type(e).__name__)
            if c in (403,404,410,401): break
    return c,'',b'',u
def is_pdf(u):
    s,t,b,f=get(u,head=True);return (b.lstrip()[:5]==b'%PDF-'),f'{s} {t}'

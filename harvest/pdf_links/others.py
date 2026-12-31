"""Everything except UNESCO, World Bank and ACBF: saved file link first, then the PDF the landing page itself names."""
import html,json,re,urllib.robotparser as RP,concurrent.futures as F
from lib import *
RB={};RL=threading.Lock()
def allowed(u):
    p=up.urlsplit(u);k=p.scheme+'://'+(p.netloc or '')
    with RL: lk=RB.setdefault(k,[threading.Lock(),None])
    with lk[0]:
        if lk[1] is None:
            s,_,b,_=get(k+'/robots.txt',limit=200000);r=RP.RobotFileParser();r.parse(b.decode('utf8','replace').splitlines() if s==200 else []);lk[1]=r
            c=r.crawl_delay('*')
            if c: DELAY[p.hostname]=max(DELAY.get(p.hostname,1),min(float(c),30))
    return all(lk[1].can_fetch(a,u) for a in('library-link-check','ClaudeBot','Claude-User','anthropic-ai'))
words=lambda s:set(re.findall(r'[a-z]{4,}',s.lower()))
def one(r):
    g=lambda k:[v for a,v in r['md'] if a==k];src=g('dc.source.uri');rel=g('dc.relation.uri');t=(g('dc.title') or [''])[0]
    o=dict(h=r['h'],name=(g('aksp.source.name') or [''])[0],src=src,rel=rel,title=t,pdf='',ok=False,why='');why=[]
    try:
        for u in rel+src:
            if not u.startswith('http') or BLOCK.search(up.urlsplit(u).hostname or ''): why.append('blocked site');continue
            if not re.search(r'\.pdf|/pdf|bitstream|download|fulltext|/get/',u,re.I): continue
            if not allowed(u): why.append('robots');continue
            ok,w=is_pdf(u);why.append('saved link: '+w)
            if ok: return o|dict(pdf=enc(u),ok=True,why='saved link')
        for u in dict.fromkeys(src+rel):
            if not u.startswith('http') or BLOCK.search(up.urlsplit(u).hostname or ''): continue
            if not allowed(u): why.append('robots');continue
            s,ct,b,f=get(u)
            if b.lstrip()[:5]==b'%PDF-': return o|dict(pdf=f if f.lower().split('?')[0].endswith('.pdf') else enc(u),ok=True,why='link opens the PDF')
            x=b.decode('utf8','replace');why.append(f'page {s}')
            c=[html.unescape(m) for m in re.findall(r'<meta[^>]+citation_pdf_url[^>]+content=["\']([^"\']+)',x)+re.findall(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+citation_pdf_url',x)]
            k=list(dict.fromkeys(up.urljoin(f,html.unescape(m)) for m in re.findall(r'(?:href|data-src)=["\']([^"\']+\.pdf[^"\']*)',x,re.I)))
            near=[y for y in k if len(words(up.unquote(y.rsplit('/',1)[-1]).replace('_',' ').replace('-',' '))&words(t))>=2]
            for y in dict.fromkeys([up.urljoin(f,y) for y in c]+near[:1]+(k if len(k)==1 else [])):
                if not BLOCK.search(up.urlsplit(y).hostname or '') and allowed(y):
                    ok,w=is_pdf(y);why.append('page link: '+w)
                    if ok: return o|dict(pdf=enc(y),ok=True,why='named on the page' if y in c or [up.urljoin(f,q) for q in c if up.urljoin(f,q)==y] else 'matching link on the page' if y in near else 'only PDF on the page')
            o['seen']=k[:5]
    except Exception as e: why.append('error '+type(e).__name__)
    return o|dict(why='; '.join(why) or 'no link to try')
if __name__=='__main__':
    R=[r for r in map(json.loads,open(W+'all.jsonl',encoding='utf8')) if [v for a,v in r['md'] if a=='aksp.source.name'][0] not in('UNESCO','World Bank','ACBF')]
    R.sort(key=lambda r:[v for a,v in r['md'] if a=='aksp.source.name'][0]=='FAO');print(len(R),flush=True)
    with F.ThreadPoolExecutor(24) as x,open(W+'others.jsonl','w',encoding='utf8') as out:
        for f in F.as_completed([x.submit(one,r) for r in R]): out.write(json.dumps(f.result(),ensure_ascii=False)+'\n');out.flush()
    print('done')

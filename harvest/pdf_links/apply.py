"""apply.py NAME : makes before/after bulk edit files for one source from its checked links. Changes nothing itself."""
import csv,json,os,sys,collections
from lib import *
name=sys.argv[1];O='D:/AKSP/reports/pdf-links/';os.makedirs(O,exist_ok=True)
FILES={'acbf':['acbf.jsonl'],'others':['others.jsonl'],'fao':['fao.jsonl','fao2.jsonl'],'worldbank':['wb-verify.jsonl']}[name]
A={r['h']:r for r in map(json.loads,open(W+'all.jsonl',encoding='utf8'))};g=lambda r,k:[v for a,v in r['md'] if a==k];src=lambda r:g(r,'aksp.source.name')[0]
want={'acbf':lambda s:s=='ACBF','fao':lambda s:s=='FAO','worldbank':lambda s:s=='World Bank','others':lambda s:s not in('ACBF','FAO','World Bank','UNESCO')}[name]
C={}
for f in FILES:
    for r in map(json.loads,open(W+f,encoding='utf8')):
        if r['h'] not in C or r['ok']: C[r['h']]=r
use=collections.Counter(r['pdf'] for r in C.values() if r['ok']);b=[];a=[];no=[];n=collections.Counter()
for h,r in A.items():
    if not want(src(r)): continue
    s,rel=g(r,'dc.source.uri'),g(r,'dc.relation.uri');c=C.get(h)
    if c and c['ok'] and use[c['pdf']]>1 and c['why'] in('only PDF on the page','matching link on the page'): c=dict(c,ok=False,why='same PDF named by several pages: probably not this document')
    if c and c['ok'] and c['why']=='only PDF on the page' and not re.search(r'//(issafrica|enact-africa)\.s3\.',c['pdf']): c=dict(c,ok=False,why='page only links to a PDF that may be another document')
    if c and c['ok'] and c['why']=='matching link on the page' and len(set(re.findall('[a-z]{4,}',up.unquote(c['pdf'].rsplit('/',1)[-1]).lower().replace('_',' ')))&set(re.findall('[a-z]{4,}',g(r,'dc.title')[0].lower())))<3: c=dict(c,ok=False,why='page only links to a PDF that may be another document')
    if not c or not c['ok']: no.append([h,src(r),g(r,'dc.title')[0],' '.join(s),(c or {}).get('why') or 'no PDF address found']);n['no pdf',src(r)]+=1;continue
    p=c['pdf'];new=[p],[p] if rel else []
    if (s,rel)==(new[0],new[1]): n['already',src(r)]+=1;continue
    n['already' if s==[p] else 'switched',src(r)]+=1
    b.append([r['id'],r['coll'],'||'.join(s),'||'.join(rel)]);a.append([r['id'],r['coll'],'||'.join(new[0]),'||'.join(new[1])])
hd=['id','collection','dc.source.uri','dc.relation.uri']
for k,x in(('before',b),('after',a)): csv.writer(open(O+f'{name}-{k}.csv','w',encoding='utf-8',newline='')).writerows([hd]+x)
csv.writer(open(O+f'{name}-no-pdf.csv','w',encoding='utf-8-sig',newline='')).writerows([['record','source','title','current link','why']]+no)
for k,v in sorted(n.items()): print(k,v)
print('rows to change',len(a),'why pdf',collections.Counter(c['why'][:40] for c in C.values() if c['ok']).most_common(8));print('no pdf because',collections.Counter(x[4][:50] for x in no).most_common(8))

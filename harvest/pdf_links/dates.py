import csv,json,re,subprocess
from lib import *
import pymupdf
q="select h.handle,(select text_value from metadatavalue m join metadatafieldregistry f using(metadata_field_id) where m.dspace_object_id=i.uuid and f.element='source' and f.qualifier='uri' limit 1) from item i join handle h on h.resource_id=i.uuid where in_archive and not exists(select 1 from metadatavalue m join metadatafieldregistry f using(metadata_field_id) where m.dspace_object_id=i.uuid and f.element='date' and f.qualifier='issued')"
for l in subprocess.run(['docker','exec','aksp-db-1','psql','-U','dspace','-d','dspace','-At','-F','\t','-c',q],capture_output=True).stdout.decode('utf8').splitlines():
    h,u=(l.split('\t')+[''])[:2]
    if not u.startswith('http'): continue
    s,_,b,_=get(u,limit=60_000_000)
    try: d=pymupdf.open(stream=b,filetype='pdf')
    except Exception as e: print('##',h,'cannot read',s);continue
    t=[re.sub(r'\s+',' ',d[i].get_text()) for i in range(len(d))];Y=r'(?:19|20)\d\d'
    print('##',h,len(d),'pages; created',(d.metadata or {}).get('creationDate','')[2:10],'|',t[0][:260])
    for i in list(range(min(4,len(t))))+([len(t)-1] if len(t)>4 else []):
        for m in list(re.finditer(r'(©|copyright|publish|first edition|january|february|march|april|may|june|july|august|september|october|november|december|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|no\.|n°|\d\d)[^.]{0,25}?\b'+Y+r'\b',t[i],re.I))[:3]: print('   p',i+1,t[i][max(0,m.start()-40):m.end()+20])

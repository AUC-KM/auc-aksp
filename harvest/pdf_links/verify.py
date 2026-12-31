"""verify.py NAME : reads the live database and compares every record with the plan and with the copy taken before."""
import csv,json,subprocess,sys
sys.stdout.reconfigure(encoding='utf-8')
q="select json_build_array(i.uuid,h.handle,(select json_agg(json_build_array(f.element||'.'||f.qualifier,m.text_value) order by m.place) from metadatavalue m join metadatafieldregistry f using(metadata_field_id) join metadataschemaregistry s using(metadata_schema_id) where m.dspace_object_id=i.uuid and s.short_id='dc' and f.qualifier='uri' and f.element in('source','relation'))) from item i join handle h on h.resource_id=i.uuid where in_archive or withdrawn"
L={a:(h,m or []) for a,h,m in map(json.loads,subprocess.run(['docker','exec','aksp-db-1','psql','-U','dspace','-d','dspace','-At','-c',q],capture_output=True).stdout.decode('utf8').splitlines())}
O='D:/AKSP/reports/pdf-links/';want={}
import glob,os
for n in ['acbf','others','fao','worldbank']:
    if os.path.exists(O+n+'-applied.txt'):
        for r in csv.DictReader(open(O+n+'-after.csv',encoding='utf8')): want[r['id']]=(r['dc.source.uri'],r['dc.relation.uri'])
B={}
for r in map(json.loads,open('D:/AKSP/work/pdf-links/all.jsonl',encoding='utf8')): B[r['id']]=('||'.join(v for a,v in r['md'] if a=='dc.source.uri'),'||'.join(v for a,v in r['md'] if a=='dc.relation.uri'))
now=lambda m:('||'.join(v for a,v in m if a=='source.uri'),'||'.join(v for a,v in m if a=='relation.uri'))
bad=[(L[u][0],now(L[u][1]),want.get(u,B[u])) for u in B if u not in L or now(L[u][1])!=want.get(u,B[u])]
print('records',len(L),'planned',len(want),'not as planned',len(bad),bad[:3])

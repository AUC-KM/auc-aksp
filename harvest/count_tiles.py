"""Counts the records behind each tile of Explore by Topics. Reads only. Optional: the path of topics.ts."""
import subprocess,collections,sys,re
sys.stdout.reconfigure(encoding='utf-8')
q="""select i.uuid,m.text_value from item i join metadatavalue m on m.dspace_object_id=i.uuid join metadatafieldregistry r using(metadata_field_id) join metadataschemaregistry s using(metadata_schema_id) where i.in_archive and i.discoverable and s.short_id='dc' and r.element='subject' and r.qualifier is null"""
S=collections.defaultdict(set)
for l in subprocess.run(['docker','exec','aksp-db-1','psql','-U','dspace','-d','dspace','-At','-F','\t','-c',q],capture_output=True,encoding='utf8').stdout.splitlines(): u,v=l.split('\t',1);S[u].add(v)
t=open(sys.argv[1] if len(sys.argv)>1 else __file__.replace('\\','/').rsplit('harvest/',1)[0]+'dspace10/ui-theme/src/app/aksp/topics.ts',encoding='utf8').read();b=re.sub(r'//.*','',t[t.index('= [')+3:t.index('];')])
L=[re.findall(r"'([^']+)'",x) for x in re.findall(r'\[([^\[\]]+)\]',b)];used={x for l in L for x in l};C=collections.Counter(v for s in S.values() for v in s)
P=[set(l) for l in L]
print(len(S),'records',[sum(bool(s&pp) for s in S.values()) for pp in P]);print('in no tile',sum(not s&used for s in S.values()),'subjects not in a list',[(k,n) for k,n in C.most_common() if k not in used]);print('listed but unknown',[x for x in used if x not in C]);print('in lists',[(k,C[k]) for k in sorted(used)])

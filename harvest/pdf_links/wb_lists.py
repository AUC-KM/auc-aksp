"""After wb_pages.py: before/after bulk edit files, the cover list and a list of what has no PDF. Reads the live database, changes nothing.
Usage: python harvest/pdf_links/wb_lists.py NAME   (then import.sh NAME, import.sh NAME go, covers/add.sh NAME)"""
import collections, csv, json, os, re, subprocess, sys, unicodedata
sys.stdout.reconfigure(encoding='utf-8'); name = sys.argv[1]; O = 'D:/AKSP/reports/pdf-links/'; J = 'D:/AKSP/work/wb-946/jpg/'
q = """select json_build_array(h.handle,i.uuid,(select handle from handle where resource_id=i.owning_collection limit 1),
(select json_agg(json_build_array(f.element||'.'||coalesce(f.qualifier,''),m.text_value) order by m.place) from metadatavalue m join metadatafieldregistry f using(metadata_field_id) join metadataschemaregistry s using(metadata_schema_id)
 where m.dspace_object_id=i.uuid and s.short_id='dc' and f.element in('source','relation','title')),
exists(select 1 from item2bundle b join metadatavalue m on m.dspace_object_id=b.bundle_id and m.text_value='THUMBNAIL' where b.item_id=i.uuid))
from item i join handle h on h.resource_id=i.uuid where i.in_archive and i.discoverable"""
r = subprocess.run(['docker', 'exec', 'aksp-db-1', 'psql', '-U', 'dspace', '-d', 'dspace', '-At', '-c', q], capture_output=True)
L = {x[0]: x for x in map(json.loads, r.stdout.decode('utf8').splitlines())}; assert len(L) > 19000, r.stderr[:300]
g = lambda x, k: [v for a, v in x[3] or [] if a == k]
words = lambda s: set(re.findall(r'[a-z0-9]{3,}', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if not unicodedata.combining(c))))
R = [json.loads(l) for l in open('D:/AKSP/work/wb-946/results.jsonl', encoding='utf8')]
use = collections.Counter(o['pdf'] for o in R if o['ok']); have = {u: h for h, x in L.items() for u in g(x, 'source.uri')}
b, a, no, look, cov = [], [], [], [], []
for o in R:
    x = L.get(o['h']); why = o['why']
    if not x: no.append([o['h'], o['title'], o['link'], 'record not visible']); continue
    if g(x, 'source.uri') == [o['pdf']] and o['ok']: why = 'done before'
    elif o['ok'] and g(x, 'source.uri') != [o['link']]: why = 'Source changed since the check: left alone'
    elif o['ok']:
        t, p = words(g(x, 'title.')[0]), words(o.get('page title', ''))
        if len(t & p) < .5 * max(1, min(len(t), len(p))): look.append([o['h'], g(x, 'title.')[0], o.get('page title', ''), o['pdf'], 'the page has another title']); continue
        if use[o['pdf']] > 1 or have.get(o['pdf'], o['h']) != o['h']: look.append([o['h'], g(x, 'title.')[0], o.get('page title', ''), o['pdf'], 'another record has the same PDF']); continue
        rel = g(x, 'relation.uri'); b.append([x[1], x[2], o['link'], '||'.join(rel)]); a.append([x[1], x[2], o['pdf'], '||'.join(rel)])
        if o['cover'] and not x[4] and os.path.exists(J + o['h'].replace('/', '_') + '.jpg'): cov.append(o['h'])
        continue
    no.append([o['h'], g(x, 'title.')[0], o['link'], why])
hd = ['id', 'collection', 'dc.source.uri', 'dc.relation.uri']
for k, v in (('before', b), ('after', a)): csv.writer(open(O + f'{name}-{k}.csv', 'w', encoding='utf-8', newline='')).writerows([hd] + v)
csv.writer(open(O + f'{name}-no-pdf.csv', 'w', encoding='utf-8-sig', newline='')).writerows([['record', 'title', 'link', 'why']] + no)
csv.writer(open(O + f'{name}-to-check.csv', 'w', encoding='utf-8-sig', newline='')).writerows([['record', 'title', 'title on the page', 'pdf', 'why']] + look)
open(f'D:/AKSP/work/covers/{name}.list', 'w').write('\n'.join(cov) + '\n')
print('checked', len(R), 'to change', len(a), 'covers', len(cov), 'to look at', len(look), 'no PDF', len(no), collections.Counter(n[3][:40] for n in no).most_common(8))
for l in look[:8]: print(l)

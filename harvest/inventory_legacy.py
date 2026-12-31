"""Counts what the old AKB database holds, collection by collection (nothing is cleaned or imported).
Exports each collection with export_legacy.py to work/dump-inventory/, then writes reports/dump-inventory/inventory.csv and summary.md.
Usage: docker start aksp-legacy; python harvest/inventory_legacy.py"""
import collections, csv, json, os, re, subprocess, sys, time
sys.stdout.reconfigure(encoding='utf-8')
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
sys.path[:0] = [B + 'migration', B + 'harvest', B + 'dspace10']
from export_legacy import export
from mapping import plain, places, langs
from dump_unesco import about_africa

OUT, RAW = B + 'reports/dump-inventory/', B + 'work/dump-inventory/'
DONE = {'AKB/209811': 'done: 10,218 kept, being imported', 'AKB/24911': 'done: 859 kept, package ready, not imported', 'AKB/81688': 'done: 433 kept, left out by decision'}
PARTNER_COMM = ('International/African Affiliated Organizations', 'African Development Bank (AfDB)', 'African Regional Economic Communities (RECs)')
AU_IN_PARTNER = {'AKB/2683'}                                             # AU Foundation sits among the partners
NAMES = {'AKB/237297': 'Untitled (a second harvest of the Nordic Africa Institute)', 'AKB/3797': 'African Union Representational Mission to the United States Washington DC'}
CODE = {'eng': 'en', 'english': 'en', 'en': 'en', 'fre': 'fr', 'fra': 'fr', 'french': 'fr', 'por': 'pt', 'portuguese': 'pt', 'spa': 'es', 'spanish': 'es', 'ara': 'ar', 'arabic': 'ar', 'swa': 'sw', 'swahili': 'sw', 'mul': 'mul', 'bilingual': 'mul', 'trilingual': 'mul'}
AU_LANG = {'en', 'fr', 'pt', 'es', 'ar', 'sw', 'mul'}
norm = lambda s: re.sub(r'\W+', '', plain(s))


def q(sql):
    r = subprocess.run(['docker', 'exec', 'aksp-legacy', 'psql', '-U', 'dspace', '-d', 'legacy', '-At', '-c', sql], capture_output=True, check=True)
    return [json.loads(l) for l in r.stdout.decode('utf8').splitlines() if l.strip()]


def collections_():
    return q("""with t as (select m.dspace_object_id id, min(m.text_value) n from metadatavalue m join metadatafieldregistry f using(metadata_field_id)
          where f.element='title' and f.qualifier is null and (m.dspace_object_id in (select uuid from collection) or m.dspace_object_id in (select uuid from community)) group by 1)
        select json_build_object('handle',h.handle,'name',coalesce(t.n,''),'comm',(select string_agg(coalesce(p.n,'?'),' ; ') from community2collection x left join t p on p.id=x.community_id where x.collection_id=c.uuid),
          'n',(select count(*) from item i where i.owning_collection=c.uuid and i.in_archive and not i.withdrawn),
          'files',(select count(distinct i.uuid) from item i join item2bundle ib on ib.item_id=i.uuid join bundle2bitstream bb on bb.bundle_id=ib.bundle_id join metadatavalue bt on bt.dspace_object_id=ib.bundle_id and bt.text_value='ORIGINAL' where i.owning_collection=c.uuid and i.in_archive and not i.withdrawn))
        from collection c left join t on t.id=c.uuid left join handle h on h.resource_id=c.uuid""")


def main():
    os.makedirs(OUT, exist_ok=True)
    base = set(open(B + 'reports/clean-check/base-handles.txt').read().split()); have = set()
    for l in open(B + 'work/base-items.jsonl', encoding='utf8'):          # the 1,206 records that were in AKSP before the UNESCO import
        r = json.loads(l); g = lambda k: next((v for a, v in r['md'] if a == k), '')
        if r['handle'] in base: have.add((norm(g('dc.title')), g('dc.date.issued')[:4]))
    rows, seen = [], {}
    for c in sorted(collections_(), key=lambda c: -c['n']):
        h = c['handle']; k = collections.Counter(); own = 'partner' if (c['comm'] or '').startswith(PARTNER_COMM) and h not in AU_IN_PARTNER else 'AU-owned'
        if c['n']:
            f = RAW + h.split('/')[1] + '.jsonl'
            assert export(h, f) == c['n'], h
            for l in open(f, encoding='utf8'):
                md = json.loads(l)['md']; g = lambda *ks: [v.strip() for a, v in md if a in ks and v and v.strip()]
                title = (g('dc.title') or [''])[0]
                cov = g('dc.coverage.spatial', 'dc.coverage', 'akb.region'); sub = g('dc.subject', 'dc.subject.other')
                raw = [x.lower() for x in g('dc.language.iso', 'dc.language')]
                ls = {CODE[x] for x in raw if x in CODE} or (set() if raw else set(langs([], title)))
                ys = re.findall(r'\b(?:19|20)\d\d\b', ' '.join(g('dc.date.issued', 'dc.date', 'akb.yearfreeformat'))); y = ys[0] if ys else ''
                # about Africa: the place field when there is one, otherwise title and keywords
                af = about_africa(cov, title) if cov else 'afri' in plain(title + ' ' + ' '.join(sub)) or bool(places(title, sub[:20], [], True)[0])
                la, yr = bool(ls & AU_LANG), y >= '1990'
                k['africa'] += af; k['lang'] += la; k['1990'] += yr; k['noyear'] += not y; k['all'] += af and la and yr
                key = (norm(title), y)
                if not key[0]: k['notitle'] += 1; continue
                k['aksp'] += key in have
                if key in seen: k['dup'] += 1
                elif af and la and yr and key not in have: k['new'] += 1
                seen.setdefault(key, h)
        rows.append([c['comm'] or '', NAMES.get(h) or c['name'] or '(no name)', h, c['n'], own, k['africa'], k['lang'], k['1990'], k['noyear'], k['aksp'], k['dup'], k['new'], c['files'], DONE.get(h, '' if c['n'] else 'empty')])
        print(rows[-1][1][:50], *rows[-1][3:13], flush=True)
    rows.sort(key=lambda r: (r[4] != 'partner', -r[3]))
    head = ['old community', 'old collection', 'old handle', 'records', 'owner', 'about Africa', 'in AU languages', 'from 1990 on', 'no year', 'already in AKSP (same title and year)', 'repeated in the old database (same title and year)', 'candidates (Africa, AU language, 1990 on, not repeated, not in AKSP)', 'records with a file', 'status']
    with open(OUT + 'inventory.csv', 'w', encoding='utf-8-sig', newline='') as f: w = csv.writer(f); w.writerow(head); w.writerows(rows)
    T = lambda s, i: sum(r[i] for r in rows if r[4] == s)
    t = ['# What the old AKB database holds', '', time.strftime('%Y-%m-%d') + '. Read from the local copy of the 2 December backup. Nothing was cleaned or imported.', '',
         f"- {sum(r[3] for r in rows):,} records in {sum(r[3] > 0 for r in rows)} collections ({sum(r[3] == 0 for r in rows)} more are empty).", f"- Partners: {T('partner', 3):,} records. AU-owned: {T('AU-owned', 3):,} records.",
         '- "Candidates" are a first count, before subject checks and near-duplicate checks, so the final number will be lower.', '- The comparison with AKSP uses the 1,206 records that were there before the UNESCO import.', '']
    for own in ('partner', 'AU-owned'):
        t += ['## ' + {'partner': 'Partner collections', 'AU-owned': 'AU-owned collections'}[own], '', '| Collection | Records | About Africa | AU languages | From 1990 | Already in AKSP | Repeated | Candidates | With file | Status |', '|---|--:|--:|--:|--:|--:|--:|--:|--:|---|']
        t += [f"| {r[1].strip()} ({r[2]}) | {r[3]:,} | {r[5]:,} | {r[6]:,} | {r[7]:,} | {r[9]:,} | {r[10]:,} | {r[11]:,} | {r[12]:,} | {r[13]} |" for r in rows if r[4] == own and r[3]] + ['']
    open(OUT + 'summary.md', 'w', encoding='utf8').write('\n'.join(t))


if __name__ == '__main__': main()

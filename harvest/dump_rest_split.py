"""Splits the kept records of dump_rest.py by the PDF check: reports/dump-<set>/kept-with-pdf.csv and kept-without-pdf.csv.
A PDF named by several different records is not trusted for any of them. Prints the counts per source."""
import collections, csv, json, sys
sys.stdout.reconfigure(encoding='utf-8')
B = 'D:/AKSP/'; W = B + 'work/dump-rest/'
DIR = {'NAI': 'nai', 'ISS': 'iss', 'AfDB': 'afdb', 'SAIIA': 'small/saiia', 'UNISA': 'small/unisa', 'COMESA': 'small/comesa', 'ASC Leiden': 'small/leiden', 'AMU': 'small/amu', 'ACCORD': 'small/accord', 'ECDPM': 'small/ecdpm',
       'ECOWAS': 'small/ecowas', 'Theses': 'small/thesis', 'IGAD': 'small/igad', 'ADEA': 'small/adea', 'SADC': 'small/sadc', 'EAC': 'small/eac'}
K = [json.loads(l) for l in open(W + 'kept.jsonl', encoding='utf8')]; V = {}
for f in ('pdf-nai', 'pdf-other'):
    for l in open(W + f + '.jsonl', encoding='utf8'): r = json.loads(l); V[r['id']] = r
used = collections.Counter(v['pdf'] for v in V.values() if v['ok']); T = collections.Counter(); print('not checked', sum(r['source_id'] not in V for r in K), 'shared PDFs', sum(c > 1 for c in used.values()))
J = lambda v: ' | '.join(v) if isinstance(v, list) else v
cols = ['source_id', 'title', 'type', 'date', 'lang', 'subjects', 'countries', 'regions', 'authors', 'publisher', 'number']
for s, d in DIR.items():
    R = [r for r in K if r['source'] == s]; out = {True: [], False: [], None: []}
    for r in R:
        v = V.get(r['source_id'], dict(ok=False, pdf='', why='not checked')); ok = v['ok'] and used[v['pdf']] == 1
        if s == 'NAI' and r['source_id'] not in V and r['_pdfs']: out[None].append([J(r[c]) for c in cols] + [r['_pdfs'][0], r['link']]); continue   # NAI lists it as free, not opened by us
        out[ok].append([J(r[c]) for c in cols] + ([v['pdf'], r['link']] if ok else [r['link'], 'PDF shared by several records: ' + v['pdf'] if v['ok'] else v['why']]))
    for ok, n, h in ((True, 'kept-with-pdf.csv', ['PDF', 'page']), (False, 'kept-without-pdf.csv', ['page', 'why no PDF'])) + (((None, 'kept-pdf-not-opened-yet.csv', ['PDF named by NAI', 'page']),) if s == 'NAI' else ()):
        with open(f'{B}reports/dump-{d}/{n}', 'w', encoding='utf-8-sig', newline='') as f: w = csv.writer(f); w.writerow(cols + h); w.writerows(out[ok])
    n = lambda f: sum(1 for _ in csv.reader(open(f'{B}reports/dump-{d}/{f}', encoding='utf-8-sig'))) - 1
    left = list(csv.reader(open(f'{B}reports/dump-{d}/left-out.csv', encoding='utf-8-sig')))[1:]; cop = sum('copy inside' in r[3] for r in left)
    row = dict(old=len(R) + n('duplicates-removed.csv') + len(left), pdf=len(out[True]), nopdf=len(out[False]), notopened=len(out[None]), copies=cop + n('duplicates-removed.csv'), inAKSP=n('duplicates-removed.csv'), left=len(left) - cop); print(s, row); T.update(row)
print('TOTAL', dict(T))
json.dump([dict(r, pdf=V[r['source_id']]['pdf']) for r in K if V.get(r['source_id'], {}).get('ok') and used[V[r['source_id']]['pdf']] == 1], open(W + 'ready.json', 'w', encoding='utf8'), ensure_ascii=False)

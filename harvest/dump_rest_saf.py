"""Writes the import packages for the records of dump_rest.py that have a PDF (Source = the PDF), with their cover where there is one.
Output: migration/saf/dump-rest-confirmed (PDF opened by us) and migration/saf/dump-rest-nai-listed (PDF named free by NAI, not opened)."""
import json, os, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_more as bm
B = 'D:/AKSP/'; W = B + 'work/dump-rest/'
ready = json.load(open(W + 'ready.json', encoding='utf8')); have = {r['source_id'] for r in ready}
tested = {json.loads(l)['id'] for f in ('pdf-nai', 'pdf-other') for l in open(W + f + '.jsonl', encoding='utf8')}
listed = [dict(r, pdf=r['_pdfs'][0]) for r in map(json.loads, open(W + 'kept.jsonl', encoding='utf8')) if r['source'] == 'NAI' and r['_pdfs'] and r['source_id'] not in tested | have]
bm.TODAY = '2026-12-30'
for name, rows in (('dump-rest-confirmed', ready), ('dump-rest-nai-listed', listed)):
    rows = [dict(r, link=r['pdf'], pdf='') for r in rows]; bm.SAF = f'{B}migration/saf/{name}/'; bm.saf(rows); c = 0
    for n, r in enumerate(rows, 1):
        j = W + 'covers/' + r['source_id'].replace('/', '_') + '.jpg'; d = f'{bm.SAF}item_{n:03}/'
        if os.path.exists(j): shutil.copy(j, d + 'cover.jpg'); open(d + 'contents', 'w', newline='\n').write('cover.jpg\tbundle:THUMBNAIL\n'); c += 1
    print(name, len(rows), 'covers', c)

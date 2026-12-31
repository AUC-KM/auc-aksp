"""Opens the PDF of every kept record of dump_rest.py (first bytes only, polite, robots.txt respected) and splits the result.
Usage: python harvest/dump_rest_pdf.py KEPT.jsonl RESULT.jsonl. Run again to continue: records already in RESULT are skipped."""
import concurrent.futures as F, json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pdf_links'))
import lib, others
from lib import *
lib.DELAY['nai.diva-portal.org'] = 10


def one(r):
    o = dict(id=r['source_id'], source=r['source'], title=r['title'], pdf='', ok=False, why='')
    for u in r.get('_pdfs') or []:
        if not others.allowed(u): o['why'] = 'closed to automatic readers (robots.txt)'; continue
        ok, w = is_pdf(u); o['why'] = ('named by the publisher' if ok else 'named PDF does not open: ' + w)
        if ok: return o | dict(pdf=enc(u), ok=True)
    if r['source'] == 'NAI': return o | dict(why=o['why'] or 'NAI offers no free PDF')
    if not r['link']: return o | dict(why='old record has no usable link')
    x = others.one(dict(h=r['source_id'], md=[['dc.source.uri', r['link']], ['dc.title', r['title']]]))
    return o | dict(pdf=x['pdf'], ok=x['ok'], why=x['why'], seen=x.get('seen', []))


if __name__ == '__main__':
    R = [json.loads(l) for l in open(sys.argv[1], encoding='utf8')]
    done = {json.loads(l)['id'] for l in open(sys.argv[2], encoding='utf8')} if os.path.exists(sys.argv[2]) else set(); R = [r for r in R if r['source_id'] not in done]
    print(len(R), 'to check', flush=True)
    with F.ThreadPoolExecutor(16) as x, open(sys.argv[2], 'a', encoding='utf8') as f:
        for y in F.as_completed([x.submit(one, r) for r in R]): f.write(json.dumps(y.result(), ensure_ascii=False) + '\n'); f.flush()
    print('done', flush=True)

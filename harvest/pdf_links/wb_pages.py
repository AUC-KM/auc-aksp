"""Opens the openknowledge.worldbank.org page of each World Bank record without a PDF, confirms the PDF and draws page 1.
Usage: python harvest/pdf_links/wb_pages.py [N]. One request every 10 s (robots.txt), only /handle, /entities, /items, /bitstreams and the file address they lead to.
Results: work/wb-946/results.jsonl. Run again to continue; network failures are tried again. PDFs are never saved. Stops if the site refuses."""
import csv, ctypes, gzip, html, json, os, re, sys, time, urllib.error as X, urllib.parse as up, urllib.request as U
sys.path.insert(0, 'D:/AKSP/harvest/covers')
from make_covers import render, PART, MAX, UA
W = 'D:/AKSP/work/wb-946/'; S = 'https://openknowledge.worldbank.org'; OK = re.compile(r'^/(handle|entities|items|bitstreams|server/api/core/bitstreams)/'); LAST = [0.0]


class Refused(Exception): pass
class No(U.HTTPRedirectHandler):
    def redirect_request(self, *a): return None
OP = U.build_opener(No())


def visit(url, limit):
    """(status, body, open response or None); follows redirects itself so that every request keeps the 10 s"""
    for _ in range(5):
        p = up.urlsplit(url)
        if p.hostname != 'openknowledge.worldbank.org' or not OK.match(p.path): return 0, b'leads to ' + url[:150].encode(), None
        time.sleep(max(0, LAST[0] + 10 - time.time())); LAST[0] = time.time()
        try: q = OP.open(U.Request(up.quote(url, safe="%/:=&?~#+!$,;'@()*[]"), headers=UA), timeout=90)
        except X.HTTPError as e:
            if e.code in (301, 302, 303, 307, 308): url = up.urljoin(url, e.headers['Location']); continue
            return e.code, e.read(3000), None
        LAST[0] = time.time(); b = q.read(limit); return q.status, b, q
    return 0, b'too many redirects', None


def one(r):
    o = dict(h=r['record'].split('/handle/')[-1], title=r['title'], link=r['current link'], pdf='', ok=False, cover=False, why='')
    url = S + '/handle/' + o['link'].split('hdl.handle.net/')[1]
    for n in (1, 2, 3):                                                                # the site sometimes answers before the file list is in the page
        s, b, q = visit(url, 6_000_000); x = b.decode('utf8', 'replace'); o['loads'] = n
        if s == 200 and re.search(r'>\s*Error fetching item', x): continue
        if s in (500, 502, 503, 504) and n < 3: time.sleep(30); continue
        if s != 200 or 'citation_pdf_url' in x or re.search(r'href="[^"]*/bitstreams/[^"]*/download', x): break
        if re.search(r'>\s*Journal articles published externally', x) and n > 1: break
        url = q.geturl()
    if s in (403, 429) or re.search(r'cf-chl|just a moment|captcha', x[:20000], re.I) and s != 200: raise Refused(f'page {s}')
    if s != 200: return o | dict(why=f'page {s} {x[:120] if not s else ""}'.strip())
    m = lambda k: [html.unescape(v) for v in re.findall(r'<meta[^>]*name="' + k + r'"[^>]*content="([^"]*)"', x) + re.findall(r'<meta[^>]*content="([^"]*)"[^>]*name="' + k + '"', x)]
    o['page title'] = (m('citation_title') or m('title') or [''])[0]; o['page date'] = (m('citation_publication_date') or [''])[0]
    links = [(html.unescape(u), ' '.join(re.sub(r'<[^>]+>', ' ', t).split())[:120]) for u, t in re.findall(r'<a[^>]*href="([^"]*/bitstreams/[^"]*/download[^"]*)"[^>]*>(.*?)</a>', x, re.S)]
    o['files'] = list(dict.fromkeys(links)); cand = list(dict.fromkeys(up.urljoin(S, u.replace('http://', 'https://')) for u in m('citation_pdf_url')[:1] + [u for u, t in links if re.search(r'pdf\b|manuscript|article', t, re.I)]))[:3]
    if not cand:
        os.makedirs(W + 'no-pdf-pages', exist_ok=True); gzip.open(W + 'no-pdf-pages/' + o['h'].replace('/', '_') + '.html.gz', 'wb').write(b)
        return o | dict(why='published elsewhere, no PDF there' if re.search(r'>\s*Journal articles published externally', x) else 'the page did not load' if re.search(r'>\s*Error fetching item', x) else 'page shows no PDF' + (' (other files)' if links else ''))
    for u in cand:
        for v in (u, S + '/server/api/core/bitstreams/' + u.split('/bitstreams/')[-1][:36] + '/content'):   # the file itself, when the first address answers with a web page
            s, b, q = visit(v, PART)
            if s == 429: raise Refused('PDF 429')
            if s != 200 or b.lstrip()[:5] == b'%PDF-': break
        o['pdf'] = u
        if s == 200 and b.lstrip()[:5] == b'%PDF-': break
    if s in (401, 403): return o | dict(why=f'PDF not open to the public ({s})', shut=True)
    if s == 429: raise Refused('PDF 429')
    if s != 200 or b.lstrip()[:5] != b'%PDF-': return o | dict(why=f'not a PDF: {s} {q.headers.get("Content-Type") if q else b[:80].decode("utf8", "replace")}')
    o['type'] = q.headers.get('Content-Type'); j = render(b, len(b) == PART)
    if not j and len(b) == PART: b += q.read(MAX - PART); LAST[0] = time.time(); j = render(b, False)
    if j: open(W + 'jpg/' + o['h'].replace('/', '_') + '.jpg', 'wb').write(j)
    return o | dict(ok=True, cover=bool(j), why='named by the World Bank page')


if __name__ == '__main__':
    if os.name == 'nt': ctypes.windll.kernel32.SetThreadExecutionState(0x80000001)      # no idle sleep while this runs; ends with the program
    f = W + 'results.jsonl'; done = {json.loads(l)['h'] for l in open(f, encoding='utf8')} if os.path.exists(f) else set()
    R = [r for r in csv.DictReader(open('D:/AKSP/reports/pdf-links/worldbank-no-pdf.csv', encoding='utf-8-sig')) if r['record'].split('/handle/')[-1] not in done]
    if len(sys.argv) > 1: R = R[:int(sys.argv[1])]
    print(len(R), 'to do', flush=True); bad = shut = 0
    for r in R:
        try: o = one(r); bad = 0
        except Refused as e: print('STOPPED, the site refuses:', e, flush=True); sys.exit(3)
        except Exception as e:                                                         # network: not written, so the next run tries it again
            bad += 1; print(time.strftime('%H:%M'), r['record'], type(e).__name__, str(e)[:80], flush=True)
            if bad >= 8: print('STOPPED after 8 network failures in a row', flush=True); sys.exit(4)
            time.sleep(60 * bad); continue
        shut = shut + 1 if o.get('shut') else 0
        with open(f, 'a', encoding='utf8') as g: g.write(json.dumps(o, ensure_ascii=False) + '\n')
        if shut >= 10: print('STOPPED, 10 closed files in a row', flush=True); sys.exit(3)
    print('done', flush=True)

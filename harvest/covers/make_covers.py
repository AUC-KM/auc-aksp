"""Make first-page covers from a list of PDF links. Runs anywhere; needs Python 3.10+ and pymupdf.

  python make_covers.py LIST.csv OUT --site https://SITE/handle/ [--limit N] [--gb N] [--threads 8]

LIST.csv has the columns handle and pdf. Pictures go to OUT/jpg. OUT/import/partNN holds up to 1,000 covers each, ready for
  dspace itemupdate -e ADMIN -s OUT/import/partNN -A -P
--site must equal handle.canonical.prefix in local.cfg.
At most one request a second per site. PDFs stay in memory and are never saved. Run again to continue after a stop:
pictures already made are kept, and only records that are not yet in OUT/import get a new part."""
import argparse, concurrent.futures as F, csv, os, re, shutil, sys, threading, time, urllib.parse as up, urllib.request as U
import pymupdf
BLOCK = re.compile(r'(^|\.)(au\.int|unesdoc\.unesco\.org)$')
UA = {'User-Agent': 'Mozilla/5.0 (compatible; library-link-check)', 'Accept': '*/*'}
DELAY = {'openknowledge.fao.org': 10, 'openknowledge.worldbank.org': 10}
PART, MAX = 1_500_000, 80_000_000
TL, PL, NEXT, USED = threading.Lock(), threading.Lock(), {}, [0]
pymupdf.TOOLS.mupdf_display_errors(False); pymupdf.TOOLS.mupdf_display_warnings(False)


class NoBlocked(U.HTTPRedirectHandler):
    def redirect_request(s, req, fp, code, msg, h, new):
        if BLOCK.search(up.urlsplit(new).hostname or ''): raise OSError('blocked site')
        return super().redirect_request(req, fp, code, msg, h, new)


OP = U.build_opener(NoBlocked())


def turn(h):
    with TL: t = max(time.time(), NEXT.get(h, 0)); NEXT[h] = t + DELAY.get(h, 1)
    time.sleep(max(0, t - time.time()))


def render(b, strict):
    """JPEG of page 1, or None. strict: a cut-off file must draw without any complaint and not blank."""
    with PL:
        try:
            p = pymupdf.open(stream=b, filetype='pdf')[0]; pymupdf.TOOLS.mupdf_warnings(reset=True)
            z = 300 / p.rect.width; x = p.get_pixmap(matrix=pymupdf.Matrix(z, z), alpha=False); w = pymupdf.TOOLS.mupdf_warnings(reset=True)
            return None if strict and (w or x.color_topusage()[0] > .995) else x.tobytes('jpeg', jpg_quality=80)
        except Exception: return None


def one(h, u, jpg, cap):
    n = os.path.join(jpg, h.replace('/', '_') + '.jpg')
    if os.path.exists(n): return h, 'ok'
    host = up.urlsplit(u).hostname or ''
    if BLOCK.search(host): return h, 'blocked site'
    why = ''
    for _ in range(2):
        if USED[0] >= cap: return h, 'data limit reached'
        turn(host)
        try:
            with OP.open(U.Request(up.quote(u, safe="%/:=&?~#+!$,;'@()*[]"), headers=UA), timeout=60) as q:
                b = q.read(PART)
                if b.lstrip()[:5] != b'%PDF-': USED[0] += len(b); return h, 'not a PDF'
                j = render(b, len(b) == PART)
                if not j and len(b) == PART: b += q.read(MAX - PART); j = render(b, False)
            USED[0] += len(b)
            if not j: return h, 'cannot draw page 1'
            open(n + '.tmp', 'wb').write(j); os.replace(n + '.tmp', n); return h, 'ok'
        except Exception as e: why = type(e).__name__ + ' ' + str(getattr(e, 'code', ''))
    return h, why


if __name__ == '__main__':
    A = argparse.ArgumentParser(); A.add_argument('list'); A.add_argument('out'); A.add_argument('--site', required=True)
    A.add_argument('--limit', type=int); A.add_argument('--gb', type=float, default=1e9); A.add_argument('--threads', type=int, default=8); a = A.parse_args()
    jpg = os.path.join(a.out, 'jpg'); imp = os.path.join(a.out, 'import'); os.makedirs(jpg, exist_ok=True); os.makedirs(imp, exist_ok=True)
    R = [(r['handle'], r['pdf']) for r in csv.DictReader(open(a.list, encoding='utf-8-sig'))][:a.limit]; ok = []; bad = []
    with F.ThreadPoolExecutor(a.threads) as x:
        for i, f in enumerate(F.as_completed([x.submit(one, h, u, jpg, a.gb * 1e9) for h, u in R]), 1):
            h, why = f.result(); (ok if why == 'ok' else bad).append((h, why))
            if i % 100 == 0: print(i, 'of', len(R), 'covers', len(ok), 'GB', round(USED[0] / 1e9, 2), flush=True)
    done = set(); k = 0
    for p in sorted(os.listdir(imp)):
        k = max(k, int(p[4:])); done |= {l.strip() for l in open(os.path.join(imp, p, '..', '..', p + '.list'))}
    new = sorted((h for h, _ in ok if h not in done), key=lambda h: int(h.split('/')[1]))
    for i in range(0, len(new), 1000):
        k += 1; p = f'part{k:02d}'
        open(os.path.join(a.out, p + '.list'), 'w').write('\n'.join(new[i:i + 1000]) + '\n')
        for n, h in enumerate(new[i:i + 1000], 1):
            d = os.path.join(imp, p, f'item_{n:05d}'); os.makedirs(d); shutil.copy(os.path.join(jpg, h.replace('/', '_') + '.jpg'), os.path.join(d, 'cover.jpg'))
            open(os.path.join(d, 'dublin_core.xml'), 'w', encoding='utf8').write(f'<?xml version="1.0" encoding="utf-8"?>\n<dublin_core schema="dc">\n<dcvalue element="identifier" qualifier="uri">{a.site.rstrip("/")}/{h}</dcvalue>\n</dublin_core>\n')
            open(os.path.join(d, 'contents'), 'w', newline='\n').write('cover.jpg\tbundle:THUMBNAIL\n')
    csv.writer(open(os.path.join(a.out, 'no-cover.csv'), 'w', newline='')).writerows([('handle', 'why')] + bad)
    print('covers', len(ok), 'new for import', len(new), 'without', len(bad), 'GB read', round(USED[0] / 1e9, 2))

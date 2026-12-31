"""Quality check of the AKSP records listed in reports/clean-check/base-handles.txt. Reads only: nothing in AKSP is changed.
Usage: python dspace10/clean_check.py links   (asks each source link once, politely: one request per second per site; writes links.json)
       python dspace10/clean_check.py         (all other checks, then summary.md, one CSV per check and fixes.csv)"""
import collections, csv, json, os, re, subprocess, sys, threading, time, unicodedata, urllib.error, urllib.parse as up, urllib.request as u, urllib.robotparser
sys.stdout.reconfigure(encoding='utf-8')
H = os.path.dirname(os.path.abspath(__file__)); B = os.path.dirname(H); OUT = B + '/reports/clean-check/'
sys.path[:0] = [B + '/migration', B + '/harvest']
import build_sample as bs
from dump_unesco import AU_SUBJECTS, AU_TITLE
from lists import COUNTRY
from mapping import places, plain

# never contacted by script (their sites close themselves to Anthropic's agents, or are excluded by project rule)
BLOCKED = ('au.int', 'akb.au.int', 'unesdoc.unesco.org')
blocked = lambda h: any(h == b or h.endswith('.' + b) for b in BLOCKED)
HOME = {'ACBF': 33, 'ISS': 2762, 'NAI': 48, 'World Bank': 45, 'AfCFTA': 2596, 'PAPS': 8, 'SAIIA': 49, 'ECA': 2759, 'AUDA-NEPAD': 29, 'AfDB': 46,
        'University of Cape Town': 2598, 'AERC': 2599, 'FAO': 2760, 'UNESCO': 2761, 'AU Basic Documents': 3114, 'AfDD': 12}
AU_BODIES = {'PAPS', 'AfDD', 'AUDA-NEPAD', 'AfCFTA', 'ACBF', 'AU Basic Documents'}      # AU departments, organs and agencies; the others are outside partners


def sql(q):
    r = subprocess.run(['docker', 'compose', 'exec', '-T', 'db', 'psql', '-U', 'dspace', '-d', 'dspace', '-v', 'ON_ERROR_STOP=1', '-At', '-c', q], cwd=H, capture_output=True, check=True)
    return [json.loads(l) for l in r.stdout.decode('utf8').splitlines() if l.strip()]


def load():
    want = set(open(OUT + 'base-handles.txt').read().split())
    rows = sql("""select json_build_object('handle',h.handle,'uuid',i.uuid,'coll',ch.handle,'md',(select json_agg(json_build_array(s.short_id||'.'||f.element||coalesce('.'||f.qualifier,''),m.text_value) order by m.metadata_field_id,m.place)
        from metadatavalue m join metadatafieldregistry f using(metadata_field_id) join metadataschemaregistry s using(metadata_schema_id) where m.dspace_object_id=i.uuid))
        from item i join handle h on h.resource_id=i.uuid join handle ch on ch.resource_id=i.owning_collection where i.in_archive and not i.withdrawn""")
    rs = [r for r in rows if r['handle'] in want]
    for r in rs:
        r['g'] = lambda k, md=r['md']: [v for a, v in md if a == k]
        r['title'] = (r['g']('dc.title') or [''])[0]; r['src'] = (r['g']('aksp.source.name') or [''])[0]; r['year'] = (r['g']('dc.date.issued') or [''])[0][:4]
    return rs, want - {r['handle'] for r in rs}


# ---- links -------------------------------------------------------------------------------------
class NoFollow(u.HTTPRedirectHandler):
    def redirect_request(self, *a): return None
OP = u.build_opener(NoFollow())


ROBOTS = {}


def robots(h):
    """The site's robots.txt, tried three times. None = the site did not answer, which is not the same as a refusal."""
    if h not in ROBOTS:
        ROBOTS[h] = None
        for n in range(3):
            p = urllib.robotparser.RobotFileParser()
            try:
                with u.urlopen(u.Request(f'https://{h}/robots.txt', headers={'User-Agent': bs.AGENT}), timeout=25) as x: t = x.read().decode('utf8', 'replace')
                p.parse([] if t.lstrip().startswith('<') else t.splitlines()); ROBOTS[h] = p; break
            except urllib.error.HTTPError as e:
                if e.code < 500: p.parse([] if e.code in (404, 410) else ['User-agent: *', 'Disallow: /']); ROBOTS[h] = p; break
            except Exception: pass
            time.sleep(3 * n + 2)
    return ROBOTS[h]


def ask(url, last):
    """Follows redirects by hand, so that no closed site is reached through one. A DOI or handle that redirects is a working link."""
    for hop in range(6):
        url = up.quote(url, safe=":/?&=%#+,;()@!$*'~"); h = up.urlsplit(url).netloc
        if blocked(h): return 'not checked', 'leads to a site that is closed to scripts: ' + h
        rb = robots(h)
        if rb is None: return 'unclear', 'site did not answer: ' + h
        if not all(rb.can_fetch(a, url) for a in (bs.AGENT, 'ClaudeBot', 'anthropic-ai', 'Claude-User')): return 'not checked', 'robots.txt does not allow it: ' + h
        time.sleep(max(0, last.get(h, 0) + 1 - time.time())); last[h] = time.time()
        for method in ('HEAD', 'GET'):
            try:
                with OP.open(u.Request(url, method=method, headers={'User-Agent': bs.AGENT}), timeout=30) as r: return 'ok', str(r.status)
            except urllib.error.HTTPError as e:
                if e.code in (301, 302, 303, 307, 308):
                    if h in ('doi.org', 'dx.doi.org', 'hdl.handle.net'): return 'ok', f'{e.code} registered'
                    url = up.urljoin(url, e.headers.get('Location', '')); break
                if e.code in (404, 410): 
                    if method == 'GET': return 'dead', str(e.code)
                elif method == 'GET': return ('unclear' if e.code in (401, 403, 405, 406, 429) or e.code >= 500 else 'dead'), str(e.code)
                time.sleep(1); last[h] = time.time()
            except Exception as e:
                if method == 'GET': return 'unclear', repr(e)[:120]
                time.sleep(1); last[h] = time.time()
        else: return 'unclear', 'no answer'
    return 'unclear', 'too many redirects'


def links():
    rs, _ = load(); by = collections.defaultdict(list); f = OUT + 'links.json'
    res = json.load(open(f, encoding='utf8')) if os.path.exists(f) else {}
    for x in {v for r in rs for k in ('dc.source.uri', 'dc.relation.uri') for v in r['g'](k) if v.startswith('http')}:
        if x not in res or res[x][0] == 'unclear': by[up.urlsplit(x).netloc].append(x)
    lock = threading.Lock()
    gate = threading.Semaphore(8)                                      # at most 8 sites at a time
    def host(h, xs):
        with gate: one_host(h, xs)
    def one_host(h, xs):
        last = {}
        for n, x in enumerate(sorted(xs)):
            a = ('not checked', 'site closed to scripts') if blocked(h) else ask(x, last)
            with lock:
                res[x] = a
                if n % 20 == 0: json.dump(res, open(f, 'w', encoding='utf8'), indent=0)
    ts = [threading.Thread(target=host, args=i) for i in by.items()]
    [t.start() for t in ts]; [t.join() for t in ts]
    json.dump(res, open(f, 'w', encoding='utf8'), indent=0)
    print(collections.Counter(v[0] for v in res.values()))


# ---- all other checks --------------------------------------------------------------------------
norm = lambda s: re.sub(r'\W+', '', plain(s))
PLACES = ['x ' + c for c in COUNTRY for _ in range(50)]                       # country names always win
BROKEN = re.compile('\ufffd'); TAG = re.compile(r'</?[a-zA-Z][^<>]*>'); ENT = re.compile(r'&(amp|lt|gt|quot|nbsp|#x?[0-9a-fA-F]+);'); MOJI = re.compile(r'Ã[\x80-\xbf©¨ª´]|â€|Â[\xa0-\xbf]')


def org_key(s):
    s = re.sub(r'\([^)]*\)', ' ', plain(s)); s = re.sub(r'\b(the|of|for|and|on|in|de|la|et|des|pour)\b', ' ', s)
    return ''.join(sorted(set(re.findall(r'\w+', s))))


def person_key(s):
    if ',' not in s: return None
    a, b = s.split(',', 1); ini = re.findall(r'\w', plain(b))
    return (re.sub(r'\W', '', plain(a)), ini[0]) if ini and len(a.split()) <= 3 else None


AFRICA_WORDS = re.compile(r"\bafr[io]|maghreb|sahel|nepad|\boau\b|ecowas|\bsadc\b|comesa|\bigad\b|\beac\b|boko haram|\biswap\b|lake chad|karamoja|cabo delgado|wazalendo|darfur|tigray|"
    r"\b(somali|sudanese|congolese|kenyan|nigerian|ethiopian|ugandan|tanzanian|rwandan|burundian|zambian|zimbabwean|malawian|mozambican|namibian|angolan|ghanaian|senegalese|malian|ivorian|egyptian|"
    r"tunisian|libyan|moroccan|algerian|cameroonian|gabonese|chadian|eritrean|liberian|gambian|beninese|togolese|basotho|batswana|duma boko|horn of)\b|gulf .* horn|\bin the horn\b")
AFRICA_CASE = re.compile(r"\bAUC?\b|\bSA\b|\bDRC\b")


def casing(texts):
    """The usual spelling of each word in running text (abstracts and normal titles): peace, Rwanda, HIV, AfCFTA."""
    c = collections.defaultdict(collections.Counter)
    for t in texts:
        ws = re.findall(r"[^\W\d_]+", t)
        if sum(w.isupper() for w in ws) > len(ws) / 3: continue
        for w in ws[1:]: c[w.lower()][w] += 1
    return {k: v.most_common(1)[0][0] for k, v in c.items()}


def recase(t, use):
    first = True
    def one(m):
        nonlocal first
        w, before = m[0], t[:m.start()].rstrip()
        if not w.isupper() or len(w) == 1 and w not in 'AY': start = False
        else: start = first or before[-1:] in ':?!'
        first = False
        if not w.isupper(): return w
        u_ = use.get(w.lower())
        if re.fullmatch('[IVX]{2,}', w): return w
        if u_ is None: u_ = w.capitalize() if len(w) > 4 else w            # unknown word: a name or an acronym
        return u_[:1].upper() + u_[1:] if start else u_
    return re.sub(r"[^\W\d_]+", one, t)


def initials_fit(long, ac):
    ws = [w for w in re.findall(r"[^\W\d_]+", re.sub(r"\([^)]*\)", " ", plain(long))) if w != 'the']
    it = iter(w[0] for w in ws)
    return len(ws) >= 2 and len(ws) <= 2 * len(ac) + 2 and ws[0][0] == ac[0].lower() and all(c in it for c in ac.lower())


def person_ok(a, b):
    """Same surname; first names agree when each is the other's start or initial (Mkandawire, P. = Mkandawire, Paul)."""
    f = lambda s: re.findall(r"\w+", plain(s.split(',', 1)[1]))
    x, y = f(a), f(b)
    return bool(x and y) and all(i.startswith(j) or j.startswith(i) for i, j in zip(x, y))


def main():
    rs, gone = load(); fixes, S, n = [], [], {}
    byh = {r['handle']: r for r in rs}
    fix = lambda r, f, old, new, why: fixes.append([r['handle'], f, old, new, why])
    def out(name, head, rows, title):
        with open(OUT + name, 'w', encoding='utf-8-sig', newline='') as f: w = csv.writer(f); w.writerow(head); w.writerows(rows)
        n[name] = len(rows); S.append((title, len(rows), name))

    # duplicates
    d, seen = [], set()
    def groups(kind, key):
        g = collections.defaultdict(list)
        for r in rs:
            for k in key(r):
                if k: g[k].append(r)
        for k, v in g.items():
            v = list({r['handle']: r for r in v}.values())
            if len(v) < 2: continue
            for r in v[1:]:
                p = (v[0]['handle'], r['handle'], kind)
                if p not in seen: seen.add(p); d.append([kind, v[0]['handle'], v[0]['src'], v[0]['year'], v[0]['title'], r['handle'], r['src'], r['year'], r['title'], str(k)[:200]])
    groups('same title and year', lambda r: [(norm(r['title']), r['year'])] if norm(r['title']) else [])
    groups('same title, other year', lambda r: [norm(r['title'])] if len(norm(r['title'])) > 25 else [])
    groups('same link', lambda r: [re.sub(r'^https?://(www\.)?', '', x).rstrip('/').lower() for x in r['g']('dc.source.uri') + r['g']('dc.relation.uri')])
    files = sql("""select json_build_object('handle',h.handle,'bundle',t.text_value,'sum',b.checksum,'size',b.size_bytes,'id',b.internal_id,'name',(select min(text_value) from metadatavalue x join metadatafieldregistry xf using(metadata_field_id) where x.dspace_object_id=b.uuid and xf.element='title'))
        from item2bundle ib join handle h on h.resource_id=ib.item_id join metadatavalue t on t.dspace_object_id=ib.bundle_id join metadatafieldregistry tf on tf.metadata_field_id=t.metadata_field_id and tf.element='title'
        join bundle2bitstream bb on bb.bundle_id=ib.bundle_id join bitstream b on b.uuid=bb.bitstream_id where not b.deleted""")
    files = [f for f in files if f['handle'] in byh]
    fb = collections.defaultdict(lambda: collections.defaultdict(list))
    for f in files: fb[f['handle']][f['bundle']].append(f)
    groups('same file', lambda r: [f['sum'] for f in fb[r['handle']]['ORIGINAL']] if r['handle'] in fb else [])
    out('duplicates.csv', ['kind', 'record A', 'source A', 'year A', 'title A', 'record B', 'source B', 'year B', 'title B', 'shared value'], d, 'Possible duplicate pairs')

    # missing fields
    m = []
    for r in rs:
        miss = [name for name, ks in (('title', ['dc.title']), ('date', ['dc.date.issued']), ('language', ['dc.language.iso']), ('type', ['dc.type']), ('subject', ['dc.subject']),
                ('Member State or region', ['dc.coverage.spatial', 'aksp.region']), ('source link', ['dc.source.uri'])) if not any(v.strip() for k in ks for v in r['g'](k))]
        for x in miss:
            y = re.findall(r'\b(?:19|20)\d\d\b', r['title']) if x == 'date' else []
            new = y[-1] if y and '1980' <= y[-1] <= '2026' else ''
            m.append([r['handle'], r['src'], r['title'], x])
            f = {'date': 'dc.date.issued', 'language': 'dc.language.iso', 'source link': 'dc.source.uri'}.get(x, x)
            fix(r, f, '', new, 'missing ' + x + (' (year taken from the title, please confirm)' if new else ' (find by hand)'))
    out('missing.csv', ['record', 'source', 'title', 'missing'], m, 'Missing fields')

    # broken text
    t = []
    use_ = casing([v for r in rs for k in ('dc.title', 'dc.description.abstract') for v in r['g'](k)] + PLACES)
    for r in rs:
        for a, v in r['md']:
            if a.endswith('provenance') or a in ('dc.source.uri', 'dc.relation.uri', 'dc.identifier.uri', 'aksp.source.id'): continue
            why = [w for w, p in (('broken character', BROKEN), ('HTML tag', TAG), ('HTML code', ENT), ('garbled accents', MOJI)) if p.search(v)]
            if '  ' in v or v != v.strip(): why.append('extra spaces')
            new = v
            if 'HTML tag' in why or 'HTML code' in why: import html; new = TAG.sub(' ', html.unescape(new))
            if why: new = re.sub(r'[ \t\xa0]+', ' ', new).strip() if a != 'dc.description.abstract' or 'HTML tag' in why or 'extra spaces' in why else new
            if a == 'dc.title':
                L = re.findall(r'[^\W\d_]', v)
                if len(L) > 8 and sum(c.isupper() for c in L) / len(L) > .8 and re.search('[A-Z]', v):
                    why.append('ALL-CAPS title')
                    new = recase(new, use_)
                if re.search(r';\s*\d+[A-Za-z]', v): why.append('series name and number stuck to the title')
            if why:
                t.append([r['handle'], r['src'], a, '; '.join(why), v[:500]])
                hand = 'broken character' in why or 'garbled accents' in why or 'series name and number stuck to the title' in why
                hand = hand or len(re.findall(r'\b[A-Za-z]\b', new)) > 6
                fix(r, a, v, '' if hand else new, '; '.join(why) + (' (correct by hand)' if hand else ' (check names and acronyms)' if 'ALL-CAPS title' in why else ''))
    out('broken-text.csv', ['record', 'source', 'field', 'problem', 'value'], t, 'Broken or untidy text')

    # Africa, language, collection
    a = []
    for r in rs:
        kw = r['g']('aksp.keyword.original') + r['g']('dc.coverage.spatial'); ab = ' '.join(r['g']('dc.description.abstract'))
        head = r['title'] + ' ' + ' '.join(kw)
        strong = r['g']('dc.coverage.spatial') or places(r['title'], kw, [], True)[0] or AFRICA_WORDS.search(plain(head)) or AFRICA_CASE.search(head)
        if strong or r['src'] in ('AU Basic Documents', 'PAPS', 'AfCFTA', 'AUDA-NEPAD'): continue
        cs = places('', [ab], [], True)[0]; afr = 'afri' in plain(ab)
        a.append([r['handle'], r['src'], r['title'], 'Africa only in the abstract' if cs or afr else 'no sign of Africa', ', '.join(cs), ab[:300]])
    a.sort(key=lambda x: x[3], reverse=True)
    for x in a:
        if x[3] == 'no sign of Africa': fix(byh[x[0]], '(record)', x[2], '', 'no sign of Africa in title, keywords or abstract: remove, or confirm it belongs')
    out('not-about-africa.csv', ['record', 'source', 'title', 'finding', 'countries in the abstract', 'abstract'], a, 'Records with weak or no link to Africa')
    lg = [[r['handle'], r['src'], r['title'], ', '.join(r['g']('dc.language.iso'))] for r in rs if set(r['g']('dc.language.iso')) - {'en', 'fr', 'pt', 'es', 'ar', 'sw', 'mul'}]
    for x in lg: fix(byh[x[0]], '(record)', x[2], '', 'language not used by the AU (' + x[3] + '): keep or remove?')
    out('other-languages.csv', ['record', 'source', 'title', 'language'], lg, 'Records in a language the AU does not use')
    wc = [[r['handle'], r['src'], r['coll'], 'aksp/%s' % HOME.get(r['src'], '?'), r['title']] for r in rs if r['coll'] != 'aksp/%s' % HOME.get(r['src'])]
    out('wrong-collection.csv', ['record', 'source', 'is in', 'should be in', 'title'], wc, "Records outside their source's collection")

    # AU subjects
    s = []
    for r in rs:
        if r['src'] == 'AU Basic Documents' or AU_TITLE.search(r['title']): continue
        for v in r['g']('dc.subject'):
            if v in AU_SUBJECTS:
                own = r['src'] in AU_BODIES
                s.append([r['handle'], r['src'], 'AU body' if own else 'outside partner', v, r['title']])
                if not own: fix(r, 'dc.subject', v, '', 'AU subject on a partner record whose title is not about the AU: remove' + (' (its only subject, so choose another)' if len(r['g']('dc.subject')) == 1 else ''))
    out('au-subjects.csv', ['record', 'source', 'kind of source', 'subject', 'title'], s, 'AU subjects on records whose title is not about the AU')

    # names
    nv = []
    use = collections.defaultdict(collections.Counter)
    for r in rs:
        for f in ('dc.contributor.author', 'dc.publisher'):
            for v in r['g'](f): use[f][v] += 1
    where = lambda f, v: [r for r in rs if v in r['g'](f)]
    for f, c in use.items():
        up_ = {v: v for v in c}                                          # sure matches are joined into one group
        def root(v):
            while up_[v] != v: v = up_[v]
            return v
        def join(vs):
            for v in vs[1:]: up_[root(v)] = root(vs[0])
        g = collections.defaultdict(list)
        single = [v for v in c if ';' not in v and not re.search(r'\band\b.*,|, .*,.*\band\b', v)]
        for v in single:
            g['n', norm(v)].append(v)
            if len(org_key(v)) > 6: g['w', org_key(v)].append(v)
            if f.endswith('author') and len(re.findall(r'\w+', v)) in (2, 3, 4): g['t', tuple(sorted(re.findall(r'\w+', plain(v))))].append(v)
        for vs in g.values(): join(vs)
        longs = collections.defaultdict(list)
        for v in single:
            m_ = re.search(r'\(([A-Z][A-Za-z-]*[A-Z])\)\.?\s*$', v)
            if m_ and initials_fit(v, m_[1]): longs[m_[1]].append(v)
        for ac, vs in longs.items(): join(vs + [v for v in single if norm(v) == ac.lower()])
        groups_ = collections.defaultdict(list)
        for v in single: groups_[root(v)].append(v)
        person = lambda v: f.endswith('author') and ',' in v and len(v.split()) <= 5
        def score(v):
            caps = sum(w.isupper() and len(w) > 2 for w in re.findall(r'[^\W\d_]+', re.sub(r'\([^)]*\)', '', v)))
            return (caps == 0, bool(re.search(r'\([A-Z][A-Za-z-]*[A-Z]\)$', v)) and initials_fit(v, re.search(r'\(([^)]*)\)$', v)[1]), ' ' in v, ',' in v and person(v), not v.startswith('The ') or '(' in v, c[v], len(v))
        best_of = {}
        for vs in groups_.values():
            best = max(vs, key=score)
            if person(best) and not re.search(r'\b(ACBF|AUC|HESPI|AfDB|African Union)\b', best) and re.search(r'\b[^\W\d_]{3,}\b', best) and re.search(r'\b[A-Z]{3,}\b', best): best = ' '.join(w.capitalize() if w.strip(',.').isupper() and len(w.strip(',.')) > 2 else w for w in best.split())
            best = re.sub(r'\)\.$', ')', best).strip(' ,') if not re.search(r'\b\w\. ?,$', best) else best.rstrip(' ,')
            best_of[best] = vs
            if set(vs) - {best}:
                nv.append([f, 'sure' if len(vs) > 1 else 'capitals or punctuation only', best, ' | '.join(f'{x} ({c[x]})' for x in sorted(vs, key=lambda x: -c[x])), sum(c[x] for x in vs)])
                for x in vs:
                    if x != best:
                        for r in where(f, x): fix(r, f, x, best, 'name variant' if len(vs) > 1 else 'name in capitals or with stray punctuation')
        if f.endswith('author'):                                         # possible matches, on the forms proposed above
            sur = collections.defaultdict(list)
            for v in best_of:
                if person(v) and person_key(v): sur[person_key(v)].append(v)
            for vs in sur.values():
                for i, x in enumerate(vs):
                    for y in vs[i + 1:]:
                        if not person_ok(x, y): continue
                        long, short = sorted((x, y), key=len, reverse=True)
                        nv.append([f, 'possible', long, f'{x} | {y}', sum(c[z] for v in (x, y) for z in best_of[v])])
                        for z in best_of[short]:
                            for r in where(f, z): fix(r, f, z, long, 'possible name variant (confirm it is the same person)')
        for v in c:                                                      # several people in one author field
            if f.endswith('author') and (';' in v or re.search(r'\w\.? and [A-Z]\w+,', v)):
                parts = [x.strip() for x in re.split(r';| and (?=[A-Z]\w+,)', v) if x.strip()]
                nv.append([f, 'several names in one field', ' || '.join(parts), v, c[v]])
                for r in where(f, v): fix(r, f, v, ' || '.join(parts), 'several names in one field: split into separate authors')
    nv.sort(key=lambda x: (x[0], x[1]))
    out('name-variants.csv', ['field', 'match', 'proposed form', 'forms found (records)', 'records'], nv, 'Groups of name variants')

    # links
    res = json.load(open(OUT + 'links.json', encoding='utf8')) if os.path.exists(OUT + 'links.json') else {}
    k = []
    for r in rs:
        for f in ('dc.source.uri', 'dc.relation.uri'):
            for x in r['g'](f):
                st, info = res.get(x, ('not checked', 'no result'))
                if st != 'ok': k.append([r['handle'], r['src'], f, st, info, x, r['title']])
                if st == 'dead': fix(r, f, x, '', 'dead link (' + info + '): replace or remove')
    k.sort(key=lambda x: ('dead', 'unclear', 'not checked').index(x[3]))
    out('links.csv', ['record', 'source', 'field', 'result', 'detail', 'link', 'title'], k, 'Links that are dead, unclear or not checked')
    lc = collections.Counter((x[3]) for x in k)

    # files
    disk = dict(reversed(l.split(' ')) for l in subprocess.run(['docker', 'compose', 'exec', '-T', 'dspace', 'find', '/dspace/assetstore', '-type', 'f', '-printf', '%s %f\n'], cwd=H, capture_output=True, check=True, text=True).stdout.splitlines())
    b = []
    for h, x in fb.items():
        for f in x['ORIGINAL']:
            why = []
            if disk.get(f['id']) != str(f['size']): why.append('file missing or wrong size on disk')
            if not any(y['name'].startswith(f['name']) for y in x['THUMBNAIL']): why.append('no thumbnail')
            tx = [y for y in x['TEXT'] if y['name'].startswith(f['name'])]
            if not tx: why.append('no text extracted')
            elif tx[0]['size'] < 500: why.append(f"almost no text ({tx[0]['size']} bytes): probably a scan")
            if why: b.append([h, byh[h]['src'], f['name'], f['size'], '; '.join(why)]); fix(byh[h], '(file)', f['name'], '', '; '.join(why))
    out('files.csv', ['record', 'source', 'file', 'bytes', 'problem'], b, 'Files with a problem')

    fixes.sort(key=lambda x: (x[4].split(':')[0], x[0]))
    with open(OUT + 'fixes.csv', 'w', encoding='utf-8-sig', newline='') as f: w = csv.writer(f); w.writerow(['handle', 'field', 'old value', 'new value', 'reason']); w.writerows(fixes)
    kinds = lambda rows, i: ', '.join(f'{x}: {y}' for x, y in collections.Counter(q[i] for q in rows).most_common())
    txt = ['# Check of the 1,206 AKSP records', '', time.strftime('%Y-%m-%d %H:%M') + f'. Records checked: {len(rs)}. Listed but no longer in AKSP: {len(gone)}. Nothing was changed.', '', '| Check | Found | List |', '|---|---|---|']
    txt += [f'| {x} | {y:,} | {z} |' for x, y, z in S] + ['', '## Details', '', '- Duplicates: ' + (kinds(d, 0) or 'none'), '- Missing: ' + (kinds(m, 3) or 'none'),
        '- Text: ' + (', '.join(f'{x}: {y}' for x, y in collections.Counter(p for q in t for p in q[3].split('; ')).most_common()) or 'none'), '- Africa: ' + (kinds(a, 3) or 'none'), '- Africa, by source: ' + (kinds(a, 1) or 'none'),
        '- AU subjects: ' + (kinds(s, 2) or 'none') + '. By source: ' + (kinds(s, 1) or 'none'), '- Names: ' + (kinds(nv, 1) or 'none'),
        f"- Links: {len(res):,} different links; " + ', '.join(f'{x}: {y}' for x, y in collections.Counter(v[0] for v in res.values()).most_common()),
        f"- Files: {sum(len(x['ORIGINAL']) for x in fb.values())} files on {len(fb)} records; the other records link to the publisher's site.", '', f'fixes.csv has {len(fixes):,} proposed changes. Where the new value is empty, a person has to decide.']
    open(OUT + 'summary.md', 'w', encoding='utf8').write('\n'.join(txt) + '\n'); print('\n'.join(txt))


if __name__ == '__main__': links() if sys.argv[1:] == ['links'] else main()

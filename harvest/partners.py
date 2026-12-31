"""Harvests ECOWAS, IGAD and UNISA from their official feeds, or a folder of PDFs (APRM, PAP), with a cover from page 1 of each PDF.
Guide: harvest/README.md, "Partners". Needs Python 3.10+ and pymupdf. Runs on any computer; every step can be run again and continues.

  python harvest/partners.py fetch  ECOWAS          the lists from the website                 -> work/partners/ECOWAS/raw
  python harvest/partners.py known                  the records AKSP has now, for the duplicate check
  python harvest/partners.py clean  ECOWAS          picks and cleans the documents             -> candidates.csv, left-out.csv
  python harvest/partners.py files  ECOWAS          opens each PDF, makes the cover            -> files.jsonl, covers/
  python harvest/partners.py pack   ECOWAS IGAD ... the import package                         -> migration/saf/partners-DATE.tar.gz
  python harvest/partners.py folder PAP FOLDER      PDFs that you have: first run writes FOLDER/list.csv to fill in, second run prepares them for pack

Corrections by hand go into harvest/partners_fixes.csv (title, date, type, or leave=reason). Run clean again after a change."""
import collections, csv, hashlib, html, json, os, re, shutil, sys, tarfile, time, unicodedata, urllib.parse as up, urllib.request as U
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for d in ('migration', 'harvest', 'harvest/covers'): sys.path.insert(0, os.path.join(ROOT, d))
import build_sample as bs
import build_more as bm
from build_sample import P, LEFT, plain, txt
from mapping import SUBJECTS, places
from lists import LANGS, TYPES

SITE = 'https://akb.au.int'
WORK = os.path.join(ROOT, 'work', 'partners', '')
FROM_YEAR = '1990'
WP = 'id,date,link,title,content,categories'
SOURCES = {
    'ECOWAS': dict(coll=40, name='Economic Community of West African States (ECOWAS)', place='Abuja', region='Western Africa', site='https://www.ecowas.int', host='ecowas.int',
                   feeds={'media': 'media?media_type=application&_fields=id,date,title,source_url,mime_type,post', 'posts': 'posts?categories=35&_fields=' + WP, 'pages': 'pages?_fields=id,date,link,title,content'}),
    'IGAD': dict(coll=41, name='Intergovernmental Authority on Development (IGAD)', place='Djibouti', region='Eastern Africa', site='https://igad.int', host='igad.int',
                 feeds={'media': 'media?media_type=application&_fields=id,date,title,source_url,mime_type,post', 'posts': 'posts?_fields=' + WP, 'pages': 'pages?_fields=id,date,link,title,content'}),
    # OAI sets: https://ir.unisa.ac.za/server/oai/request?verb=ListSets
    'UNISA': dict(coll=54, name='University of South Africa', place='Pretoria', oai='https://ir.unisa.ac.za/server/oai/request',
                  sets={'col_10500_24991': 'Thabo Mbeki African School', 'col_10500_14521': 'Political Sciences, research', 'col_10500_14522': 'Political Sciences, theses', 'col_10500_14517': 'Development Studies, research',
                        'col_10500_14518': 'Development Studies, theses', 'col_10500_21679': 'Public Administration, theses', 'col_10500_2751': 'Public, Constitutional and International Law, theses', 'col_10500_2887': 'Economics, theses'}),
    # aprm.au.int and pap.au.int must not be read by script (their robots.txt, and the rules in README.md): use "folder"
    'APRM': dict(coll=30, name='African Peer Review Mechanism (APRM)', place='Midrand'),
    'PAP': dict(coll=2734, name='Pan-African Parliament', place='Midrand'),
}
bs.COLLS.update({k: v['coll'] for k, v in SOURCES.items()})


# ---- the web, politely ---------------------------------------------------------------------------
NEVER = re.compile(r'(^|\.)(au\.int|unesdoc\.unesco\.org)$')
AGENTS = (bs.AGENT, 'ClaudeBot')
NEXT = {}


def turn(url):                                                  # one request a second per site, or slower when its robots.txt asks for it
    h = up.urlsplit(url).hostname
    if NEVER.search(h): raise PermissionError(h + ' must not be read by script')
    if not bs.allowed(url): raise PermissionError('robots.txt does not allow this address')
    time.sleep(max(0, NEXT.get(h, 0) - time.time()))
    NEXT[h] = time.time() + max([1.0] + [float(bs.HOSTS[up.urlsplit(url).netloc].crawl_delay(a) or 0) for a in AGENTS])


class Redirect(U.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, hd, new): turn(new); return super().redirect_request(req, fp, code, msg, hd, new)


OPEN = U.build_opener(Redirect())


def get(url, tries=3, limit=80_000_001):
    url = up.quote(url, safe="%/:=&?~#+!$,;'@()*[]")
    for i in range(tries):
        turn(url)
        try:
            with OPEN.open(U.Request(url, headers={'User-Agent': bs.AGENT}), timeout=120) as r: return r.read(limit), r.headers
        except PermissionError: raise
        except Exception as e:
            err = e
            if getattr(e, 'code', 0) in (401, 403, 404, 410): break
            time.sleep(10)
    raise err


# ---- fetch ---------------------------------------------------------------------------------------
def fetch(src):
    s = SOURCES[src]; raw = f'{WORK}{src}/raw/'; os.makedirs(raw, exist_ok=True)
    if 'site' not in s and 'oai' not in s: sys.exit(src + ' has no feed that may be read. Use: folder ' + src)
    for name, q in s.get('feeds', {}).items():
        out, n, page = [], 1, 1
        while page <= n:
            b, h = get(f"{s['site']}/wp-json/wp/v2/{q}&per_page=100&page={page}"); out += json.loads(b); n = int(h.get('X-WP-TotalPages') or 1); page += 1
        json.dump(out, open(raw + name + '.json', 'w', encoding='utf8'), ensure_ascii=False); print(src, name, len(out), flush=True)
    for c, name in s.get('sets', {}).items():
        q, n, k = '&metadataPrefix=xoai&set=' + c, 0, 0
        while q:
            b = get(s['oai'] + '?verb=ListRecords' + q)[0].decode('utf8', 'replace'); open(f'{raw}{c}-{n:03}.xml', 'w', encoding='utf8').write(b); n += 1; k += b.count('<record>')
            m = re.search(r'<resumptionToken[^>]*>([^<]+)<', b); q = m and '&resumptionToken=' + up.quote(html.unescape(m[1]))
        print(src, c, name, k, flush=True)


def known():
    """Title, date and Source of every record in AKSP, from the site's own list by title"""
    out, page, n = [], 0, 1
    while page < n:
        with U.urlopen(U.Request(f'{SITE}/server/api/discover/browses/title/items?size=100&page={page}', headers={'User-Agent': bs.AGENT, 'Accept': 'application/json'}), timeout=120) as r: j = json.load(r)
        n = j['page']['totalPages']; page += 1
        out += [dict(handle=i['handle'], md=[(k, v['value']) for k, vs in i['metadata'].items() for v in vs if k in ('dc.title', 'dc.date.issued', 'dc.source.uri', 'dc.identifier.doi', 'dc.identifier.isbn')]) for i in j['_embedded']['items']]
        if page % 20 == 0: print(page, 'of', n, 'pages', flush=True)
        time.sleep(.3)
    json.dump(out, open(WORK + 'known.json', 'w', encoding='utf8'), ensure_ascii=False); print('AKSP has', len(out), 'records')


# ---- which documents, and their titles -----------------------------------------------------------
# procurement, jobs, forms, drafts and notices are not documents for AKSP (English, French, Portuguese)
NOT = re.compile(r"vacanc|\btors?\b|terms? of ref|termes? de ref|termos de ref|tender|procure|\bbids?\b|\bbidd|\br?eoi\b|\bami\b|manifestation d'int|expression of int|\brf[pqb]\b|\bif[bp]\b|\bitb\b|\bs[bp][dn]\b|\bgpn\b|\bdao\b|quotation|appel d'offre|\bavis d|"
                 r"offres?\b|\bmarches\b|consultan|contra[ct]t?s?\b(?! farming)|application|supply|supplier|recruit|recrutement|\baward|solicitation|corrigend|clarification|addend|\bamendment (no|n|to (the )?(rfp|bid|tender))|shortlist|call for|appel a |chamada|convite|scope of work|\bboq\b|\blot ?\d|"
                 r"\bjob|position alloc|invitation|registration|register|\bsms\b|template|prequalif|officer\b|coordinator\b|project assistant|driver|proces verbal|negotiat|notice of|debrief|fournitur|travaux|works contract|"
                 r"stakeholder engagement plan|\bsep\b|commitment plan|\bescp\b|waste management plan|plan de gestion envir|\bcges\b|\bcgmo\b|\besmf\b|grievance|media (advisory|invite|accreditation)|save the date|banner|\bagenda\b|awardee|bursar|per diem|pension board|audites|audited|fcs-|"
                 r"congratulat|felicit|condolence|condoleance|passing (away )?of|deces d|happy |season'?s|greetings|^cv\b|logframe|logical framework|m&e framework|\bdraft\b|evaluation tor|datasheet|specs?-")
KIND = [('Newsletter or bulletin', 'newsletter|bull?etin|belletin|quarterly update|magazine|edition of the'), ('Annual report', "annual report|rapport annuel|relatorio anual"), ('Concept note', 'concept note|note conceptuelle'),
        ('Communiqué', 'communique (?!de presse)|communique$|comunicado final|communiqu'), ('Declaration', 'declaration(?! of interest)|declaracao|call to action'),
        ('Speech or statement', r'\bspeech|remarks|\baddress (of|by)|discours|allocution|message (of|from|by|du)|opening statement|statement (by|of) (the )?(h\.?e|executive|president|es\b|abridged)|es statement|keynote|statement at'),
        ('Agreement or treaty', r"\btreaty|\btraite\b|protocol|protocole|convention\b|\bagreement\b|\baccord\b(?! d)|supplementary act|acte additionnel|memorandum of und"),
        ('Rules and procedures', r'regulation|reglement|directive|\bcode\b|guidelines?|manual|\brules\b|lignes directrices'),
        ('Briefing note', r'\bbriefs?\b|fact ?sheet|info(rmation)? note|note d.information|advisory|infographic|at a glance'),
        ('Policy or strategy', r"strateg|\bpolicy|\bpolicies|politique|framework|\bplan\b|road ?map|feuille de route|roteiro|vision ?20|agenda 20|programme? (regional|of action)|master ?plan|plan d.action"),
        ('Working paper', 'working paper|research paper|conference paper|background paper'), ('Report', r'report|rapport|relatorio|stud(y|ies)|etude|assessment|profil|atlas|analys|outlook|perspectives|statistic|facts ?& ?figures|yearbook|evaluation|mapping|lessons|proceedings|baseline|outcome|review|survey'),
        ('Press release or statement', r"press ?release|communique de presse|statement|\bpr\b|calls? (for|on|upon)|condemn|condamn|urges?|expresse|welcomes?|reaffirm|reiterat|concern|deplor|commend|regret|deploys?|deploie|launch|\bnotes\b|signs?\b|ratif|convenes?|appoint|observ"),
        ('Conference document', 'summit|sommet|session|conference|meeting|reunion|forum')]
SMALL = set('a an and as at by de des du en et for from in la le les of on or the to with et da do dos e au aux sur pour par'.split())
UPPER = re.compile(r"^(ecowas|igad|cedeao|uemoa|waemu|au|ua|un|eu|ue|oau|unhcr|undp|unicef|wfp|fao|who|oms|icpac|icpald|cewarn|resgas|au-c|aes|isis|usa|uae|unsc|psc|rec|recs|afcfta|comesa|eac|sadc|nepad|auda|sgbv|hiv|aids|covid|ict|gis|fnsw?g?|hiv/aids|waho|ooas|giaba|wapp|egdc|etls|ltvf|eom|moe|i+v?|vi*|ix|xi*v?|xvi*|xx+i*v?|h\.e\.?|s\.e\.?|dr\.?|enga?|ctsamvm|jmec|r-?jmec|r-arcss|sspf|raf|rsf|saf|p\d+)$")


def decaps(t):                                                  # A TITLE IN CAPITALS -> A Title in Capitals
    out = []
    for w in t.split(' '):
        big = len(w) > 1 and w == w.upper() and re.search(r'[^\W\d_]{2}', w)
        core = plain(w.strip('.,:;()[]“”"\'')); first = not out or out[-1][-1:] in ':–-'
        out.append(w if not big else w.upper() if UPPER.match(core) else w.lower() if core in SMALL and not first else re.sub(r"(^|[-–/(“\"]|(?<=[DL])['’])([^\W\d_])", lambda m: m[1] + m[2].upper(), w[:1] + w[1:].lower()))
    return ' '.join(out)


def tidy(t):                                                    # a file name or a heading -> a title
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t)); t = unicodedata.normalize('NFC', t).replace('_', ' ')
    if t.count(' ') < 2: t = t.replace('-', ' ')
    t = re.sub(r'\.(pdf|docx?)\b', '', t, flags=re.I); t = re.sub(r'^\s*\d{2,4}\s+(?=\D)(?!(st|nd|rd|th|e|eme)\b)', '', t)
    t = re.sub(r'\s*(\[\w+\]|\(\d\))', '', t); t = re.sub(r'\s\d{6}\s\d{6}$|\s\d{6}$', '', t)
    t = re.sub(r'(?i)\b(copy|compressed|compress1?|final version|web|digital|vf|print file|clean|signed|download|click here|reviewed|for web)\b\s*$', '', t.strip(' -–'))
    t = re.sub(r'(?i)^(ok|final|pr|press ?release|communiqu[eé] de presse)\b\s*[-–:|]*\s*(?!(on|of|sur|for|to|by|the)\b)(?=\S+\s+\S+\s+\S+)', '', t.strip(' -–'))
    if sum(c.isupper() for c in t) > .5 * sum(c.isalpha() for c in t): t = decaps(t)
    return re.sub(r'\s+', ' ', t).strip(' -–.,;:|')


UNCLEAR = []                                                    # for a person to look at: opened by files too, with the first lines of the text
KEY = lambda url: unicodedata.normalize('NFC', up.unquote(html.unescape(url))).split('/uploads/')[-1].strip()
kind = lambda t: next((k for k, p in KIND if re.search(p, plain(t))), None)
FIXES = os.path.join(ROOT, 'harvest', 'partners_fixes.csv')
def fixes(src): return {r['id']: {k: v for k, v in r.items() if v} for r in csv.DictReader(open(FIXES, encoding='utf-8-sig')) if r['source'] == src} if os.path.exists(FIXES) else {}


def wordpress(src):
    """Every PDF of the site: from the list of files, and from the links in posts and pages"""
    s = SOURCES[src]; raw = f'{WORK}{src}/raw/'; load = lambda n: json.load(open(raw + n + '.json', encoding='utf8'))
    posts = {p['id']: p for p in load('posts')}; pages = {p['id']: p for p in load('pages')}; docs = {}
    def doc(url):
        url = html.unescape(url); h = up.urlsplit(url).hostname or ''
        return docs.setdefault(KEY(url), dict(url=url.replace('http://', 'https://').replace('https://' + s['host'], s['site']), media='', links=[], post=None, date='')) if h.removeprefix('www.') == s['host'] and '/uploads/' in url else None
    for m in load('media'):
        if m['mime_type'] == 'application/pdf' and (d := doc(m['source_url'])) is not None: d.update(media=m['title']['rendered'], post=posts.get(m['post']), date=m['date'][:10], other=m['post'] not in posts and m['post'])
    for p in [*posts.values(), *pages.values()]:
        body = p['content']['rendered']
        for url, text in re.findall(r'(?s)<a\b[^>]*href="([^"]+\.pdf)"[^>]*>(.*?)</a>', body) + [(u, '') for u in re.findall(r'https?://[^"\'\s<>]+?\.pdf', body)]:
            if (d := doc(url)) is not None:
                if txt(text): d['links'].append(txt(text))
                if p['id'] in posts and not d['post']: d['post'] = p
    n = collections.Counter(d['post']['id'] for d in docs.values() if d['post'])
    for k, d in docs.items():
        p = d['post']; head = tidy(p['title']['rendered']) if p else ''; name = tidy(d['media'] or os.path.basename(k)); link = max((tidy(t) for t in d['links']), key=len, default='')
        title = head if p and (n[p['id']] <= 4 or kind(head) in ('Communiqué', 'Press release or statement', 'Declaration')) else link if len(link.split()) > 3 and not re.search(r'(?i)click|download|here|read more|lire', link) else name
        y, mo = re.match(r'(\d{4})/(\d\d)/', k).groups() if re.match(r'\d{4}/\d\d/', k) else ('', '')
        posted = p['date'][:10] if p else d['date'] if d['date'][:7] == f'{y}-{mo}' else f'{y}-{mo}'.strip('-')
        body = txt(re.sub(r'(?s)<(figure|a)\b.*?</\1>', ' ', p['content']['rendered'])) if p else ''
        body = re.split(r'(?i)\b(for (more|further) information|media contact|contacts?\s*:|for (media|press) (enquir|inquir)|download the|about (igad|ecowas)\b|\S+@\S+)', body)[0].strip()
        yield dict(id=k, title=title, names=' | '.join(dict.fromkeys(x for x in (name, link, head) if x)), url=d['url'], posted=posted, abstract=body[:1200] if len(body) > 150 else '',
                   other=d.get('other') or '', post=p['id'] if p else '', cats=p['categories'] if p else [], page=p['link'] if p else '')


def day(t):                                                     # the date printed in a title, if there is one
    t = plain(t)
    if d := bs.wdate(t): return d
    if m := re.search(r'\b(\d{1,2})[./-](\d{1,2})[./-](20\d\d)\b', t):
        a, b = int(m[1]), int(m[2]); a, b = (a, b) if b <= 12 else (b, a)
        if b <= 12 and a <= 31: return f'{m[3]}-{b:02}-{a:02}'
    if m := re.search('(' + '|'.join(bs.MONTH) + r')[ ,]+((?:19|20)\d\d)', t): return f'{m[2]}-{bs.MONTH.index(m[1]) + 1:02}'
    y = re.findall(r'\b((?:19|20)\d\d)\b(?!\s*[-–])', t); return y[-1] if y and y[-1] <= time.strftime('%Y') else ''


def clean_wp(src):
    s = SOURCES[src]; F = fixes(src); seen = set()
    for d in wordpress(src):
        f = F.get(d['id'], {}); title = f.get('title') or d['title']; t = plain(d['names'] + ' ' + d['title']); typ = f.get('type') or kind(title) or kind(d['names'])
        why = f.get('leave') or ('' if f else 'tender, job, form or notice' if NOT.search(t) or set(d['cats']) & s.get('skip', set()) else 'type unclear' if not typ else 'no clear title' if len(title.split()) < 3 else '')
        if why: LEFT.append((src, d['id'], d['names'], why)); UNCLEAR.extend([d] if why in ('type unclear', 'no clear title') else []); continue
        got = day(title + ' ' + d['names']); date = f.get('date') or (got if got[:4] and (len(got) > 7 or got[:4] != d['posted'][:4]) and typ not in ('Policy or strategy',) else d['posted'])
        if date < FROM_YEAR: LEFT.append((src, d['id'], title, 'before ' + FROM_YEAR)); continue
        yield dict(d, title=title, date=date, type=typ, authors=[s['name']], publisher=s['name'], place='', keywords=[], lang='', subjects=[x.strip() for x in f.get('subjects', '').split('|') if x.strip()], checked=bool(f))


def oai(src):
    """UNISA: complete records with the address of the public PDF, in DSpace's own format"""
    s = SOURCES[src]; seen = set(); F = fixes(src); ns = '{http://www.lyncode.com/xoai}'
    import xml.etree.ElementTree as ET
    for f in sorted(os.listdir(f'{WORK}{src}/raw')):
        for r in ET.parse(f'{WORK}{src}/raw/{f}').getroot().iter('{http://www.openarchives.org/OAI/2.0/}record'):
            i = next(r.iter('{http://www.openarchives.org/OAI/2.0/}identifier')).text.split(':')[-1]; md = next(r.iter(ns + 'metadata'), None)
            if i in seen or md is None: continue
            seen.add(i); G = collections.defaultdict(list); pdf = None; langs = {}
            for e in md.findall(ns + 'element'):
                if e.get('name') == 'dc':
                    def walk(e, path):
                        for x in e.findall(ns + 'field'):
                            if x.get('name') == 'value' and x.text: k = '.'.join(path[:-1]); G[k].append(x.text.strip()); langs[x.text.strip()] = path[-1]
                        for c in e.findall(ns + 'element'): walk(c, path + [c.get('name')])
                    walk(e, [])
                if e.get('name') == 'bundles':
                    for b in e.findall(ns + 'element'):
                        if not any(x.get('name') == 'name' and x.text == 'ORIGINAL' for x in b.findall(ns + 'field')): continue
                        for x in b.iter(ns + 'element'):
                            if x.get('name') != 'bitstream': continue
                            v = {y.get('name'): y.text or '' for y in x.findall(ns + 'field')}
                            free = any({y.get('name'): y.text for y in q.findall(ns + 'field')}.get('group') == 'Anonymous' for q in x.iter(ns + 'element') if q.get('name') == 'resourcePolicy')
                            if v.get('format') == 'application/pdf' and free and (pdf is None or int(v.get('size') or 0) > pdf[1]): pdf = (re.sub(r'/bitstreams/([0-9a-f-]{36})/download', r'/server/api/core/bitstreams/\1/content', v['url']), int(v.get('size') or 0))   # the file itself, not its web page
            title = (G['title'] or [''])[0]; f_ = F.get(i, {})
            t = plain(' '.join(G['type'])); typ = f_.get('type') or next((k for p, k in (('thes|dissert', 'Thesis'), ('article', 'Article'), ('chapter', 'Book chapter'), ('book', 'Book'), ('working paper', 'Working paper'), ('report', 'Report'), ('presentation', 'Presentation'), ('conference|paper', 'Conference document')) if re.search(p, t)), None)
            why = f_.get('leave') or ('no title' if not title else 'type unclear: ' + t if not typ else 'no public PDF' if not pdf else '')
            # a date with a time is the day of the upload, not of the document
            date = next((x[:10] for x in G['date.issued'] + G['date.submitted'] if re.match(r'(19|20)\d\d', x) and 'T' not in x), '')
            lang = (G['language.iso'] or ['en'])[0][:2].lower()
            if not why and lang not in ('en', 'fr', 'pt', 'ar', 'es', 'sw'): why = 'language not used by the AU: ' + lang
            if not why and not date: why = 'no year'
            if not why and date < FROM_YEAR: why = 'before ' + FROM_YEAR
            if why: LEFT.append((src, i, title, why)); continue
            ab = [x for x in G['description.abstract'] if len(x) > 200]; ab = next((x for x in ab if langs[x].startswith('en') and re.search(r'\bthe\b.*\bof\b', x[:400])), next((x for x in ab if re.search(r'\bthe\b.*\bof\b', x[:400])), ''))
            keys = [k for v in G['subject'] + G['subject.other'] for k in re.split(r'\s*;\s*', v) if not re.match(r'[\d.]+\w*$|UCTD|SDG|ETD', k)]
            yield dict(id=i, title=f_.get('title') or decaps(title) if title.isupper() else f_.get('title') or title, names=title, url=pdf[0], posted='', page='https://hdl.handle.net/' + i, date=date, type=typ, authors=G['contributor.author'], publisher=(G['publisher'] or [s['name']])[0] if typ != 'Thesis' else s['name'],
                       place=s['place'] if typ == 'Thesis' else '', keywords=keys, abstract=re.sub(r'\s+', ' ', ab), lang=lang, subjects=[], doi=(G['identifier.doi'] or [''])[0], journal=(G['relation.ispartof'] or G['relation.ispartofseries'] or [''])[0] if typ == 'Article' else '', checked=bool(f_))


# only for documents that the fixed word lists give no subject: read from the title, else from the abstract
MORE = [('Peace and security', r'\bwars?\b|conflict|violence|securit|restraint|dialogue|de-?escalat|hostilit|attack|attaque|coup\b'), ('Elections', r'election|electoral|vot(e|ing)|referendum'), ('Governance', r'politic|leadership|government|governance|\bstate\b|public (service|administration|sector)|municipal'),
        ('Economic development', r'econom|growth|livelihood|poverty|development'), ('Human rights', r'\brights?\b|refugee|justice'), ('Regional economic communities', r'ecowas|cedeao|\bigad\b|heads of state')]


def clean(src):
    rows = list((clean_wp if 'site' in SOURCES[src] else oai)(src)); s = SOURCES[src]; P[src].clear(); info = {}
    for r in rows:
        bs.add(src, r['id'], r['title'], r['authors'], r['date'], r['type'], r['type'], r['lang'], r['publisher'], r['keywords'], r['abstract'], r['url'], num='', doi=r.get('doi', ''), place=r['place'], journal=r.get('journal', ''), study='oai' in s, africa='site' in s)
        info[r['id']] = r
    out = []
    for r in P[src]:
        i = info[r['source_id']]; r['title'] = i['title'] if 'site' in s else r['title']
        sub = i['subjects'] or r['subjects'] or [k for k, p in MORE if re.search(p, plain(r['title']))] or [k for k, p in MORE if re.search(p, plain(r['abstract']))]
        if 'site' in s and 'Regional economic communities' not in sub and len(sub) < 2: sub = sub + ['Regional economic communities']
        if not sub: LEFT.append((src, r['source_id'], r['title'], 'no AKSP subject')); continue
        out.append(dict(r, subjects=sub[:6], page=i['page'], post=i.get('post', ''), names=i['names'], checked=i['checked']))
    d = WORK + src + '/'; json.dump(UNCLEAR, open(d + 'unclear.json', 'w', encoding='utf8'), ensure_ascii=False); UNCLEAR.clear(); json.dump(out, open(d + 'candidates.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    table(d + 'candidates.csv', ['source_id', 'title', 'type', 'date', 'subjects', 'countries', 'checked', 'names', 'link'], out); left = [x for x in LEFT if x[0] == src]
    with open(d + 'left-out.csv', 'w', encoding='utf-8-sig', newline='') as f: w = csv.writer(f); w.writerow(['source', 'id', 'title', 'why']); w.writerows(left)
    print(src, 'candidates', len(out), 'left out', dict(collections.Counter(re.sub(':.*', '', x[3]) for x in left)))


def table(path, cols, rows):
    with open(path, 'w', encoding='utf-8-sig', newline='') as f: w = csv.writer(f); w.writerow(cols); w.writerows([[' | '.join(r[c]) if isinstance(r[c], list) else r[c] for c in cols] for r in rows])


# ---- the PDFs and their covers -------------------------------------------------------------------
WORDS = {'en': 'the of and to in for with on that by', 'fr': 'le la les des du et en pour dans une', 'pt': 'o os da do das dos e em para uma', 'es': 'el los las del y en para una que con', 'ar': 'في من على إلى أن التي هذا مع عن'}


def language(text):
    w = collections.Counter(re.findall(r'[^\W\d_]+', text.lower())); n = {l: sum(w[x] for x in ws.split()) for l, ws in WORDS.items()}
    best = max(n, key=n.get); return best if n[best] >= 8 else ''


def look(data, whole):
    """Page 1 as a small JPEG, the first lines of the text and the language"""
    import make_covers as mc, pymupdf
    jpg = mc.render(data, not whole); text, pages = '', 0
    if whole:
        try:
            d = pymupdf.open(stream=data, filetype='pdf'); pages = len(d); text = ' '.join(d[i].get_text() for i in range(min(3, pages)))
        except Exception: pass
    return jpg, re.sub(r'\s+', ' ', text).strip(), pages


def files(src):
    d = WORK + src + '/'; os.makedirs(d + 'covers', exist_ok=True); have = {}; part = 'oai' in SOURCES[src]
    if os.path.exists(d + 'files.jsonl'): have = {r['url']: r for r in map(json.loads, open(d + 'files.jsonl', encoding='utf8'))}
    todo = [r['link'] for r in json.load(open(d + 'candidates.json', encoding='utf8'))] + [r['url'] for r in json.load(open(d + 'unclear.json', encoding='utf8'))]
    todo = [u for u in dict.fromkeys(todo) if u not in have]; print(src, 'to open', len(todo), flush=True)
    with open(d + 'files.jsonl', 'a', encoding='utf8') as out:
        for n, url in enumerate(todo, 1):
            r = dict(url=url, ok=False, why='')
            try:
                data = open_pdf(url, part)
                if data[0].lstrip()[:5] != b'%PDF-': r['why'] = 'not a PDF'
                else:
                    jpg, text, pages = look(*data)
                    if not jpg: r['why'] = 'page 1 cannot be drawn'
                    else:
                        name = hashlib.md5(url.encode()).hexdigest(); open(f'{d}covers/{name}.jpg', 'wb').write(jpg)
                        r.update(ok=True, cover=name, pages=pages, bytes=len(data[0]), md5=hashlib.md5(data[0]).hexdigest(), lang=language(text), text=text[:1500])
            except Exception as e: r['why'] = f"{type(e).__name__} {getattr(e, 'code', '') or e}"[:120]
            out.write(json.dumps(r, ensure_ascii=False) + '\n'); out.flush()
            if n % 50 == 0: print(src, n, 'of', len(todo), flush=True)
    print(src, 'files done', flush=True)


def open_pdf(url, part):
    """The file in memory, never on disk. part: stop after 1.5 MB when page 1 can be drawn from it. Returns the data and if it is whole"""
    import make_covers as mc
    url = up.quote(url, safe="%/:=&?~#+!$,;'@()*[]")
    for i in (1, 2, 3):
        turn(url)
        try:
            with OPEN.open(U.Request(url, headers={'User-Agent': bs.AGENT}), timeout=120) as r:
                if not part: return r.read(80_000_000), True
                b = r.read(mc.PART)
                if len(b) < mc.PART: return b, True
                return (b, False) if mc.render(b, True) else (b + r.read(80_000_000), True)
        except PermissionError: raise
        except Exception as e:
            if i == 3 or getattr(e, 'code', 0) in (401, 403, 404, 410): raise
            time.sleep(10)


if __name__ == '__main__':
    todo = {'fetch': fetch, 'clean': clean, 'files': files}
    step, args = (sys.argv[1:2] or [''])[0], sys.argv[2:]
    if step == 'known': os.makedirs(WORK, exist_ok=True); known()
    elif step in todo and args and all(a in SOURCES for a in args): [todo[step](a) for a in args]
    else: sys.exit(__doc__)

"""World Bank records from the old AKB database dump, cleaned for AKSP (no website is contacted, nothing is imported).
Input: work/dump-inventory/1842.jsonl (export_legacy.py AKB/1842) and work/dump-worldbank/aksp-items.jsonl (fresh AKSP export).
Same rules as dump_unesco.py and dump_fao_imf.py: about Africa, AU working languages, 1990 onwards, an AKSP subject, AU subjects only
when the title is about the AU, duplicates removed inside the set and against AKSP and the old AU records.
Three things are special to this set: the tag "Middle East and North Africa" does not make a record African, the long machine-made
keyword lists count for a subject only when several of their words agree, and the language is read from the title, because nearly
every record says English. Writes migration/saf/dump-worldbank and reports/dump-worldbank. Run with run_dump_worldbank.sh in Docker."""
import collections, difflib, json, re
import build_sample as bs
import build_more as bm
import dump_unesco as du
import dump_fao_imf as df
from build_sample import P, LEFT, plain, txt, nu
from mapping import PAT, EXACT, NOISE, places

B, SRC = bs.B, 'World Bank'
bs.COLLS[SRC] = 45
AFRICA_TAG = {'africa', 'sub-saharan africa', 'west africa', 'western africa', 'east africa', 'eastern africa', 'southern africa', 'central africa', 'sahel', 'francophone africa',
              'africa eastern and southern (afe)', 'africa western and central (afw)'}
SPLIT = {'africa eastern and southern (afe)': ['Eastern Africa', 'Southern Africa'], 'africa western and central (afw)': ['Western Africa', 'Central Africa']}
MENA = {'middle east and north africa', 'middle east & north africa', 'middle east', 'north africa', 'northern africa', 'europe, middle east and north africa'}
REGION = {'latin america & caribbean', 'latin america / caribbean', 'south asia', 'east asia and pacific', 'europe and central asia', 'europe', 'latin america', 'asia', 'east asia', 'eastern europe',
          'european union', 'north america', 'southeast asia', 'america', 'the world region', 'central asia', 'south america', 'caribbean', 'central america', 'oceania', 'world',
          'commonwealth of independent states', 'southeastern europe'}
TYPES = [('journal article', 'Article'), ('working paper', 'Working paper'), ('document de travail', 'Working paper'), ('esmap paper', 'Working paper'), ('technical paper', 'Working paper'),
         ('brief', 'Briefing note'), ('policy note', 'Briefing note'), ('speech', 'Speech or statement'), ('annual report', 'Annual report'), ('newsletter', 'Newsletter or bulletin'), ('book', 'Book'), ('publication', 'Book')]
WORDS = {'fr': "des les du et pour une dans sur aux vers avec par la le en au un sont est leur l d".split(), 'es': "los las del y para una con por el la en de un sobre desde".split(),
         'pt': "dos das do da e para uma com por o a em no na os as um sobre".split(), 'en': "the of and for in to on with from a an by at how is are what".split()}


def language(title, tags):
    """Nearly every record says English, so a title that is clearly French, Spanish, Portuguese or Arabic wins."""
    if re.search('[\u0600-\u06ff]', title): return 'ar'
    w = re.findall(r'[a-z]+', plain(title)); n = {k: sum(x in v for x in w) for k, v in WORDS.items()}
    best = max(('fr', 'es', 'pt'), key=lambda k: n[k])
    if n[best] >= 2 and n[best] >= 2 * n['en'] + 1 and (best == 'fr' or n[best] > n['fr']): return best
    one = {'English': 'en', 'en_US': 'en', 'en': 'en', 'EN': 'en', 'French': 'fr', 'fr': 'fr'}
    return next((one[t] for t in tags if t in one), 'en')


def african(cov, title):
    """'' = about Africa; otherwise the reason to leave it out."""
    low = [c.strip().lower() for c in cov]
    tc = places(title, [], [], False)[0]
    if tc or re.search(r"\bafri(ca|que|can|cain)|\bmaghreb|\bsahel", re.sub(r'middle east (and|&) north africa(n)?', ' ', plain(title))): return ''
    named = [c for c in low if c not in AFRICA_TAG | MENA | REGION]
    af = [c for c in named if places('', [c], [], True)[0]]
    others = sum(c in REGION for c in low)
    if af: return '' if others <= 1 and len(named) <= 2 * len(af) else 'worldwide, African countries are only some of many'
    if named: return 'not about Africa: ' + ', '.join(named[:4])
    if any(c in AFRICA_TAG for c in low): return '' if others <= 1 else 'worldwide, not mainly about Africa'
    if any(c in MENA for c in low): return 'Middle East and North Africa in general, no African country named'
    return 'not about Africa: ' + (', '.join(cov[:4]) or 'no place given')


# Bank wording that would trigger a wrong subject ("investment climate" is not climate change), and Bank report types the shared rules do not know
WB_NOISE = re.compile(r"world bank( group)?|bank-fund|joint bank|bank group|investment climate|business climate|(business|enabling|policy|learning|regulatory|macroeconomic|investment|macro) environment|public[- ]private partnerships?|"
                      r"infrastructur\w+|(longitudinal|panel|survey|household|firm-level|employer-employee|administrative|micro|census|experimental) data|data from|democratic republic|dividend or disaster")
ONLY = {'Regional integration': re.compile(r'regional (economic )?integration|economic integration|regional trade|customs union|free trade area|economic communit|trade integration'),
        'Statistics and data': re.compile(r'statisti|open data|data (collection|quality|revolution|governance|system|ecosystem|gap)|household survey|census')}
EXTRA = [('Private sector and entrepreneurship', re.compile(r'doing business|economy profile|investment climate|business climate|enterprise survey|business (regulation|environment|registration)|firms?\b')),
         ('Public finance', re.compile(r'public expenditure|expenditure review|public financ|financial (accountability|management)|fiscal|\bpefa\b|procurement|subsid(y|ies)|debt management')),
         ('Economic development', re.compile(r'economic memorandum|economic (update|monitor|growth|prospects|outlook|diversification|transformation|report)|development indicators|growth (diagnostic|prospects|strategy)|africa.s pulse|systematic country diagnostic|globali[sz]ation|structural (transformation|change)|jobs diagnostic|development policy review')),
         ('Poverty and inequality', re.compile(r'poverty|inequalit|living standards|welfare|cash transfer')), ('Social protection', re.compile(r'safety nets?|cash transfer|social insurance|pension')),
         ('Private sector and entrepreneurship', re.compile(r'public[- ]private partnership')), ('Monetary policy and banking', re.compile(r'financial (sector|inclusion|system|development|access|services|literacy|markets?)|mobile money|credit\b')),
         ('Energy', re.compile(r'petroleum|cook ?stoves?|solar|hydropower|\bpower (sector|supply|trade|pool)|electrif'))]


def topics(title, keys):
    """AKSP subjects: from the title, and from the keywords when they agree (long machine-made lists need several matching words)."""
    out = collections.Counter(); raw = [plain(k) for k in dict.fromkeys(keys)]; need = 1 if len(raw) <= 15 else max(4, len(raw) // 15)
    t0 = plain(title); t = WB_NOISE.sub(' ', NOISE.sub(' ', t0)); ks = [WB_NOISE.sub(' ', NOISE.sub(' ', k)) for k in raw]
    for s, p in [(s, ONLY.get(s, p)) for s, p in PAT] + EXTRA:
        extra = (s, p) in EXTRA or s in ONLY
        n = sum(bool(p.search(k)) for k in (raw if extra else ks))
        if p.search(t0 if extra else t): out[s] += 100 + n
        elif n >= need: out[s] += n
    for k in raw:
        if len(raw) <= 15 and k in EXACT: out[EXACT[k]] += 3
    if not out and need > 1:                                             # nothing strong: the one topic the keywords mention most
        c = collections.Counter({s: sum(bool(p.search(k)) for k in ks) for s, p in PAT if s not in ONLY}).most_common(1)
        if c[0][1] >= 3: return [c[0][0]]
    return [s for s, _ in out.most_common(5)]


def number(g):
    for v in g('dc.relation', 'dc.relation.ispartofseries'):
        v = re.sub(r'\s+', ' ', v)
        if re.search(r';\s*(no\.?|wps|number|n°)?\s*(wps)?\s*\d+', v, re.I) and not re.match(r'Doing Business', v): return re.sub(r'\s*;\s*', ', ', v).strip(' ,')
    return ''


def publisher(vals):
    v = re.sub(r'\s+', ' ', vals[0]) if vals else ''
    v = re.sub(r'^(Published by )?Oxford University Press on behalf of.*', 'Oxford University Press', v)
    m = re.fullmatch(r'World Bank(?: Group)?, ([A-Z][\w .\'-]+)(?:, [A-Z]\w+)?', v)
    place = 'Washington, DC'
    if m and not m[1].startswith('Washington'): place = m[1]
    if not v or re.fullmatch(r'(World Bank(?: Group)?,? ?)?(Washington,? ?D\.?C\.?)?( ?: *(The )?World Bank( Group)?)?', v) or m: return 'World Bank', place
    if re.fullmatch(r'[A-Z][a-z]+', v) and places('', [v], [], True)[0] or v in ('Nairobi',): return 'World Bank', v
    v = re.sub(r'^Washington,? ?D\.?C\.? ?: *', '', v); v = re.sub(r',? Washington,? ?D\.?C\.?$', '', v)
    if v.lower() in ('washington, dc', 'kampala', 'addis ababa', 'johannesburg', 'accra', 'lusaka', 'dakar', 'cairo'): return 'World Bank', v if v[:4] != 'Wash' else place
    if re.fullmatch(r'(Washington, DC|Lilongwe), World Bank', v): return 'World Bank', v.replace(', World Bank', '')
    v = re.sub(r'^(Geneva|Cham, Switzerland|Eschborn, Germany|Irvine, CA): *', '', v); v = re.sub(r'^Published by ', '', v)
    v = re.sub(r', Washington, DC,? and ', ' and ', re.sub('Francaise de [dD][eé]veloppement', 'Française de Développement', v))
    return re.sub(r'\s*;\s*and\s+', '; ', v), place if 'World Bank' in v or 'International Finance' in v else ''


def alike(a, b):
    a, b = (set(re.findall(r'[^\W_]{4,}', plain(t))) for t in (a, b))
    return len(a & b) >= .4 * min(len(a), len(b))


FIX_TITLE = {'AKB/87501': ('COVID-10', 'COVID-19')}
FIX_PLACE = {'AKB/10977': ('Liberia', 'Libya')}                                   # a book on the Middle East and North Africa


def load():
    seen_link, seen_title = {}, {}
    for line in open(B + 'work/dump-inventory/1842.jsonl', encoding='utf8'):
        r = json.loads(line); h = r['handle']; g = lambda *ks, md=r['md']: [v.strip() for a, v in md if a in ks and v and v.strip()]
        titles = list(dict.fromkeys(txt(t) for t in g('dc.title')))
        if not titles: LEFT.append((SRC, h, '', 'no title')); continue
        title = re.sub(r'\s+:\s+', ': ', titles[0].strip('\ufeff '))
        title = re.sub(r'Congo,? Dem(\.|ocratic) Rep(\.|ublic)( of)?', 'Democratic Republic of Congo', title); title = re.sub(r'Congo,? Rep(\.|ublic)( of)?(?!\w)', 'Republic of Congo', title)
        ed = next((re.search(r'Doing Business (\d{4})', v)[1] for v in g('dc.relation') if re.search(r'Doing Business \d{4}', v)), '')
        if ed and re.match(r'(Economy|Region) Profile of', title): title += f' (Doing Business {ed})'        # the yearly editions share one title
        if '\ufffd' in title: LEFT.append((SRC, h, title, 'broken characters in the old record')); continue
        cov = list(dict.fromkeys(re.sub(r'\s+', ' ', c) for c in g('dc.coverage', 'dc.coverage.spatial')))
        cov = [re.sub(r'^Congo, Dem.*', 'Democratic Republic of Congo', re.sub(r'^Congo, Rep.*', 'Republic of Congo', c)) for c in cov]      # else both read as Congo
        if h in FIX_TITLE: title = title.replace(*FIX_TITLE[h])
        if h in FIX_PLACE: cov = [c.replace(*FIX_PLACE[h]) for c in cov]
        why = african(cov, title)
        if why: LEFT.append((SRC, h, title, why)); continue
        if 'Doing Business' in title or ed or 'Opinion Survey' in title or re.match('(Economy|Regional?) Profile of', title): LEFT.append((SRC, h, title, 'yearly Doing Business profile or opinion survey (left out by decision)')); continue
        lang = language(title, g('dc.language', 'dc.language.iso'))
        ids = [re.sub(r'\s', '', v) for v in g('dc.identifier', 'dc.source.uri', 'dc.identifier.doi') if v.startswith('http')]
        hd = next((re.search(r'10986/\d+', v)[0] for v in ids if re.search(r'10986/\d+', v)), '')
        docs = [re.sub('^http:', 'https:', v) for v in ids if re.search(r'documents\.worldbank\.org/.*\d{6}', v)]       # some links are cut off before the document number
        link = 'https://hdl.handle.net/' + hd if hd else docs[0] if docs else ''
        ds = [d for d in g('dc.date.issued', 'dc.date') if 'T' not in d and re.fullmatch(r'(19|20)\d\d(-\d\d){0,2}', d)]
        date = max(ds, key=len) if ds and len({d[:4] for d in ds}) == 1 else min(ds, default='')
        key = (plain(title), date[:4], plain(number(g)))
        if link in seen_link and not alike(title, seen_link[link]): print('same link, other title:', h, title[:80], '<>', seen_link[link][:80])
        if (link and link in seen_link and alike(title, seen_link[link])) or key in seen_title: LEFT.append((SRC, h, title, 'copy inside the old World Bank set')); continue
        seen_link.setdefault(link, title); seen_title[key] = h
        if not date: LEFT.append((SRC, h, title, 'no year')); continue
        if date < du.FROM_YEAR: LEFT.append((SRC, h, title, 'before ' + du.FROM_YEAR + ' (kept in the old dump for later)')); continue
        if not link: LEFT.append((SRC, h, title, 'no link to the document')); continue
        ty = [t for t in g('dc.type') if t not in ('application/pdf', 'text/plain')]; tl = ' | '.join(ty).lower()
        typ = next((v for k, v in TYPES if re.search(r'(?<!\w)' + k + r's?(?!\w)', re.sub('publications & research', ' ', tl))), 'Report')
        au = list(dict.fromkeys(re.sub(r'\s+', ' ', a) for a in g('dc.creator', 'dc.contributor.author', 'dc.contributor.creator')))
        if any(a not in ('World Bank', 'World Bank Group') for a in au): au = [a for a in au if a not in ('World Bank', 'World Bank Group')]
        elif au: au = ['World Bank']
        ab = txt(max(g('dc.description', 'dc.description.abstract'), key=len, default=''))
        if '\ufffd' in ab or re.search('Ã.|â€', ab): ab = ''                 # damaged abstract: better none
        named = places(title, [c for c in cov if c.lower() not in AFRICA_TAG | MENA | REGION], [], False)[0]
        if not named and not re.search(r'afri|maghreb|sahel', plain(title)) and not re.search(r'afri', plain(ab)) and not places('', [ab], [], True)[0]:
            LEFT.append((SRC, h, title, 'Africa only as a tag, not in the title or abstract')); continue
        sub = list(dict.fromkeys(txt(s) for s in g('dc.subject', 'dc.subject.other')))
        clean_cov = [y for c in cov if c.lower() not in MENA | REGION for y in SPLIT.get(c.lower(), [c])]
        if not clean_cov and re.search('north africa', plain(title)): clean_cov = ['North Africa']
        pub, place = publisher(g('dc.publisher')); n = len(P[SRC])
        bs.add(SRC, h, title, au, date, typ, ty[0] if ty else '', lang, pub, clean_cov[:20], ab if len(ab) > 200 else '', link, num=number(g), isbn=[], place=place, africa=True)
        if len(P[SRC]) == n: continue
        p = P[SRC][-1]; body = plain(title + ' ' + ab)
        p['subjects'] = topics(title, sub)
        kw = sub if len(sub) <= 15 else [s for s in sub if re.search(r'(?<!\w)' + re.escape(plain(s)) + r'(?!\w)', body)]      # of a machine-made list, only words the record itself uses
        p['keywords'] = list(dict.fromkeys(clean_cov + kw))[:15]
        p['_urls'] = {nu(x) for x in docs + ([link] if link else [])} | ({'openknowledge.worldbank.org/handle/' + hd} if hd else set())


_card = bs.card
def card(r):
    c = _card(r); c['_u'] = c['_u'] | r.get('_urls', set()); return c
bs.card = card
CORP = lambda c: not [a for a in c.get('authors', []) if a not in ('World Bank', 'World Bank Group', 'International Finance Corporation')]
PART = re.compile(r'\b(volume|vol|annex|appendix|background|part|synthesis|summary|full|main report|case study|phase|round|issue|update)\b')
MON = re.compile('|'.join(bs.MONTH) + r'|spring|summer|fall|autumn|winter')
_same = du.same_doc
def same_doc(a, b):
    """Stricter than for UNESCO: Bank reports come in yearly editions and in series whose titles differ by one word."""
    if not _same(a, b): return False
    ya, yb = a['date'][:4], (b.get('date') or '')[:4]
    if a['_t'] == b['_t']: return not (ya and yb and ya != yb and CORP(a))              # same title, other year, no personal author: another edition
    ta, tb = plain(a['title']), plain(b['title'])
    if sorted(MON.findall(ta)) != sorted(MON.findall(tb)) or sorted(PART.findall(ta)) != sorted(PART.findall(tb)): return False
    if places(ta, [], [], True)[0] != places(tb, [], [], True)[0]: return False         # "... in Nairobi, Kenya" and "... in Kumasi, Ghana"
    if difflib.SequenceMatcher(None, a['_t'], b['_t']).ratio() > .97 and not (a['_w'] - b['_w'] and b['_w'] - a['_w'] and min(map(len, a['_w'] ^ b['_w'])) > 3 and len(a['_w'] ^ b['_w']) == 2 and a['_h'] != b['_h']): return True
    return a['_w'] <= b['_w'] or b['_w'] <= a['_w'] or bool(a['_u'] & b['_u'])          # one title is the other plus a subtitle
du.same_doc = same_doc


if __name__ == '__main__':
    load(); print('candidates', len(P[SRC]), 'left out so far', len(LEFT), flush=True)
    ref = [bs.oldcard(x['md'], x['handle'], 'AKSP record') for x in map(json.loads, open(B + 'work/dump-worldbank/aksp-items.jsonl', encoding='utf8'))]
    ref += [bs.oldcard(x['md'], x['handle'], 'old AU record') for x in map(json.loads, open(B + 'migration/au.jsonl', encoding='utf8'))]
    df.clean(SRC, ref, 'worldbank')

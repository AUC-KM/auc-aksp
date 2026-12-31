"""NAI, ISS, AfDB and the 13 small partner sets of the old AKB database, cleaned for AKSP (nothing is imported, no website is contacted).
Input, all in work/dump-rest: the old records (export_legacy.py), aksp-items.jsonl (every current AKSP record), nai-xml-all/ (NAI's own
complete catalogue: authors, dates and PDF addresses that the old copies lack) and iss-pages.jsonl (the ISS web pages).
Same rules as the other dump_*.py scripts. Writes reports/dump-nai, -iss, -afdb and reports/dump-small/<set>, and the kept
records in full to work/dump-rest/kept.jsonl for the PDF step (dump_rest_pdf.py). Run with run_dump_rest.sh in Docker."""
import collections, glob, html, json, re, sys
import xml.etree.ElementTree as ET
import build_sample as bs
import build_more as bm
import dump_unesco as du
import dump_fao_imf as df
import dump_worldbank as wb                                     # its stricter same_doc and card() are used here too
from build_sample import P, LEFT, plain, txt
from mapping import places

B = bs.B; RAW = B + 'work/dump-rest/'
NAME = {'nai': 'NAI', 'iss': 'ISS', 'afdb': 'AfDB', 'saiia': 'SAIIA', 'unisa': 'UNISA', 'comesa': 'COMESA', 'leiden': 'ASC Leiden', 'amu': 'AMU', 'accord': 'ACCORD',
        'ecdpm': 'ECDPM', 'ecowas': 'ECOWAS', 'thesis': 'Theses', 'igad': 'IGAD', 'adea': 'ADEA', 'sadc': 'SADC', 'eac': 'EAC'}
bs.COLLS.update({'NAI': 48, 'ISS': 2762, 'AfDB': 46, 'SAIIA': 49, 'UNISA': 54, 'COMESA': 38, 'ASC Leiden': 52, 'AMU': 37, 'ACCORD': 50, 'ECDPM': 51, 'ECOWAS': 40, 'Theses': 55,
                 'IGAD': 41, 'ADEA': 53, 'SADC': 42, 'EAC': 39})
OK_LANG = {'en', 'fr', 'pt', 'ar', 'es', 'sw', 'mul'}
M = '{http://www.loc.gov/mods/v3}'
MON = {m[:3]: i for i, m in enumerate(bs.MONTH, 1)}


def recs(n):
    for l in open(RAW + n + '.jsonl', encoding='utf8'):
        r = json.loads(l); yield r['handle'], (lambda *k, md=r['md']: [v.strip() for a, v in md if a in k and v and v.strip()]), r['md']


def african(title, keys, abstract):
    t = plain(title + ' ' + ' '.join(keys))
    return bool(places(title, keys, [], False)[0] or re.search(r'\bafri|maghreb|sahel|\bigad\b|\becowas\b|\bsadc\b|\bboko haram|\bswazi|mswati|maiduguri|mozambicans|lake chad|lake victoria|kenyan|cabo delgado|bamako|\bau\b.un\b|\boau\b|^sa must', t) or re.search(r'\bafri', plain(abstract)) or places('', [abstract], [], True)[0])


def old_enough(src, h, title, date):
    if not date: LEFT.append((src, h, title, 'no year')); return False
    if date < du.FROM_YEAR: LEFT.append((src, h, title, 'before ' + du.FROM_YEAR + ' (kept in the old dump for later)')); return False
    return True


# ---- NAI ------------------------------------------------------------------------------------------
def catalogue():
    C = {}
    for f in sorted(glob.glob(RAW + 'nai-xml-all/*.xml')):
        for r in ET.parse(f).getroot().iter('{http://www.openarchives.org/OAI/2.0/}record'):
            i = next(r.iter('{http://www.openarchives.org/OAI/2.0/}identifier')).text.split('nai-')[-1]; m = next(r.iter(M + 'mods'), None)
            if m is not None: C[i] = m
    return C


NAI_TYPE = {'book': 'Book', 'collection': 'Book', 'article': 'Article', 'review': 'Article', 'chapter': 'Book chapter', 'conferencePaper': 'Conference document', 'conferenceProceedings': 'Conference document',
            'report': 'Report', 'monographDoctoralThesis': 'Thesis', 'comprehensiveDoctoralThesis': 'Thesis', 'studentThesis': 'Thesis', 'manuscript': 'Working paper', 'artisticOutput': 'Other', 'other': 'Other', 'dataset': 'Dataset'}


# only for records that the fixed word lists give no subject at all: read from the title, else from the abstract
MORE = [(r'\boil\b|p[ée]trol|mining|mini[eè]re', 'Natural resources and mining'), (r'\bwars?\b|conflict|combatant|militia|violence|rebel|securit|guerre|jihad|insurgen', 'Peace and security'), (r'election|electoral|vote|voting', 'Elections'),
        (r'democra|political transition', 'Democracy'), (r'politic|leadership|state formation|authorit|government|citizenship|governance|\bstate\b', 'Governance'), (r'fiscal|budget|subsid', 'Public finance'), (r'structural adjustment|economic adjustment|macroeconom', 'Macroeconomics'),
        (r'food|cocoa|farm|agricultur', 'Agriculture and food security'), (r'open access|librar', 'Libraries and archives'), (r'engagement in africa|relations between|regional hegemon|foreign|regional organi[sz]ation', 'Foreign policy and international relations'),
        (r'ethnic|identit|music|singer|exhibition|\bart\b|film', 'Culture and arts'), (r'histor|heroic', 'History'), (r'business|econom|growth|middle class|prosperity|development', 'Economic development'), (r'\baid\b', 'Development aid')]


def more(title, abstract):
    for t in (plain(title), plain(abstract)):
        found = [s for p, s in MORE if re.search(p, t)][:3]
        if found: return found
    return []


def nai():
    C = catalogue(); D = collections.defaultdict(list); no_id = []
    for n in ('nai1', 'nai2'):
        for h, g, md in recs(n):
            ids = {x for _, v in md for x in re.findall(r'nai:diva-(\d+)', v)}
            (D[min(ids, key=int)] if ids else no_id).append((h, g, md))
    by_title = {}
    for i, m in C.items(): by_title.setdefault(bs.nt(' '.join(x.text or '' for x in (m.findall(f'{M}titleInfo/{M}title') + m.findall(f'{M}titleInfo/{M}subTitle')))), i)
    for h, g, md in no_id:                                       # hand-made records: matched to NAI's catalogue by title or ISBN
        i = by_title.get(bs.nt((g('dc.title') or [''])[0]))
        if i: D[i].append((h, g, md))
        else: LEFT.append(('NAI', h, (g('dc.title') or [''])[0], 'not found in NAI\'s own catalogue'))
    for i, copies in sorted(D.items(), key=lambda x: int(x[0])):
        h, g, md = max(copies, key=lambda c: len(c[2])); old = txt((g('dc.title') or [''])[0])
        for c in copies:
            if c[0] != h: LEFT.append(('NAI', c[0], old, 'copy inside the two old NAI sets (same NAI number as ' + h + ')'))
        m = C.get(i)
        if m is None: LEFT.append(('NAI', h, old, 'no longer in NAI\'s own catalogue')); continue
        T = lambda p, m=m: [html.unescape(x.text).strip() for x in m.findall(p) if x.text and x.text.strip()]
        t0 = m.find(f'{M}titleInfo'); a, b = (html.unescape((t0.findtext(M + k) or '')).strip() for k in ('title', 'subTitle')); title = txt(a + (': ' + b if b else ''))
        lang = bs.L3.get((T(f'{M}language/{M}languageTerm') or [''])[0], (T(f'{M}language/{M}languageTerm') or [''])[0])
        lang = 'sw' if lang == 'swa' else lang
        if lang and lang not in OK_LANG: LEFT.append(('NAI', h, title, 'language not used by the AU: ' + lang)); continue
        keys = [k for s in m.findall(f'{M}subject') if s.get('authority') is None and s.get('lang', 'eng') == 'eng' for x in s.findall(f'{M}topic') if x.text for k in re.split(r'\s*[;,]\s*', html.unescape(x.text.strip())) if 1 < len(k) < 60]
        ab = next((html.unescape(x.text) for x in sorted(m.findall(f'{M}abstract'), key=lambda x: x.get('lang') != {'en': 'eng', 'fr': 'fre', 'pt': 'por'}.get(lang, 'eng')) if x.text and x.get('lang') in ('eng', 'fre', 'por', None)), '')
        ab = txt(ab)
        if title.startswith('News from the Nordic Africa Institute') or 'strategy 20' in title: LEFT.append(('NAI', h, title, 'newsletter or internal plan of NAI')); continue
        if not african(title, keys, ab): LEFT.append(('NAI', h, title, 'not about Africa')); continue
        date = (T(f'{M}originInfo/{M}dateIssued') or [''])[0][:10]; date = date if re.match(r'(19|20)\d\d', date) else ''
        if not old_enough('NAI', h, title, date): continue
        code = next((x.text for x in m.findall(f'{M}genre') if x.get('type') == 'publicationTypeCode' and x.get('authority') == 'diva'), 'other')
        hosts = m.findall(f'{M}relatedItem'); ser = '; '.join(filter(None, (' '.join(filter(None, (x.findtext(f'{M}titleInfo/{M}title'), x.findtext(f'{M}identifier[@type="issue number"]')))) for x in hosts if x.get('type') == 'series')))
        host = next((x.findtext(f'{M}titleInfo/{M}title') for x in hosts if x.get('type') == 'host'), '') or ''
        typ = NAI_TYPE.get(code, 'Other')
        if host and len(re.findall(r'\w{3,}', title)) <= 2: title = f"{title} (in: {txt(host).strip()}, {date[:4]})"                 # "Introduction", "Namibia": say of which book
        if typ == 'Report' and re.search(r'policy (note|brief)', ser, re.I): typ = 'Briefing note'
        elif typ == 'Report' and re.search(r'working paper|discussion paper', ser, re.I): typ = 'Working paper'
        ppl = [(x, [r.text for r in x.iter(M + 'roleTerm')]) for x in m.findall(f'{M}name') if x.get('type') == 'personal']
        nm = lambda x: ', '.join(filter(None, (next((p.text for p in x.findall(M + 'namePart') if p.get('type') == k), None) for k in ('family', 'given'))))
        au = [nm(x) for x, r in ppl if 'aut' in r] or [nm(x) for x, r in ppl if 'edt' in r]
        pub = re.sub(r'^Nordiska Afrikainstitutet$', 'Nordic Africa Institute', (T(f'{M}originInfo/{M}publisher') or ['' if typ in ('Article', 'Book chapter') else 'Nordic Africa Institute'])[0])
        pdf = [x.text.strip().replace('http:', 'https:') for x in m.findall(f'{M}location/{M}url') if x.text and x.get('note') == 'free' and '/FULLTEXT' in x.text]
        d2 = next((x.text for x in m.iter(M + 'recordIdentifier') if x.text and x.text.startswith('diva2')), '')
        idt = lambda k: [x.text.strip() for x in m.findall(f'{M}identifier') if x.get('type') == k and x.text]
        n = len(P['NAI'])
        bs.add('NAI', h, title, au, date, typ, code, lang, pub, keys, ab, 'https://nai.diva-portal.org/smash/record.jsf?pid=' + d2, num=ser if typ not in ('Article', 'Book chapter') else '', doi=(idt('doi') or [''])[0],
               isbn=idt('isbn') if typ not in ('Article', 'Book chapter') else [], place=(T(f'{M}originInfo/{M}place/{M}placeTerm') or [''])[0], journal=host, africa=True)
        if len(P['NAI']) > n and not P['NAI'][-1]['subjects']: P['NAI'][-1]['subjects'] = more(title, ab)
        if len(P['NAI']) > n: P['NAI'][-1].update(keywords=list(dict.fromkeys(txt(k) for k in keys))[:15], _pdfs=pdf, _known='nai:diva-' + i)


# ---- ISS ------------------------------------------------------------------------------------------
IMON = {m: i for i, m in enumerate(bs.MONTH, 1)} | {m: i for i, m in enumerate('janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(), 1)}
ITYPE = {'policy-briefs': 'Briefing note', 'policy-brief': 'Briefing note', 'monographs': 'Book', 'iss-today': 'Article', 'papers': 'Working paper'}


def iss():
    pages = {p['url']: p for p in map(json.loads, open(RAW + 'iss-pages.jsonl', encoding='utf8'))}; seen = {}
    for h, g, md in recs('iss'):
        old = (g('dc.title') or [''])[0]
        us = [re.sub('^http:', 'https:', v.split('?')[0].split('#')[0].rstrip('/')) for _, v in md if re.match(r'https?://(www\.)?issafrica\.org/\S+/\S+', v)]
        us = [re.sub(r'(issafrica\.org(?:/[^/]+){3})/[^/]+$', r'\1', x) for x in us]                     # ".../report-name/download-report-16-pdf" is the download page of the report itself
        if not us: LEFT.append(('ISS', h, old, 'no link to the document')); continue
        u = next((x for x in us if pages.get(x, {}).get('status') == 200), us[0]); p = pages.get(u, {}); url = (p.get('final') or u).split('?')[0].rstrip('/')
        if url in seen or u in seen: LEFT.append(('ISS', h, old, 'copy inside the old ISS set (same page as ' + seen.get(url, seen.get(u)) + ')')); continue
        seen[url] = seen[u] = h
        if p.get('status') != 200: LEFT.append(('ISS', h, old, f"page no longer opens ({p.get('status')})")); continue
        s = p['html']; meta = lambda k: html.unescape((re.search(rf'<meta (?:name|property)="{k}" content="([^"]*)"', s) or [None, ''])[1]).strip()
        title = re.sub(r'\s*\|\s*ISS Africa\s*$', '', meta('og:title')) or old
        if url.count('/') < 4 or not meta('og:title'): LEFT.append(('ISS', h, old, 'page no longer shows the document')); continue
        d = re.search(r'(?:Published on|Publié le) (\d{1,2}) (\w+) (\d{4})', s); date = f'{d[3]}-{IMON[d[2].lower()]:02}-{int(d[1]):02}' if d and d[2].lower() in IMON else d[3] if d else ''
        if not date:
            for v in g('dc.publisher', 'dc.date.issued'):
                if (x := re.search(r'(\d{1,2})[ -]([A-Z][a-z]{2})[a-z]*[ -]((?:19|20)\d\d)', v)) and x[3] != '1970' and x[2].lower() in MON: date = f'{x[3]}-{MON[x[2].lower()]:02}-{int(x[1]):02}'; break
        if not old_enough('ISS', h, title, date): continue
        box = s[s.find('author-list'):s.find('Share this')] if 'author-list' in s else ''
        au = [html.unescape(a).strip() for a in re.findall(r'href="/author/[^"]+"[^>]*>\s*([^<]+?)\s*</a>', box)]
        top = [html.unescape(t).strip() for t in re.findall(r'href="/topics/[^"]+"[^>]*>\s*([^<]+?)\s*</a>', s)]; ab = txt(meta('description')); ser = url.split('/')[-2]
        if not african(title, [], ab + ' ' + txt(' '.join(g('dc.description.abstract')))) and ser not in ('africa-report', 'peace-and-security-council-report') and not re.search('(west|east|central|southern|north)-africa', ser): LEFT.append(('ISS', h, title, 'not about Africa')); continue
        pdf = list(dict.fromkeys(re.findall(r'href="(https://[^"]*s3[^"]*amazonaws\.com/[^"]+\.pdf)"', s)))
        lang = 'fr' if re.search(r'<html[^>]*lang="fr|Publié le', s) else 'en'; no = re.search(r'(?:No\.? ?|Report )(\d+)$', title); n = len(P['ISS'])
        bs.add('ISS', h, title, au, date, ITYPE.get(ser, 'Report'), ser.replace('-', ' '), lang, 'Institute for Security Studies', top, ab, url, num='', place='Pretoria', africa=True)
        if len(P['ISS']) > n:
            q = P['ISS'][-1]; q['_pdfs'] = pdf; tt = ' '.join(top)
            for w, sub in (('Crime, criminal justice', 'Crime and crime prevention'), ('Peace and Security Council', 'Peace and security')):
                if w in tt and sub not in q['subjects']: q['subjects'].append(sub)
            if ser == 'peace-and-security-council-report' and not q['subjects']: q['subjects'] = ['Peace and security']
            for w, c, g_ in (('kenyan', 'Kenya', 'Eastern Africa'), ('cabo delgado|mozambicans', 'Mozambique', 'Southern Africa'), ('^sa must', 'South Africa', 'Southern Africa'), ('swazi|mswati', 'Eswatini', 'Southern Africa'), ('maiduguri', 'Nigeria', 'Western Africa')):
                if re.search(w, plain(title)) and not q['countries']: q['countries'], q['regions'] = [c], [g_]
            if re.search(r'\bpolic(e|ing)\b', title, re.I) and 'Policing' not in q['subjects']: q['subjects'].insert(0, 'Policing')


# ---- AfDB and the small sets ----------------------------------------------------------------------
FIX = {'Mosquiroes': 'Mosquitoes', 'fot Youth': 'for Youth', 'Lookking': 'Looking', 'COVD-19': 'COVID-19', 'VOVID-19': 'COVID-19', 'Gong Forward': 'Going Forward', 'AfricaTaking': 'Africa: Taking', 'dictrict offices?': 'district office'}
# checked by hand, one by one: wrong links, years, titles, places and subjects of the old records
OUT = {'AKB/89575': 'internal staff pension report', 'AKB/86125': "programme of the Bank's governors' meeting", 'AKB/3796': 'short news item', 'AKB/25338': 'short news item',
       'AKB/74197': 'about the Netherlands and the EU, not about Africa'}
LINK = {'AKB/2591': '', 'AKB/89582': '', 'AKB/89583': '', 'AKB/1007': ''}                  # these pointed to a general page or to another year's edition
SET = {'AKB/86123': dict(date='2022'), 'AKB/89583': dict(date='2023'), 'AKB/3799': dict(title='COMESA Annual Report 2016-2017'), 'AKB/3800': dict(title='COMESA Annual Report 2015'),
       'AKB/3789': dict(title='Justice Beyond the International Criminal Court: Towards a Regional Framework in Africa', authors=['Clifford, Cayley']),
       'AKB/3790': dict(authors=['Van Staden, Cobus', 'Sidiropoulos, Elizabeth']), 'AKB/89108': dict(authors=['Jordaan, Eduard']), 'AKB/89107': dict(authors=['Chevallier, Romy']),
       'AKB/45722': dict(title='Money and Mosquitoes: The Economics of Malaria in an Age of Declining Aid'), 'AKB/45721': dict(regions=['Continental']), 'AKB/73146': dict(regions=['Continental']),
       'AKB/89015': dict(title='African Economic Conference 2021 Report: Financing Africa’s Post-COVID-19 Development'), 'AKB/116808': dict(title='African Economic Outlook 2024: Driving Africa’s Transformation: The Reform of the Global Financial Architecture'),
       'AKB/89014': dict(subjects=['Agriculture and food security']), 'AKB/89586': dict(countries=['Ethiopia'], regions=['Eastern Africa']), 'AKB/89188': dict(subjects=['Peace and security', 'African Union']),
       'AKB/2608': dict(subjects=['Education', 'Culture and arts']), 'AKB/2609': dict(countries=['South Africa'], regions=['Southern Africa'], subjects=['Climate change', 'Health', 'Environment']),
       'AKB/2621': dict(title='2016 Annual Report: ECOWAS Common External Tariff (CET): Achievements, Challenges and Prospects', subjects=['Trade', 'Regional economic communities', 'Regional integration']),
       'AKB/3788': dict(type='Declaration'), 'AKB/2589': dict(subjects=['Women', 'Conflict resolution and mediation', 'Peace and security']),
       'AKB/3803': dict(title='SADC Regional Indicative Strategic Development Plan (RISDP)', type='Policy or strategy', subjects=['Regional integration', 'Regional economic communities', 'Economic development'], regions=['Southern Africa'])}
for h in ('AKB/3799', 'AKB/3800', 'AKB/3801', 'AKB/72444'): SET.setdefault(h, {})['regions'] = ['Eastern Africa', 'Southern Africa']
STYPE = [('annual report', 'Annual report'), ('thes[ie]s|dissertation', 'Thesis'), ('journal article|article', 'Article'), ('policy brief', 'Briefing note'), ('book', 'Book')]
PUB = {'AfDB': 'African Development Bank', 'SAIIA': 'South African Institute of International Affairs', 'UNISA': 'University of South Africa'}


def small(n):
    src = NAME[n]; seen = {}
    for h, g, md in recs(n):
        ts = g('dc.title'); title = txt(re.sub(r'\s+:\s*', ': ', ts[0])) if ts else ''
        for a, b in FIX.items(): title = re.sub(a, b, title)
        title = re.sub(r'\s*=\s*', ' = ', title)
        if len(plain(title)) < 4: LEFT.append((src, h, title, 'no usable title')); continue
        if title.isupper(): title = title.capitalize() if n != 'afdb' else title.title()
        if h in OUT: LEFT.append((src, h, title, OUT[h])); continue
        key = plain(re.sub(r'\W', '', title))
        ds = [re.sub(r'[\[\]]', '', d) for d in g('dc.date.issued', 'dc.date') if 'T' not in d]; ds = [d for d in ds if re.fullmatch(r'(19|20)\d\d(-\d\d){0,2}', d)]
        date = SET.get(h, {}).get('date') or (max(ds, key=len) if ds else '')
        ty = plain(' '.join(g('dc.type'))); typ = next((v for k, v in STYPE if re.search(k, plain(title) if v == 'Annual report' else ty)), 'Report')
        if n in ('unisa', 'thesis'): typ = 'Thesis'
        if n == 'leiden': typ = 'Report'
        num = (g('dc.relation.ispartofseries') or [''])[0]
        if re.match('Working Paper', num): typ = 'Working paper'
        if key in seen: LEFT.append((src, h, title, 'copy inside the old set (same title as ' + seen[key] + ')')); continue
        seen[key] = h
        ls = [{'english': 'en', 'french': 'fr', 'eng': 'en', 'fre': 'fr'}.get(l.lower(), l.lower()) for l in g('dc.language.iso')]; lang = 'mul' if len(set(ls)) > 1 else ls[0] if ls else 'en'
        if lang not in OK_LANG: LEFT.append((src, h, title, 'language not used by the AU: ' + lang)); continue
        cov = [c for c in g('dc.coverage.spatial', 'dc.coverage')]; ab = txt(max(g('dc.description.abstract', 'dc.description'), key=len, default=''))
        rec = n in ('afdb', 'comesa', 'amu', 'ecowas', 'igad', 'sadc', 'eac')          # African bodies: always about Africa
        if not rec and not african(title, cov, ab): LEFT.append((src, h, title, 'not about Africa')); continue
        if not old_enough(src, h, title, date): continue
        link = next((v for v in g('dc.source.uri', 'dc.identifier') if v.startswith('http') and v.count('/') > 3 and 'akb.au.int' not in v), ''); link = LINK.get(h, link)
        au = [a for a in g('dc.contributor.author', 'dc.creator') if not re.search(r'African Development Bank|AfDB', a)]; k = len(P[src])
        bs.add(src, h, title, au or [PUB.get(src, '')], date, typ, ' '.join(g('dc.type')[:1]), lang, PUB.get(src) or (g('dc.publisher') or [''])[0], [s for s in g('dc.subject', 'dc.subject.other')][:20] + (cov if len(cov) < 5 else []), ab if len(ab) > 100 else '', link,
               num=num, isbn=[re.sub(r'[^\dXx]', '', x)[:13] for x in g('dc.identifier.isbn')][:2], place=(g('dc.publication.place') or [''])[0], africa=True)
        if len(P[src]) > k:
            P[src][-1].update(SET.get(h, {})); P[src][-1]['authors'] = [re.sub(r'\s*,\s*and$', '', a) for a in P[src][-1]['authors']]
            P[src][-1]['keywords'] = [s.capitalize() if s.isupper() and len(s) > 5 else s for s in P[src][-1]['keywords']]


if __name__ == '__main__':
    todo = sys.argv[1:] or list(NAME)
    for n in todo: {'nai': nai, 'iss': iss}.get(n, lambda n=n: small(n))()
    own = {h for n in list(NAME)[1:] + ['nai1', 'nai2'] for h, _, _ in recs(n)}                 # the old AU list also holds the small partner sets
    ref = [bs.oldcard(x['md'], x['handle'], 'AKSP record') for x in map(json.loads, open(RAW + 'aksp-items.jsonl', encoding='utf8'))]
    ref += [bs.oldcard(x['md'], x['handle'], 'old AU record') for x in map(json.loads, open(B + 'migration/au.jsonl', encoding='utf8')) if x['handle'] not in own]
    bm.saf = lambda kept: None                                   # the import packages are written after the PDF step
    with open(RAW + 'kept' + ('-' + '-'.join(todo) if sys.argv[1:] else '') + '.jsonl', 'w', encoding='utf8') as f:
        for n in todo:
            k = df.clean(NAME[n], ref, n if n in ('nai', 'iss', 'afdb') else 'small/' + n); ref += k
            for r in k: f.write(json.dumps({a: v for a, v in r.items() if a in ('_pdfs', '_known') or a[0] != '_'}, ensure_ascii=False) + '\n')

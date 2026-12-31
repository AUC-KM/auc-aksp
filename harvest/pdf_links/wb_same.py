import re,unicodedata
nm=lambda s:' '.join(re.findall(r'[a-z0-9]+',''.join(c for c in unicodedata.normalize('NFD',(s or '').lower()) if not unicodedata.combining(c)).replace("'",'')))
w=lambda s:set(re.findall(r'[a-z]{4,}',nm(s)))
def same(a,b): a,b=w(a),w(b);return len(a&b)>=.4*max(1,min(len(a),len(b))) and bool(b)
cjk=lambda s:bool(re.search('[\u3000-\u9fff]',s or ''))

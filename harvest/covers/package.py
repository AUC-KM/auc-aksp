"""package.py NAME h1 h2 ... | NAME all : builds an ItemUpdate folder that adds a cover to the THUMBNAIL bundle of each record.
The records are found by their address. On another site: AKSP_SITE=https://akb.au.int python package.py ..."""
import sys,json,os,shutil
name=sys.argv[1];C='D:/AKSP/work/covers/jpg/';S=f'D:/AKSP/migration/saf/covers-{name}/';assert not os.path.exists(S),'exists'
H=sys.argv[2:];SITE=os.environ.get('AKSP_SITE','http://localhost:4000').rstrip('/')
if H==['list']: H=[l.strip() for l in open(f'D:/AKSP/work/covers/{name}.list')]
for i,h in enumerate(H,1):
    d=S+f'item_{i:05d}/';os.makedirs(d);shutil.copy(C+h.replace('/','_')+'.jpg',d+'cover.jpg')
    open(d+'dublin_core.xml','w',encoding='utf8').write(f'<?xml version="1.0" encoding="utf-8"?>\n<dublin_core schema="dc">\n<dcvalue element="identifier" qualifier="uri">{SITE}/handle/{h}</dcvalue>\n</dublin_core>\n')
    open(d+'contents','w',newline='\n').write('cover.jpg\tbundle:THUMBNAIL\n')
print(name,len(H))

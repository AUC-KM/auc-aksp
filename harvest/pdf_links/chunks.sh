# chunks.sh NAME : the real edit in parts of 1,000 records; stops at the first part that differs from the plan
export MSYS_NO_PATHCONV=1; cd /d/AKSP/dspace10; E=$(grep ^ADMIN_EMAIL= .env | cut -d= -f2- | tr -d '\r'); O=../reports/pdf-links
python - $1 <<'P'
import csv,sys,glob,os
n=sys.argv[1];O='D:/AKSP/reports/pdf-links/'
for f in glob.glob(O+n+'-after-part*.csv'): os.remove(f)
R=list(csv.reader(open(O+n+'-after.csv',encoding='utf8')))
for i in range(0,len(R)-1,1000): csv.writer(open(O+f'{n}-after-part{i//1000+1:02d}.csv','w',encoding='utf8',newline='')).writerows([R[0]]+R[1+i:1001+i])
P
: > $O/$1-applied.txt
for f in $O/$1-after-part*.csv; do t=$(date +%s); docker cp $f aksp-dspace-1:/tmp/pl.csv >/dev/null; docker exec aksp-dspace-1 /dspace/bin/dspace metadata-import -s -e "$E" -f /tmp/pl.csv > /tmp/part.txt 2>&1; rc=$?; cat /tmp/part.txt >> $O/$1-applied.txt; echo "$(basename $f) rc $rc items $(grep -c '^Changes' /tmp/part.txt) secs $(($(date +%s)-t))"; [ $rc = 0 ] || { echo STOP; exit 1; }; done

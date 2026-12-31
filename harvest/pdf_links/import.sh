# import.sh NAME [go] : trial run, then the real edit, then compares every record with the plan
export MSYS_NO_PATHCONV=1; cd /d/AKSP/dspace10; E=$(grep ^ADMIN_EMAIL= .env | cut -d= -f2- | tr -d '\r'); O=../reports/pdf-links
docker cp $O/$1-after.csv aksp-dspace-1:/tmp/pl.csv >/dev/null
if [ "$2" = go ]; then docker exec aksp-dspace-1 /dspace/bin/dspace metadata-import -s -e "$E" -f /tmp/pl.csv > $O/$1-applied.txt 2>&1; echo "applied rc $? items $(grep -c '^Changes' $O/$1-applied.txt)"
else docker exec aksp-dspace-1 sh -c 'echo n | /dspace/bin/dspace metadata-import -v -e "$0" -f /tmp/pl.csv' "$E" > $O/$1-trial.txt 2>&1; echo "trial rc $? items $(grep -c '^Changes for item' $O/$1-trial.txt)"; fi

#!/bin/bash
# Changes the address inside every record from the test PC to the live site, then rebuilds search and the sharing feed.
# Run it LAST, after the database and files are loaded and the site is up:
#   sudo bash fix-uris.sh                          uses https://akb.au.int
#   sudo bash fix-uris.sh https://other.address    another address
#   sudo bash fix-uris.sh NEW OLD                  if the records already have another address
# Safe to run again: it then changes 0 rows.
set -euo pipefail
NEW=${1:-https://akb.au.int}; NEW=${NEW%/}; OLD=${2:-http://localhost:4000}; OLD=${OLD%/}
DB=${DB_CONTAINER:-aksp-db-1}; APP=${APP_CONTAINER:-aksp-dspace-1}; HERE=$(cd "$(dirname "$0")" && pwd)
[[ $NEW =~ ^https?://[A-Za-z0-9.-]+(:[0-9]+)?$ ]] || { echo "Not a site address: $NEW"; exit 1; }
if [ "${SQL_ONLY:-}" != 1 ]; then
  SITE=$(docker exec "$APP" /dspace/bin/dspace dsprop -p dspace.ui.url | tr -d '\r' | tail -1)
  [ "$SITE" = "$NEW" ] || { echo "STOP, nothing changed: the site itself says it is $SITE, not $NEW. Fix the site settings first."; exit 1; }
fi
echo "Changing $OLD to $NEW"
docker exec -i "$DB" psql -U dspace -d dspace -v old="$OLD" -v new="$NEW" < "$HERE/fix-uris.sql"
[ "${SQL_ONLY:-}" = 1 ] && exit 0
echo "Rebuilding search (a few minutes)";  docker exec "$APP" /dspace/bin/dspace index-discovery -b
echo "Rebuilding the sharing feed (OAI)";  docker exec "$APP" /dspace/bin/dspace oai import -c
echo "Done. Open a record: its URI must start with $NEW"

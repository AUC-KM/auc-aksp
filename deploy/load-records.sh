#!/bin/bash
# Replaces ALL records, files and accounts on the site with the package made on the PC. Guide: DEPLOY.md
#   sudo aksp-deploy load [folder]   check the package, ask, back up, load it, put the site's address in it, check.
#                                    If a step fails, the records from before come back. Folder: ~/aksp-records
#   sudo aksp-deploy load password   a new password for the administrator (also asked at the end of a load)
#   sudo aksp-deploy load back       put the records from before back
#   sudo aksp-deploy load clean      delete the records from before and their backup, for good
# A closed window does not stop a load.
set -uo pipefail
: "${APP:?Run it as: sudo aksp-deploy load}" "${STATE:?}"
P=aksp; OLD=$STATE/records-before; LOG=$STATE/load.log; ADMIN=$STATE/records-admin
API=http://127.0.0.1:8080/server/api; UI=http://127.0.0.1:4000; HOST=akb.au.int

say()   { echo "[$(date +%H:%M:%S)] $*"; }
stop()  { echo "STOPPED: $*"; echo "The records were not changed."; exit 1; }
pg()    { docker exec -i "$P-db-1" "$@"; }
sql()   { pg psql -v ON_ERROR_STOP=1 -U dspace -d "${2:-dspace}" -Atc "$1" </dev/null; }
app()   { docker exec -i "$P-dspace-1" "$@"; }
items() { curl -s --noproxy '*' -m 60 "$API/discover/search/objects?dsoType=item&size=1" | grep -oE '"totalElements" *: *[0-9]+' | head -1 | grep -oE '[0-9]+$' || echo 0; }
has()   { [ "$(sql "select count(*) from pg_database where datname = '$1'" postgres)" = 1 ]; }
wait_for() {   # address, seconds
  local t=$SECONDS
  until [ "$(curl -s --noproxy '*' -m 60 -o /dev/null -w '%{http_code}' -H "Host: $HOST" -H 'X-Forwarded-Proto: https' "$1")" = 200 ]; do
    [ $((SECONDS - t)) -lt "$2" ] || { say "No answer from $1"; return 1; }; sleep 3
  done
}
close_site() { docker stop "$P-ui-1" "$P-jobs-1" "$P-backup-1" "$P-dspace-1" >/dev/null; }
open_site()  { docker start "$P-ui-1" "$P-jobs-1" "$P-backup-1" >/dev/null && docker restart "$P-gateway-1" >/dev/null && wait_for "$UI/home" 300; }
# The site's files, replaced from a tar in two steps: the first changes nothing yet, so it can fail safely.
# The server's own tar does it: the one in the DSpace image can only unpack on Linux 5.6 or newer.
files_dir()  { docker inspect -f '{{range .Mounts}}{{if eq .Destination "/dspace/assetstore"}}{{.Source}}{{end}}{{end}}' "$P-dspace-1"; }
unpack() {
  local d; d=$(files_dir) && [ -d "$d" ] && rm -rf "$d/.new" && mkdir "$d/.new" || return 1
  tar -xf "$1" -C "$d/.new" --strip-components=1 --numeric-owner 2> "$STATE/load-files.log" &&
    [ "$(find "$d/.new" -type f | wc -l)" = "$(tar tvf "$1" | grep -c '^-')" ] && return
  tail -n 3 "$STATE/load-files.log"; rm -rf "$d/.new"; return 1
}
use_unpacked() {
  local d; d=$(files_dir) && [ -d "$d/.new" ] || return 1
  find "$d" -mindepth 1 -maxdepth 1 ! -name .new -exec rm -rf {} + && find "$d/.new" -mindepth 1 -maxdepth 1 -exec mv -t "$d" {} + && rmdir "$d/.new"
}

put_back() {   # the records from before: the renamed database, and the files from the backup
  has dspace_before && [ -s "$OLD/assetstore.tar" ] || { say "There are no records from before."; return 1; }
  close_site
  sql 'drop database if exists dspace' postgres >/dev/null && sql 'alter database dspace_before rename to dspace' postgres >/dev/null || return 1
  unpack "$OLD/assetstore.tar" && use_unpacked && docker start "$P-dspace-1" >/dev/null && wait_for "$API" 900 || return 1
  say "   Rebuilding search and the sharing feed"
  { app /dspace/bin/dspace index-discovery -b && app /dspace/bin/dspace oai import -c; } </dev/null > "$STATE/load-index.log" 2>&1 || return 1
  open_site && rm -rf "$OLD"
}
fail() {
  say "FAILED: $*"; say "Putting the records from before back"
  if put_back; then echo "== LOAD FAILED. The site has its records from before. Log: $LOG"
  else open_site; echo "== LOAD FAILED, and NOT everything is back. Do not run anything else. The backup is in $OLD"; fi
  exit 1
}

load() {
  local t=$SECONDS n s d
  if tar tf "$OLD/assetstore.tar" >/dev/null 2>&1; then
    say "0. The load before this one stopped halfway. Putting the files from before back first"
    unpack "$OLD/assetstore.tar" && use_unpacked || stop "the files from before could not be put back. They are in $OLD"
  fi
  rm -rf "$OLD"; ! d=$(files_dir) || rm -rf "$d/.new"   # left by a load that was cut off
  say "1. Backing up the records from now, and unpacking the new files. The site stays up."
  mkdir -m 700 "$OLD" && umask 077 || stop "no folder for the backup."
  pg pg_dump -U dspace -d dspace -Fc </dev/null > "$OLD/db.dump" && [ "$(pg pg_restore -l < "$OLD/db.dump" | grep -c 'TABLE DATA')" -gt 50 ] &&
    app tar -C /dspace -cf - assetstore </dev/null > "$OLD/assetstore.tar" && tar tf "$OLD/assetstore.tar" >/dev/null || { rm -rf "$OLD"; stop "the backup could not be made or read."; }
  unpack "$PKG/assetstore.tar" || { rm -rf "$OLD"; stop "the files in the package could not be unpacked."; }

  say "2. Loading the new database. The site is down from here."
  close_site || { open_site; rm -rf "$OLD"; stop "the site could not be stopped."; }
  sql 'alter database dspace rename to dspace_before' postgres >/dev/null || { docker start "$P-dspace-1" >/dev/null; wait_for "$API" 900; open_site; rm -rf "$OLD"; stop "the database is in use."; }
  pg createdb -U dspace dspace </dev/null && pg pg_restore -U dspace -d dspace --no-owner --exit-on-error < "$PKG/aksp-db.dump" || fail "the database could not be loaded."
  # The package comes with the passwords of the PC. They stop working here, before the site opens again.
  sql 'select email from eperson where password is not null order by email limit 1' > "$ADMIN" && sql 'update eperson set password = null, salt = null, digest_algorithm = null' >/dev/null || fail "the old passwords could not be removed."

  say "3. Loading the files"
  use_unpacked && docker start "$P-dspace-1" >/dev/null && wait_for "$API" 900 || fail "the files could not be loaded."

  say "4. Putting https://$HOST in the records and rebuilding search. This is the long part."
  bash "$APP/fix-uris.sh" "https://$HOST" </dev/null > "$STATE/load-index.log" 2>&1 || { tail -n 5 "$STATE/load-index.log"; fail "the address or the search could not be updated."; }

  say "5. Opening the site and checking"
  open_site || fail "the site did not come back."
  n=$(sql 'select count(*) from item where in_archive and not withdrawn'); s=$(items)
  say "   Records in the database: $n. Records in search: $s."
  [ "$n" -gt 0 ] && [ "$n" = "$s" ] || fail "the two numbers must be the same."
  n=$(sql "select count(*) from metadatavalue where text_value like '%localhost%'"); say "   Values that still say localhost: $n"
  [ "$n" = 0 ] || fail "localhost is still in the records."
  echo "== LOADED in $(( (SECONDS - t) / 60 )) minutes. The records from before are kept until: sudo aksp-deploy load clean"
}

password() {
  [ -s "$ADMIN" ] || stop "no load was done yet."
  [ -t 0 ] || { echo "Now give the administrator a password: sudo aksp-deploy load password"; return; }
  echo; echo "Choose a new password for the administrator, $(cat "$ADMIN"). Nothing shows while you type."
  docker exec -it "$P-dspace-1" /dspace/bin/dspace user -M -m "$(cat "$ADMIN")" -w
}
background() {   # does the work apart from this window, and shows it here
  local run; run=$(mktemp "$STATE/run.XXXX") && cat "$0" > "$run" || exit 1
  : > "$LOG"; export APP STATE PKG
  setsid bash -c 'bash "$1" --work "$2" >> "$3" 2>&1; rm -f "$1"' _ "$run" "$1" "$LOG" >/dev/null 2>&1 </dev/null &
  tail -n +1 -f --pid=$! "$LOG"
}

[ "$(id -u)" = 0 ] || { echo "Run it with sudo."; exit 1; }
if [ "${1:-}" != --work ]; then
  flock -n "$STATE/lock" true 2>/dev/null || stop "a deploy or a load is running. Wait until it ends: sudo aksp-deploy log"
  [ "$(curl -s --noproxy '*' -m 60 -o /dev/null -w '%{http_code}' "$API")" = 200 ] || stop "the site's data service does not answer now."
fi
case "${1:-}" in
  --work)
    exec 9> "$STATE/lock"; flock -n 9 || stop "a deploy is running."
    case "$2" in
      load) load;;
      back) say "Putting the records from before back. The site is down for some minutes."; if put_back; then echo "== THE RECORDS FROM BEFORE ARE BACK"; else echo "== NOT everything is back. The backup is in $OLD"; exit 1; fi;;
    esac;;
  password) password;;
  back) has dspace_before || stop "there are no records from before."; background back;;
  clean)
    has dspace_before || stop "there are no records from before."
    read -r -p "This deletes the records from before and their backup, for good. Type yes: " x; [ "$x" = yes ] || stop "nothing was deleted."
    rm -rf "$OLD" && sql 'drop database if exists dspace_before' postgres >/dev/null && echo "== THE RECORDS FROM BEFORE ARE DELETED";;
  *)
    dir=${1:-$(getent passwd "${SUDO_USER:-root}" | cut -d: -f6)/aksp-records}
    PKG=$(find "$dir" -maxdepth 2 -name aksp-db.dump -printf '%h\n' 2>/dev/null | head -1); [ -n "$PKG" ] || stop "no aksp-db.dump in $dir. Copy the package from the PC first."
    ! has dspace_before || stop "the records from before the last load are still kept. Delete them with: sudo aksp-deploy load clean"
    [ "$(df -Pm "$STATE" | awk 'NR==2{print $4}')" -gt 10000 ] || stop "less than 10 GB free."
    [ -s "$APP/fix-uris.sh" ] || stop "$APP/fix-uris.sh was not found. Deploy first."
    echo "Checking the package in $PKG"
    (cd "$PKG" && tr -d '\r' < SHA256SUMS | grep -E '[/ *](aksp-db\.dump|assetstore\.tar)$' > /tmp/aksp-sums.$$ && [ "$(wc -l < /tmp/aksp-sums.$$)" = 2 ] && sha256sum -c --quiet /tmp/aksp-sums.$$); r=$?; rm -f /tmp/aksp-sums.$$
    [ $r = 0 ] || stop "the package is not complete. Copy it again."
    [ "$(pg pg_restore -l < "$PKG/aksp-db.dump" | grep -c 'TABLE DATA')" -gt 50 ] || stop "the database in the package cannot be read."
    echo; echo "On the site now: $(items) records. Accounts: $(sql 'select email from eperson order by email' | paste -sd ' ')"
    echo "ALL of these, the files and the accounts are replaced by the package. The site is down for some minutes."
    read -r -p "Type yes to go on: " x; [ "$x" = yes ] || stop "you did not type yes."
    background load
    if tail -n 1 "$LOG" | grep -q '^== LOADED'; then password; fi;;
esac

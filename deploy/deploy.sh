#!/bin/bash
# Puts the deployment-staged branch on the site. A push to the server starts it; by hand, on the server:
#   sudo aksp-deploy          build, back up, restart, check. If a step fails, the version from before comes back.
#   sudo aksp-deploy back     go back to the version from before the last deploy
#   sudo aksp-deploy status   what is live, and whether a deploy is running
#   sudo aksp-deploy log      watch the deploy that is running, or read the last one
#   sudo aksp-deploy load     replace all records with the package from the PC (load-records.sh)
# A closed window or Ctrl+C does not stop a deploy. Records and files are never changed. Guide: DEPLOY.md
set -uo pipefail
umask 022

# SRC (the repository that receives the push), APP (what the site runs from, with .env) and STATE (one folder
# per deploy, with the backup) come from /etc/aksp-deploy.conf, written by deploy/setup.sh
: "${SRC:?}" "${APP:?}" "${STATE:?}"
BRANCH=deployment-staged
P=aksp; IMG=aksp-ui; LIVE=$IMG:10.1
API=http://127.0.0.1:8080/server/api; UI=http://127.0.0.1:4000; HOST=akb.au.int
LOG=$STATE/deploy.log
KEEP_DEPLOYS=5
BUILD_MB=${BUILD_MB:-7000}   # free memory a build needs

say()  { echo "[$(date +%H:%M:%S)] $*"; }
stop() { echo "STOPPED: $*"; echo "The site was not changed."; exit 1; }
g()    { git -c safe.directory="$SRC" -C "$SRC" "$@"; }
# Asks like the server's own nginx does, so the site answers as it does for visitors
code() { curl -s --noproxy '*' -m 60 -o /dev/null -w '%{http_code}' -H "Host: $HOST" -H 'X-Forwarded-Proto: https' "$1"; }
items() { curl -s --noproxy '*' -m 60 "$API/discover/search/objects?dsoType=item&size=1" | grep -oE '"totalElements" *: *[0-9]+' | head -1 | grep -oE '[0-9]+$' || echo 0; }
dc()   { (cd "$APP" && docker compose -p "$P" -f docker-compose.yml -f docker-compose.server.yml "$@" </dev/null 2>&1 | tail -4; exit "${PIPESTATUS[0]}"); }

restarts() { docker inspect -f '{{.RestartCount}}' "$P-dspace-1" "$P-ui-1" "$P-gateway-1" 2>/dev/null | awk '{n += $1} END {print n + 0}'; }
wait_for() {   # address, seconds
  local t=$SECONDS c r x; r=$(restarts)
  while :; do
    c=$(code "$1"); [ "$c" = 200 ] && return 0
    [ $((SECONDS - t)) -gt "$2" ] && { say "$1 answers $c, 200 is right"; return 1; }
    # A service that stops and starts again and again will not come up: do not wait the whole time
    [ $(($(restarts) - r)) -lt 4 ] || { say "A service keeps stopping:"; for x in dspace ui gateway; do docker logs --tail 200 "$P-$x-1" 2>&1 | grep -iE 'error|exception|emerg' | tail -2 | cut -c1-300; done; return 1; }
    sleep 3
  done
}
restart() {   # $1 = 1 when the settings changed: the data service restarts too
  dc up -d --no-build db solr || return 1
  if [ "$1" = 1 ]; then dc up -d --no-build --no-deps --force-recreate dspace jobs backup || return 1; fi
  wait_for "$API" 900 || return 1
  dc up -d --no-build --no-deps --force-recreate ui || return 1
  # The gateway remembers where the other services were, so it starts again last
  dc up -d --no-build --no-deps --force-recreate gateway || return 1
  wait_for "$UI/home" 300
}
index() { say "   Updating the search"; docker exec "$P-dspace-1" timeout 3600 /dspace/bin/dspace index-discovery -f </dev/null > "$D/index.log" 2>&1 || { tail -5 "$D/index.log"; return 1; }; }
checks() {
  local p n
  for p in / /home /search /info/subjects /server/api; do wait_for "$UI$p" 90 || return 1; done
  n=$(items); say "   Pages answer. Records in search: $n (before: $(cat "$D/items"))"
  [ "$n" -ge $(( $(cat "$D/items") * 9 / 10 )) ]
}

put_back() {   # the version from before, kept in $D
  local bad=0
  cp -a --remove-destination "$D/files/." "$APP/" || bad=1
  docker tag "$(cat "$D/image")" "$LIVE" || bad=1
  restart 1 || bad=1
  if [ -e "$D/index" ]; then index || bad=1; fi
  return $bad
}
fail() {
  say "FAILED: $*"; say "Putting the version from before back"
  if put_back; then mv "$D" "$D-failed"; say "The site is as it was before."
  else say "NOT everything is back. Do not run anything else. The database backup is $D/db.dump"; fi
  echo "== DEPLOY FAILED. Log: $LOG"; exit 1
}

build() {   # sets NEW, the image for exactly these page files; an image that is already here is used again
  NEW=$IMG:$(g ls-tree -r "$COMMIT" dspace10/ui-theme/ | grep -v 'ui-theme/config.yml$' | sha256sum | cut -c1-12)
  docker image inspect "$NEW" >/dev/null 2>&1 && { say "   The pages did not change, nothing to build"; return 0; }
  local mem w r n; mem=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo)
  [ "$mem" -gt "$BUILD_MB" ] || { say "The build needs $BUILD_MB MB of free memory; there are $mem MB."; return 1; }
  w=$(mktemp -d "$STATE/build.XXXX") && g archive "$COMMIT:dspace10/ui-theme" | tar x -C "$w" || return 1
  # One processor stays free and 8 GB at most, so the site keeps answering meanwhile
  n=$(nproc); [ "$n" -gt 1 ] && n=1-$((n - 1)) || n=0
  DOCKER_BUILDKIT=0 docker build --cpuset-cpus "$n" --memory 8g -t "$NEW" "$w" > "$STATE/build.log" 2>&1
  r=$?; rm -rf "$w"
  [ $r = 0 ] || { tail -n 20 "$STATE/build.log"; say "Whole build log: $STATE/build.log"; }
  return $r
}

deploy() {
  COMMIT=$(g rev-parse --verify -q "refs/heads/$BRANCH") || stop "the branch $BRANCH was not pushed yet."
  local old t=$SECONDS w x heavy=0
  old=$(cat "$STATE/live" 2>/dev/null || echo "")
  [ "$COMMIT" != "$old" ] || { echo "Already live: $(g log -1 --format='%h, %s' "$COMMIT")"; return 0; }
  say "1. Building the pages of $(g log -1 --format='%h, %s' "$COMMIT"). The site stays up. New pages take 15 minutes or more."
  build || stop "the pages could not be built."

  # Mistakes in the settings that can be found while the site is still up
  w=$(mktemp -d "$STATE/files.XXXX") && g archive "$COMMIT:dspace10" | tar x -C "$w" && chmod 755 "$w" || stop "the files could not be read from git."
  x=$(docker compose --project-directory "$APP" --env-file "$APP/.env" -f "$w/docker-compose.yml" -f "$w/docker-compose.server.yml" config -q 2>&1) || { rm -rf "$w"; echo "$x"; stop "the Docker settings have a mistake."; }
  x=$(docker exec -i "$P-gateway-1" sh -c 'cat > /tmp/new.conf; echo "events {} http { include /tmp/new.conf; }" > /tmp/test.conf; nginx -t -c /tmp/test.conf' < "$w/gateway/nginx.conf" 2>&1) || { rm -rf "$w"; echo "$x"; stop "gateway/nginx.conf has a mistake."; }

  say "2. Backing up"
  D=$STATE/$(date +%Y%m%d-%H%M%S); mkdir -m 700 "$D" && mkdir "$D/files" || stop "no folder for the backup."
  # The database's container knows its own user and name, so no password is needed or shown
  (umask 077; docker exec "$P-db-1" sh -c 'exec pg_dump -Fc -U "$POSTGRES_USER" "$POSTGRES_DB"' </dev/null > "$D/db.dump") &&
    [ "$(docker exec -i "$P-db-1" pg_restore -l < "$D/db.dump" 2>/dev/null | grep -c 'TABLE DATA')" -gt 50 ] || { rm -rf "$D"; stop "the database backup could not be made or read."; }
  # .env is not in git, so it is never copied or replaced
  for x in $(g ls-tree --name-only "$COMMIT:dspace10"); do [ ! -e "$APP/$x" ] || cp -a "$APP/$x" "$D/files/" || { rm -rf "$D"; stop "the settings could not be copied."; }; done
  # Its own tag, so the pages from before stay on the server
  docker tag "$LIVE" "$IMG:before-$(basename "$D")" || { rm -rf "$D"; stop "the pages in use now were not found."; }
  echo "$IMG:before-$(basename "$D")" > "$D/image"; echo "$old" > "$D/commit"; items > "$D/items"
  say "   $(du -h "$D/db.dump" | cut -f1) in $D"

  say "3. New settings"
  for x in docker-compose.yml docker-compose.server.yml config gateway jobs; do
    diff -rq "$w/$x" "$APP/$x" >/dev/null 2>&1 || heavy=1
  done
  cmp -s "$w/config/discovery.xml" "$APP/config/discovery.xml" || touch "$D/index"
  cp -a --no-preserve=ownership --remove-destination "$w/." "$APP/" || fail "the settings could not be put in place."
  rm -rf "$w"

  if [ $heavy = 1 ]; then say "4. Restarting. The site is down for a few minutes."; else say "4. Restarting the pages"; fi
  docker tag "$NEW" "$LIVE" || fail "the new pages were not found."
  restart $heavy || fail "the site did not come back."
  if [ -e "$D/index" ]; then index || fail "the search could not be updated."; fi

  say "5. Checking"
  checks || fail "a check did not pass."
  echo "$COMMIT" > "$STATE/live"
  tidy
  echo "== DEPLOYED in $(( (SECONDS - t) / 60 )) minutes. To go back: sudo aksp-deploy back"
}

back() {
  D=$(ls -d "$STATE"/????????-?????? 2>/dev/null | tail -1); [ -n "$D" ] || stop "there is no earlier version."
  say "Going back to the version from before $(basename "$D"). The site is down for a few minutes."
  if put_back; then cp "$D/commit" "$STATE/live"; mv "$D" "$D-undone"; echo "== BACK TO THE VERSION FROM BEFORE"
  else echo "== NOT everything is back. The database backup is $D/db.dump"; exit 1; fi
}

tidy() {   # keep the last deploys and their pages; everything older goes
  local d i
  for d in $(ls -d "$STATE"/????????-??????* | head -n -$KEEP_DEPLOYS); do rm -rf "$d"; done
  for i in $(docker images "$IMG" --format '{{.Repository}}:{{.Tag}}' | grep -vxF -e "$LIVE" -e "$NEW"); do
    case "$i" in
      *:before-*) ls -d "$STATE/${i#*:before-}"* >/dev/null 2>&1 || docker rmi "$i" >/dev/null 2>&1;;
      *) [[ ${i#*:} =~ ^[0-9a-f]{12}$ ]] && docker rmi "$i" >/dev/null 2>&1;;
    esac
  done
  return 0
}

ready() {
  local c d f
  [ -s "$APP/.env" ] || stop "$APP/.env was not found."
  for c in db dspace solr gateway; do [ "$(docker inspect -f '{{.State.Running}}' "$P-$c-1" 2>/dev/null)" = true ] || stop "$P-$c-1 is not running."; done
  [ "$(code "$API")" = 200 ] || stop "the site's data service does not answer now."
  for d in "$STATE" "$(docker info --format '{{.DockerRootDir}}')"; do
    f=$(df -Pm "$d" | awk 'NR==2{print $4}'); [ "$f" -gt 10000 ] || stop "less than 10 GB free at $d ($f MB)."
  done
}

[ "$(id -u)" = 0 ] || { echo "Run it with sudo."; exit 1; }
mkdir -p "$STATE" && chmod 700 "$STATE"
case "${1:-}" in
  --work)   # one at a time: a push during a deploy waits for its turn and then puts the newest version live
    exec 9> "$STATE/lock"; flock 9; echo $$ > "$STATE/pid"
    : > "$LOG"; exec > "$LOG" 2>&1
    rm -rf "$STATE"/build.???? "$STATE"/files.????   # left by a deploy that was cut off
    ready; "$2"; exit;;
  status)
    flock -n "$STATE/lock" true 2>/dev/null && echo "No deploy is running." || echo "A deploy is running. To watch it: sudo aksp-deploy log"
    c=$(cat "$STATE/live" 2>/dev/null); if [ -n "$c" ]; then echo "Live:   $(g log -1 --format='%h, %ad, %s' --date=short "$c")"; else echo "Live:   a version from before aksp-deploy"; fi
    echo "Pushed: $(g log -1 --format='%h, %ad, %s' --date=short "$BRANCH")"
    echo "Last deploy: $(tail -n 1 "$LOG" 2>/dev/null)"; exit;;
  log)
    flock -n "$STATE/lock" true 2>/dev/null && { cat "$LOG"; exit; }
    echo "Ctrl+C closes this view; the deploy goes on."; exec tail -n +1 -f --pid="$(cat "$STATE/pid")" "$LOG";;
  load)
    f=$(mktemp) && trap 'rm -f "$f"' EXIT; g show "$BRANCH:deploy/load-records.sh" > "$f" || stop "deploy/load-records.sh was not pushed yet."
    export APP STATE; bash "$f" "${@:2}"; exit;;
  ''|--quiet) what=deploy;;
  back) what=back;;
  *) echo "Use: sudo aksp-deploy, or with back, status, log or load"; exit 1;;
esac

# A copy does the work in the background, so a new push cannot change it halfway
run=$(mktemp "$STATE/run.XXXX") && cat "$0" > "$run"
export SRC APP STATE BUILD_MB
setsid bash -c 'bash "$1" --work "$2"; rm -f "$1"' _ "$run" "$what" > /dev/null 2>&1 < /dev/null &
[ "${1:-}" = --quiet ] && exit 0
sleep 2; exec bash "$0" log

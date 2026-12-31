#!/bin/bash
# Once on the server, after the first push of deployment-staged (DEPLOY.md). Safe to run again. It does not change the site.
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "Run it with sudo."; exit 1; }
LOGIN=${LOGIN:-${SUDO_USER:?Run it with sudo from the login that receives the push}}
SRC=${SRC:-$(getent passwd "$LOGIN" | cut -d: -f6)/aksp.git}
show() { git -c safe.directory="$SRC" -C "$SRC" show "deployment-staged:$1"; }
show deploy/deploy.sh > /dev/null

# The folder the site runs from now, as Docker knows it
APP=${APP:-$(docker inspect aksp-dspace-1 --format '{{index .Config.Labels "com.docker.compose.project.working_dir"}}')}
[ -s "$APP/.env" ] || { echo "STOPPED: no .env in '$APP'. Nothing was set up."; exit 1; }
STATE=${STATE:-$(dirname "$(dirname "$APP")")/aksp-deploys}
printf 'SRC=%q\nAPP=%q\nSTATE=%q\n' "$SRC" "$APP" "$STATE" > /etc/aksp-deploy.conf

show deploy/aksp-deploy > /usr/local/sbin/aksp-deploy.new
chmod 755 /usr/local/sbin/aksp-deploy.new; mv /usr/local/sbin/aksp-deploy.new /usr/local/sbin/aksp-deploy
show deploy/post-receive > "$SRC/hooks/post-receive"; chmod 755 "$SRC/hooks/post-receive"; chown "$LOGIN": "$SRC/hooks/post-receive"
# The login may start a deploy without the sudo password, and nothing else. sudo uses the last rule that fits, so this
# file must come after the others there (zz): Azure has its own rule for the login, which asks for the password.
rule=$(mktemp); echo "$LOGIN ALL=(root) NOPASSWD: /usr/local/sbin/aksp-deploy --quiet" > "$rule"
visudo -cqf "$rule"; install -m 440 "$rule" /etc/sudoers.d/zz-aksp-deploy; rm -f "$rule" /etc/sudoers.d/aksp-deploy
sudo -l -U "$LOGIN" | tail -n 1 | grep -q "NOPASSWD: /usr/local/sbin/aksp-deploy --quiet" || echo "NOTE: another sudo rule still asks for the password, so a push will not start a deploy. Start it with: sudo aksp-deploy"
echo "The site runs from $APP. Backups go to $STATE."
echo "== SETUP DONE. The next push of deployment-staged deploys by itself."

# What the first deploy would change in the way the site runs (passwords left out)
t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
git -c safe.directory="$SRC" -C "$SRC" archive deployment-staged:dspace10 docker-compose.yml docker-compose.server.yml | tar x -C "$t"
clean() { grep -viE 'password|secret'; }
(cd "$APP" && docker compose config | clean) > "$t/now"
docker compose --project-directory "$APP" --env-file "$APP/.env" -f "$t/docker-compose.yml" -f "$t/docker-compose.server.yml" config | clean > "$t/new"
echo; if diff -U2 "$t/now" "$t/new" > "$t/diff"; then echo "The first deploy keeps the way the site runs as it is."
else echo "The first deploy would change this (- now, + new). Show it to Claude before deploying:"; tail -n +3 "$t/diff"; fi

#!/bin/bash
set -euo pipefail
umask 022
base=/srv/atv
repo=https://github.com/eugenelyzya/aquatechvision.git
sha=${SSH_ORIGINAL_COMMAND:-${1:-}}
[[ $sha =~ ^[0-9a-f]{40}$ ]] || exit 64
exec 9>/run/lock/aquavision-deploy
flock -w 600 9
cd "$base"
previous=$(readlink -f current)
check_master() {
  [[ $(git ls-remote "$repo" refs/heads/master | cut -f1) == "$sha" ]] || {
    echo "Not the current master revision"; exit 1;
  }
}
switch_to() {
  ln -sfn "$1" current.next
  mv -Tf current.next current
  systemctl restart aquavision
}
healthy() {
  for i in {1..20}; do
    if curl -fsS --max-time 4 http://127.0.0.1:3000/me -o /dev/null 2>/dev/null; then
      for path in en/store admin.html api/products api/reviews; do
        curl --resolve aquatechvision.com:443:127.0.0.1 -fsS --max-time 8 "https://aquatechvision.com/$path" -o /dev/null || return 1
      done
      return 0
    fi
    sleep 1
  done
  return 1
}
check_master
if [[ $previous == "$base/releases/$sha."* ]]; then
  healthy
  exit 0
fi
release=$(mktemp -d "$base/releases/$sha.XXXXXX")
chown aquavision:aquavision "$release"
activated=0
finish() {
  rc=$?
  trap - EXIT
  if ((rc)); then
    if ((activated)); then
      echo "Restoring previous version"
      switch_to "$previous"
      healthy || echo "Manual intervention required"
    fi
    if [[ $(readlink -f current) != "$release" ]]; then rm -rf -- "$release"; fi
  fi
  exit "$rc"
}
trap finish EXIT
systemd-run --quiet --wait --pipe --collect --uid=aquavision \
  -p NoNewPrivileges=yes -p PrivateTmp=yes -p ProtectSystem=strict \
  -p "ReadWritePaths=$release" -p "InaccessiblePaths=$base/shared" \
  -p "WorkingDirectory=$release" --setenv=HOME=/tmp --setenv=NEXT_TELEMETRY_DISABLED=1 \
  /bin/bash -ec '
    git clone -q --depth 1 --branch master "$1" .
    test "$(git rev-parse HEAD)" = "$2"
    test ! -e public/uploads && test ! -L public/uploads
    echo "$2" > public/atv-version.txt
    npm ci --no-fund
    DATABASE_PATH=/tmp/build.db npm run build
    ln -s /srv/atv/shared/uploads public/uploads
  ' build "$repo" "$sha"
check_master
backup=/var/backups/aquavision
(
  /etc/cron.daily/aquavision
  cp "$backup/$(date +%F).tar.gz" "$backup/pre-$sha-$(date +%s).tar.gz"
)
activated=1
switch_to "$release"
healthy
[[ $(curl -fsS --max-time 8 http://127.0.0.1:3000/atv-version.txt) == "$sha" ]]
activated=0
echo "Published $sha"
# Retain this and the two preceding successful builds.
find "$base/releases" -mindepth 1 -maxdepth 1 -type d -printf '%T@ %p\n' |
  sort -nr | tail -n +4 | cut -d' ' -f2- |
  while read -r old; do
    [[ $old == "$release" || $old == "$previous" ]] || rm -rf -- "$old"
  done
find "$backup" -name 'pre-*.tar.gz' -mtime +14 -delete

#!/usr/bin/env bash
# Atomic production release deploy for je4ndev.com. Run on luna-vps only.
set -euo pipefail

if [[ "$(hostname)" != "vmi3232216" ]]; then
  echo "Refusing to run outside luna-vps (hostname=$(hostname))" >&2
  exit 1
fi

ROOT="/home/jean/jeanvargas.dev"
RELEASES_DIR="/home/jean/.local/share/je4ndev-portfolio/releases"
CURRENT_LINK="/home/jean/.local/share/je4ndev-portfolio/current"
PURGE_HOOK="${HOME}/.local/bin/je4ndev-portfolio-purge-cache"

cd "$ROOT"

git fetch origin main
git checkout main
git pull --ff-only origin main

npm run build
BUILD_ID="$(cat .next/BUILD_ID)"
PREV_TARGET="$(readlink -f "$CURRENT_LINK" || true)"
TARGET_DIR="${RELEASES_DIR}/${BUILD_ID}"

rm -rf "$TARGET_DIR"
mkdir -p "$TARGET_DIR/.next/static"
cp -a .next/standalone/. "$TARGET_DIR/"
cp -a .next/static/. "$TARGET_DIR/.next/static/"
cp -a public "$TARGET_DIR/public"

if [[ -n "$PREV_TARGET" && -f "$PREV_TARGET/.env.local" && ! -f "$TARGET_DIR/.env.local" ]]; then
  cp -a "$PREV_TARGET/.env.local" "$TARGET_DIR/.env.local"
fi
if [[ -n "$PREV_TARGET" && -f "$PREV_TARGET/.env" && ! -f "$TARGET_DIR/.env" ]]; then
  cp -a "$PREV_TARGET/.env" "$TARGET_DIR/.env"
fi

ln -sfn "$TARGET_DIR" "${CURRENT_LINK}.next"
mv -Tf "${CURRENT_LINK}.next" "$CURRENT_LINK"

systemctl --user restart jeanvargas-dev.service
sleep 2
systemctl --user is-active jeanvargas-dev.service
curl -fsS --max-time 10 "http://127.0.0.1:3002/api/health"
echo
curl -fsS --max-time 10 "http://127.0.0.1:3002/pt" | grep -q "JE4NDEV"
curl -fsS --max-time 10 "http://127.0.0.1:3002/en" | grep -q "JE4NDEV"

if [[ -x "$PURGE_HOOK" ]]; then
  echo "Purging Cloudflare edge HTML cache for je4ndev.com..."
  "$PURGE_HOOK"
else
  echo "Warning: Cloudflare purge hook not found at $PURGE_HOOK" >&2
fi

echo "deploy ok $(git rev-parse --short HEAD) BUILD_ID=$BUILD_ID (rollback: ${PREV_TARGET:-none})"

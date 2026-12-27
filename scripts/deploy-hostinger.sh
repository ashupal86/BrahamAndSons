#!/usr/bin/env bash
# Deploy the committed website (brahmansons-website/ at HEAD) to Hostinger.
# Needs: the `hostinger` CLI signed in to the account that owns the hosting plan, plus curl and python3.
# Environment variables live on Hostinger (hPanel → Node.js → Environment variables), not in this repo.
set -euo pipefail

USERNAME="${HOSTINGER_USERNAME:-u442838236}"
DOMAIN="${HOSTINGER_DOMAIN:-brahamandsons.com}"
NODE_VERSION=22

cd "$(git rev-parse --show-toplevel)"
if [ -n "$(git status --porcelain -- brahmansons-website)" ]; then
  echo "Uncommitted changes in brahmansons-website/ — commit first (the deploy uses HEAD)." >&2
  exit 1
fi
COMMIT=$(git rev-parse --short HEAD)
ARCHIVE=$(mktemp --suffix=.zip)
trap 'rm -f "$ARCHIVE"' EXIT
git archive --format=zip -o "$ARCHIVE" HEAD:brahmansons-website
SIZE=$(stat -c%s "$ARCHIVE")
echo "Uploading $COMMIT ($((SIZE / 1024)) KB)…"

json() { python3 -I -c "import json,sys;print(json.load(sys.stdin)$1)"; }
UPLOAD=$(hostinger hosting files generate-upload-url --username "$USERNAME" --domain "$DOMAIN" --no-input --format json)
URL=$(json '["url"]' <<<"$UPLOAD"); AUTH=$(json '["auth_key"]' <<<"$UPLOAD"); REST=$(json '["rest_auth_key"]' <<<"$UPLOAD")
tus=(-H "X-Auth: $AUTH" -H "X-Auth-Rest: $REST" -H "Tus-Resumable: 1.0.0")
curl -sSf -o /dev/null -X POST "$URL/app.zip?override=true" "${tus[@]}" -H "upload-length: $SIZE" -H "upload-offset: 0"
curl -sSf -o /dev/null -X PATCH "$URL/app.zip" "${tus[@]}" -H "upload-offset: 0" \
  -H "Content-Type: application/offset+octet-stream" --data-binary @"$ARCHIVE"

BUILD=$(hostinger hosting nodejs start-build "$USERNAME" "$DOMAIN" --node-version "$NODE_VERSION" \
  --source-type archive --source-options "{\"archive_path\":\"app.zip\",\"message\":\"main $COMMIT\"}" \
  --app-type next --build-script build --output-directory .next --package-manager npm --overwrite \
  --no-input --format json | json '["uuid"]')
echo "Build $BUILD started; waiting (about 2–4 minutes)…"

STATE=pending
for _ in $(seq 1 60); do
  STATE=$(hostinger hosting nodejs build "$USERNAME" "$DOMAIN" "$BUILD" --no-input --format json | json '.get("state")')
  case "$STATE" in completed|failed|cancelled) break ;; esac
  sleep 15
done
echo "Build $STATE"
if [ "$STATE" != completed ]; then
  hostinger hosting nodejs build-logs "$USERNAME" "$DOMAIN" "$BUILD" --no-input --format json | tail -c 3000
  exit 1
fi
curl -sSf -o /dev/null -w "https://$DOMAIN/ → %{http_code}\n" "https://$DOMAIN/"

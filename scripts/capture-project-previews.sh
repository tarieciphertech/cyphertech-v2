#!/usr/bin/env bash
set -Eeuo pipefail

OUT="public/images/live-projects"
mkdir -p "$OUT"

# Only public, currently deployed projects belong in the live-preview feed.
PROJECTS=(
  "jobconnect|https://jobboard.co.zw/"
  "judith-s-hair-room|https://tarieciphertech.github.io/Judith-s-Hair-Room/"
  "shop-with-rejo|https://shopwithrejo.co.zw/"
  "meritmatrix-pro|https://meritmatrix.cyphertech.co.zw/"
  "homebridge|https://homebridge.cyphertech.co.zw/"
  "fit-district|https://fitdistrict.synexistech.co.zw/"
  "synexis-workspace-hub|https://workspace.synexistech.co.zw/"
)

for entry in "${PROJECTS[@]}"; do
  slug="${entry%%|*}"
  url="${entry#*|}"
  echo "Capturing $slug from $url"
  npx --yes playwright screenshot \
    --browser chromium \
    --viewport-size "1440,1000" \
    --wait-for-timeout 6500 \
    --timeout 60000 \
    --full-page \
    "$url" "$OUT/$slug.png" || {
      echo "::warning::Could not capture $slug; keeping the last successful preview if one exists."
    }
done

# Record when this batch was generated; the UI can use it for freshness labels.
date -u +"%Y-%m-%dT%H:%M:%SZ" > "$OUT/last-updated.txt"

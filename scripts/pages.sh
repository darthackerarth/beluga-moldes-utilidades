#!/usr/bin/env bash
set -euo pipefail
domain=$(cat CNAME)
export NEXT_PUBLIC_BASE_PATH=""
export NEXT_PUBLIC_SITE_URL="https://$domain"
export NEXT_PUBLIC_NETLIFY_FORMS=false
npm run build -- --webpack
touch out/.nojekyll
cp CNAME out/CNAME
python3 scripts/verify-export.py

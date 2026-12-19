#!/usr/bin/env bash
set -euo pipefail
export NEXT_PUBLIC_BASE_PATH=/beluga-moldes-utilidades
export NEXT_PUBLIC_SITE_URL="https://darthackerarth.github.io$NEXT_PUBLIC_BASE_PATH"
export NEXT_PUBLIC_NETLIFY_FORMS=false
npm run build
touch out/.nojekyll
sed -i "s|href=\"/contato/|href=\"$NEXT_PUBLIC_BASE_PATH/contato/|" out/formulario.html
sed -i "s|/fonts/|$NEXT_PUBLIC_BASE_PATH/fonts/|g" out/_next/static/chunks/*.css
python3 scripts/verify-export.py

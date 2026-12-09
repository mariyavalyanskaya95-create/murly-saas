#!/usr/bin/env bash
# Після будь-якої правки styles/site.css: bash scripts/css-split/run.sh
# Ділить стилі на ядро (app/globals.css) і файли розділів (public/css/<розділ>.<хеш>.css),
# які вантажить components/SegCss.tsx лише на своїх сторінках.
set -euo pipefail
cd "$(dirname "$0")/../.."
TMP=$(mktemp -d)
python3 scripts/css-split/split.py . "$TMP"
node scripts/css-split/prefix.js "$TMP" "$TMP/min"
python3 scripts/css-split/emit.py . "$TMP"
rm -rf "$TMP"

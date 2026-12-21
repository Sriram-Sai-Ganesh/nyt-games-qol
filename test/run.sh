#!/bin/sh
# Runs each test/*.html page in headless Chrome and prints its result line.
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
dir="$(cd "$(dirname "$0")" && pwd)"
for page in "$dir"/*.html; do
  printf '%s: ' "$(basename "$page" .html)"
  "$chrome" --headless --disable-gpu --virtual-time-budget=20000 --dump-dom "file://$page" 2>/dev/null \
    | grep -oE '<pre id="result">(PASS|FAIL[^<]*)' | sed 's/<pre id="result">//'
done

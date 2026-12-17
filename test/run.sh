#!/bin/sh
# Runs test/connections.html in headless Chrome and prints its result line.
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$chrome" --headless --disable-gpu --virtual-time-budget=20000 --dump-dom "file://$(cd "$(dirname "$0")" && pwd)/connections.html" 2>/dev/null \
  | grep -oE '<pre id="result">(PASS|FAIL[^<]*)' | sed 's/<pre id="result">//'

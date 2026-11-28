#!/bin/bash
# Draw the five sample pictures for the plugin page into docs/img (run after build-assets.sh).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; root="$(dirname "$here")"; tmp="$(mktemp -d)"
chromium --headless=new --disable-gpu --allow-file-access-from-files --virtual-time-budget=60000 --dump-dom "file://$here/samples.html" > "$tmp/dom.html" 2>/dev/null
python3 -I "$here/write-samples.py" "$tmp/dom.html" "$root"
rm -rf "$tmp"

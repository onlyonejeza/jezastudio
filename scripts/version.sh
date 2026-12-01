#!/usr/bin/env bash
# Stamp every CSS/JS reference with a new version (?v=YYYYMMDDHHMM) so browsers
# fetch fresh files after each publish instead of serving cached copies.
# Run before every commit:  scripts/version.sh
set -euo pipefail
cd "$(dirname "$0")/.."
V="${1:-$(date +%Y%m%d%H%M)}"
python3 - "$V" <<'PY'
import re, sys, glob
v = sys.argv[1]
for f in glob.glob("*.html"):
    s = open(f).read()
    s = re.sub(r'((?:href|src)="assets/(?:css|js)/[^"?]+\.(?:css|js))(?:\?v=\d+)?"', rf'\1?v={v}"', s)
    open(f, "w").write(s)
for f in glob.glob("assets/js/**/*.js", recursive=True):
    if "/vendor/" in f: continue
    s = open(f).read()
    s = re.sub(r'(from\s+"\.{1,2}/[^"?]+\.js)(?:\?v=\d+)?"', rf'\1?v={v}"', s)
    s = re.sub(r'(import\(\s*"\.{1,2}/[^"?]+\.js)(?:\?v=\d+)?"', rf'\1?v={v}"', s)
    open(f, "w").write(s)
print("version", v)
PY

#!/usr/bin/env bash
# Add a project image in all sizes, then refresh assets/js/data/media.js.
#   scripts/add-image.sh <source image> <project-slug> <name>
# Example: scripts/add-image.sh ~/Downloads/shot.png vel 04   (use m1, m2… for phone screenshots)
# Needs macOS with Xcode command line tools (swiftc). Use images at least 1800px wide.
set -euo pipefail
cd "$(dirname "$0")/.."
src="$1"; slug="$2"; name="$3"
mkdir -p "assets/img/work/$slug"
[ -x scripts/.resize3 ] || swiftc -O scripts/resize3.swift -o scripts/.resize3
scripts/.resize3 "$src" "assets/img/work/$slug/$name" >/dev/null
python3 - <<'PY'
import os, re, subprocess
lines = ['/* Generated from the files in assets/img/work: [width, height] of every image ("gif" marks animated GIFs). */', "export const media = {"]
for slug in sorted(os.listdir("assets/img/work")):
    d = f"assets/img/work/{slug}"
    if not os.path.isdir(d): continue
    lines.append(f'  "{slug}": {{')
    for f in sorted(os.listdir(d)):
        if re.search(r"-(md|sm)\.jpg$", f) or not re.search(r"\.(jpg|gif)$", f): continue
        v = subprocess.check_output(["sips", "-g", "pixelWidth", "-g", "pixelHeight", f"{d}/{f}"]).decode().split()
        name, ext = f.rsplit(".", 1)
        gif = ', "gif"' if ext == "gif" else ""
        lines.append(f'    "{name}": [{v[-3]}, {v[-1]}{gif}],')
    lines.append("  },")
lines.append("};")
open("assets/js/data/media.js", "w").write("\n".join(lines) + "\n")
PY
echo "Added assets/img/work/$slug/$name (and refreshed media.js)"

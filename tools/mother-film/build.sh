#!/bin/bash
# Rebuilds the pictures behind the homepage hero (public/mother, drawn by src/lib/motherScene.js) from the five photographs in keys/.
# Needs macOS 15.4+ on Apple silicon, the Xcode command line tools, ffmpeg,
# and a python3 with numpy and opencv-python-headless (PYTHON=... to choose one).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="$here/../../public/mother"
py="${PYTHON:-python3}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$out" "$tmp"/m{1,2,3}

"$py" "$here/plates.py" "$here/keys" "$tmp"
swiftc -O -swift-version 5 "$here/tween.swift" -o "$tmp/tween"
for i in 1 2 3; do "$tmp/tween" "$tmp/m$i" 1440 31 "$tmp/plate$i.png" "$tmp/plate$((i + 1)).png"; done
"$py" "$here/export.py" "$tmp" "$here/keys" "$out"

# Two stills: what shows while the scene loads, and what shows when motion is turned off
"$py" "$here/walk.py" "$tmp" "$tmp/f" 0 321 320
ffmpeg -v error -y -i "$tmp/f/0000.png" -vf "crop=900:1380:120:50" -q:v 3 "$out/poster.jpg"
ffmpeg -v error -y -i "$tmp/f/0320.png" -vf "crop=900:1380:120:50" -q:v 3 "$out/baby.jpg"
ls -la "$out"

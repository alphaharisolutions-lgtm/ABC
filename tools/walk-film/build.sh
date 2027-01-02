#!/bin/bash
# Rebuilds the homepage walking film (public/walk) from the seven photographs in keys/.
# Needs macOS 15.4+ on Apple silicon, the Xcode command line tools, and ffmpeg with libsvtav1.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="$here/../../public/walk"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

swiftc -O -swift-version 5 "$here/tween.swift" -o "$tmp/tween"
mkdir -p "$tmp/f" "$tmp/k" "$out/lg" "$out/sm" "$out/hd" "$out/still"
# 1440 tall is where the in-between frames come out cleanest; taller ones tear at the hem
"$tmp/tween" "$tmp/f" 16 1440 "$here"/keys/{1,2,3,4,5,6,7}.jpg
"$tmp/tween" "$tmp/k" 1 2400 "$here"/keys/{1,2,3,4,5,6,7}.jpg >/dev/null

encode() { # source png, width:height, output file, quality
  ffmpeg -v error -y -i "$1" -vf "scale=$2:flags=lanczos,format=yuv420p" \
    -frames:v 1 -c:v libsvtav1 -preset 8 -crf "$4" "$3" 2> >(grep -v Svt >&2 || true)
}
n=0
for f in "$tmp"/f/*.png; do
  name="$(basename "$f" .png | tr -d f)"
  { encode "$f" 1200:1440 "$out/lg/$name.avif" 22; encode "$f" 720:864 "$out/sm/$name.avif" 22; } &
  n=$((n + 1)); [ $((n % 4)) -eq 0 ] && wait
done
wait
# The seven photographs themselves: full size for when she stands still, and plain JPEGs as the fallback
for i in 0 1 2 3 4 5 6; do
  name="$(printf '%03d' $((i * 16)))"
  encode "$tmp/k/f00$i.png" 2000:2400 "$out/hd/$name.avif" 20
  ffmpeg -v error -y -i "$tmp/k/f00$i.png" -vf "scale=900:1080:flags=lanczos" -q:v 3 "$out/still/$name.jpg"
done
du -sh "$out"/*

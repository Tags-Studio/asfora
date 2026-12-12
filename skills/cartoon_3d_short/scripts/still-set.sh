#!/bin/bash
# Render the reference-moment stills of a web episode twice: normal and with humans hidden (&nohum=1), for measure-hero.py.
# usage: still-set.sh <web-dir> <out-tag> [width=1080] [frames="150,900,1800,3120,3900,5040"]
# env: CHROME (chrome-headless-shell path), RENDER (path to render.mjs, default episode/render-local-480p/render.mjs), NODE_PATH with playwright-core
WEB=$(realpath "$1"); TAG=$2; W=${3:-1080}; FR=${4:-150,900,1800,3120,3900,5040}
RENDER=${RENDER:-$(dirname "$0")/../../../episode/render-local-480p/render.mjs}
for mode in "" "&nohum=1"; do
  out=r/$TAG; [ -n "$mode" ] && out=r/${TAG}_nh
  HASH="$mode" WEB="$WEB" W=$W WORKERS=${WORKERS:-3} node "$RENDER" "$out" "$FR" 1 0.95 | grep -i "err\|done"
done

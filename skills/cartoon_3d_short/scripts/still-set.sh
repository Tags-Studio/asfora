#!/bin/bash
# Render the reference-moment stills of a web episode twice: normal and with humans hidden (&nohum=1), for measure-hero.py.
# usage: still-set.sh <web-dir> <out-tag> [width=1080] [moments.json]      -> r/<tag>/fNNNN.jpg and r/<tag>_nh/fNNNN.jpg
# env: CHROME (chrome-headless-shell path), RENDER (render.mjs, default episode/render-local-480p/render.mjs), NODE_PATH with playwright-core, WORKERS
HERE=$(cd "$(dirname "$0")" && pwd)
WEB=$(realpath "$1"); TAG=$2; W=${3:-1080}; MOM=${4:-$HERE/moments.sparrow.json}
RENDER=${RENDER:-$HERE/../../../episode/render-local-480p/render.mjs}
FR=$(python3 -c "import json,sys;print(','.join(str(v) for v in json.load(open(sys.argv[1]))['frames'].values()))" "$MOM")
for mode in "" "&nohum=1"; do
  out=r/$TAG; [ -n "$mode" ] && out=r/${TAG}_nh
  HASH="$mode" WEB="$WEB" W=$W WORKERS=${WORKERS:-3} node "$RENDER" "$out" "$FR" 1 0.95 | grep -i "err\|done"
done

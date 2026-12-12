#!/usr/bin/env python3
"""Rendered hero bbox per still: |full - nohuman| > 60 (summed RGB) is the human mask (shadows included only if they differ by >60).
usage: measure-hero.py [--moments moments.json] <tag> [<tag>...]   reads r/<tag>/fNNNN.jpg and r/<tag>_nh/fNNNN.jpg (default moments = moments.sparrow.json)
Gate: hero 55-85% of frame height, group 44-50%, margins >= ~1.5% of width (16 px at 1080) on every side that should not crop."""
import sys, os, json, numpy as np
from PIL import Image
args = sys.argv[1:]; mom = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'moments.sparrow.json')
if args[:1] == ['--moments']: mom, args = args[1], args[2:]
FR = {v: k for k, v in json.load(open(mom))['frames'].items()}
for tag in args:
    res = {}
    for f, n in FR.items():
        a = np.asarray(Image.open(f'r/{tag}/f{f:04d}.jpg').convert('RGB')).astype(float)
        b = np.asarray(Image.open(f'r/{tag}_nh/f{f:04d}.jpg').convert('RGB')).astype(float)
        d = np.abs(a - b).sum(2) > 60; ys, xs = np.where(d); H, W = d.shape
        if len(ys) < 200: res[n] = None; continue
        y0, y1 = np.percentile(ys, [0.1, 99.9]); x0, x1 = np.percentile(xs, [0.1, 99.9])
        res[n] = dict(h_pct=round(100 * (y1 - y0) / H, 1), top_pct=round(100 * y0 / H, 1), bot_pct=round(100 * y1 / H, 1),
                      left_gap_px=int(x0), right_gap_px=int(W - 1 - x1), area_pct=round(100 * d.mean(), 1))
    print(tag, json.dumps(res))

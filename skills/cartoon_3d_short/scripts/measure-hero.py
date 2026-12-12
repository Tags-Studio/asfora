#!/usr/bin/env python3
"""Rendered hero bbox per still: |full - nohuman| > 60 (summed RGB) is the human mask (shadows included only if they differ by >60).
usage: measure-hero.py <tag> [<tag>...]   reads r/<tag>/fNNNN.jpg and r/<tag>_nh/fNNNN.jpg   (frames+names below = the sparrow episode's six reference moments)
Gate: hero 55-85% of frame height, group 44-50%, margins >= ~1.5% of width (16 px at 1080) on every side that should not crop."""
import sys, json, numpy as np
from PIL import Image
FR = {150: 't5', 900: 't30', 1800: 't60', 3120: 't104', 3900: 't130', 5040: 't168'}
for tag in sys.argv[1:]:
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

#!/usr/bin/env python3
"""Background softness: mean gradient magnitude (lower = softer painted edges) on a background-only crop of each still, at 540x960.
usage: bg-softness.py <ref-dir-with-tNN.jpg> <dirA> <dirB> ...   (stills r/<dir>/fNNNN.jpg). Crops are fractions of frame height, tuned to the sparrow shots; edit CROPS for a new episode.
Reference numbers (competitor): 0.8-3.9; loop13 5-13; loop14 3.7-6.6."""
import sys, json, numpy as np
from PIL import Image
TS = {5: 150, 30: 900, 60: 1800, 104: 3120}; CROPS = {5: (0.84, 0.99), 30: (0.68, 0.98), 60: (0.86, 0.99), 104: (0.90, 0.99)}
def sharp(g):
    gx = np.abs(np.diff(g, axis=1))[:-1]; gy = np.abs(np.diff(g, axis=0))[:, :-1]; return float(np.hypot(gx, gy).mean())
def row(load):
    r = {}
    for t, (a, b) in CROPS.items():
        g = np.asarray(load(t).convert('L').resize((540, 960))).astype(float)[int(a * 960):int(b * 960)]; r[f't{t}'] = round(sharp(g), 2)
    return r
ref = sys.argv[1]; print('ref', json.dumps(row(lambda t: Image.open(f'{ref}/t{t}.jpg'))))
for d in sys.argv[2:]: print(d, json.dumps(row(lambda t: Image.open(f'r/{d}/f{TS[t]:04d}.jpg'))))

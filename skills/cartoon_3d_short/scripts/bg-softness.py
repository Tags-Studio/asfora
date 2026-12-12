#!/usr/bin/env python3
"""Background softness: mean gradient magnitude (lower = softer painted edges) on a background-only crop of each still, at 540x960.
usage: bg-softness.py [--moments moments.json] <ref-dir-with-<name>.jpg> <dirA> <dirB> ...   (stills r/<dir>/fNNNN.jpg; ref stills named after the moment, e.g. t5.jpg). Crops come from moments.json.
Reference numbers (competitor): 0.8-3.9; loop13 5-13; loop14 3.7-6.6."""
import sys, os, json, numpy as np
from PIL import Image
args = sys.argv[1:]; mom = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'moments.sparrow.json')
if args[:1] == ['--moments']: mom, args = args[1], args[2:]
M = json.load(open(mom)); TS = M['frames']; CROPS = M['crops']
def sharp(g):
    gx = np.abs(np.diff(g, axis=1))[:-1]; gy = np.abs(np.diff(g, axis=0))[:, :-1]; return float(np.hypot(gx, gy).mean())
def row(load):
    r = {}
    for t, (a, b) in CROPS.items():
        g = np.asarray(load(t).convert('L').resize((540, 960))).astype(float)[int(a * 960):int(b * 960)]; r[t] = round(sharp(g), 2)
    return r
ref = args[0]; print('ref', json.dumps(row(lambda t: Image.open(f'{ref}/{t}.jpg'))))
for d in args[1:]: print(d, json.dumps(row(lambda t: Image.open(f'r/{d}/f{TS[t]:04d}.jpg'))))

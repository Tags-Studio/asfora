FACE.sad = { eye: ["lid", "lid"], brow: [-3, 2], mouth: "frown" };
FACE.snore = { eye: ["dash", "dash"], brow: [0, -1], mouth: "o" };
FACE.stubborn = { eye: ["lid", "lid"], brow: [4, -3], mouth: "frown" };
FACE.squint = { eye: ["slit", "slit"], brow: [3, -2], mouth: "dash" };
FACE.warm_joy = { eye: ["happy", "happy"], brow: [-2, -2], mouth: "smile" };
FACE.surprised_o = { eye: ["shock", "shock"], brow: [-6, -5], mouth: "O" };

// ---------------- Cast & Bird helpers (built on Pen / blob / face helpers) ----------------
const STEEL = "#aeb6bf", BRASS = "#d9a845", LEATHER = "#7a4a2a";
const PLUM_INK = "#351b33";
const SOFT_INK = typeof INK !== "undefined" ? mix(INK, PLUM_INK, 0.45) : PLUM_INK;
const CHEEK_SOFT = "rgba(242, 155, 136, 0.48)";

export const OUTFITS = {
  legion: { tunic: "#b8322f", cape: "#8f2228", skin: SKIN, helmet: true, armor: true, spear: true, shield: true },
  old: { tunic: "#2f7d32", cape: null, skin: "#eec39c", helmet: false, armor: false, spear: false, shield: false, hair: "#b8bcc2", moustache: "#8f949c", trousers: "#d8cfc2", shoe: "#f2f2f0" },
  toga: { tunic: "#f1ead8", skin: "#f5c9a0", toga: "#6b3c8f", hair: "#3b2a20", stout: true },
  civA: { tunic: "#4f7fb8", skin: "#f5c9a0", hair: "#5a3b2a" },
  civB: { tunic: "#d9a441", skin: SKIN, hair: "#2b211c", dress: "#c25a7a" },
  civC: { tunic: "#5d8a3a", skin: "#c99067", hair: "#1e1714", stout: true },
  workA: { tunic: "#8a5d3b", skin: "#f5c9a0", cap: "#c2733a", apron: "#d8c9a6" },
  layan: {
    tunic: "#f3efe6",
    dress: "#e6b325",
    overalls: "#e6b325",
    overallsShade: "#c79212",
    headband: "#f6f3ed",
    curlyHair: true,
    skin: "#f2be9b",
    hair: "#3a231b",
    shoe: "#f5f3ef",
  },
  mother: {
    tunic: "#263b78",
    dress: "#263b78",
    scarf: "#2c3e75",
    polkaDots: true,
    skin: "#f2be9b",
    hair: "#2b211c",
  },
  father: {
    tunic: "#f4f2ec",
    thobe: true,
    skin: "#eec39c",
    hair: "#3b2a20",
    beard: "#3b2a20",
    moustache: "#3b2a20",
  },
  sister: {
    tunic: "#f2849e",
    dress: "#f2849e",
    striped: true,
    stripeA: "#f2849e",
    stripeB: "#fff3c4",
    skin: "#f2be9b",
    hair: "#36221a",
  },
  workB: { tunic: "#3f6a6f", skin: "#ecd0b6", cap: "#5b4a8a", moustache: "#4a3020" },
};

const drawSoftGroundShadow = (p, cx, sole, rx, ry) => {
  const g = p.g;
  g.save();
  const grad = g.createRadialGradient(cx, sole, rx * 0.1, cx, sole, rx);
  grad.addColorStop(0, "rgba(28, 20, 32, 0.28)");
  grad.addColorStop(1, "rgba(28, 20, 32, 0)");
  g.fillStyle = grad;
  g.beginPath();
  g.ellipse(cx, sole, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
  g.restore();
};

const drawSoftCheeks = (p, cx, hc, u, facing = 0) => {
  const g = p.g;
  g.save();
  g.fillStyle = CHEEK_SOFT;
  for (const s of [-1, 1]) {
    g.beginPath();
    g.ellipse(cx + 7 * u * facing + s * 22 * u, hc + 9 * u, 8.5 * u, 5 * u, 0, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
};

const drawLayanCurlyAndOveralls = (p, O, cx, hc, chin, torsoBot, H, HH, u, ow, thick, light) => {
  const hairCol = O.hair || "#3a231b";
  // خصل كيرلي ناعمة حول الرأس
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const rx = cx + Math.cos(a) * (H.a * 0.96);
    const ry = hc - 4 * u + Math.sin(a) * (H.b * 0.88);
    p.ell(rx, ry, 11.5 * u, 10.5 * u, hairCol, ow * 0.65);
  }
  // غرّة أمامية وطوق رأس أبيض
  const bandCol = O.headband || "#f6f3ed";
  p.ell(cx, hc - H.b * 0.78, H.a * 0.86, 10 * u, bandCol, ow * 0.65);
  // حمالات وجيب أوفرول أصفر ذهبي
  const ov = O.overalls || "#e6b325";
  const ovSh = O.overallsShade || "#c79212";
  for (const s of [-1, 1]) {
    const sx = cx + s * 14 * u;
    p.poly([
      [sx - 4.5 * u, chin + 0.04 * HH],
      [sx + 4.5 * u, chin + 0.04 * HH],
      [sx + 4.5 * u, torsoBot - 0.22 * HH],
      [sx - 4.5 * u, torsoBot - 0.22 * HH],
    ], ov, ow * 0.65);
    p.dot(sx, torsoBot - 0.24 * HH, 2.4 * u, ovSh);
  }
  p.poly([
    [cx - 13 * u, torsoBot - 0.56 * HH],
    [cx + 13 * u, torsoBot - 0.56 * HH],
    [cx + 14 * u, torsoBot - 0.34 * HH],
    [cx - 14 * u, torsoBot - 0.34 * HH],
  ], ov, ow * 0.65);
  // هايلايت ناعم
  p.stroke([[cx - 10 * u, hc - H.b * 0.45], [cx - 4 * u, hc - H.b * 0.52]], 2 * u, "rgba(255,255,255,0.28)");
};

/** galea: iron bowl, brass brow band, cheek guards, transverse red crest */
const galea = (p, H, cx, hc, light, thick, ow, old, u) => {
  const crest = old ? "#8d4b3f" : "#d2372f", bowl = old ? "#8f8a7e" : STEEL;
  const cy0 = hc - H.b * 0.98;
  const cr = ellPts(cx, cy0, 0.66 * 2 * H.a, 0.42 * 2 * H.b, 180, 360, 0, 40);
  cr.push([cx + 0.66 * 2 * H.a * 0.98, cy0 + 4 * u], [cx - 0.66 * 2 * H.a * 0.98, cy0 + 4 * u]);
  const crP = [...ellPts(cx, cy0 + 2 * u, 0.62 * 2 * H.a, 0.36 * 2 * H.b, 180, 360, 0, 40)];
  p.shadedFill(crP, crest, mul(crest, [0.7, 0.62, 0.7]), light, 0.62 * 2 * H.a, 0.3);
  p.clip(crP, () => { for (let i = -9; i <= 9; i++) p.stroke([[cx + i * 7.4 * u, cy0], [cx + i * 9.4 * u, cy0 - 0.62 * H.b * Math.cos(i / 11)]], 1.2 * u, mul(crest, [0.62, 0.55, 0.62])); });
  if (old) p.clip(crP, () => { for (let i = 0; i < 6; i++) p.ell(cx + (i - 3) * 22 * u, cy0 - 18 * u - (i % 2) * 10 * u, 9 * u, 5 * u, "#6f6a5e", 0); });
  p.inkRing(crP, ow * 0.75, thick);
  p.poly(rrect(cx - 10 * u, cy0 - 6 * u, cx + 10 * u, cy0 + 6 * u, 3 * u), BRASS, 1.6 * u);
  const bandY = hc - H.b * 0.42;
  const bp = ellPts(cx, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
  p.shadedFill(bp, bowl, mul(bowl, [0.62, 0.64, 0.72]), light, H.a, 0.4);
  p.clip(bp, () => {
    p.stroke(ellPts(cx - 20 * u, bandY - 0.3 * H.b, 0.25 * H.a, 0.18 * H.b, 200, 300, 0, 16), 3.2 * u, "#ffffff55");
    if (old) for (let i = 0; i < 9; i++) p.ell(cx + Math.sin(i * 2.3) * 0.8 * H.a, bandY - (0.08 + 0.5 * ((i * 0.37) % 1)) * H.b, (3 + (i % 3) * 2) * u, (2 + (i % 2)) * u, "#8a4b22", 0);
  });
  p.inkRing(bp, ow * 0.78, thick);
  p.band([[cx - H.a * 1.04, bandY], [cx + H.a * 1.04, bandY]], old ? "#a88a4a" : BRASS, 6 * u, 1.4 * u, "round");
  for (const s of [-1, 1]) p.dot(cx + s * 0.55 * H.a, bandY, 2 * u, "#fff3c4");
};

const cheeks = (p, H, cx, hc, light, ow, old, u) => {
  const bowl = old ? "#8f8a7e" : STEEL;
  for (const s of [-1, 1]) {
    const x0 = cx + s * 0.78 * H.a, x1 = cx + s * 1.07 * H.a, y0 = hc - H.b * 0.42, y1 = hc + H.b * 0.48;
    const pts = [[x0, y0], [x1, y0], [x1 - s * 0.04 * H.a, y1 - 0.1 * H.b], [x0 + s * 0.06 * H.a, y1], [x0 - s * 0.05 * H.a, (y0 + y1) / 2]];
    p.shadedFill(pts, bowl, mul(bowl, [0.62, 0.64, 0.72]), light, 0.2 * H.a, 0.3);
    p.poly(pts, null, ow * 0.72);
    p.dot((x0 + x1) / 2, (y0 + y1) / 2 - 0.05 * H.b, 2 * u, BRASS);
  }
};

const cobweb = (p, cx, cy, r, u) => {
  const g = p.g; g.save(); g.globalAlpha = 0.75;
  for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 6); p.stroke([[cx, cy], [cx + Math.cos(a) * r, cy + Math.sin(a) * r]], 1 * u, "#f2f2f2"); }
  for (let k = 1; k <= 4; k++) { const rr = r * k / 4.3, pts = []; for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 6); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } p.stroke(pts, 0.9 * u, "#f2f2f2"); }
  g.restore();
};

/** front-facing Roman/story character. opts: expr, blink, look, facing, seed, L/R arm poses, tilt, headTilt, bob, nohelmet, light */
export const romanFront = (p, key, opts = {}) => {
  const O = typeof key === "string" ? OUTFITS[key] : key;
  const { expr = "neutral", blink = 0, look = 0, facing = 0, seed = 3, L = "hang", R = O.spear ? "spear" : "hang", tilt = 0, headTilt = 0,
    bob = 0, nohelmet = false, light = rad(-120), web = false, step = 0 } = opts;
  const lid = lidOf(blink), skin = O.skin ?? SKIN;
  const H = headBlob(seed, 118, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const torsoL = O.stout ? 1.12 : 1.08, legsL = 1.38, sole = 975;
  const torsoBot = sole - legsL * HH - bob * HH, chin = torsoBot - torsoL * HH, hc = chin - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 3.2 * u, cx = 300;
  const legCol = O.trousers || mix(O.tunic, INK, 0.62);
  const armCol = O.thobe ? O.tunic : (O.curlyHair ? skin : mix(O.tunic, INK, 0.5));
  const helmet = !!O.helmet && !nohelmet, old = O.helmet === "old";
  p.rot = null;

  drawSoftGroundShadow(p, cx, sole, 42 * u, 8 * u);

  // ---- cape / mother scarf behind ----
  if (O.cape) {
    const cp = [[cx - 0.48 * W, chin + 0.08 * HH], [cx + 0.48 * W, chin + 0.08 * HH], [cx + 0.62 * W, sole - 0.55 * HH], [cx + 0.2 * W, sole - 0.45 * HH], [cx - 0.2 * W, sole - 0.5 * HH], [cx - 0.62 * W, sole - 0.55 * HH]];
    p.gradFill(cp, O.cape, mul(O.cape, [0.6, 0.6, 0.7]), light); p.inkRing(cp, ow * 0.75, thick);
  }
  if (O.scarf) {
    const sc = [[cx - 0.54 * W, chin - 0.08 * HH], [cx + 0.54 * W, chin - 0.08 * HH], [cx + 0.64 * W, torsoBot - 0.28 * HH], [cx - 0.64 * W, torsoBot - 0.28 * HH]];
    p.gradFill(sc, O.scarf, mul(O.scarf, [0.75, 0.75, 0.85]), light); p.inkRing(sc, ow * 0.75, thick);
  }

  // ---- legs ----
  const dress = !!O.dress;
  for (const side of [-1, 1]) {
    const up = Math.max(0, Math.sin(Math.PI * 2 * (step + (side > 0 ? 0.5 : 0)))) * 30 * (step ? 1 : 0);
    const hx = cx + side * 16 * u, fx = cx + side * 22 * u, fy = sole - 4 * u - up;
    p.stroke(curve([hx, hipY], [(hx + fx) / 2 + side * 2 * u, (hipY + fy) / 2], [fx, fy]), 5.2 * u, legCol);
    const sandal = O.shoe || (O.helmet ? LEATHER : "#5a3b2a");
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 6.8 * u + 2.2, SOFT_INK);
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 6.8 * u, sandal);
    if (O.helmet) for (let k = 1; k <= 3; k++) p.stroke([[fx - 4 * u, fy - k * 0.07 * HH], [fx + 4 * u, fy - k * 0.07 * HH - 2 * u]], 1.8 * u, LEATHER);
  }

  // ---- upper body ----
  p.rot = tilt ? [rad(tilt), cx, hipY] : null;
  const T = { a: (0.4 * W) / 1.06 * (O.stout ? 1.12 : 1), b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.6, egg: O.stout ? 0.17 : 0.12, asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = cx + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const S = (side) => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const arm = (side, pose) => {
    const s = S(side), X = (k) => tcx + side * (T.a * 1.1 + k * u);
    switch (pose) {
      case "spear": return { pts: [s, [X(6), s[1] + 0.42 * HH], [X(10), s[1] + 0.2 * HH]], front: false };
      case "point": return { pts: [s, [X(28), s[1] - 0.02 * HH], [X(62), s[1] - 0.1 * HH]], front: false, finger: true };
      case "up": return { pts: [s, [X(14), s[1] - 0.3 * HH], [X(22), s[1] - 0.75 * HH]], front: false };
      case "wave": return { pts: [s, [X(16), s[1] - 0.2 * HH], [X(30 + 10 * Math.sin(opts.wv || 0)), s[1] - 0.62 * HH]], front: false };
      case "hip": return { pts: [s, [X(22), s[1] + 0.3 * HH], [tcx + side * T.a * 0.95, torsoBot - 0.3 * HH]], front: false };
      case "belly": return { pts: [s, [X(8), s[1] + 0.45 * HH], [tcx + side * 0.25 * T.a, torsoBot - 0.35 * HH]], front: true };
      case "temple": return { pts: [s, [X(26), s[1] + 0.05 * HH], [cx + side * (H.a + 16 * u), hc - 0.1 * HH]], front: false, swirl: true };
      case "lift": return { pts: [s, [X(20), s[1] - 0.25 * HH], [X(4), s[1] - 0.82 * HH]], front: false };
      case "shield": return { pts: [s, [X(4), s[1] + 0.4 * HH], [tcx + side * 0.6 * T.a, torsoBot - 0.1 * HH]], front: true };
      case "cross": return { pts: [s, [X(2), s[1] + 0.38 * HH], [tcx - side * 0.45 * T.a, s[1] + 0.32 * HH]], front: true };
      case "reach": { const lf = (opts.lift || 0) * 0.62 * HH; return { pts: [s, [X(42), s[1] - 0.12 * HH - lf * 0.6], [X(82), s[1] - 0.5 * HH - lf]], front: false }; }
      case "cheek": return { pts: [s, [X(16), s[1] + 0.05 * HH], [cx + side * (H.a + 2 * u), hc + 0.25 * H.b]], front: false };
      case "thumb": return { pts: [s, [X(20), s[1] + 0.12 * HH], [X(44), s[1] - 0.12 * HH]], front: false, thumb: true };
      default: return { pts: [s, [X(4), s[1] + 0.48 * HH], [X(3), chin + 1.04 * HH]], front: false };
    }
  };
  const arms = [arm(-1, L), arm(1, R)];
  const drawArm = (a) => {
    p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 4.6 * u, armCol);
    const [hx, hy] = a.pts[2];
    p.dot(hx, hy, 4.8 * u);
    if (a.finger) { const dx = a.pts[2][0] - a.pts[1][0], dy = a.pts[2][1] - a.pts[1][1], l = Math.hypot(dx, dy); p.stroke([[hx, hy], [hx + dx / l * 14 * u, hy + dy / l * 14 * u]], 2.2 * u); }
    if (a.thumb) p.stroke([[hx, hy], [hx + Math.sign(hx - cx) * 6 * u, hy - 12 * u]], 2.2 * u);
  };
  if (O.spear && R === "spear") {
    const [hx, hy] = arms[1].pts[2], s0 = [hx + 2 * u, sole - 2 * u], s1 = [hx - 3 * u, 70];
    p.band([s0, s1], old ? "#6d5236" : "#8a5a34", 3.8 * u, 1.2 * u, "round");
    const tip = [[s1[0] - 7 * u, s1[1] + 6 * u], [s1[0], s1[1] - 34 * u], [s1[0] + 7 * u, s1[1] + 6 * u], [s1[0], s1[1] + 14 * u]];
    p.poly(tip, old ? "#8b7c6a" : "#c9cfd6", 1.6 * u);
    if (web) cobweb(p, s1[0] - 2 * u, s1[1] + 60 * u, 70 * u, u);
  }
  for (const a of arms) if (!a.front) drawArm(a);

  if (dress) {
    const D = { a: 0.5 * W * 0.98, b: 0.5 * ((sole - 0.35 * HH) - (chin - 0.2 * HH)), nTop: 2.0, nBot: 3.0, egg: 0.35, asym: 0, rot: 0, noise: 0.006, seed: seed + 9 };
    const dp = blobPts(cx, sole - 0.35 * HH - D.b, D);
    p.gradFill(dp, O.dress, mul(O.dress, SH_CLOTH), light);
    if (O.polkaDots) {
      p.clip(dp, () => {
        for (let py = chin + 0.25 * HH; py < sole - 0.4 * HH; py += 16 * u) {
          for (let px = cx - 0.36 * W; px <= cx + 0.36 * W; px += 16 * u) {
            p.dot(px, py, 2.3 * u, "#f5f2eb");
          }
        }
        p.band([[cx - 0.5 * W, torsoBot - 0.22 * HH], [cx + 0.5 * W, torsoBot - 0.22 * HH]], "#e5be56", 4.5 * u, 1 * u);
      });
    }
    if (O.striped) {
      p.clip(dp, () => {
        const cA = O.stripeA || "#f2849e", cB = O.stripeB || "#fff3c4";
        for (let i = 0; i < 8; i++) {
          const sy = chin + 0.05 * HH + i * 11 * u;
          p.poly([[cx - 0.6 * W, sy], [cx + 0.6 * W, sy], [cx + 0.6 * W, sy + 5.5 * u], [cx - 0.6 * W, sy + 5.5 * u]], i % 2 === 0 ? cA : cB, 0);
        }
      });
    }
    p.inkRing(dp, ow * 0.82, thick);
  }

  if (!dress) {
    const sk = [[tcx - 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 1.0 * T.a, torsoBot + 0.3 * HH], [tcx - 1.0 * T.a, torsoBot + 0.3 * HH]];
    p.gradFill(sk, O.tunic, mul(O.tunic, SH_CLOTH), light); p.poly(sk, null, ow * 0.72);
    if (O.armor) for (let i = -3; i <= 3; i++) { const x = tcx + i * 0.27 * T.a, st = [[x - 9 * u, torsoBot - 0.05 * HH], [x + 9 * u, torsoBot - 0.05 * HH], [x + 9 * u, torsoBot + 0.22 * HH], [x - 9 * u, torsoBot + 0.22 * HH]]; p.poly(st, old ? "#5e4632" : LEATHER, 1.4 * u); }
  }

  p.gradFill(tp, O.tunic, mul(O.tunic, SH_CLOTH), light);
  p.clip(tp, () => {
    if (O.armor) {
      const top = chin - 0.1 * HH, bot = torsoBot - 0.25 * HH, n = 5;
      for (let i = 0; i < n; i++) {
        const y0 = top + (bot - top) * i / n, y1 = top + (bot - top) * (i + 1) / n;
        const c = old ? (i % 2 ? "#8d8679" : "#9a9384") : (i % 2 ? "#a7b0ba" : "#bcc4cc");
        p.poly([[tcx - 1.5 * T.a, y0], [tcx + 1.5 * T.a, y0 + 3 * u], [tcx + 1.5 * T.a, y1 + 3 * u], [tcx - 1.5 * T.a, y1]], c, 1.5 * u);
      }
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.2 * HH], [tcx + 1.4 * T.a, torsoBot - 0.2 * HH]], LEATHER, 0.08 * HH, 1.3 * u);
      for (let i = -2; i <= 2; i++) p.dot(tcx + i * 0.3 * T.a, torsoBot - 0.2 * HH, 2.2 * u, BRASS);
    } else if (O.thobe) {
      p.stroke([[tcx, chin + 0.05 * HH], [tcx, torsoBot + 0.15 * HH]], 2 * u, mul(O.tunic, [0.75, 0.75, 0.78]));
    } else {
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.24 * HH], [tcx + 1.4 * T.a, torsoBot - 0.24 * HH]], O.apron ? "#5a3b2a" : "#e2c27a", 0.05 * HH, 1.1 * u);
      if (O.toga) p.band([[tcx - 1.0 * T.a, chin - 0.1 * HH], [tcx + 1.1 * T.a, torsoBot - 0.1 * HH]], O.toga, 0.16 * HH, 1.4 * u);
      if (O.apron) p.poly([[tcx - 0.55 * T.a, torsoBot - 0.2 * HH], [tcx + 0.55 * T.a, torsoBot - 0.2 * HH], [tcx + 0.6 * T.a, torsoBot + 0.2 * HH], [tcx - 0.6 * T.a, torsoBot + 0.2 * HH]], O.apron, 1.4 * u);
      p.stroke([[tcx - 0.2 * T.a, chin + 0.02 * HH], [tcx, chin + 0.16 * HH], [tcx + 0.2 * T.a, chin + 0.02 * HH]], 1.8 * u);
    }
  });
  p.inkRing(tp, ow * 0.82, thick);

  if (O.armor) for (const s of [-1, 1]) {
    const sp = ellPts(tcx + s * 0.72 * T.a, chin + 0.1 * HH, 0.42 * T.a, 0.13 * HH, 180, 360, s * 8, 20);
    p.poly(sp, old ? "#9a9384" : "#c5ccd3", 1.5 * u);
  }
  for (const a of arms) if (a.front) drawArm(a);

  if (O.shield && L === "shield") {
    const sx = tcx - 0.55 * T.a, sy = torsoBot + 0.05 * HH, sw = 0.36 * W, sh = 0.78 * HH;
    const sp = rrect(sx - sw, sy - sh, sx + sw, sy + sh, 8 * u);
    p.gradFill(sp, "#c0302c", "#7d1d22", light);
    p.clip(sp, () => {
      p.band([[sx - sw, sy], [sx + sw, sy]], BRASS, 5 * u, 1.1 * u);
      p.band([[sx, sy - sh], [sx, sy + sh]], BRASS, 5 * u, 1.1 * u);
    });
    p.ell(sx, sy, 12 * u, 12 * u, "#e6c068", 1.8 * u);
    p.inkRing(sp, ow * 0.82, thick);
  }

  // ---- head ----
  const [cpx, cpy] = rotAbout([cx, chin], rad(tilt), [cx, hipY]);
  const Ah = tilt + headTilt;
  p.rot = Ah ? [rad(Ah), cx, chin, cpx - cx, cpy - chin] : null;
  if (helmet) galea(p, H, cx, hc, light, thick, ow, old, u);
  const hp = blobPts(cx, hc, H);
  if (O.curlyHair) drawLayanCurlyAndOveralls(p, O, cx, hc, chin, torsoBot, H, HH, u, ow, thick, light);
  else if (O.hair && !helmet) { const hb = blobPts(cx, hc - 0.03 * HH, { ...H, a: H.a * 1.04, b: H.b * 1.05 }); p.poly(hb, O.hair, 0); }

  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow * 0.82, thick);
  drawSoftCheeks(p, cx, hc, u, facing);

  if (helmet) {
    const bandY = hc - H.b * 0.42, bp = ellPts(cx, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
    p.shadedFill(bp, old ? "#8f8a7e" : STEEL, mul(old ? "#8f8a7e" : STEEL, [0.62, 0.64, 0.72]), light, H.a, 0.4);
    p.poly(bp, null, ow * 0.78);
    p.band([[cx - H.a * 1.05, bandY], [cx + H.a * 1.05, bandY]], old ? "#a88a4a" : BRASS, 6 * u, 1.4 * u, "round");
    cheeks(p, H, cx, hc, light, ow, old, u);
  } else if (O.curlyHair) {
    drawLayanCurlyAndOveralls(p, O, cx, hc, chin, torsoBot, H, HH, u, ow, thick, light);
  } else if (O.scarf) hatOn(p, { hat: "hijab", scarf: O.scarf, hair: O.scarf, jacket: O.tunic }, hp, H, cx, hc, light, seed, facing, false);
  else if (O.cap) hatOn(p, { hat: "cap", cap: O.cap, jacket: O.tunic }, hp, H, cx, hc, light, seed, facing, false);
  else if (O.hair) hatOn(p, { hat: "hair", hair: O.hair, jacket: O.tunic }, hp, H, cx, hc, light, seed, facing, false);
  else if (O.helmet && nohelmet) {
    for (const s of [-1, 1]) p.ell(cx + s * 0.9 * H.a, hc - 0.1 * H.b, 0.22 * H.a, 0.3 * H.b, "#f4f1ea", 2.2 * u);
  }

  if (O.beard) {
    const bd = blobPts(cx + 6 * u * facing, hc + 0.82 * H.b, { a: 0.6 * H.a, b: 0.72 * H.b, nTop: 2.4, nBot: 1.6, egg: -0.35, asym: 0, rot: 0, noise: 0.018, seed: seed + 4 });
    p.shadedFill(bd, O.beard, mul(O.beard, [0.86, 0.86, 0.92]), light, 0.6 * H.a, 0.3);
    p.inkRing(bd, ow * 0.72, thick);
  }

  faceFront(p, cx, hc, W, expr, facing, look, lid, helmet, skin, O.beard ? O.beard : O.moustache, !!O.stout);
  if (O.brows) for (const s of [-1, 1]) p.ell(cx + 7 * u * facing + s * 14 * u, hc - 20 * u, 11 * u, 5 * u, O.brows, 1.6 * u);
  if (O.beard && (expr === "shock" || expr === "snore")) p.ell(cx + 8 * u * facing, hc + 22 * u, 6 * u, 7 * u, "#5a1e28", 1.6 * u);
  p.rot = null;

  if (arms.some((a) => a.swirl)) {
    const a = arms.find((x) => x.swirl), [hx, hy] = a.pts[2], ph = opts.swirl || 0, pts = [];
    for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 4 + ph, r = (4 + i * 0.7) * u; pts.push([hx + Math.cos(t) * r, hy - 40 * u + Math.sin(t) * r]); }
    p.stroke(pts, 2.5 * u, "#ffffff"); p.stroke(pts, 1.2 * u, SOFT_INK);
  }
};

/** Soft blue sparrow card with gentle eyes, crest, wing flap, beak peck and ground shadow */
export const sparrowFront = (p, opts = {}) => {
  const { wingFlap = 0, peck = 0, look = 0, tint = "#3a8fd6", chest = "#c4e4fa", beak = "#e89448", leg = "#e0893d" } = opts;
  const cx = 300, sole = 965;
  drawSoftGroundShadow(p, cx, sole, 78, 14);
  p.rot = null;

  // أرجل برتقالية ناعمة بثلاث أصابع
  for (const s of [-1, 1]) {
    const lx = cx + s * 36, ty = 785;
    p.stroke([[lx, ty], [lx, 954]], 9, leg);
    for (const dx of [-15, 0, 15]) p.stroke([[lx, 954], [lx + dx, 962]], 6, leg);
  }

  // جسم ناعم وخصلة رأس
  p.ell(cx, 625, 132, 158, tint, 4.5);
  p.ell(cx, 420, 98, 92, tint, 4.5);
  p.poly([[cx - 10, 328], [cx + 4, 290], [cx + 20, 312], [cx + 8, 330]], tint, 4);
  p.ell(cx, 512, 58, 24, chest, 0);

  // جناح مرفرف بنعومة
  p.rot = [wingFlap, cx + 115, 565];
  p.ell(cx + 132, 615, 30, 72, mul(tint, [0.76, 0.80, 0.92]), 4.2);
  p.rot = null;

  // عيون دائرية ناعمة بلمعة + منقار مع حركة نقر
  for (const s of [-1, 1]) {
    const ex = cx + s * 44, ey = 410;
    p.ell(ex, ey, 24, 29, "#ffffff", 4.2);
    p.ell(ex + look * 8 + s * 2, ey + 2, 13.5, 17.5, "#16161a", 0);
    p.ell(ex - 4, ey - 7, 5.5, 5.5, "#ffffff", 0);
  }
  p.ell(cx, 456 + peck * 18, 22, 21 + peck * 5, beak, 4.2);
};

/** Three gentle birds with staggered wing/peck motion */
export const flockThreeBirds = (p, t = 0) => {
  const configs = [
    { x: 155, y: 540, s: 0.56, tint: "#7a8da6", chest: "#dce5f0", phase: 0.0 },
    { x: 300, y: 515, s: 0.62, tint: "#8c6244", chest: "#f2dcc4", phase: 1.4 },
    { x: 450, y: 550, s: 0.55, tint: "#4b94d4", chest: "#cde6fa", phase: 2.8 },
  ];
  const g = p.g;
  for (const c of configs) {
    const flap = Math.sin(t * 10 + c.phase) * 0.35;
    const bob = Math.sin(t * 6 + c.phase) * 10;
    g.save();
    g.translate(c.x, c.y + bob);
    g.scale(c.s, c.s);
    g.translate(-300, -560);
    sparrowFront(p, { wingFlap: flap, peck: Math.max(0, Math.sin(t * 7 + c.phase)) * 0.25, tint: c.tint, chest: c.chest });
    g.restore();
  }
};

/** loose helmet prop card (lifted off the old soldier) */
export const helmetCard = (p) => {
  const H = headBlob(3, 118, 0), u = 2 * H.a / 100, hc = 560, light = rad(-120), thick = thickAngle(light), ow = 3.2 * u;
  galea(p, H, 300, hc, light, thick, ow, true, u);
  const bandY = hc - H.b * 0.42, bp = ellPts(300, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
  p.ell(300, bandY, H.a * 1.05, 0.12 * H.b, "#2a221e", 0);
  p.shadedFill(bp, "#8f8a7e", mul("#8f8a7e", [0.62, 0.64, 0.72]), light, H.a, 0.4);
  p.poly(bp, null, ow * 0.78);
  p.band([[300 - H.a * 1.05, bandY], [300 + H.a * 1.05, bandY]], "#a88a4a", 6 * u, 1.4 * u, "round");
  cheeks(p, H, 300, hc, light, ow, true, u);
};

/** ZZZ for the sleeping guard */
export const fxZ = (p, t) => {
  const g = p.g; g.save(); g.font = "900 120px Arial Black, Arial"; g.lineJoin = "round";
  for (let i = 0; i < 3; i++) {
    const k = (t + i / 3) % 1, x = 220 + i * 70 + Math.sin(k * 6) * 20, y = 700 - k * 500, s = 0.5 + k * 0.7;
    g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = Math.min(1, (1 - k) * 2.5);
    g.lineWidth = 12; g.strokeStyle = SOFT_INK; g.strokeText("Z", 0, 0); g.fillStyle = "#ffffff"; g.fillText("Z", 0, 0); g.restore();
  }
  g.restore();
};
/** falling leaf */
export const fxLeaf = (p, col) => { p.poly([[300, 380], [420, 470], [300, 620], [180, 470]], col, 10); p.stroke([[300, 400], [300, 600]], 6); };
/** dust cloud puff (k 0..1 growth) */
export const fxDust = (p, k, col = "#e8dcc4") => {
  const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k * k);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, r = 90 + 150 * k; p.ell(300 + Math.cos(a) * r, 520 + Math.sin(a) * r * 0.6, 120 + 60 * k, 100 + 50 * k, col, 9); }
  p.ell(300, 520, 170 + 110 * k, 140 + 80 * k, col, 0);
  g.restore();
};
export const fxDrip = (p) => p.ell(300, 500, 40, 64, "#9fd4ff", 7.5);
export const fxWood = (p, seed) => { p.poly([[200, 420], [400, 400], [420, 560], [230, 600]], "#5b3d22", 10); p.stroke([[240, 450], [380, 440]], 5, "#3a2614"); p.ell(330, 520, 26, 18, "#4d7a32", 0); };

export const headCenter = (seed = 3) => { const H = headBlob(seed, 118, 0), HH = 2 * H.b; return 975 - 1.38 * HH - 1.08 * HH - H.b; };
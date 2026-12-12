// hybrid-cast.js — "evolved stickman" cast kit for cartoon_3d_short (loop14, 2026-12-12).
// Wide round head, plump egg torso, thin stick limbs, heavy ink, small-curl volume hair; drawn on a 600x1000 card, soles at y=968.
// Contract: drawHumanHybrid(who, opts)(pen) with who in layan|sister|mother|father(+elderly), opts {expr,happy,L,R,wv,blink,look,bob,step,hs,elderly}.
// To cast a NEW episode: keep the kit helpers (hEgg, hHead, hArm, hLegs, hFace, hCurlMane, hFringe, hStroke, hLimb, hGrad) and write a new
// drawHumanHybrid-style function composing them; measured proportions + gates: references/hybrid-cast.md.
// Zero dependencies (fillStroke is local). Credits: mromidev/claude-animated-shorts (MIT, world/card system), kaomei/stickman-video-director (MIT, cast grammar).
const PLUM = '#2a1626';
function fillStroke(g, fill, lw = 5, ol = PLUM) {
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw > 0) { g.strokeStyle = ol; g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
}
// Big round head, plump egg torso, thin short stick limbs, heavy ink outline, true-volume curly hair.
// Same drawHuman(who, opts) contract as the rich cast, so staging/cameras/timings are untouched.
// 600x1000 card, soles at y=968, so hero % of frame is unchanged (head top ~y=100 as before).
export const HOL = '#170d16', HOW = 9.5, HLW = 8.2;
export const hStroke = (g, fill, lw = HOW) => fillStroke(g, fill, lw, HOL);
export const hGrad = (g, x0, y0, x1, y1, a, b, c) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, a); gr.addColorStop(0.62, b); gr.addColorStop(1, c || b); return gr; };
export function hLimb(g, pts, col, w, ol = 6) {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = HOL; g.lineWidth = w + ol * 2; g.stroke();
  g.strokeStyle = col; g.lineWidth = w; g.stroke();
}
export function hArm(g, side, pose, sx, sy, sleeve, skin, wv = 0, hand = 15) {
  let el, hd;
  switch (pose) {
    case 'wave': case 'raised': el = [sx + side * 46, sy - 44]; hd = [sx + side * (64 + Math.sin(wv) * 14), sy - 150 - Math.cos(wv) * 8]; break;
    case 'up': el = [sx + side * 40, sy - 40]; hd = [sx + side * 52, sy - 138]; break;
    case 'point': el = [sx + side * 62, sy + 22]; hd = [sx + side * 142, sy + Math.sin(wv) * 6]; break;
    case 'cheek': el = [sx + side * 52, sy + 40]; hd = [300 + side * 108, 346]; break;
    case 'belly': el = [sx + side * 14, sy + 96]; hd = [300 + side * 52, sy + 168]; break;
    case 'cross': el = [sx + side * 16, sy + 96]; hd = [300 - side * 40, sy + 150]; break;
    default: el = [sx + side * 14, sy + 108]; hd = [sx + side * 22, sy + 212];
  }
  const mid = [(sx + el[0]) / 2, (sy + el[1]) / 2];
  hLimb(g, [[sx, sy], el], sleeve, 17, 6.4);
  hLimb(g, [el, hd], skin, 12.5, 6);
  g.beginPath(); g.arc(hd[0], hd[1], hand, 0, 7); hStroke(g, skin, 6.4);
}
export function hLegs(g, hipY, sole, pant, shoe, step = 0, spread = 40, w = 15, shoeSole = '#f1ece2') {
  for (const s of [-1, 1]) {
    const lift = step ? Math.max(0, Math.sin(step * Math.PI * 2 + (s > 0 ? Math.PI : 0))) * 24 : 0;
    const fx = 300 + s * spread, fy = sole - lift;
    hLimb(g, [[300 + s * 28, hipY], [fx, fy - 14]], pant, w, 6.2);
    g.beginPath(); g.ellipse(fx + s * 9, fy - 6, 36, 14, 0, 0, 7); hStroke(g, shoe, 6.4);
    g.strokeStyle = 'rgba(23,13,22,0.25)'; g.lineWidth = 3; g.beginPath(); g.ellipse(fx + s * 9, fy - 3, 30, 8, 0, 0.1, Math.PI - 0.1); g.stroke();
  }
}
export function hHead(g, cx, cy, rx, ry, skin, skinSh) {
  const gr = g.createRadialGradient(cx - rx * 0.32, cy - ry * 0.38, 12, cx + rx * 0.1, cy + ry * 0.1, rx * 1.28);
  gr.addColorStop(0, '#ffe4c9'); gr.addColorStop(0.5, skin); gr.addColorStop(1, skinSh);
  g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); hStroke(g, gr, HOW);
}
export function hEgg(g, cx, top, bot, rx, fill, lw = HOW) {
  const h = bot - top, wy = top + h * 0.62;
  g.beginPath(); g.moveTo(cx, top);
  g.bezierCurveTo(cx + rx * 0.82, top, cx + rx, top + h * 0.26, cx + rx, wy);
  g.bezierCurveTo(cx + rx, bot - h * 0.1, cx + rx * 0.55, bot, cx, bot);
  g.bezierCurveTo(cx - rx * 0.55, bot, cx - rx, bot - h * 0.1, cx - rx, wy);
  g.bezierCurveTo(cx - rx, top + h * 0.26, cx - rx * 0.82, top, cx, top); g.closePath();
  hStroke(g, fill, lw);
}
export function hFace(g, cx, cy, expr, blink, look = 0, o = {}) {
  const lash = !!o.lash, brow = o.brow || '#2a1a14', my = o.mouthY ?? (cy + 70), ey = cy + 2, fw = o.fw || 1, ex = 50 * fw;
  for (const s of [-1, 1]) { g.fillStyle = `rgba(240,120,112,${o.blushA ?? 0.5})`; g.beginPath(); g.ellipse(cx + s * 86 * fw, cy + 44, 22, 14, 0, 0, 7); g.fill(); }
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const s of [-1, 1]) {
    const x = cx + s * ex + look * 6;
    if (expr === 'happy' || blink >= 1) {
      g.beginPath(); g.moveTo(x - 23, ey + 7); g.quadraticCurveTo(x, ey - 19, x + 23, ey + 7);
      g.strokeStyle = '#1a1015'; g.lineWidth = 7; g.stroke();
      if (lash) { g.lineWidth = 4.6; for (const [dx, dy] of [[0, -8], [6, -2], [8, 5]]) { g.beginPath(); g.moveTo(x + s * 21, ey + 1); g.lineTo(x + s * (23 + dx * 1.7), ey + 1 + dy * 1.4 - 4); g.stroke(); } }
    } else if (expr === 'shock') {
      g.beginPath(); g.arc(x, ey, 21, 0, 7); hStroke(g, '#ffffff', 5);
      g.fillStyle = '#1a1015'; g.beginPath(); g.arc(x + look * 5, ey + 1, 8.5, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x + look * 5 - 2.6, ey - 3, 2.8, 0, 7); g.fill();
    } else {
      g.fillStyle = '#1a1015'; g.beginPath(); g.ellipse(x + look * 5, ey + 2, 8.5, expr === 'sad' ? 12 : 13.5, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x + look * 5 - 2.6, ey - 3, 2.7, 0, 7); g.fill();
      if (lash) { g.strokeStyle = '#1a1015'; g.lineWidth = 4.4; g.beginPath(); g.moveTo(x + s * 9, ey - 6); g.lineTo(x + s * 19, ey - 12); g.stroke(); }
    }
    g.strokeStyle = brow; g.lineWidth = o.elder ? 8 : 6.4;
    g.beginPath();
    const bx = cx + s * ex, by = cy - 30;
    if (expr === 'sad' || expr === 'serious') { g.moveTo(bx - s * 24, by + 9); g.quadraticCurveTo(bx, by - 3, bx + s * 24, by + 3); }
    else if (expr === 'shock') { g.moveTo(bx - 22, by - 3); g.quadraticCurveTo(bx, by - 17, bx + 22, by - 3); }
    else { g.moveTo(bx - 22, by + 4); g.quadraticCurveTo(bx, by - 9, bx + 22, by + 3); }
    g.stroke();
  }
  if (expr === 'happy') {
    g.beginPath(); g.moveTo(cx - 30, my - 9); g.quadraticCurveTo(cx, my - 5, cx + 30, my - 9);
    g.bezierCurveTo(cx + 28, my + 30, cx - 28, my + 30, cx - 30, my - 9); g.closePath();
    hStroke(g, '#5a1e24', 5.6);
    g.save(); g.clip(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(cx, my - 10, 24, 8, 0, 0, 7); g.fill();
    g.fillStyle = '#ea6f7c'; g.beginPath(); g.ellipse(cx, my + 19, 17, 12, 0, 0, 7); g.fill(); g.restore();
  } else if (expr === 'shock') {
    g.beginPath(); g.ellipse(cx, my + 6, 16, 22, 0, 0, 7); hStroke(g, '#5a1e24', 5.6);
    g.save(); g.clip(); g.fillStyle = '#ea6f7c'; g.beginPath(); g.ellipse(cx, my + 20, 11, 9, 0, 0, 7); g.fill(); g.restore();
  } else {
    g.beginPath();
    if (expr === 'sad') { g.moveTo(cx - 22, my + 10); g.quadraticCurveTo(cx, my - 8, cx + 22, my + 10); }
    else if (expr === 'serious') { g.moveTo(cx - 17, my + 4); g.quadraticCurveTo(cx, my + 2, cx + 17, my + 4); }
    else { g.moveTo(cx - 21, my - 2); g.quadraticCurveTo(cx, my + 16, cx + 21, my - 2); }
    g.strokeStyle = '#4a1d1d'; g.lineWidth = 6.4; g.stroke();
  }
}
// true-volume curly mane: three overlapping rings of many SMALL curls (reads fluffy like the reference, not bead ropes)
export function hCurlMane(g, cx, cy, rx, ry, r, hair, hairSh, hairHi, sideDrop = 120) {
  const curl = (x, y, rr, lw) => {
    g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2);
    const gr = g.createRadialGradient(x - rr * 0.32, y - rr * 0.34, rr * 0.1, x, y, rr);
    gr.addColorStop(0, hairHi); gr.addColorStop(0.5, hair); gr.addColorStop(1, hairSh);
    hStroke(g, gr, lw);
  };
  const ring = (k, n, a0, a1, rr, lw) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (a0 + (a1 - a0) * i / (n - 1)), j = 1 + 0.04 * Math.sin(i * 2.3);
      curl(cx + Math.cos(a) * rx * k * j, cy + Math.sin(a) * ry * k * j, rr * (0.9 + 0.2 * (((i * 7) % 5) / 4)), lw);
    }
  };
  g.beginPath(); g.ellipse(cx, cy, rx * 0.8, ry * 0.8, 0, 0, 7); g.fillStyle = hairSh; g.fill();
  // side locks hanging beside the cheeks
  for (const s of [-1, 1]) for (let k = 0; k < 6; k++) curl(cx + s * (rx - 6 - (k % 2) * 12), cy + 10 + k * (sideDrop / 6), r * (0.95 - k * 0.025), 5);
  ring(1.0, 36, 1.04, 1.96, r, 5);
  ring(0.82, 28, 1.06, 1.94, r * 0.96, 5);
  ring(0.62, 20, 1.1, 1.9, r * 0.92, 5);
  g.beginPath(); g.ellipse(cx, cy + 2, rx * 0.55, ry * 0.5, 0, 0, 7); g.fillStyle = hairSh; g.fill();
}
export function hFringe(g, cx, cy, rx, r, hair, hairSh, hairHi, n = 7) {
  for (let i = 0; i < n; i++) {
    const x = cx - rx * 0.84 + (rx * 1.68) * i / (n - 1), y = cy - 64 + Math.abs(i - (n - 1) / 2) * 5 + (i % 2) * 5;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
    const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); gr.addColorStop(0, hairHi); gr.addColorStop(0.55, hair); gr.addColorStop(1, hairSh);
    hStroke(g, gr, 5.8);
  }
}
export function drawHumanHybrid(who, o = {}) {
  return (p) => {
    p.ol = 5.5;
    const g = p.g;
    const expr = o.expr === 'smile' ? (o.happy ? 'happy' : 'smile') : (o.expr || 'neutral');
    const bob = (o.bob || 0) * 260, cx = 300, sole = 968, blink = o.blink || 0, look = o.look || 0;
    g.save(); g.translate(0, bob);
    // Proportions measured from the reference still (t=104, 720x1280): face ellipse w/h = 1.44, hair width = 55% of figure height,
    // egg torso = 28% of figure height, thin legs = 30%. Card space: head top ~100, soles 968 (hero % of frame unchanged).
    if (who === 'layan' || who === 'sister') {
      const sis = who === 'sister';
      const hair = '#47281c', hairSh = '#25130d', hairHi = '#6d4430', skin = '#f1bf93', skinSh = '#d28f61';
      const HY = 306, HRX = sis ? 138 : 152, HRY = sis ? 104 : 114, hs = o.hs || 1;
      hCurlMane(g, cx, HY - 22, HRX + (sis ? 40 : 60) * hs, HRY + (sis ? 48 : 60) * hs, (sis ? 24 : 27) * (0.6 + 0.4 * hs), hair, hairSh, hairHi, (sis ? 120 : 140) * hs);
      hLegs(g, 690, sole, sis ? '#8a6aa8' : '#e9b41f', '#f4f0e6', o.step || 0, 40, 15);
      const shirt = sis ? '#fff1c4' : '#f6f1e6', ET = 408, EB = sis ? 690 : 706, ER = 116;
      hEgg(g, cx, ET, EB, ER, hGrad(g, 185, 420, 415, 700, shirt, shirt, sis ? '#e4d3a0' : '#d9d0bd'));
      g.save(); g.beginPath(); g.ellipse(cx, (ET + EB) / 2 + 6, ER - 1, (EB - ET) / 2 - 2, 0, 0, 7); g.clip();
      if (sis) {
        g.fillStyle = '#ee7f9b'; for (let i = 0; i < 6; i++) g.fillRect(150, 430 + i * 36, 300, 18);
        g.fillStyle = 'rgba(70,30,60,0.18)'; g.fillRect(340, 380, 100, 400);
      } else {
        g.fillStyle = hGrad(g, 180, 540, 420, 720, '#f3c23a', '#e4ae1e', '#c48c12'); g.fillRect(150, 540, 300, 200);
        g.fillStyle = 'rgba(120,80,10,0.22)'; g.fillRect(345, 540, 100, 200);
        g.strokeStyle = HOL; g.lineWidth = 7; g.beginPath(); g.moveTo(150, 540); g.lineTo(450, 540); g.stroke();
      }
      g.restore();
      hEgg(g, cx, ET, EB, ER, null);
      if (sis) {
        g.beginPath(); g.moveTo(198, 640); g.quadraticCurveTo(300, 622, 402, 640); g.lineTo(440, 738); g.quadraticCurveTo(300, 764, 160, 738); g.closePath();
        hStroke(g, hGrad(g, 160, 640, 440, 760, '#9b7fba', '#85659f', '#654683'));
        for (const px of [230, 275, 325, 370]) { g.beginPath(); g.moveTo(px, 652); g.lineTo(px + (px - 300) * 0.22, 748); g.strokeStyle = 'rgba(30,15,40,0.28)'; g.lineWidth = 3.4; g.stroke(); }
      } else {
        for (const bx of [-1, 1]) { g.beginPath(); g.moveTo(cx + bx * 54, 418); g.lineTo(cx + bx * 78, 418); g.lineTo(cx + bx * 74, 548); g.lineTo(cx + bx * 50, 548); g.closePath(); hStroke(g, '#ecb52a', 7); }
        g.beginPath(); g.roundRect(258, 584, 84, 76, [8, 8, 22, 22]); hStroke(g, hGrad(g, 258, 584, 342, 660, '#f7d155', '#f1c13d', '#d9a21d'), 7);
        for (const bx of [-1, 1]) { g.beginPath(); g.arc(cx + bx * 64, 552, 9, 0, 7); hStroke(g, '#8f5f1a', 4.6); }
      }
      const slv = sis ? '#ee7f9b' : '#f6f1e6';
      hArm(g, -1, o.L || 'hang', 190, 452, slv, skin, o.wv); hArm(g, 1, o.R || 'hang', 410, 452, slv, skin, o.wv);
      hHead(g, cx, HY, HRX, HRY, skin, skinSh);
      hFringe(g, cx, HY - 52, HRX, sis ? 21 : 23, hair, hairSh, hairHi, sis ? 9 : 10);
      g.beginPath(); g.ellipse(cx, HY - 40, HRX + 2, 72, 0, Math.PI * 1.1, Math.PI * 1.9);
      g.strokeStyle = HOL; g.lineWidth = 26; g.lineCap = 'round'; g.stroke();
      g.strokeStyle = sis ? '#f2829e' : '#f8f4ea'; g.lineWidth = 15; g.stroke();
      if (!sis) { g.strokeStyle = '#d9d0bd'; g.lineWidth = 3; g.stroke(); }
      if (sis) { g.save(); g.translate(cx - 92, HY - 88); g.rotate(-0.35); g.beginPath(); g.ellipse(-17, 0, 19, 12, -0.2, 0, 7); g.ellipse(17, 0, 19, 12, 0.2, 0, 7); hStroke(g, '#f2829e', 5.4); g.beginPath(); g.arc(0, 0, 8, 0, 7); hStroke(g, '#ffadc2', 4.6); g.restore(); }
      hFace(g, cx, HY, expr, blink, look, { lash: true, blushA: sis ? 0.45 : 0.55, fw: HRX / 134, mouthY: HY + 64 });
    }
    else if (who === 'mother') {
      const skin = '#eebb94', skinSh = '#cf9168', HY = 296, FR = 122;
      hLegs(g, 900, sole, '#2a3f7d', '#3d3331', 0, 36, 15);
      hEgg(g, cx, 410, 906, 136, hGrad(g, 160, 420, 440, 900, '#2f4a92', '#263d7c', '#18284f'));
      g.save(); g.beginPath(); g.ellipse(cx, 658, 134, 246, 0, 0, 7); g.clip();
      g.fillStyle = 'rgba(247,244,235,0.93)'; for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) { g.beginPath(); g.arc(176 + c * 50 + (r % 2) * 24, 480 + r * 54, 7.5, 0, 7); g.fill(); }
      g.restore(); hEgg(g, cx, 410, 906, 136, null);
      g.beginPath(); g.roundRect(170, 584, 260, 34, 12); hStroke(g, '#ebbf52', 7);
      g.beginPath(); g.ellipse(262, 602, 19, 14, 0, 0, 7); hStroke(g, '#f6d072', 5);
      hArm(g, -1, o.L || 'belly', 196, 470, '#2a4182', skin, o.wv); hArm(g, 1, o.R || 'belly', 404, 470, '#2a4182', skin, o.wv);
      g.beginPath(); g.moveTo(cx, 116);
      g.bezierCurveTo(cx + 132, 116, cx + 186, 200, cx + 178, 320); g.bezierCurveTo(cx + 184, 410, cx + 190, 470, cx + 156, 534);
      g.quadraticCurveTo(cx, 576, cx - 156, 534); g.bezierCurveTo(cx - 190, 470, cx - 184, 410, cx - 178, 320); g.bezierCurveTo(cx - 186, 200, cx - 132, 116, cx, 116); g.closePath();
      hStroke(g, hGrad(g, 120, 130, 480, 540, '#6d58a8', '#56448a', '#392a5e'));
      g.strokeStyle = 'rgba(32,20,56,0.38)'; g.lineWidth = 5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(146, 430); g.quadraticCurveTo(230, 500, 330, 520); g.moveTo(456, 420); g.quadraticCurveTo(380, 490, 270, 516); g.stroke();
      g.beginPath(); g.ellipse(cx, HY, FR, 112, 0, 0, 7); hStroke(g, hGrad(g, 200, 180, 400, 410, '#ffe2c6', skin, skinSh), HOW);
      g.beginPath(); g.ellipse(cx, HY - 14, FR + 6, 98, 0, Math.PI * 1.1, Math.PI * 1.9);
      g.strokeStyle = HOL; g.lineWidth = 14; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#f3eee4'; g.lineWidth = 7; g.stroke();
      hFace(g, cx, HY, expr, blink, look, { lash: true, blushA: 0.45, mouthY: HY + 62, fw: FR / 134 });
    }
    else if (who === 'father') {
      const skin = '#e6ac82', skinSh = '#c0835a', elderly = !!o.elderly, HY = elderly ? 300 : 294, FR = elderly ? 142 : 144, FH = elderly ? 112 : 118;
      const cap = (col0, col1, col2) => {
        g.beginPath(); g.moveTo(cx - FR - 2, HY - 8); g.bezierCurveTo(cx - FR - 8, HY - FH - 22, cx - 64, HY - FH - 40, cx, HY - FH - 38);
        g.bezierCurveTo(cx + 64, HY - FH - 40, cx + FR + 8, HY - FH - 22, cx + FR + 2, HY - 8); g.quadraticCurveTo(cx + FR - 28, HY - 58, cx, HY - 62); g.quadraticCurveTo(cx - FR + 28, HY - 58, cx - FR - 2, HY - 8); g.closePath();
        hStroke(g, hGrad(g, 170, HY - 140, 430, HY - 40, col0, col1, col2));
      };
      if (elderly) {
        hLegs(g, 720, sole, '#d9cfbc', '#5e4838', 0, 40, 16);
        hEgg(g, cx, 408, 736, 124, hGrad(g, 175, 420, 425, 730, '#3b963f', '#2d7c32', '#1d5a22'));
        g.beginPath(); g.moveTo(262, 410); g.lineTo(338, 410); g.lineTo(300, 478); g.closePath(); hStroke(g, '#f8f6f0', 6.4);
        g.beginPath(); g.moveTo(300, 478); g.lineTo(300, 730); g.strokeStyle = 'rgba(14,44,16,0.55)'; g.lineWidth = 5; g.stroke();
        for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(300, 520 + i * 52, 7, 0, 7); hStroke(g, '#ddd4bc', 4); }
        hArm(g, -1, o.L || 'hang', 194, 462, '#2f7d32', skin, o.wv); hArm(g, 1, o.R || 'hang', 406, 462, '#2f7d32', skin, o.wv);
        for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * (FR - 2), HY + 14, 16, 28, 0, 0, 7); hStroke(g, '#c0c4cc', 6); }
        hHead(g, cx, HY, FR, FH, skin, skinSh);
        cap('#dde0e6', '#bfc4cc', '#9aa0aa');
        g.strokeStyle = 'rgba(40,40,60,0.4)'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 70, HY - 120); g.quadraticCurveTo(cx - 20, HY - 84, cx + 8, HY - 74); g.stroke();
        hFace(g, cx, HY, expr, blink, look, { elder: true, brow: '#8b9099', blushA: 0.35, mouthY: HY + 74, fw: FR / 134 });
        g.beginPath(); g.moveTo(cx, HY + 46); g.bezierCurveTo(cx - 30, HY + 34, cx - 58, HY + 50, cx - 50, HY + 62); g.quadraticCurveTo(cx - 20, HY + 62, cx, HY + 52); g.quadraticCurveTo(cx + 20, HY + 62, cx + 50, HY + 62); g.bezierCurveTo(cx + 58, HY + 50, cx + 30, HY + 34, cx, HY + 46); hStroke(g, '#b4b9c2', 5);
      } else {
        hLegs(g, 905, sole, '#f2efe6', '#f5f3ef', 0, 36, 15);
        hEgg(g, cx, 412, 912, 130, hGrad(g, 165, 430, 435, 900, '#fbf9f3', '#efeadc', '#d4ccba'));
        g.beginPath(); g.roundRect(268, 402, 64, 26, 9); hStroke(g, '#f2ede0', 5.6);
        g.beginPath(); g.roundRect(286, 428, 28, 200, 7); hStroke(g, '#ebe5d5', 5);
        for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(300, 462 + i * 46, 6, 0, 7); hStroke(g, '#b5a68c', 3.6); }
        hArm(g, -1, o.L || 'hang', 196, 470, '#f4f2ec', skin, o.wv); hArm(g, 1, o.R || 'hang', 404, 470, '#f4f2ec', skin, o.wv);
        hHead(g, cx, HY, FR, FH, skin, skinSh);
        cap('#4d3328', '#3a251b', '#26160f');
        g.beginPath(); g.moveTo(cx - FR + 4, HY + 8); g.bezierCurveTo(cx - FR + 4, HY + 96, cx - 80, HY + FH + 24, cx, HY + FH + 26);
        g.bezierCurveTo(cx + 80, HY + FH + 24, cx + FR - 4, HY + 96, cx + FR - 4, HY + 8); g.lineTo(cx + FR - 24, HY + 14);
        g.quadraticCurveTo(cx + FR - 32, HY + 84, cx, HY + 94); g.quadraticCurveTo(cx - FR + 32, HY + 84, cx - FR + 24, HY + 14); g.closePath();
        hStroke(g, hGrad(g, 180, HY + 20, 420, HY + 140, '#4d3328', '#3a251b', '#271811'), 7.5);
        hFace(g, cx, HY, expr, blink, look, { brow: '#3a251b', blushA: 0.38, mouthY: HY + 68, fw: FR / 134 });
        g.beginPath(); g.moveTo(cx, HY + 46); g.bezierCurveTo(cx - 26, HY + 38, cx - 48, HY + 48, cx - 44, HY + 58); g.quadraticCurveTo(cx - 18, HY + 56, cx, HY + 52); g.quadraticCurveTo(cx + 18, HY + 56, cx + 44, HY + 58); g.bezierCurveTo(cx + 48, HY + 48, cx + 26, HY + 38, cx, HY + 46); hStroke(g, '#3a251b', 4);
      }
    }
    g.restore();
  };
}

// ---------- Hybrid bird (same card contract as birdCard: 600x1000, feet y=883) ----------
// Sphere body with flat fill + one soft highlight, heavy ink, huge googly eyes, tiny stick legs, mitten wings.
export const hybridBirdCard = (col, belly, wing, o = {}) => (p) => {
  const g = p.g, { pose = 'stand', expr = 'neutral', flip = 1, view = 'side', phase = 0 } = o;
  const cx = 300, cy = 656, front = view === 'front';
  g.save(); g.translate(cx, cy); g.scale(flip, 1); g.translate(-cx, -cy);
  const flap = pose === 'fly' ? Math.sin(phase * 2.4) * 34 : 0;
  const bw = 134, bt = cy - 140, bb = cy + 146;
  const mitten = (x, y, rx, ry, rot) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); hStroke(g, wing, HOW - 1); };
  if (!front && pose !== 'fly') { g.beginPath(); g.moveTo(cx - 100, cy + 50); g.lineTo(cx - 200, cy + 100); g.lineTo(cx - 176, cy + 128); g.lineTo(cx - 70, cy + 104); g.closePath(); hStroke(g, wing, HOW - 1); }
  if (pose !== 'fly') for (const dx of [-34, 34]) {
    hLimb(g, [[cx + dx, bb - 10], [cx + dx, cy + 214]], '#e89040', 6, 5.2);
    for (const a of [-1, 1]) hLimb(g, [[cx + dx, cy + 216], [cx + dx + a * 20, cy + 222]], '#e89040', 5, 4.4);
  }
  g.beginPath(); g.ellipse(cx, (bt + bb) / 2, bw, (bb - bt) / 2, 0, 0, 7); hStroke(g, col);
  g.save(); g.clip();
  g.fillStyle = 'rgba(255,255,255,0.2)'; g.beginPath(); g.ellipse(cx - 46, cy - 84, 50, 30, -0.35, 0, 7); g.fill();
  g.fillStyle = belly; g.beginPath(); g.ellipse(cx + (front ? 0 : 34), cy + 78, 86, 76, 0, 0, 7); g.fill();
  g.restore();
  g.beginPath(); g.ellipse(cx, (bt + bb) / 2, bw, (bb - bt) / 2, 0, 0, 7); g.strokeStyle = HOL; g.lineWidth = HOW; g.stroke();
  for (const [ang, len] of [[-0.25, 44], [0.22, 34]]) {
    g.save(); g.translate(cx + (front ? 0 : 18), bt + 6); g.rotate(ang);
    g.beginPath(); g.moveTo(-8, 8); g.quadraticCurveTo(0, -len, 9, -len + 6); g.quadraticCurveTo(11, 0, 8, 8); g.closePath(); hStroke(g, wing, 6.5); g.restore();
  }
  if (pose === 'spread') for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(cx + sd * 40, cy - 20); g.bezierCurveTo(cx + sd * 140, cy - 170, cx + sd * 246, cy - 165, cx + sd * 238, cy - 58); g.bezierCurveTo(cx + sd * 212, cy - 10, cx + sd * 145, cy + 36, cx + sd * 66, cy + 52); g.closePath(); hStroke(g, wing, HOW - 1); }
  else if (pose === 'fly') { g.beginPath(); g.moveTo(cx - 24, cy - 46); g.bezierCurveTo(cx - 110, cy - 210 - flap, cx - 216, cy - 260 - flap, cx - 188, cy - 170 - flap); g.bezierCurveTo(cx - 140, cy - 110 - flap * 0.5, cx - 72, cy - 58, cx + 44, cy - 72); g.closePath(); hStroke(g, wing, HOW - 1); }
  else if (front) for (const sd of [-1, 1]) mitten(cx + sd * 112, cy + 40, 26, 62, sd * 0.2);
  else mitten(cx - 56, cy + 30, 56, 78, 0.28);
  const eye = (ex, ey) => {
    if (expr === 'happy') { g.beginPath(); g.moveTo(ex - 26, ey + 8); g.quadraticCurveTo(ex, ey - 22, ex + 26, ey + 8); g.strokeStyle = HOL; g.lineWidth = 7.5; g.lineCap = 'round'; g.stroke(); return; }
    g.beginPath(); g.ellipse(ex, ey, 31, 36, 0, 0, 7); hStroke(g, '#ffffff', 6.5);
    g.save(); g.clip();
    const py = expr === 'sad' ? ey + 12 : ey + 2, px = ex + (front ? 0 : 8);
    g.fillStyle = HOL; g.beginPath(); g.arc(px, py, 17, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(px - 6, py - 8, 5.5, 0, 7); g.fill();
    if (expr === 'sad') { g.fillStyle = col; g.fillRect(ex - 34, ey - 40, 68, 28); }
    g.restore();
    if (expr === 'sad') { g.beginPath(); g.moveTo(ex - 28, ey - 12); g.lineTo(ex + 28, ey - 6); g.strokeStyle = HOL; g.lineWidth = 6; g.stroke(); }
  };
  if (front) {
    for (const s of [-1, 1]) { eye(cx + s * 50, cy - 50); g.fillStyle = 'rgba(242,140,128,0.5)'; g.beginPath(); g.ellipse(cx + s * 86, cy + 2, 20, 13, 0, 0, 7); g.fill(); }
    g.beginPath(); g.ellipse(cx, cy - 4, 26, 22, 0, 0, 7); hStroke(g, '#f09c48', 6.5);
  } else {
    eye(cx + 58, cy - 54); g.fillStyle = 'rgba(242,140,128,0.5)'; g.beginPath(); g.ellipse(cx + 12, cy + 4, 22, 14, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(cx + 120, cy - 40); g.quadraticCurveTo(cx + 168, cy - 30, cx + 184, cy - 8); g.quadraticCurveTo(cx + 150, cy + 14, cx + 116, cy + 6); g.closePath(); hStroke(g, '#f29e4a', 7.5);
  }
  g.restore();
};

// Sparrow full film, kit look. Loop13: numeric precision pass (t168 <=13% bottom wood + 0% top void + unclipped 4 birds, t30 24.5% doorBird, t130 12.4% ground + unclipped Layan hand, t60 18.0% brick + unclipped tails). 30fps, 177s.
export const FPS = 30, TOTAL = 5310, DECK = 0;
const L = [[0,4.5],[4.5,8],[8,11.5],[11.5,16.4],[16.4,19.9],[19.9,23.9],[23.9,27.9],[27.9,30.9],[30.9,33.43],[33.43,37.83],[37.83,42.66],[42.66,46.16],[46.16,50.72],[50.72,54.72],[54.72,59.92],[59.92,62.92],[62.92,66.42],[66.42,70.42],[70.42,72.82],[72.82,76.38],[76.38,79.38],[79.38,83.81],[83.81,88.81],[88.81,93.96],[93.96,98.16],[98.16,102.66],[102.66,106.66],[106.66,111.56],[111.56,116.06],[116.06,120.96],[120.96,124.96],[124.96,127.36],[127.36,131.96],[131.96,135.88],[135.88,138.88],[138.88,141.35],[141.35,146.35],[146.35,151.35],[151.35,155.85],[155.85,159.35],[159.35,163.35],[163.35,168.45],[168.45,173.06],[173.06,176.96]];
export const lineAt = (f) => { const t=f/30; const i=L.findIndex(([a,b])=>t>=a&&t<b); return i<0?44:i+1; };
const SHOTDEF = [
 ['roomPre',1,1,'warm'],['lionDoor',2,2,'corridor'],['room',3,4,'warm'],
 ['roomCU',5,6,'warm'],['doors',7,7,'corridor'],['doorBird',8,10,'corridor'],
 ['search',11,11,'day'],['winter',12,19,'night'],['fly',20,23,'golden'],
 ['fence',24,28,'golden'],['house',29,31,'warm'],['memory',32,34,'golden'],
 ['houseBirds',35,39,'warm'],['news',40,42,'warm'],['sunset',43,44,'golden']];
export const SHOTS = SHOTDEF.map(([id,a,b,light])=>({id,light,a:Math.round(L[a-1][0]*30),b:Math.round(L[b-1][1]*30)-1}));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const prog = (f,S)=>clamp((f-S.a)/Math.max(1,S.b-S.a));

export const LIGHTS = {
  day: { az: 140, el: 46, sky: '#dce7f2', ground: '#9e967c', hemi: 1.18, sun: '#fff3e2', sunI: 2.35, fog: '#e2ebf2', fogNear: 75, fogFar: 920,
    skyTop: '#96bce4', skyHor: '#eef3f7', sat: 0.86, vig: 0.14, shadowExt: 18 },
  golden: { az: 12, el: 14, sky: '#ece0d4', ground: '#9a8072', hemi: 1.26, sun: '#ffe8cc', sunI: 2.05, fog: '#f5dec2', fogNear: 50, fogFar: 860,
    skyTop: '#e89b84', skyHor: '#ffe8c4', sunDisc: '#fff6dc', sunSize: 0.005, sat: 1.04, gain: '#fffcf7', vig: 0.08, shadowExt: 18 },
  warm: { az: 200, el: 40, sky: '#f6eee0', ground: '#a68e7c', hemi: 1.28, sun: '#ffebd0', sunI: 2.05, fog: '#f3e8d4', fogNear: 45, fogFar: 340,
    skyTop: '#eadbc0', skyHor: '#fbf3e4', sat: 0.86, vig: 0.16, shadowExt: 14 },
  corridor: { az: 180, el: 52, sky: '#faf6ec', ground: '#b6a894', hemi: 1.44, sun: '#fffaf0', sunI: 1.9, fog: '#f6f0e2', fogNear: 35, fogFar: 130,
    skyTop: '#f5efe2', skyHor: '#fdfaf2', sat: 0.85, vig: 0.14, shadowExt: 12 },
  night: { az: 132, el: 38, sky: '#e8eefb', ground: '#dde3f4', hemi: 2.02, sun: '#fffbf2', sunI: 2.20, fog: '#c6d1ea', fogNear: 65, fogFar: 720,
    skyTop: '#8aa0d6', skyHor: '#dee6f8', sunDisc: '#fffdf2', sunSize: 0.003, sat: 0.82, gain: '#fffaf8', vig: 0.08, shadowExt: 16 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

const CAMS = {
  roomPre:   { p0:[-60.15,1.8,4.95], p1:[-60.22,1.75,4.35], look:[-60.45,1.32,-0.8], fov:36 },
  lionDoor:  { p0:[-119.52,1.38,4.05], p1:[-119.60,1.34,3.75], look:[-120.38,1.22,-1.35], fov:36 },
  room:      { p0:[-60.15,1.8,4.95], p1:[-60.22,1.75,4.35], look:[-60.45,1.32,-0.8], fov:36 },
  roomCU:    { p0:[-60.35,1.8,4.15], p1:[-60.45,1.75,3.45], look:[-60.55,1.45,-0.55], fov:34 },
  doors:     { p0:[0.50,1.90,4.35], p1:[0.38,1.86,3.70], look:[-0.20,1.40,-2.2], fov:35 },
  doorBird:  { p0:[-0.20,0.92,1.25], p1:[-0.15,0.90,1.05], look:[2.15,0.90,-4.50], fov:35 },
  search:    { p0:[121.6,3.3,8.6], p1:[120.9,3.15,7.4], look:[120.4,2.9,-2], fov:36 },
  winter:    { p0:[60.15,1.72,4.55], p1:[60.12,1.68,4.30], look:[60.15,2.30,-2.35], fov:33 },
  fly:       { p0:[240.2,4.5,7.2], p1:[239.95,4.35,6.2], look:[240.15,4.05,-2.5], fov:36 },
  fence:     { p0:[120.46,1.24,4.55], p1:[120.47,1.22,4.35], look:[120.47,1.20,0.35], fov:38 },
  house:     { p0:[180.38,1.92,6.05], p1:[180.32,1.86,5.35], look:[180.24,1.32,-1.3], fov:36 },
  memory:    { p0:[240.18,1.48,7.05], p1:[240.16,1.44,6.80], look:[240.16,1.38,1.15], fov:36 },
  houseBirds:{ p0:[180.45,1.95,5.85], p1:[180.38,1.88,5.10], look:[180.22,1.42,-1.2], fov:36 },
  news:      { p0:[180.02,1.44,1.74], p1:[180.02,1.38,1.64], look:[180.02,0.18,0.66], fov:38 },
  sunset:    { p0:[240.3,3.7,6.4], p1:[240.5,3.62,5.2], look:[240.4,3.3,-2.3], fov:36 },
};
export const camAt = (f) => { const S=shotAt(f), K=CAMS[S.id], t=smooth(prog(f,S));
  const c={pos:lerp3(K.p0,K.p1,t), look:K.look, fov:K.fov, roll:0};
  c.pos[1]+=Math.sin(f*0.14)*0.015; c.pos[0]+=Math.sin(f*0.09+1)*0.014;
  if (S.id==='fence') c.roll = Math.sin(f*0.12)*0.022;
  c.flash = (S.id==='roomCU' && f>S.b-14) ? clamp((f-(S.b-14))/14) : 0; return c; };
export const dofAt = (f) => { const S=shotAt(f), C=camAt(f);
  const eye={roomPre:[-60.5,1.6,-0.7],lionDoor:[-119.78,1.2,-0.35],room:[-60.5,1.6,-0.7],roomCU:[-60.55,1.6,-0.55],doors:[-0.25,1.6,-0.9],doorBird:[1.02,0.40,-2.35],search:[120.4,3.3,-1],winter:[60.2,1.58,-2.1],fly:[240.2,4.2,-2.4],fence:[120.46,1.2,0.72],house:[180.24,1.55,-1.2],memory:[240.16,1.2,1.15],houseBirds:[180.3,1.7,-0.8],news:[180.02,0.18,0.66],sunset:[240.5,3.45,-2.3]}[S.id];
  const d=Math.hypot(C.pos[0]-eye[0],C.pos[1]-eye[1],C.pos[2]-eye[2]); return {focus:d, cinf:(S.id==='doors'||S.id==='lionDoor')?4.5:6}; };
export const worldAt = (f) => ({});
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };

// ================= Continuous Anatomical Characters (600x1000) =================
const PLUM = '#2a1626';
function fillStroke(g, fill, lw = 5, ol = PLUM) {
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw > 0) { g.strokeStyle = ol; g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
}
function drawCapsule(g, x0, y0, x1, y1, r0, r1, col, shCol, lw = 4.6) {
  const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len, a0 = Math.atan2(ny, nx);
  const gr = g.createLinearGradient(x0 + nx * r0, y0 + ny * r0, x0 - nx * r0, y0 - ny * r0);
  gr.addColorStop(0, col); gr.addColorStop(0.68, col); gr.addColorStop(1, shCol);
  g.beginPath(); g.arc(x0, y0, r0, a0, a0 + Math.PI, false); g.arc(x1, y1, r1, a0 + Math.PI, a0 + Math.PI * 2, false); g.closePath();
  fillStroke(g, gr, lw);
}
function drawCurls(g, pts, col, shCol, hiCol, lw = 5) {
  for (const [x, y, r] of pts) {
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
    const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    gr.addColorStop(0, hiCol); gr.addColorStop(0.55, col); gr.addColorStop(1, shCol);
    fillStroke(g, gr, lw);
  }
}
function drawShoe(g, cx, cy, side, col, soleCol = '#e6dfd3', accent = '#cfc6b8') {
  const s = side;
  g.beginPath(); g.ellipse(cx + s * 10, cy + 8, 40, 14, 0, 0, Math.PI * 2); fillStroke(g, soleCol, 4.8);
  const gr = g.createLinearGradient(cx, cy - 22, cx, cy + 8);
  gr.addColorStop(0, col); gr.addColorStop(1, accent);
  g.beginPath();
  g.moveTo(cx - 32 + s * 8, cy + 4);
  g.bezierCurveTo(cx - 34 + s * 8, cy - 20, cx + 10 + s * 10, cy - 24, cx + 36 + s * 10, cy - 2);
  g.quadraticCurveTo(cx + 38 + s * 10, cy + 7, cx - 28 + s * 8, cy + 6); g.closePath();
  fillStroke(g, gr, 4.8);
  g.beginPath(); g.arc(cx + s * 28, cy + 1, 13, Math.PI * 0.9, Math.PI * 1.9);
  g.strokeStyle = 'rgba(42,22,38,0.32)'; g.lineWidth = 3; g.stroke();
  for (let i = 0; i < 2; i++) {
    g.beginPath(); g.moveTo(cx - 2 + s * 6 + i * 9, cy - 11); g.lineTo(cx + 4 + s * 6 + i * 9, cy - 6);
    g.strokeStyle = '#6c5f54'; g.lineWidth = 3; g.stroke();
  }
}
function drawHand(g, x, y, ang, skin, skinSh, side = 1, pose = 'hang') {
  g.save(); g.translate(x, y); g.rotate(ang);
  const gr = g.createRadialGradient(-4, -4, 3, 0, 0, 24);
  gr.addColorStop(0, '#ffe0c4'); gr.addColorStop(0.55, skin); gr.addColorStop(1, skinSh);
  if (pose === 'wave' || pose === 'raised' || pose === 'up') {
    for (const [fx, fy, fr] of [[-12, -16, 6.2], [-4, -19, 6.6], [4, -18, 6.4], [12, -14, 5.8]]) {
      g.beginPath(); g.ellipse(fx, fy, fr, 12, fx * 0.02, 0, 7); fillStroke(g, skin, 4.2);
    }
    g.beginPath(); g.ellipse(-side * 16, 0, 7, 13, -side * 0.55, 0, 7); fillStroke(g, skin, 4.2);
    g.beginPath(); g.ellipse(0, 2, 16, 15, 0, 0, 7); fillStroke(g, gr, 4.6);
  } else if (pose === 'point') {
    g.beginPath(); g.ellipse(18, -3, 15, 6.5, 0, 0, 7); fillStroke(g, skin, 4.2);
    g.beginPath(); g.ellipse(0, 2, 15, 13, 0, 0, 7); fillStroke(g, gr, 4.6);
    g.beginPath(); g.ellipse(-4, -11, 10, 6, -0.35, 0, 7); fillStroke(g, skin, 4.2);
  } else {
    g.beginPath();
    g.moveTo(-14, -8); g.quadraticCurveTo(-17, 14, -6, 22);
    g.quadraticCurveTo(5, 25, 14, 15); g.quadraticCurveTo(18, 2, 12, -10); g.closePath();
    fillStroke(g, gr, 4.6);
    g.beginPath(); g.ellipse(-side * 12, 4, 6.5, 11, -side * 0.35, 0, 7); fillStroke(g, skin, 4);
    g.strokeStyle = 'rgba(130,75,52,0.4)'; g.lineWidth = 2.6;
    g.beginPath(); g.moveTo(-3, 12); g.lineTo(-2, 19); g.moveTo(5, 11); g.lineTo(5, 18); g.stroke();
  }
  g.restore();
}
function drawArm(g, side, pose, sh, skin, skinSh, sleeve, sleeveSh, wv = 0, cuff = '#ffffff') {
  const [sx, sy] = sh; let el, hd;
  switch (pose) {
    case 'wave': case 'raised':
      el = [sx + side * 56, sy - 62];
      hd = [sx + side * (90 + Math.sin(wv) * 16), sy - 160 - Math.cos(wv) * 10]; break;
    case 'point':
      el = [sx + side * 66, sy + 10];
      hd = [sx + side * 144, sy - 10 + Math.sin(wv) * 8]; break;
    case 'cheek':
      el = [sx + side * 66, sy + 56];
      hd = [300 + side * 100, 336]; break;
    case 'belly':
      el = [sx + side * 56, sy + 92];
      hd = [300 + side * 34, sy + 170]; break;
    case 'cross':
      el = [sx + side * 50, sy + 88];
      hd = [300 - side * 46, sy + 118]; break;
    case 'up':
      el = [sx + side * 54, sy - 56];
      hd = [sx + side * 74, sy - 152]; break;
    default:
      el = [sx + side * 32, sy + 112];
      hd = [sx + side * 38, sy + 216];
  }
  const slEnd = [el[0] + (hd[0] - el[0]) * 0.14, el[1] + (hd[1] - el[1]) * 0.14];
  const dx = hd[0] - el[0], dy = hd[1] - el[1], len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const gr = g.createLinearGradient(el[0] + nx * 16, el[1] + ny * 16, el[0] - nx * 16, el[1] - ny * 16);
  gr.addColorStop(0, skin); gr.addColorStop(0.68, skin); gr.addColorStop(1, skinSh);
  g.beginPath();
  g.moveTo(el[0] + nx * 16, el[1] + ny * 16);
  g.quadraticCurveTo((el[0] + hd[0]) * 0.5 + nx * 14, (el[1] + hd[1]) * 0.5 + ny * 14, hd[0] + nx * 11, hd[1] + ny * 11);
  g.arc(hd[0], hd[1], 11, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, false);
  g.quadraticCurveTo((el[0] + hd[0]) * 0.5 - nx * 14, (el[1] + hd[1]) * 0.5 - ny * 14, el[0] - nx * 16, el[1] - ny * 16);
  g.closePath();
  fillStroke(g, gr, 4.8);
  const sdx = slEnd[0] - sx, sdy = slEnd[1] - sy, slen = Math.hypot(sdx, sdy) || 1;
  const snx = -sdy / slen, sny = sdx / slen;
  const sgr = g.createLinearGradient(sx + snx * 23, sy + sny * 23, sx - snx * 23, sy - sny * 23);
  sgr.addColorStop(0, sleeve); sgr.addColorStop(0.68, sleeve); sgr.addColorStop(1, sleeveSh);
  g.beginPath();
  g.arc(sx, sy, 23, Math.atan2(sny, snx), Math.atan2(sny, snx) + Math.PI, false);
  g.lineTo(slEnd[0] - snx * 20, slEnd[1] - sny * 20);
  g.lineTo(slEnd[0] + snx * 20, slEnd[1] + sny * 20);
  g.closePath();
  fillStroke(g, sgr, 5);
  g.save(); g.translate(slEnd[0], slEnd[1]); g.rotate(Math.atan2(sdy, sdx));
  g.beginPath(); g.roundRect(-7, -21, 13, 42, 6); fillStroke(g, cuff, 4.2);
  g.restore();
  const hAng = pose === 'point' ? 0 : Math.atan2(dy, dx) - Math.PI / 2;
  drawHand(g, hd[0], hd[1], pose === 'wave' || pose === 'raised' ? side * 0.15 : hAng * 0.35, skin, skinSh, side, pose);
}
function drawLegs(g, cx, hipY, sole, pant, pantSh, shoeCol, step = 0) {
  for (const s of [-1, 1]) {
    const lift = step ? Math.max(0, Math.sin(step * Math.PI * 2 + (s > 0 ? Math.PI : 0))) * 26 : 0;
    const fx = cx + s * 46, fy = sole - lift;
    const xTop = cx + s * 36, xBot = fx, yBot = fy - 16;
    const gr = g.createLinearGradient(xTop - 24, hipY, xTop + 24, hipY);
    gr.addColorStop(0, pant); gr.addColorStop(0.65, pant); gr.addColorStop(1, pantSh);
    g.beginPath();
    g.moveTo(xTop - 23, hipY);
    g.bezierCurveTo(xTop - 22, (hipY + yBot) * 0.45, xBot - 19, (hipY + yBot) * 0.72, xBot - 16, yBot);
    g.lineTo(xBot + 16, yBot);
    g.bezierCurveTo(xBot + 19, (hipY + yBot) * 0.72, xTop + 22, (hipY + yBot) * 0.45, xTop + 23, hipY);
    g.closePath();
    fillStroke(g, gr, 5);
    drawShoe(g, fx, fy - 10, s, shoeCol);
  }
}

function drawFaceFeatures(g, cx, cy, expr, blink, look = 0, opts = {}) {
  const browCol = opts.browCol || '#2e1b15', blushA = opts.blushA ?? 0.55, elder = !!opts.elderly;
  g.save();
  for (const s of [-1, 1]) {
    const bx = cx + s * 66, by = cy + 52;
    const gr = g.createRadialGradient(bx, by, 2, bx, by, 28);
    gr.addColorStop(0, `rgba(242,135,122,${blushA})`); gr.addColorStop(1, 'rgba(242,135,122,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(bx, by, 28, 18, 0, 0, 7); g.fill();
  }
  g.restore();

  g.save();
  g.fillStyle = 'rgba(182,115,82,0.32)'; g.beginPath(); g.ellipse(cx + look * 3, cy + 36, 9, 6, 0, 0, 7); g.fill();
  g.strokeStyle = '#9c6244'; g.lineWidth = 3.5; g.lineCap = 'round';
  g.beginPath(); g.arc(cx + look * 3, cy + 32, 8, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
  g.restore();

  for (const s of [-1, 1]) {
    const ex = cx + s * 44, ey = cy + 10;
    if (expr === 'happy' || blink >= 1) {
      g.beginPath(); g.moveTo(ex - 21, ey + 5); g.quadraticCurveTo(ex, ey - 16, ex + 21, ey + 5);
      g.strokeStyle = '#1d1519'; g.lineWidth = 6.2; g.lineCap = 'round'; g.stroke();
      g.beginPath(); g.moveTo(ex + s * 19, ey - 1); g.lineTo(ex + s * 30, ey - 9);
      g.moveTo(ex + s * 18, ey + 5); g.lineTo(ex + s * 28, ey + 2); g.lineWidth = 4.6; g.stroke();
    } else {
      const eh = expr === 'shock' ? 24 : 21, ew = expr === 'shock' ? 20 : 18.5;
      g.beginPath(); g.ellipse(ex, ey, ew, eh, 0, 0, Math.PI * 2); fillStroke(g, '#ffffff', 4.6, '#1f161b');
      g.save(); g.beginPath(); g.ellipse(ex, ey, ew - 2, eh - 2, 0, 0, Math.PI * 2); g.clip();
      g.fillStyle = 'rgba(185,175,195,0.28)'; g.fillRect(ex - ew, ey - eh, ew * 2, 9);
      const px = ex + look * 6, py = ey + (expr === 'sad' ? 6 : 2), ir = expr === 'shock' ? 9.5 : 11.5;
      g.fillStyle = '#3b241d'; g.beginPath(); g.arc(px, py, ir, 0, 7); g.fill();
      g.fillStyle = '#181014'; g.beginPath(); g.arc(px, py, ir * 0.62, 0, 7); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(px - 3.8, py - 4.2, 3.6, 0, 7); g.fill();
      g.beginPath(); g.arc(px + 3.2, py + 3.4, 1.8, 0, 7); g.fill();
      g.restore();
      g.beginPath(); g.ellipse(ex, ey, ew, eh, 0, Math.PI * 1.12, Math.PI * 1.88);
      g.strokeStyle = '#1a1216'; g.lineWidth = 5.6; g.lineCap = 'round'; g.stroke();
      g.beginPath(); g.moveTo(ex + s * (ew - 2), ey - 6); g.lineTo(ex + s * (ew + 8), ey - 12); g.lineWidth = 4.2; g.stroke();
    }
  }

  g.strokeStyle = browCol; g.lineWidth = elder ? 7.5 : 6; g.lineCap = 'round';
  for (const s of [-1, 1]) {
    const bx = cx + s * 44, by = cy - 24;
    g.beginPath();
    if (expr === 'sad' || expr === 'serious') { g.moveTo(bx - s * 20, by + 8); g.quadraticCurveTo(bx, by - 4, bx + s * 20, by + 3); }
    else if (expr === 'shock') { g.moveTo(bx - 21, by + 2); g.quadraticCurveTo(bx, by - 14, bx + 21, by + 2); }
    else { g.moveTo(bx - 21, by + 4); g.quadraticCurveTo(bx, by - 10, bx + 21, by + 4); }
    g.stroke();
  }

  const my = opts.mouthY ?? (cy + 68);
  g.save();
  if (expr === 'happy') {
    g.beginPath(); g.moveTo(cx - 26, my - 8); g.quadraticCurveTo(cx, my - 12, cx + 26, my - 8);
    g.bezierCurveTo(cx + 26, my + 20, cx - 26, my + 20, cx - 26, my - 8); g.closePath();
    fillStroke(g, '#5a2224', 5);
    g.save(); g.clip();
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(cx, my - 10, 20, 7, 0, 0, 7); g.fill();
    g.fillStyle = '#e6727c'; g.beginPath(); g.ellipse(cx, my + 11, 16, 10, 0, 0, 7); g.fill();
    g.restore();
    g.beginPath(); g.moveTo(cx - 26, my - 8); g.quadraticCurveTo(cx, my - 12, cx + 26, my - 8);
    g.bezierCurveTo(cx + 26, my + 20, cx - 26, my + 20, cx - 26, my - 8);
    g.strokeStyle = PLUM; g.lineWidth = 4.6; g.stroke();
  } else if (expr === 'smile') {
    g.beginPath(); g.moveTo(cx - 24, my - 4); g.quadraticCurveTo(cx, my + 18, cx + 24, my - 4);
    g.strokeStyle = '#5c2424'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke();
  } else if (expr === 'shock') {
    g.beginPath(); g.ellipse(cx, my + 3, 15, 19, 0, 0, 7); fillStroke(g, '#5a2224', 5);
    g.save(); g.clip(); g.fillStyle = '#e6727c'; g.beginPath(); g.ellipse(cx, my + 14, 10, 8, 0, 0, 7); g.fill(); g.restore();
  } else if (expr === 'sad') {
    g.beginPath(); g.moveTo(cx - 20, my + 10); g.quadraticCurveTo(cx, my - 7, cx + 20, my + 10);
    g.strokeStyle = '#5c2424'; g.lineWidth = 5.8; g.lineCap = 'round'; g.stroke();
  } else if (expr === 'serious') {
    g.beginPath(); g.moveTo(cx - 16, my + 4); g.quadraticCurveTo(cx, my + 1, cx + 16, my + 4);
    g.strokeStyle = '#5c2424'; g.lineWidth = 5.8; g.lineCap = 'round'; g.stroke();
  } else {
    g.beginPath(); g.moveTo(cx - 18, my); g.quadraticCurveTo(cx, my + 11, cx + 18, my);
    g.strokeStyle = '#5c2424'; g.lineWidth = 5.4; g.lineCap = 'round'; g.stroke();
  }
  g.restore();
}

function drawHeadBase(g, cx, cy, skin, skinSh, rx = 108, ry = 110, ears = true) {
  g.beginPath(); g.roundRect(cx - 26, cy + ry - 18, 52, 68, 18); fillStroke(g, skinSh, 4.8);
  if (ears) {
    for (const s of [-1, 1]) {
      const ex = cx + s * (rx - 4), ey = cy + 16;
      g.beginPath(); g.ellipse(ex, ey, 16, 24, s * 0.14, 0, 7); fillStroke(g, skin, 4.8);
      g.beginPath(); g.arc(ex - s * 2, ey + 2, 8, Math.PI * 0.6, Math.PI * 1.6, s < 0);
      g.strokeStyle = skinSh; g.lineWidth = 3.5; g.stroke();
    }
  }
  const gr = g.createRadialGradient(cx - 38, cy - 42, 16, cx + 16, cy + 18, rx * 1.35);
  gr.addColorStop(0, '#ffe3cb'); gr.addColorStop(0.55, skin); gr.addColorStop(1, skinSh);
  g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); fillStroke(g, gr, 5.4);
  g.save(); g.beginPath(); g.ellipse(cx, cy, rx - 3, ry - 3, 0, 0, Math.PI * 2); g.clip();
  g.fillStyle = 'rgba(186,120,82,0.16)'; g.beginPath(); g.ellipse(cx + rx * 0.56, cy + 20, rx * 0.58, ry * 0.92, 0, 0, 7); g.fill();
  g.restore();
}

// HYBRID TEST: evolved-stickman cast (competitor-style) over loop13 world.
// Round head, stick limbs, minimal face, flat clothes. Same who/opts contract.
function stickLine(g, pts, col, w) {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.strokeStyle = PLUM; g.lineWidth = w + 7; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
  g.strokeStyle = col; g.lineWidth = w; g.stroke();
}
function stickArm(g, side, pose, sx, sy, sleeve, skin, wv = 0) {
  let el, hd;
  switch (pose) {
    case 'wave': case 'raised': el = [sx + side * 44, sy - 52]; hd = [sx + side * (72 + Math.sin(wv) * 14), sy - 138 - Math.cos(wv) * 8]; break;
    case 'up': el = [sx + side * 42, sy - 48]; hd = [sx + side * 58, sy - 132]; break;
    case 'point': el = [sx + side * 52, sy + 8]; hd = [sx + side * 118, sy - 8 + Math.sin(wv) * 6]; break;
    case 'cheek': el = [sx + side * 54, sy + 48]; hd = [300 + side * 84, 348]; break;
    case 'belly': el = [sx + side * 46, sy + 78]; hd = [300 + side * 28, sy + 148]; break;
    case 'cross': el = [sx + side * 42, sy + 76]; hd = [300 - side * 38, sy + 104]; break;
    default: el = [sx + side * 26, sy + 96]; hd = [sx + side * 32, sy + 188];
  }
  stickLine(g, [[sx, sy], el], sleeve, 19);
  stickLine(g, [el, hd], skin, 11);
  g.beginPath(); g.arc(hd[0], hd[1], 13, 0, 7); fillStroke(g, skin, 4.2);
}
function stickLegs(g, hipY, sole, pant, shoe, step = 0, spread = 34) {
  for (const s of [-1, 1]) {
    const lift = step ? Math.max(0, Math.sin(step * Math.PI * 2 + (s > 0 ? Math.PI : 0))) * 22 : 0;
    const fx = 300 + s * spread, fy = sole - lift;
    stickLine(g, [[300 + s * 22, hipY], [fx, fy - 12]], pant, 21);
    g.beginPath(); g.ellipse(fx + s * 8, fy - 4, 30, 12, 0, 0, 7); fillStroke(g, shoe, 4.4);
  }
}
function stickFace(g, cx, cy, expr, blink, look = 0, mouthY = null) {
  const my = mouthY ?? (cy + 46);
  g.fillStyle = 'rgba(242,135,122,0.5)';
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 58, cy + 30, 17, 11, 0, 0, 7); g.fill(); }
  g.strokeStyle = '#241418'; g.lineCap = 'round';
  for (const s of [-1, 1]) {
    const ex = cx + s * 34 + look * 5, ey = cy + 6;
    if (expr === 'happy' || blink >= 1) {
      g.beginPath(); g.moveTo(ex - 15, ey + 4); g.quadraticCurveTo(ex, ey - 12, ex + 15, ey + 4);
      g.lineWidth = 5.4; g.stroke();
    } else if (expr === 'shock') {
      g.beginPath(); g.arc(ex, ey, 9, 0, 7); fillStroke(g, '#ffffff', 3.6, '#241418');
      g.fillStyle = '#241418'; g.beginPath(); g.arc(ex + look * 3, ey + 1, 4, 0, 7); g.fill();
    } else {
      g.fillStyle = '#241418'; g.beginPath(); g.ellipse(ex, ey, 5.5, expr === 'sad' ? 7 : 8.5, 0, 0, 7); g.fill();
    }
  }
  g.beginPath();
  if (expr === 'happy') { g.moveTo(cx - 17, my - 4); g.quadraticCurveTo(cx, my + 16, cx + 17, my - 4); }
  else if (expr === 'smile') { g.moveTo(cx - 15, my - 2); g.quadraticCurveTo(cx, my + 12, cx + 15, my - 2); }
  else if (expr === 'shock') { g.ellipse(cx, my + 4, 9, 13, 0, 0, 7); fillStroke(g, '#5a2224', 4); return; }
  else if (expr === 'sad') { g.moveTo(cx - 13, my + 8); g.quadraticCurveTo(cx, my - 4, cx + 13, my + 8); }
  else { g.moveTo(cx - 11, my + 2); g.quadraticCurveTo(cx, my + 8, cx + 11, my + 2); }
  g.strokeStyle = '#4a2020'; g.lineWidth = 5; g.stroke();
}
function stickHead(g, cx, cy, r, skin) {
  g.beginPath(); g.arc(cx, cy, r, 0, 7); fillStroke(g, skin, 5);
}
export function drawHuman(who, o = {}) {
  return (p) => {
    p.ol = 5.5;
    const g = p.g;
    const expr = o.expr === 'smile' ? (o.happy ? 'happy' : 'smile') : (o.expr || 'neutral');
    const bob = (o.bob || 0) * 260, cx = 300, sole = 968;
    const skin = '#f6c9a4';
    g.save(); g.translate(0, bob);

    if (who === 'layan' || who === 'sister') {
      const sis = who === 'sister', hair = '#3a2318';
      // flat curly silhouette behind head/shoulders
      g.fillStyle = hair; g.strokeStyle = PLUM; g.lineWidth = 5;
      g.beginPath();
      const bumps = 14;
      for (let i = 0; i <= bumps; i++) {
        const a = Math.PI * (0.95 - 1.9 * i / bumps);
        const bx = cx + Math.cos(a) * 112, by = 292 - Math.sin(a) * 128 + (i % 2 ? 7 : -3);
        if (i === 0) g.moveTo(bx, by); else g.quadraticCurveTo(bx + 16, by - 20, bx, by);
      }
      g.quadraticCurveTo(cx + 118, 420, cx + 96, 438); g.quadraticCurveTo(cx, 458, cx - 96, 438); g.quadraticCurveTo(cx - 118, 420, cx - 104, 400); g.closePath();
      g.fill(); g.stroke();
      stickLegs(g, 748, sole, sis ? '#8a6aa8' : '#e9b41f', '#f7f4ee', o.step || 0);
      if (sis) {
        g.beginPath(); g.moveTo(238, 408); g.lineTo(362, 408); g.lineTo(372, 640); g.lineTo(228, 640); g.closePath();
        fillStroke(g, '#fff0c2', 5);
        g.save(); g.clip(); g.fillStyle = '#ee7f9b';
        for (let i = 0; i < 5; i++) g.fillRect(220, 446 + i * 42, 160, 20);
        g.restore();
        g.beginPath(); g.moveTo(232, 640); g.lineTo(368, 640); g.lineTo(398, 756); g.lineTo(202, 756); g.closePath();
        fillStroke(g, '#8a6aa8', 5);
      } else {
        g.beginPath(); g.moveTo(240, 408); g.lineTo(360, 408); g.lineTo(366, 548); g.lineTo(234, 548); g.closePath();
        fillStroke(g, '#faf6ee', 5);
        g.beginPath(); g.moveTo(238, 532); g.lineTo(362, 532); g.lineTo(368, 718); g.lineTo(232, 718); g.closePath();
        fillStroke(g, '#eeb81f', 5);
        for (const bx of [254, 322]) { g.beginPath(); g.roundRect(bx, 402, 24, 140, 6); fillStroke(g, '#eeb81f', 4.6); }
        g.beginPath(); g.roundRect(264, 586, 72, 70, 8); fillStroke(g, '#f4c848', 4.4);
      }
      stickArm(g, -1, o.L || 'hang', 244, 432, sis ? '#ee7f9b' : '#faf6ee', skin, o.wv);
      stickArm(g, 1, o.R || 'hang', 356, 432, sis ? '#ee7f9b' : '#faf6ee', skin, o.wv);
      stickHead(g, cx, 278, 106, skin);
      // fringe scallops + headband
      g.fillStyle = hair; g.beginPath(); g.ellipse(cx, 214, 92, 40, 0, Math.PI, 0); g.closePath(); g.fill();
      g.strokeStyle = PLUM; g.lineWidth = 4.6; g.beginPath();
      for (let i = 0; i < 5; i++) g.arc(cx - 64 + i * 32, 222, 17, Math.PI, 0, true);
      g.stroke();
      g.beginPath(); g.ellipse(cx, 232, 96, 62, 0, Math.PI * 1.12, Math.PI * 1.88);
      g.strokeStyle = PLUM; g.lineWidth = 19; g.lineCap = 'round'; g.stroke();
      g.strokeStyle = sis ? '#f2829e' : '#f8f5ef'; g.lineWidth = 11; g.stroke();
      if (sis) {
        g.save(); g.translate(cx - 66, 186); g.rotate(-0.3);
        g.beginPath(); g.ellipse(-14, 0, 15, 9, -0.2, 0, 7); g.ellipse(14, 0, 15, 9, 0.2, 0, 7); fillStroke(g, '#f2829e', 4);
        g.beginPath(); g.arc(0, 0, 6.5, 0, 7); fillStroke(g, '#ffadc2', 3.6); g.restore();
      }
      stickFace(g, cx, 278, expr, o.blink || 0, o.look || 0);
    }
    else if (who === 'mother') {
      stickLegs(g, 884, sole, '#2a3f7d', '#3d3331', 0, 30);
      g.beginPath(); g.moveTo(244, 420); g.lineTo(356, 420); g.lineTo(392, 896); g.lineTo(208, 896); g.closePath();
      fillStroke(g, '#2a3f7d', 5.2);
      g.fillStyle = 'rgba(247,244,235,0.9)';
      for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) { g.beginPath(); g.arc(238 + c * 42 + (r % 2) * 18, 510 + r * 54, 6, 0, 7); g.fill(); }
      g.beginPath(); g.roundRect(232, 566, 136, 26, 8); fillStroke(g, '#ebbf52', 4.6);
      stickArm(g, -1, o.L || 'belly', 250, 448, '#2a3f7d', skin, o.wv);
      stickArm(g, 1, o.R || 'belly', 350, 448, '#2a3f7d', skin, o.wv);
      // flat hijab drape
      g.beginPath();
      g.moveTo(cx, 168); g.bezierCurveTo(380, 168, 404, 250, 398, 360);
      g.bezierCurveTo(400, 440, 404, 500, 392, 540); g.quadraticCurveTo(cx, 566, 208, 540);
      g.bezierCurveTo(196, 500, 200, 440, 202, 360); g.bezierCurveTo(196, 250, 220, 168, cx, 168);
      g.closePath(); fillStroke(g, '#5b478e', 5.2);
      stickHead(g, cx, 290, 90, skin);
      g.beginPath(); g.ellipse(cx, 276, 84, 72, 0, Math.PI * 1.14, Math.PI * 1.86);
      g.strokeStyle = PLUM; g.lineWidth = 10; g.lineCap = 'round'; g.stroke();
      g.strokeStyle = '#f3eee4'; g.lineWidth = 5.5; g.stroke();
      stickFace(g, cx, 292, expr, o.blink || 0, o.look || 0);
    }
    else if (who === 'father') {
      const elderly = !!o.elderly;
      stickLegs(g, 748, sole, elderly ? '#ddd3c3' : '#f2efe6', elderly ? '#5e4838' : '#f5f3ef');
      if (elderly) {
        g.beginPath(); g.moveTo(240, 408); g.lineTo(360, 408); g.lineTo(370, 716); g.lineTo(230, 716); g.closePath();
        fillStroke(g, '#2f7d32', 5.2);
        g.beginPath(); g.moveTo(272, 406); g.lineTo(328, 406); g.lineTo(300, 468); g.closePath(); fillStroke(g, '#f8f6f0', 4.4);
        g.beginPath(); g.moveTo(300, 468); g.lineTo(300, 714); g.strokeStyle = 'rgba(20,58,22,0.5)'; g.lineWidth = 4; g.stroke();
        for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(300, 502 + i * 52, 5.5, 0, 7); fillStroke(g, '#d8cfb8', 2.8); }
      } else {
        g.beginPath(); g.moveTo(240, 408); g.lineTo(360, 408); g.lineTo(378, 826); g.lineTo(222, 826); g.closePath();
        fillStroke(g, '#faf8f2', 5.2);
        g.beginPath(); g.roundRect(286, 414, 28, 150, 6); fillStroke(g, '#ebe5d5', 4);
      }
      stickArm(g, -1, o.L || 'hang', 246, 436, elderly ? '#2f7d32' : '#faf8f2', skin, o.wv);
      stickArm(g, 1, o.R || 'hang', 354, 436, elderly ? '#2f7d32' : '#faf8f2', skin, o.wv);
      stickHead(g, cx, 284, 100, skin);
      if (elderly) {
        g.beginPath(); g.ellipse(cx, 252, 92, 58, 0, Math.PI, 0); g.closePath(); fillStroke(g, '#b9bec7', 5);
        for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 86, 292, 13, 26, 0, 0, 7); fillStroke(g, '#b9bec7', 4.2); }
        stickFace(g, cx, 284, expr, o.blink || 0, o.look || 0, 348);
        g.beginPath(); g.ellipse(cx, 330, 30, 9, 0, 0, 7); fillStroke(g, '#aeb3bc', 3.6);
      } else {
        g.beginPath(); g.ellipse(cx, 250, 92, 56, 0, Math.PI, 0); g.closePath(); fillStroke(g, '#38241b', 5);
        g.beginPath();
        g.moveTo(cx - 84, 292); g.bezierCurveTo(cx - 80, 368, cx - 40, 392, cx, 392);
        g.bezierCurveTo(cx + 40, 392, cx + 80, 368, cx + 84, 292); g.lineTo(cx + 68, 296);
        g.quadraticCurveTo(cx + 60, 350, cx, 356); g.quadraticCurveTo(cx - 60, 350, cx - 68, 296);
        g.closePath(); fillStroke(g, '#38241b', 4.2);
        stickFace(g, cx, 284, expr, o.blink || 0, o.look || 0, 336);
      }
    }
    g.restore();
  };
}

const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify({ ...o, bob: Math.round((o.bob || 0) / 0.004), wv: Math.round((o.wv || 0) * 4) / 4 }),
  draw: drawHuman(who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });

// ================= Songbird Cards =================
export const birdCard = (col, belly, wing, o = {}) => (p) => {
  p.ol = 5.5;
  const g = p.g;
  const { pose = 'stand', expr = 'neutral', flip = 1, view = 'side', phase = 0 } = o;
  const cx = 300, cy = 656;
  g.save();
  g.translate(cx, cy); g.scale(flip, 1); g.translate(-cx, -cy);
  const flap = pose === 'fly' ? Math.sin(phase * 2.4) * 34 : 0;

  if (view !== 'front') {
    g.beginPath(); g.moveTo(cx - 88, cy + 44);
    g.lineTo(cx - 216, cy + 106); g.lineTo(cx - 196, cy + 132);
    g.lineTo(cx - 210, cy + 148); g.lineTo(cx - 180, cy + 162);
    g.lineTo(cx - 72, cy + 102); g.closePath(); fillStroke(g, wing, 5.2);
  }
  if (pose !== 'fly') {
    for (const dx of [-38, 38]) {
      g.beginPath(); g.ellipse(cx + dx, cy + 126, 22, 18, 0, 0, 7); fillStroke(g, col, 4.6);
      drawCapsule(g, cx + dx, cy + 136, cx + dx, cy + 212, 7.5, 5.5, '#e89040', '#c46c22', 4.2);
      for (const a of [-26, 0, 26]) {
        g.beginPath(); g.moveTo(cx + dx, cy + 212); g.quadraticCurveTo(cx + dx + a * 0.5, cy + 224, cx + dx + a, cy + 227);
        g.strokeStyle = '#e08436'; g.lineWidth = 6.5; g.lineCap = 'round'; g.stroke();
      }
    }
  }

  const bodyGr = g.createRadialGradient(cx - 42, cy - 80, 22, cx + 20, cy + 20, 165);
  bodyGr.addColorStop(0, col); bodyGr.addColorStop(0.75, col); bodyGr.addColorStop(1, wing);
  g.beginPath();
  if (view === 'front') {
    g.moveTo(cx, cy - 134); g.bezierCurveTo(cx + 105, cy - 134, cx + 126, cy - 28, cx + 116, cy + 56);
    g.bezierCurveTo(cx + 106, cy + 128, cx + 45, cy + 138, cx, cy + 138);
    g.bezierCurveTo(cx - 45, cy + 138, cx - 106, cy + 128, cx - 116, cy + 56);
    g.bezierCurveTo(cx - 126, cy - 28, cx - 105, cy - 134, cx, cy - 134);
  } else {
    g.moveTo(cx + 10, cy - 134); g.bezierCurveTo(cx + 104, cy - 130, cx + 128, cy - 42, cx + 118, cy + 44);
    g.bezierCurveTo(cx + 108, cy + 126, cx + 32, cy + 138, cx - 22, cy + 134);
    g.bezierCurveTo(cx - 104, cy + 126, cx - 130, cy + 44, cx - 112, cy - 38);
    g.bezierCurveTo(cx - 94, cy - 112, cx - 42, cy - 136, cx + 10, cy - 134);
  }
  g.closePath(); fillStroke(g, bodyGr, 5.5);

  g.save(); g.clip();
  g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.ellipse(cx - 44, cy - 82, 48, 30, -0.35, 0, 7); g.fill();
  g.fillStyle = belly; g.beginPath(); g.ellipse(cx + (view === 'front' ? 0 : 38), cy + 62, 78, 82, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 3.5; g.lineCap = 'round';
  const bx0 = cx + (view === 'front' ? 0 : 38);
  for (const [dx, dy] of [[-24, 34], [22, 34], [0, 56], [-22, 78], [20, 78]]) {
    g.beginPath(); g.arc(bx0 + dx, cy + dy, 12, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  }
  g.restore();

  for (const [ang, len] of [[-0.25, 48], [0.22, 38]]) {
    g.save(); g.translate(cx + (view === 'front' ? 0 : 18), cy - 128); g.rotate(ang);
    g.beginPath(); g.moveTo(-7, 6); g.quadraticCurveTo(0, -len, 8, -len + 6); g.quadraticCurveTo(10, 0, 7, 6); g.closePath();
    fillStroke(g, wing, 4.4); g.restore();
  }

  if (pose === 'spread') {
    for (const sd of [-1, 1]) {
      g.beginPath(); g.moveTo(cx + sd * 34, cy - 22);
      g.bezierCurveTo(cx + sd * 140, cy - 170, cx + sd * 246, cy - 165, cx + sd * 238, cy - 58);
      g.bezierCurveTo(cx + sd * 212, cy - 10, cx + sd * 145, cy + 36, cx + sd * 62, cy + 52);
      g.closePath(); fillStroke(g, wing, 5.2);
    }
  } else if (pose === 'fly') {
    g.beginPath(); g.moveTo(cx - 24, cy - 46);
    g.bezierCurveTo(cx - 110, cy - 210 - flap, cx - 216, cy - 260 - flap, cx - 188, cy - 170 - flap);
    g.bezierCurveTo(cx - 140, cy - 110 - flap * 0.5, cx - 72, cy - 58, cx + 44, cy - 72);
    g.closePath(); fillStroke(g, wing, 5.2);
  } else if (view === 'front') {
    for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(cx + sd * 102, cy + 28, 30, 74, sd * 0.16, 0, Math.PI * 2); fillStroke(g, wing, 5); }
  } else {
    g.beginPath(); g.ellipse(cx - 52, cy + 24, 62, 86, 0.28, 0, Math.PI * 2); fillStroke(g, wing, 5.2);
    g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.arc(cx - 58, cy + 20, 42, -0.4, 1.3); g.stroke();
    g.beginPath(); g.arc(cx - 64, cy + 44, 34, 0.1, 1.5); g.stroke();
  }

  const drawBirdEye = (ex, ey) => {
    if (expr === 'happy') {
      g.beginPath(); g.moveTo(ex - 22, ey + 6); g.quadraticCurveTo(ex, ey - 18, ex + 22, ey + 6);
      g.strokeStyle = '#141518'; g.lineWidth = 6.2; g.lineCap = 'round'; g.stroke();
    } else {
      g.beginPath(); g.ellipse(ex, ey, 24, 28, 0, 0, 7); fillStroke(g, '#ffffff', 4.8, '#141518');
      g.save(); g.clip();
      const py = expr === 'sad' ? ey + 10 : ey;
      g.fillStyle = '#29303b'; g.beginPath(); g.arc(ex + (view === 'front' ? 0 : 6), py, 14, 0, 7); g.fill();
      g.fillStyle = '#111317'; g.beginPath(); g.arc(ex + (view === 'front' ? 0 : 6), py, 9.5, 0, 7); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ex - 5, py - 9, 4.8, 0, 7); g.fill();
      g.beginPath(); g.arc(ex + 5, py + 5, 2.2, 0, 7); g.fill();
      if (expr === 'sad') { g.fillStyle = col; g.fillRect(ex - 28, ey - 32, 56, 22); }
      g.restore();
      if (expr === 'sad') { g.beginPath(); g.moveTo(ex - 22, ey - 10); g.lineTo(ex + 22, ey - 6); g.strokeStyle = PLUM; g.lineWidth = 4.6; g.stroke(); }
    }
  };

  if (view === 'front') {
    for (const s of [-1, 1]) {
      drawBirdEye(cx + s * 46, cy - 44);
      g.fillStyle = 'rgba(242,140,128,0.48)'; g.beginPath(); g.ellipse(cx + s * 74, cy + 4, 22, 14, 0, 0, 7); g.fill();
    }
    g.beginPath(); g.moveTo(cx - 24, cy - 8); g.quadraticCurveTo(cx, cy - 20, cx + 24, cy - 8);
    g.lineTo(cx, cy + 32); g.closePath(); fillStroke(g, '#f09c48', 4.8);
    g.beginPath(); g.moveTo(cx - 18, cy + 4); g.quadraticCurveTo(cx, cy + 12, cx + 18, cy + 4); g.strokeStyle = '#b8631c'; g.lineWidth = 3.5; g.stroke();
  } else {
    drawBirdEye(cx + 52, cy - 48);
    g.fillStyle = 'rgba(242,140,128,0.48)'; g.beginPath(); g.ellipse(cx + 8, cy + 4, 24, 15, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(cx + 102, cy - 44); g.quadraticCurveTo(cx + 150, cy - 38, cx + 190, cy - 16);
    g.lineTo(cx + 102, cy - 12); g.closePath(); fillStroke(g, '#f29e4a', 5);
    g.beginPath(); g.moveTo(cx + 102, cy - 12); g.lineTo(cx + 178, cy - 14);
    g.quadraticCurveTo(cx + 140, cy + 12, cx + 102, cy + 12); g.closePath(); fillStroke(g, '#d17828', 4.8);
  }
  g.restore();
};

const BIRD = {
  blue: ['#3b92db', '#c8e8fc', '#2772b8'],
  grey: ['#a8b0ba', '#eef1f5', '#7b8594'],
  brown: ['#bf8a5a', '#f5e1c8', '#91633a'],
  yellow: ['#f5cb45', '#fef5d1', '#d49d1a'],
};
const bird = (kind, o, pos, s = 0.62, extra = {}) => ({
  key: 'bird' + kind + JSON.stringify({ ...o, phase: Math.round((o.phase || 0) * 4) / 4 }),
  draw: birdCard(...BIRD[kind], o),
  x: pos[0], y: pos[1], z: pos[2], s, ground: pos[1], ...extra,
});
const birdOn = (groundY, s) => groundY - 0.2025 * s;

export const actorsAt = (f, T) => {
  const S = shotAt(f), ln = lineAt(f), out = [], pr = prog(f, S);
  const tint = S.light === 'golden' ? '#fff4e6' : '#ffffff';
  const idle = (seed) => Math.sin(f * 0.16 + seed) * 0.01;
  const hop = (ph, amp = 0.04) => Math.abs(Math.sin(f * 0.24 + ph)) * amp;
  switch (S.id) {
    case 'roomPre':
    case 'room': {
      const ex = ln <= 1 ? 'sad' : ln === 2 ? 'shock' : 'sad';
      out.push(R(T, 'mother', { seed: 5, expr: 'sad', L: 'belly', R: 'belly', blink: blinkAt(f, 5), bob: idle(5) }, [-61.22, 0, -1.15], { tint, s: 1.02 }));
      out.push(R(T, 'layan', { seed: 7, expr: ex, L: 'cheek', R: 'hang', blink: blinkAt(f, 7), bob: idle(7) }, [-60.45, 0, -0.7], { tint, s: 0.98 }));
      out.push(R(T, 'father', { seed: 9, expr: 'sad', L: 'hang', R: 'belly', blink: blinkAt(f, 9), bob: idle(9) }, [-59.72, 0, -1.2], { tint, s: 1.04 }));
      if (ln >= 3) out.push(bird('brown', { pose: 'fly', expr: 'neutral', flip: -1, phase: f * 0.3 }, [-59.65 + Math.sin(f * 0.05) * 0.25, 2.55 + Math.sin(f * 0.18) * 0.08, -2.8], 0.48, { tint, blob: false }));
      break;
    }
    case 'lionDoor':
      out.push(R(T, 'father', { seed: 9, expr: 'happy', elderly: true, L: 'hang', R: 'hang', blink: blinkAt(f, 9), bob: idle(9) }, [-119.78, 0, -0.35], { tint, s: 0.96 }));
      break;
    case 'roomCU':
      out.push(R(T, 'layan', { seed: 7, expr: ln === 5 ? 'sad' : 'shock', L: 'cheek', R: 'cheek', blink: ln === 6 ? 0 : blinkAt(f, 7), bob: idle(7) }, [-60.55, 0, -0.6], { tint, s: 1.04 }));
      out.push(R(T, 'mother', { seed: 5, expr: 'sad', L: 'belly', R: 'belly', blink: blinkAt(f, 5), bob: idle(5) }, [-61.85, 0, -2.1], { tint, s: 0.98 }));
      break;
    case 'doors':
      out.push(R(T, 'layan', { seed: 7, expr: 'shock', L: 'hang', R: 'point', look: 0.7, blink: blinkAt(f, 7), bob: idle(7), wv: f * 0.22, step: pr * 2 }, [-0.45 + pr * 0.35, 0, -0.9 - pr * 1.1], { tint, s: 0.96 }));
      break;
    case 'doorBird':
      // s=0.66 at dist=3.60m -> 24.5% of frame height with full legs & toes on pink carpet
      out.push(bird('blue', { pose: 'stand', expr: ln >= 9 ? 'happy' : 'neutral', view: 'front', phase: f * 0.35 }, [1.02, birdOn(0, 0.66), -2.35], 0.66, { tint, ground: 0 }));
      break;
    case 'search':
      out.push(bird('blue', { pose: 'fly', expr: 'sad', phase: f * 0.3 }, [118.8 + pr * 3.0, 3.3 + Math.sin(f * 0.2) * 0.12, 0.6 - pr * 2.2], 0.9, { tint, blob: false }));
      break;
    case 'winter': {
      // Unclipped grey/yellow tails inside halfW=1.083m (59.07..61.23) + 18.0% brick wall
      const tap = ln === 15 ? (Math.sin(f * 0.55) > 0.55 ? 0.04 : 0) : 0;
      out.push(bird('grey', { pose: ln === 13 ? 'spread' : 'stand', expr: 'neutral', phase: f * 0.25 }, [59.46, birdOn(1.30, 0.60), -2.42], 0.60, { tint, ground: 1.30 }));
      out.push(bird('brown', { pose: 'stand', expr: ln === 14 ? 'happy' : 'neutral', flip: 1, phase: f * 0.25 + 2 }, [59.88, birdOn(1.30, 0.70) + hop(1, 0.02), -1.98], 0.70, { tint, ground: 1.30 }));
      out.push(bird('blue', { pose: 'stand', expr: ln === 16 ? 'sad' : 'neutral', flip: -1, phase: f * 0.25 + 4 }, [60.42, birdOn(1.30, 0.52), -2.75], 0.52, { tint, ground: 1.30 }));
      out.push(bird('yellow', { pose: 'stand', expr: 'happy', flip: -1, phase: f * 0.25 + 6 }, [60.82, birdOn(1.30, 0.44) + hop(3, 0.02) - tap, -2.04], 0.44, { tint, ground: 1.30 }));
      break;
    }
    case 'fly': {
      const y = 4.05 + Math.sin(f * 0.16) * 0.1, drift = Math.sin(f * 0.03) * 0.45;
      out.push(bird('grey', { pose: 'fly', expr: 'neutral', phase: f * 0.3 }, [239.15 + drift, y + 0.25, -2.9], 0.88, { tint, blob: false }));
      out.push(bird('brown', { pose: 'fly', expr: 'neutral', phase: f * 0.3 + 2 }, [239.8 + drift, y, -2.5], 0.8, { tint, blob: false }));
      out.push(bird('blue', { pose: 'fly', expr: ln >= 22 ? 'sad' : 'neutral', phase: f * 0.3 + 4 }, [240.6 + drift, y + 0.12, -2.7], 0.76, { tint, blob: false }));
      out.push(bird('yellow', { pose: 'fly', expr: 'happy', phase: f * 0.3 + 6 }, [241.2 + drift, y - 0.05, -2.35], 0.58, { tint, blob: false }));
      out.push({ key: 'gflock' + Math.round(f / 2), draw: (p) => T.flockThreeBirds(p, f / 30), x: 238.4, y: 3.1, z: -7, s: 1.5, tint, blob: false });
      break;
    }
    case 'fence': {
      if (ln <= 25) out.push(bird('blue', { pose: 'fly', expr: ln === 25 ? 'shock' : 'neutral', phase: f * 0.35 }, [119.35 + pr * 1.65, 2.75 - Math.sin(pr * Math.PI) * 0.35, 1.1 - pr * 0.92], 0.58, { tint, blob: false }));
      else out.push(bird('blue', { pose: 'stand', expr: ln === 28 ? 'happy' : 'shock', flip: -1, phase: f * 0.28 }, [120.76, birdOn(2.12, 0.42), 0.18], 0.42, { tint, ground: 2.12 }));
      if (ln >= 26) {
        const a = ln === 26 ? 0.65 : 0.98;
        out.push(R(T, 'layan', { seed: 7, expr: 'happy', happy: true, L: 'raised', R: Math.sin(f * 0.12) > 0 ? 'wave' : 'hang', blink: blinkAt(f, 7), bob: idle(7) * 1.4, wv: f * 0.24 }, [120.38 + Math.sin(f * 0.09) * 0.015, 0.02, 0.72], { tint, s: 1.03, alpha: a }));
      }
      break;
    }
    case 'house':
      out.push(bird('blue', { pose: ln === 29 ? 'fly' : 'stand', expr: 'sad', view: 'front', phase: f * 0.3 }, [179.95, ln === 29 ? 2.2 - pr * 1.5 : birdOn(0, 0.76), ln === 29 ? -0.6 + pr * 1.4 : 0.6], 0.76, { tint, ground: 0, blob: ln !== 29 }));
      break;
    case 'memory':
      // Layan waves inward (L:'wave', R:'hang') + 240.76 -> generous right margin; look.y=1.38 -> 12.4% bottom ground
      out.push(R(T, 'father', { seed: 9, expr: 'happy', elderly: false, L: 'hang', R: 'hang', blink: blinkAt(f, 9), bob: idle(9) }, [239.42, 0, 1.15], { tint, s: 0.92 }));
      out.push(R(T, 'mother', { seed: 5, expr: 'smile', L: 'belly', R: 'belly', blink: blinkAt(f, 5), bob: idle(5) }, [239.88, 0, 1.10], { tint, s: 0.91 }));
      out.push(R(T, 'sister', { seed: 11, expr: 'happy', happy: true, L: 'hang', R: 'hang', blink: blinkAt(f, 11), bob: idle(11) * 1.8 }, [240.34, 0, 1.15], { tint, s: 0.84 }));
      out.push(R(T, 'layan', { seed: 7, expr: 'happy', happy: true, L: 'wave', R: 'hang', blink: blinkAt(f, 7), bob: idle(7), wv: f * 0.22 }, [240.76, 0, 1.18], { tint, s: 0.88 }));
      break;
    case 'houseBirds': {
      const tap = ln === 37 ? (Math.sin(f * 0.55) > 0.55 ? 0.09 : 0) : 0;
      out.push(bird('blue', { pose: 'stand', expr: 'shock', view: 'front' }, [180.65, birdOn(0, 0.84), 0.7], 0.84, { tint, ground: 0 }));
      out.push(bird('yellow', { pose: 'stand', expr: 'happy', flip: -1, phase: f * 0.2 + 3 }, [179.65, birdOn(0, 0.58) + hop(2, 0.04) - tap, -0.2], 0.58, { tint, ground: 0 }));
      out.push(bird('brown', { pose: 'stand', expr: 'happy', flip: 1, phase: f * 0.2 + 5 }, [180.1, birdOn(0, 0.76), -0.85], 0.76, { tint, ground: 0 }));
      out.push(bird('grey', { pose: ln === 39 ? 'spread' : 'stand', expr: 'neutral', phase: f * 0.2 + 1 }, [181.45, birdOn(0, 0.88), -1.1], 0.88, { tint, ground: 0 }));
      break;
    }
    case 'news':
      // Scaled 0.16..0.19 at z=0.94..0.99 inside [179.745..180.295] with huge newspaper filling 87% of frame
      out.push(bird('grey', { pose: 'stand', expr: 'sad', flip: -1, phase: f * 0.25 + 1 }, [179.88, birdOn(0.14, 0.18), 0.95], 0.18, { tint, ground: 0.14 }));
      out.push(bird('yellow', { pose: 'stand', expr: 'sad', flip: 1, phase: f * 0.25 + 3 }, [179.97, birdOn(0.14, 0.16), 0.99], 0.16, { tint, ground: 0.14 }));
      out.push(bird('brown', { pose: 'stand', expr: 'sad', flip: -1, phase: f * 0.25 + 5 }, [180.07, birdOn(0.14, 0.17), 0.94], 0.17, { tint, ground: 0.14 }));
      out.push(bird('blue', { pose: 'stand', expr: ln === 42 ? 'sad' : 'shock', flip: 1, phase: f * 0.25 }, [180.16, birdOn(0.14, 0.19) + Math.sin(f * 0.2) * 0.004, 0.93], 0.19, { tint, ground: 0.14 }));
      break;
    case 'sunset': {
      const close = ln === 44 ? pr : 0;
      out.push(bird('grey', { pose: 'stand', expr: 'happy', phase: f * 0.2 }, [238.95, 2.74, -2.55], 0.95, { tint, ground: 2.93 }));
      out.push(bird('brown', { pose: 'stand', expr: 'happy', phase: f * 0.2 + 2 }, [239.85, 2.80, -2.3], 0.85, { tint, ground: 2.97 }));
      out.push(bird('blue', { pose: 'stand', expr: 'happy', view: 'front', phase: f * 0.2 + 4 }, [240.7 + close * 0.3, 2.82 + close * 0.10, -2.2 + close * 0.8], 0.82 + close * 0.45, { tint, ground: 2.99 }));
      out.push(bird('yellow', { pose: 'stand', expr: 'happy', flip: -1, phase: f * 0.2 + 6 }, [241.55, 2.78, -2.2], 0.6, { tint, ground: 2.90 }));
      break;
    }
  }
  return out;
};

export const fxAt = (f, T) => {
  if (shotAt(f).id !== 'winter') return [];
  const t = Math.floor(f / 2);
  return [{
    key: 'snowf' + t,
    draw: (p) => {
      const g = p.g;
      for (let i = 0; i < 28; i++) {
        const sx = ((i * 151 + t * (1.5 + (i % 3) * 0.6)) % 600);
        const sy = ((i * 97 + t * (3.8 + (i % 4) * 1.0)) % 720);
        const r = 1.8 + (i % 3) * 1.0;
        g.fillStyle = `rgba(255,255,255,${0.5 + (i % 3) * 0.12})`;
        g.beginPath(); g.arc(sx, sy, r, 0, 7); g.fill();
      }
    },
    x: 60.15, y: 1.6, z: -1.6, s: 1.9, blob: false, shadow: false, tint: '#ffffff'
  }];
};
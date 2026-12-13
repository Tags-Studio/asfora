// Canvas2D painted textures (our own). All deterministic.
import * as THREE from './lib/three.module.js';

export const rng = (seed) => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export const tex = (c, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;

export function planks(seed = 1) {
  const [c, g] = cv(1024, 1024), r = rng(seed), n = 12, w = 1024 / n;
  for (let i = 0; i < n; i++) {
    const L = 51 + (r() - 0.5) * 9, H = 29 + (r() - 0.5) * 6;
    const gr = g.createLinearGradient(i * w, 0, (i + 1) * w, 0);
    gr.addColorStop(0, hsl(H, 40, L - 3)); gr.addColorStop(0.5, hsl(H, 43, L + 2)); gr.addColorStop(1, hsl(H, 40, L - 4));
    g.fillStyle = gr; g.fillRect(i * w, 0, w, 1024);
    for (let k = 0; k < 22; k++) {
      g.strokeStyle = hsl(H - 3, 38, L - 9 - r() * 7, 0.34); g.lineWidth = 1.2 + r() * 2;
      const x = i * w + 5 + r() * (w - 10);
      g.beginPath(); g.moveTo(x, 0);
      g.bezierCurveTo(x + r() * 10 - 5, 340, x + r() * 10 - 5, 680, x + r() * 6 - 3, 1024); g.stroke();
    }
    const cuts = [90 + r() * 380, 560 + r() * 380];
    for (const cut of cuts) {
      g.fillStyle = 'rgba(48,28,16,.68)'; g.fillRect(i * w, cut, w, 3);
      g.fillStyle = 'rgba(255,228,196,.14)'; g.fillRect(i * w, cut + 3, w, 2);
    }
    g.fillStyle = 'rgba(38,22,12,.72)'; g.fillRect(i * w, 0, 2.5, 1024);
    g.fillStyle = 'rgba(255,232,204,.12)'; g.fillRect(i * w + 2.5, 0, 1.5, 1024);
    if (r() < 0.3) {
      const ky = r() * 1024, kx = i * w + w * (0.28 + r() * 0.44);
      g.fillStyle = hsl(H - 2, 38, L - 12, .55); g.beginPath(); g.ellipse(kx, ky, 4, 9, 0, 0, 7); g.fill();
    }
  }
  return c;
}
export function beam(seed = 2, base = [30, 40, 40]) {
  const [c, g] = cv(256, 512), r = rng(seed);
  g.fillStyle = hsl(base[0], base[1], base[2]); g.fillRect(0, 0, 256, 512);
  for (let k = 0; k < 44; k++) { g.strokeStyle = hsl(base[0] - 3, base[1], base[2] - 8 - r() * 10, .4); g.lineWidth = 1 + r() * 3; g.beginPath(); const x = r() * 256; g.moveTo(x, 0); g.bezierCurveTo(x + 8, 170, x - 8, 340, x + r() * 10 - 5, 512); g.stroke(); }
  return c;
}
export function rotten(seed = 3) {
  const [c, g] = cv(256, 512), r = rng(seed);
  g.fillStyle = '#4f3722'; g.fillRect(0, 0, 256, 512);
  for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(20,12,6,${.3 + r() * .35})`; g.lineWidth = 1 + r() * 2.5; g.beginPath(); const x = r() * 256; g.moveTo(x, 0); g.lineTo(x + r() * 10 - 5, 512); g.stroke(); }
  return c;
}
export function stone(seed = 4, hue = 36, sat = 14, lig = 66, bw = 128, bh = 64) {
  const [c, g] = cv(1024, 1024), r = rng(seed);
  g.fillStyle = '#756960'; g.fillRect(0, 0, 1024, 1024);
  for (let row = 0; row < 1024 / bh; row++) for (let col = -1; col < 1024 / bw + 1; col++) {
    const x = col * bw + (row % 2) * bw / 2, y = row * bh, L = lig - 6 + r() * 12, H = hue + (r() - 0.5) * 9;
    g.fillStyle = hsl(H, sat + (r() - 0.5) * 6, L); g.beginPath(); g.roundRect(x + 3, y + 3, bw - 6, bh - 6, 6); g.fill();
    g.fillStyle = hsl(H, sat, L + 7, .45); g.fillRect(x + 7, y + 5, bw - 14, 4);
    g.fillStyle = hsl(H, sat, L - 9, .35); g.fillRect(x + 7, y + bh - 9, bw - 14, 4);
    for (let k = 0; k < 6; k++) { g.fillStyle = hsl(H, sat, L - 6 - r() * 6, .28); g.beginPath(); g.ellipse(x + 10 + r() * (bw - 20), y + 10 + r() * (bh - 20), 2 + r() * 6, 1.5 + r() * 3, 0, 0, 7); g.fill(); }
  }
  return c;
}
export function mossy(c0, seed = 5, amt = 1) { return c0; }
export function grass(seed = 6) {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = '#74a64d'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 110; i++) { g.fillStyle = hsl(84 + r() * 22, 42, 40 + r() * 14, .48); g.beginPath(); g.ellipse(r() * 512, r() * 512, 18 + r() * 48, 12 + r() * 28, r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 1200; i++) { const x = r() * 512, y = r() * 512; g.strokeStyle = hsl(80 + r() * 30, 46, 32 + r() * 24, .82); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 4 - 2, y - 5 - r() * 7); g.stroke(); }
  for (let i = 0; i < 28; i++) { g.fillStyle = ['#f5e47e', '#ffffff', '#eba4c4'][i % 3]; g.beginPath(); g.arc(r() * 512, r() * 512, 2.5, 0, 7); g.fill(); }
  return c;
}
export function dirt(seed = 7) {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = '#a88a62'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 250; i++) { g.fillStyle = hsl(30 + r() * 10, 25, 40 + r() * 25, .5); g.beginPath(); g.ellipse(r() * 512, r() * 512, 3 + r() * 14, 2 + r() * 8, r() * 3, 0, 7); g.fill(); }
  return c;
}
export function plaster(seed = 8, hue = 40) {
  const [c, g] = cv(256, 256), r = rng(seed);
  g.fillStyle = hsl(hue, 38, 92); g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 48; i++) { g.fillStyle = hsl(hue, 28, 84 + r() * 8, .38); g.beginPath(); g.ellipse(r() * 256, r() * 256, 10 + r() * 28, 6 + r() * 14, 0, 0, 7); g.fill(); }
  return c;
}
export function roof(seed = 9) {
  const [c, g] = cv(256, 256), r = rng(seed);
  g.fillStyle = '#7b2e1c'; g.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
    const x = col * 32 + (row % 2) * 16, y = row * 32; g.fillStyle = hsl(12 + r() * 8, 58, 42 + r() * 10);
    g.beginPath(); g.ellipse(x + 16, y + 16, 14, 17, 0, 0, Math.PI); g.lineTo(x + 2, y); g.fill();
  }
  return c;
}
export function marble(seed = 10) { const [c, g] = cv(256, 512); g.fillStyle = '#f5f0e6'; g.fillRect(0, 0, 256, 512); return c; }
export function banner() { const [c, g] = cv(64, 64); g.fillStyle = '#b8282b'; g.fillRect(0, 0, 64, 64); return c; }
export function helmetInside() { const [c, g] = cv(64, 64); g.fillStyle = '#575148'; g.fillRect(0, 0, 64, 64); return c; }
export function breadcrumbs(seed = 12, count = 42) {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.clearRect(0, 0, 512, 512);
  for (let i = 0; i < count; i++) {
    const x = 40 + r() * 432, y = 40 + r() * 432, rx0 = 3.5 + r() * 5.5, ry0 = 2.5 + r() * 4.2;
    g.fillStyle = '#f5d58c'; g.beginPath(); g.ellipse(x, y, rx0, ry0, r() * 3, 0, 7); g.fill();
    g.fillStyle = '#d8a648'; g.beginPath(); g.arc(x - rx0 * 0.25, y, 1.5, 0, 7); g.arc(x + rx0 * 0.22, y + 1, 1.3, 0, 7); g.fill();
  }
  return c;
}
export function radial(col = '0,0,0', a = 0.55) {
  const [c, g] = cv(128, 128), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(0.55, `rgba(${col},${a * 0.6})`); gr.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c;
}

export function wallpaper(seed = 21, bgHex = '#f5efe6', stripeHex = '#ebe2d4', wainscotHex = '#dfd4c2') {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = bgHex; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 140; i++) {
    g.fillStyle = i % 2 ? 'rgba(185,165,140,0.08)' : 'rgba(255,252,246,0.12)';
    g.beginPath(); g.ellipse(r() * 512, r() * 365, 18 + r() * 44, 10 + r() * 24, r() * 3, 0, 7); g.fill();
  }
  g.strokeStyle = stripeHex; g.lineWidth = 2;
  for (let x = 24; x < 512; x += 64) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 360); g.stroke();
    for (let y = 40; y < 340; y += 72) {
      g.fillStyle = stripeHex; g.beginPath(); g.arc(x + (y % 144 === 40 ? 32 : 0), y, 4, 0, 7); g.fill();
    }
  }
  g.fillStyle = wainscotHex; g.fillRect(0, 360, 512, 152);
  g.fillStyle = 'rgba(110,90,70,0.18)'; g.fillRect(0, 354, 512, 10);
  g.fillStyle = 'rgba(255,255,255,0.32)'; g.fillRect(0, 364, 512, 4);
  for (let x = 16; x < 512; x += 128) {
    g.strokeStyle = 'rgba(120,100,80,0.22)'; g.lineWidth = 4; g.strokeRect(x, 382, 96, 94);
  }
  g.fillStyle = 'rgba(95,78,60,0.26)'; g.fillRect(0, 488, 512, 24);
  return c;
}

export function rug(seed = 22, baseHex = '#d46376', borderHex = '#f2d99b', innerHex = '#c04e63') {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = baseHex; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 600; i++) {
    g.fillStyle = i % 2 ? 'rgba(255,245,230,0.06)' : 'rgba(60,20,30,0.06)';
    g.fillRect(r() * 512, r() * 512, 6 + r() * 14, 2);
  }
  g.strokeStyle = borderHex; g.lineWidth = 18; g.strokeRect(26, 26, 460, 460);
  g.strokeStyle = innerHex; g.lineWidth = 8; g.strokeRect(48, 48, 416, 416);
  g.fillStyle = innerHex; g.beginPath(); g.ellipse(256, 256, 84, 60, 0, 0, 7); g.fill();
  g.strokeStyle = borderHex; g.lineWidth = 5; g.stroke();
  return c;
}

// Royal blue wood plank texture calibrated around #1a44c8 -> renders ~#153caa under golden light
export function fenceWood(seed = 33, hex = '#1a44c8') {
  const [c, g] = cv(256, 512), r = rng(seed);
  g.fillStyle = hex; g.fillRect(0, 0, 256, 512);
  const gr = g.createLinearGradient(0, 0, 256, 0);
  gr.addColorStop(0, 'rgba(130,175,255,0.07)'); gr.addColorStop(0.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(4,14,68,0.16)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
  for (let k = 0; k < 26; k++) {
    g.strokeStyle = k % 4 === 0 ? 'rgba(90,145,255,0.12)' : 'rgba(6,20,88,0.24)';
    g.lineWidth = 2 + r() * 2.5;
    const x = 14 + r() * 228;
    g.beginPath(); g.moveTo(x, 0);
    g.bezierCurveTo(x + r() * 12 - 6, 170, x + r() * 12 - 6, 340, x + r() * 8 - 4, 512); g.stroke();
  }
  for (const y of [86, 424]) {
    g.fillStyle = 'rgba(8,22,82,0.45)'; g.beginPath(); g.arc(48, y, 5, 0, 7); g.arc(208, y, 5, 0, 7); g.fill();
  }
  return c;
}

export function paving(seed = 36, hex = '#938fb4') {
  const [c, g] = cv(512, 512), r = rng(seed);
  g.fillStyle = '#6f6b94'; g.fillRect(0, 0, 512, 512);
  const bw = 128, bh = 128;
  for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
    const x = col * bw, y = row * bh, sh = (r() - 0.5) * 14;
    g.fillStyle = hex; g.beginPath(); g.roundRect(x + 4, y + 4, bw - 8, bh - 8, 8); g.fill();
    g.fillStyle = sh > 0 ? `rgba(255,255,255,${sh / 90})` : `rgba(25,20,55,${-sh / 90})`;
    g.beginPath(); g.roundRect(x + 4, y + 4, bw - 8, bh - 8, 8); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(x + 8, y + 6, bw - 16, 4);
    g.fillStyle = 'rgba(30,25,60,0.18)'; g.fillRect(x + 8, y + bh - 10, bw - 16, 4);
  }
  return c;
}

export function fabric(seed = 39, baseHex = '#9a7a68') {
  const [c, g] = cv(256, 256), r = rng(seed);
  g.fillStyle = baseHex; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) { g.fillStyle = i % 2 ? 'rgba(255,250,240,0.06)' : 'rgba(25,18,15,0.06)'; g.fillRect(r() * 256, r() * 256, 5 + r() * 10, 2); }
  return c;
}

export function artPaint(kind = 'landscape') {
  const [c, g] = cv(256, 256);
  g.fillStyle = '#e7f0f5'; g.fillRect(0, 0, 256, 256);
  if (kind === 'landscape') {
    const gr = g.createLinearGradient(0, 0, 0, 170); gr.addColorStop(0, '#8ec3e8'); gr.addColorStop(1, '#f9e3b8');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 170);
    g.fillStyle = '#fff5cc'; g.beginPath(); g.arc(192, 62, 26, 0, 7); g.fill();
    g.fillStyle = '#79a85d'; g.beginPath(); g.ellipse(75, 196, 130, 62, 0, 0, 7); g.fill();
    g.fillStyle = '#5c8c42'; g.beginPath(); g.ellipse(196, 206, 120, 58, 0, 0, 7); g.fill();
    g.fillStyle = '#6a4a32'; g.fillRect(62, 132, 12, 46);
    g.fillStyle = '#3f6b36'; g.beginPath(); g.arc(68, 118, 28, 0, 7); g.fill();
  } else if (kind === 'bird') {
    g.fillStyle = '#fdf4df'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#7a5434'; g.lineWidth = 8; g.lineCap = 'round';
    g.beginPath(); g.moveTo(20, 186); g.quadraticCurveTo(130, 162, 236, 178); g.stroke();
    g.fillStyle = '#3d93db'; g.beginPath(); g.ellipse(128, 124, 48, 52, 0, 0, 7); g.fill();
    g.fillStyle = '#c4e4fa'; g.beginPath(); g.ellipse(134, 140, 30, 32, 0, 0, 7); g.fill();
    g.fillStyle = '#e89448'; g.beginPath(); g.moveTo(170, 112); g.lineTo(198, 122); g.lineTo(170, 132); g.closePath(); g.fill();
    g.fillStyle = '#141518'; g.beginPath(); g.arc(146, 108, 7, 0, 7); g.fill();
  } else if (kind === 'family') {
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#f7cbb2'); gr.addColorStop(1, '#fbe6c9');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#92b46a'; g.fillRect(0, 184, 256, 72);
    const cols = ['#263b78', '#2f7d32', '#f2849e', '#e6b325'], xs = [54, 108, 158, 204], hs = [72, 76, 58, 62];
    for (let i = 0; i < 4; i++) {
      g.fillStyle = cols[i]; g.beginPath(); g.roundRect(xs[i] - 18, 196 - hs[i], 36, hs[i], 10); g.fill();
      g.fillStyle = '#f2be9b'; g.beginPath(); g.arc(xs[i], 180 - hs[i], 16, 0, 7); g.fill();
    }
  } else {
    g.fillStyle = '#faf1e4'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#5d8a3a'; g.lineWidth = 7; g.beginPath(); g.moveTo(128, 210); g.lineTo(128, 110); g.stroke();
    for (let a = 0; a < 6; a++) {
      const ang = a * Math.PI / 3;
      g.fillStyle = '#e87e90'; g.beginPath(); g.ellipse(128 + Math.cos(ang) * 26, 98 + Math.sin(ang) * 26, 18, 14, ang, 0, 7); g.fill();
    }
    g.fillStyle = '#f5ca4a'; g.beginPath(); g.arc(128, 98, 16, 0, 7); g.fill();
  }
  return c;
}

export function doorPlaque(idx = 0) {
  const [c, g] = cv(128, 128);
  g.fillStyle = '#f8f3e6'; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#c4b89c'; g.lineWidth = 6; g.strokeRect(4, 4, 120, 120);
  const cols = ['#e69d38', '#e6a89c', '#d68846', '#4a90d9', '#9498a2', '#c25a7a'];
  g.fillStyle = cols[idx % 6]; g.strokeStyle = '#2e182d'; g.lineWidth = 4;
  if (idx % 6 === 0) {
    g.fillStyle = '#c97324'; g.beginPath(); g.arc(64, 66, 36, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#f2b84b'; g.beginPath(); g.arc(64, 68, 24, 0, 7); g.fill(); g.stroke();
  } else if (idx % 6 === 1 || idx % 6 === 4) {
    g.beginPath(); g.ellipse(46, 36, 9, 24, -0.1, 0, 7); g.ellipse(82, 36, 9, 24, 0.1, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.arc(64, 72, 26, 0, 7); g.fill(); g.stroke();
  } else {
    g.beginPath(); g.arc(42, 46, 11, 0, 7); g.arc(86, 46, 11, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.arc(64, 68, 27, 0, 7); g.fill(); g.stroke();
  }
  g.fillStyle = '#2e182d'; g.beginPath(); g.arc(54, 64, 3.5, 0, 7); g.arc(74, 64, 3.5, 0, 7); g.fill();
  g.fillStyle = '#5c2624'; g.beginPath(); g.arc(64, 74, 4, 0, 7); g.fill();
  return c;
}
// ================= loop14: painterly softening of tiling world textures =================
// Applied only to tiling surfaces (texM in main.js), never to signs/newspaper/photo/plaques.
// 1) seamless 1-px blur (3x3 wrapped copies) kills the razor-sharp code edges (mortar, plank cuts, stripes)
// 2) seamless low-frequency tonal wash (large warm/cool blotches) breaks the mechanical tile rhythm
// 3) a few wide soft dry-brush dabs give painted unevenness. Deterministic per seed.
export function soften(c, seed = 1, amt = 1) {
  const w = c.width, h = c.height, [o, g] = cv(w, h), r = rng(seed * 7919 + w);
  // heavy blur first (painted-wash base), then a lighter blur on top at 45% so structure survives but mortar / plank cuts lose their razor edge
  for (const [bl, al] of [[6.0, 1], [1.4, 0.45]]) {
    g.filter = `blur(${(bl * amt).toFixed(2)}px)`; g.globalAlpha = al;
    for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) g.drawImage(c, dx, dy);
  }
  g.filter = 'none'; g.globalAlpha = 1;
  const blot = (x, y, rad, col, a) => {
    for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
      const X = x + dx, Y = y + dy; if (X + rad < 0 || X - rad > w || Y + rad < 0 || Y - rad > h) continue;
      const gr = g.createRadialGradient(X, Y, 0, X, Y, rad); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.fillRect(X - rad, Y - rad, rad * 2, rad * 2);
    }
  };
  const m = Math.max(w, h);
  for (let i = 0; i < 12; i++) blot(r() * w, r() * h, m * (0.22 + r() * 0.3), i % 2 ? '255,236,206' : '88,70,120', (0.045 + r() * 0.05) * amt);
  g.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 9; i++) blot(r() * w, r() * h, m * (0.16 + r() * 0.26), i % 3 ? '214,198,226' : '236,214,186', (0.05 + r() * 0.06) * amt);
  g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < Math.round(26 * amt); i++) {
    const x = r() * w, y = r() * h, len = m * (0.08 + r() * 0.16), ang = r() * Math.PI;
    g.strokeStyle = i % 2 ? 'rgba(255,248,232,0.045)' : 'rgba(70,50,80,0.04)'; g.lineWidth = 6 + r() * 16; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); g.stroke();
  }
  return o;
}

// loop14 rematch: white tile floor (reference corridor floor = pale tiles beside the pink carpet)
export function tiles(seed = 51, hex = '#ece8e4', grout = '#cbc5c0') {
  const [c, g] = cv(512, 512), r = rng(seed), n = 4, w = 512 / n;
  g.fillStyle = grout; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const sh = (r() - 0.5) * 10;
    g.fillStyle = hex; g.fillRect(x * w + 3, y * w + 3, w - 6, w - 6);
    g.fillStyle = sh > 0 ? `rgba(255,255,255,${sh / 70})` : `rgba(90,80,100,${-sh / 90})`; g.fillRect(x * w + 3, y * w + 3, w - 6, w - 6);
  }
  return c;
}

// loop14: flat world. Pull a surface texture toward its mean colour (k=1 -> plain colour); the faint remainder keeps brick/plank/panel lines.
export function flatten(c, k = 0.72) {
  const w = c.width, h = c.height, m = document.createElement('canvas'); m.width = m.height = 1;
  const mg = m.getContext('2d'); mg.drawImage(c, 0, 0, w, h, 0, 0, 1, 1);
  const d = mg.getImageData(0, 0, 1, 1).data, o = document.createElement('canvas'); o.width = w; o.height = h;
  const g = o.getContext('2d'); g.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; g.fillRect(0, 0, w, h);
  g.globalAlpha = 1 - k; g.drawImage(c, 0, 0); return o;
}

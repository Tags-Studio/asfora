import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import { SHOTS, TOTAL, shotAt, camAt, dofAt, LIGHTS, lightFor, actorsAt, worldAt, fxAt } from './story.js';

const W = +(new URLSearchParams(location.search).get('w')||1080), H = Math.round(W*16/9/2)*2;   // even height (480 -> 854): h264/yuv420p cannot encode odd heights; 1080 -> 1920 unchanged
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = new URLSearchParams(location.search).get('fast')!=='2'; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.08, 1500);
const rx = (a) => a * Math.PI / 180;

// ---------- materials ----------
const grad = (() => { const d = new Uint8Array([140, 140, 140, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const NOHUM = new URLSearchParams(location.search).get('nohum') === '1', NOBIRD = new URLSearchParams(location.search).get('nobird') === '1';
let __softN = 0;
const texM = (c, rx_ = 1, ry_ = 1, color = '#ffffff') => {
  const qs = new URLSearchParams(location.search), n = ++__softN, t = P.tex(qs.get('soft') === '0' ? c : (qs.get('flat') === '0' ? P.soften(c, n) : P.flatten(P.soften(c, n), +(qs.get('flat') || 0.72))), rx_, ry_);
  t.offset.set(((n * 0.6180339) % 1), ((n * 0.3819660) % 1));   // different tile phase per surface: no shared seams/rhythm
  return toon({ map: t, color });
};
const M = {
  plank: texM(P.planks(1), 1, 6), beam: texM(P.beam(2), 1, 2), beamDark: texM(P.beam(3, [28, 36, 30]), 1, 2),
  rot: texM(P.rotten(4), 1, 1), rotB: texM(P.rotten(14), 1, 1),
  stone: texM(P.stone(4), 1, 1), stoneMoss: texM(P.mossy(P.stone(4), 5, 1.2), 1, 1),
  grass: texM(P.grass(6), 40, 40), dirt: texM(P.dirt(7), 6, 30), plaster: texM(P.plaster(8), 1, 1), plaster2: texM(P.plaster(18, 28), 1, 1),
  roof: texM(P.roof(9), 2, 2), marble: texM(P.marble(10), 1, 1), marbleTop: toon({ color: '#ece2cf' }),
  trunk: toon({ color: '#6a4a32' }), cypress: toon({ color: '#3f6b36' }), pine: toon({ color: '#5c8a3c' }), bush: toon({ color: '#6c9a42' }),
  hill: toon({ color: '#7aa64c' }), hillFar: toon({ color: '#86ad60' }), mount: toon({ color: '#8fa7b8' }), snow: toon({ color: '#f4f6fa' }),
  iron: toon({ color: '#5c5a57' }), bronze: toon({ color: '#b08a4a' }), wood: toon({ color: '#7a5434' }), door: toon({ color: '#5a3a24' }),
  window: toon({ color: '#2b2430' }), red: toon({ color: '#b8282b' }),
};
M.banner = new THREE.MeshToonMaterial({ gradientMap: grad, map: P.tex(P.banner()), alphaTest: 0.5, side: THREE.DoubleSide });
const helmetIn = P.tex(P.helmetInside()); helmetIn.wrapS = helmetIn.wrapT = THREE.ClampToEdgeWrapping;
M.helmIn = new THREE.MeshToonMaterial({ gradientMap: grad, map: helmetIn, side: THREE.BackSide });
M.helmOut = toon({ color: '#8f8a7e' });

// ---------- ink / normal-depth contract ----------
const NOINK = 'noink';
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});
const waterNd = new THREE.ShaderMaterial({
  vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vD; void main(){ gl_FragColor=vec4(.5,1.,.5,vD); }`,
});

// ---------- helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = opts.cast ?? true; m.receiveShadow = true; parent.add(m); return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const uvScale = (geo, su, sv) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return geo; };
const tbox = (w, h, d, t = 2) => {
  const g = box(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g;
};

// ---------- sky ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunSize: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
    void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(h, .34)); if(vP.y<0.) c = hor;
      float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * (smoothstep(1.-sunSize, 1.-sunSize*.6, s) + .45*pow(max(s,0.), 18.)*step(.001,sunSize));
      gl_FragColor = vec4(c,1.); }`,
}));
sky.userData.sky = true; scene.add(sky);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(W>=1080?2048:1024, W>=1080?2048:1024); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 2;
scene.add(sun); scene.add(sun.target);
scene.fog = new THREE.Fog('#ffffff', 40, 600);

// ---------- world (sparrow sets) ----------
const DECK = 0;
const world = new THREE.Group(); scene.add(world);
const C = (h) => toon({ color: h });
const clampTex = (canvas) => { const t = P.tex(canvas); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return toon({ map: t }); };

const SM = {
  carpet: texM(P.rug(22, '#d46376', '#f2d99b', '#b8475c'), 1, 1),
  carpetD: texM(P.rug(23, '#d46376', '#f2d99b', '#b8475c'), 1, 1),
  wall: texM(P.wallpaper(21, '#f4f0ec', '#eae2da', '#dfd6cc'), 3, 1),
  wallWarm: texM(P.wallpaper(24, '#f5efe7', '#ebe1d3', '#dfd2bf'), 3, 1),
  doorW: C('#f7f5f2'), doorFrame: C('#cfc7b8'), ceil: C('#f6f2ea'), beamW: texM(P.beam(12, [28, 34, 46]), 1, 1),
  snow: C('#f8faff'), brick: texM(P.stone(4, 8, 24, 82, 128, 64), 1.5, 1.2, '#f4ede6'),
  fenceBlueA: texM(P.fenceWood(33, '#1a44c8'), 1, 1),
  fenceBlueB: texM(P.fenceWood(34, '#173eb8'), 1, 1),
  fenceCap: C('#1638ab'), fenceSeam: C('#112c8a'),
  grassG: texM(P.grass(6), 30, 30, '#c8d6ae'), paving: texM(P.paving(36), 4, 2),
  trunkM: C('#6a4a32'), leaf: C('#5c8a3c'), leafD: C('#3f6b36'),
  houseW: texM(P.plaster(19, 36), 1, 1, '#fffaf2'), roofR: texM(P.roof(9), 2, 2, '#d8beb4'),
  sofa: texM(P.fabric(39, '#9a7a68'), 2, 2), bed: texM(P.fabric(40, '#ece3ce'), 2, 2), blanket: texM(P.fabric(41, '#b8c4d4'), 2, 2),
  woodF: texM(P.planks(41), 3, 3), lamp: C('#f2c96a'), glow: new THREE.MeshBasicMaterial({ color: '#fff3cf' }),
  hill: texM(P.grass(7), 20, 20, '#b5c892'), mount: C('#a4b4c2'), snowCap: C('#f4f6fa'), gold: C('#cfa349'), white: C('#ffffff'),
  paper: C('#f6f1e2'), inkDark: C('#2b2430'), windowLit: new THREE.MeshBasicMaterial({ color: '#ffd98a' }),
  curtain: texM(P.fabric(42, '#b0564e'), 1, 2),
};

const grp = (x, z = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); world.add(g); return g; };
const bx = (g, w, h, d, mat, x, y, z, cast = true) => add(tbox(w, h, d, 2), mat, x, y, z, g, { cast });
const plane = (g, w, d, mat, x, y, z) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, g, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };

function house(g, x, z, w, d, h, rot, wallMat = SM.houseW, roofMat = SM.roofR, snowy = false) {
  const hg = new THREE.Group(); hg.position.set(x, 0, z); hg.rotation.y = rot; g.add(hg);
  bx(hg, w, h, d, wallMat, 0, h / 2, 0);
  const rf = add(new THREE.ConeGeometry(Math.hypot(w, d) / 2 + 0.5, 1.55, 4), roofMat, 0, h + 0.77, 0, hg);
  rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.hypot(w, d) * 1.414, 1, d / Math.hypot(w, d) * 1.414);
  if (snowy) {
    const srf = add(new THREE.ConeGeometry(Math.hypot(w, d) / 2 + 0.48, 1.4, 4), SM.snow, 0, h + 0.88, 0, hg);
    srf.rotation.y = Math.PI / 4; srf.scale.set(w / Math.hypot(w, d) * 1.414, 1, d / Math.hypot(w, d) * 1.414);
  }
  bx(hg, 0.55, 1.1, 0.55, C('#a46c5c'), w * 0.25, h + 0.9, -d * 0.18);
  bx(hg, 0.88, 1.72, 0.1, SM.beamW, 0, 0.86, d / 2 + 0.03, false);
  bx(hg, 0.72, 1.56, 0.14, C('#6a4832'), 0, 0.78, d / 2 + 0.05, false);
  for (const s of [-1, 1]) {
    bx(hg, 0.74, 0.84, 0.1, SM.beamW, s * w * 0.3, h * 0.62, d / 2 + 0.03, false);
    bx(hg, 0.58, 0.68, 0.14, SM.windowLit, s * w * 0.3, h * 0.62, d / 2 + 0.05, false);
    bx(hg, 0.22, 0.82, 0.08, C('#5d7d6e'), s * (w * 0.3 + 0.45), h * 0.62, d / 2 + 0.03, false);
  }
  return hg;
}

function tree(g, x, z, h = 5, mat = SM.leaf, pine = false) {
  const tg = new THREE.Group(); tg.position.set(x, 0, z); g.add(tg);
  add(new THREE.CylinderGeometry(0.16, 0.26, h * 0.55, 7), SM.trunkM, 0, h * 0.27, 0, tg);
  if (pine) {
    for (let i = 0; i < 4; i++) {
      const r = h * (0.36 - i * 0.065), y = h * (0.42 + i * 0.20);
      add(new THREE.ConeGeometry(r, h * 0.34, 9), mat, 0, y, 0, tg);
      add(new THREE.ConeGeometry(r * 0.84, h * 0.16, 9), SM.snow, 0, y + h * 0.10, 0, tg);
    }
  } else {
    for (const [dx, dy, dz, r] of [[0, h * 0.84, 0, h * 0.34], [-h * 0.22, h * 0.66, 0.1, h * 0.27], [h * 0.22, h * 0.68, -0.08, h * 0.28], [0, h * 0.72, h * 0.2, h * 0.24]]) {
      const s = add(new THREE.SphereGeometry(r, 12, 10), mat, dx, dy, dz, tg); s.scale.y = 0.9;
    }
  }
  return tg;
}

// SET 0: lion door corner (x=-120) — passing t5 intact
{
  const g = grp(-120);
  plane(g, 14, 14, SM.woodF, 0, 0, 0);
  const cp = plane(g, 2.4, 12, texM(P.rug(22, '#d46376', '#f2d99b', '#b8475c'), 1, 4), 0.35, 0.02, 0.2);
  cp.rotation.z = -0.15;
  bx(g, 12, 5.5, 0.3, SM.wall, 0.5, 2.75, -1.65, false);
  bx(g, 0.3, 5.5, 10, SM.wall, -2.5, 2.75, 1.5, false);
  bx(g, 0.3, 5.5, 10, SM.wall, 1.95, 2.75, 1.5, false);
  bx(g, 12, 0.3, 10, SM.ceil, 0, 4.8, 0, false);
  bx(g, 5.5, 0.26, 0.36, SM.beamW, 0.1, 4.45, -1.35, false);
  bx(g, 1.55, 2.75, 0.14, SM.doorFrame, -0.54, 1.38, -1.45, false);
  bx(g, 1.38, 2.60, 0.16, SM.doorW, -0.54, 1.30, -1.42, false);
  bx(g, 0.94, 0.90, 0.18, C('#ece4d4'), -0.54, 1.98, -1.39, false);
  bx(g, 0.94, 0.78, 0.18, C('#ece4d4'), -0.54, 0.78, -1.39, false);
  add(new THREE.SphereGeometry(0.065, 10, 8), SM.gold, -0.02, 1.24, -1.30, g, { cast: false });
  const lc = document.createElement('canvas'); lc.width = 256; lc.height = 256; const lg = lc.getContext('2d');
  lg.fillStyle = '#fbf7ec'; lg.fillRect(0, 0, 256, 256);
  lg.strokeStyle = '#b9ac90'; lg.lineWidth = 10; lg.strokeRect(8, 8, 240, 240);
  lg.fillStyle = '#c87022'; lg.strokeStyle = '#2e182d'; lg.lineWidth = 6;
  for (let a = 0; a < 12; a++) {
    const ang = a * Math.PI / 6;
    lg.beginPath(); lg.arc(128 + Math.cos(ang) * 62, 128 + Math.sin(ang) * 62, 24, 0, 7); lg.fill(); lg.stroke();
  }
  lg.beginPath(); lg.arc(128, 130, 62, 0, 7); lg.fillStyle = '#c87022'; lg.fill();
  lg.fillStyle = '#f2b84a'; lg.beginPath(); lg.arc(100, 78, 16, 0, 7); lg.arc(156, 78, 16, 0, 7); lg.fill(); lg.stroke();
  lg.beginPath(); lg.arc(128, 134, 48, 0, 7); lg.fill(); lg.stroke();
  lg.fillStyle = '#fae09c'; lg.beginPath(); lg.ellipse(128, 150, 24, 16, 0, 0, 7); lg.fill();
  lg.fillStyle = '#2e182d'; lg.beginPath(); lg.arc(110, 120, 6, 0, 7); lg.arc(146, 120, 6, 0, 7); lg.fill();
  lg.fillStyle = '#6e2824'; lg.beginPath(); lg.moveTo(118, 138); lg.lineTo(138, 138); lg.lineTo(128, 150); lg.closePath(); lg.fill();
  const lp = add(new THREE.PlaneGeometry(0.66, 0.66), clampTex(lc), -0.54, 1.98, -1.28, g, { cast: false });
  lp.userData.ndSkip = true;
  bx(g, 0.92, 0.78, 0.10, SM.beamW, 0.85, 1.88, -1.48, false);
  const rp = add(new THREE.PlaneGeometry(0.76, 0.62), clampTex(P.artPaint('landscape')), 0.85, 1.88, -1.41, g, { cast: false });
  rp.userData.ndSkip = true;
  bx(g, 0.12, 0.24, 0.12, SM.gold, 1.48, 2.05, -1.44, false);
  add(new THREE.SphereGeometry(0.14, 10, 8), SM.windowLit, 1.48, 2.26, -1.38, g, { cast: false });
  bx(g, 0.45, 2.60, 0.12, SM.doorFrame, 1.75, 1.30, -1.45, false);
}

// SET 1: mourning room (x=-60)
{
  const g = grp(-60);
  plane(g, 16, 14, SM.woodF, 0, 0, 0); plane(g, 7.2, 5.2, SM.carpet, 0, 0.02, 0.5);
  bx(g, 16, 7, 0.4, SM.wallWarm, 0, 3.5, -5, false);
  bx(g, 0.4, 7, 14, SM.wallWarm, -6.5, 3.5, 0, false); bx(g, 0.4, 7, 14, SM.wallWarm, 6.5, 3.5, 0, false);
  bx(g, 16, 0.4, 14, SM.ceil, 0, 7, 0, false);
  bx(g, 13, 0.24, 0.12, SM.beamW, 0, 0.12, -4.76, false);
  bx(g, 13, 0.24, 0.16, SM.beamW, 0, 6.72, -4.76, false);
  bx(g, 2.7, 3.5, 0.14, SM.beamW, -3.4, 3.6, -4.78, false);
  bx(g, 2.4, 3.2, 0.16, SM.windowLit, -3.4, 3.6, -4.74, false);
  bx(g, 0.1, 3.2, 0.18, SM.beamW, -3.4, 3.6, -4.72, false); bx(g, 2.4, 0.1, 0.18, SM.beamW, -3.4, 3.6, -4.72, false);
  bx(g, 4.4, 0.08, 0.08, SM.gold, -3.4, 5.65, -4.55, false);
  for (let i = 0; i < 3; i++) {
    bx(g, 0.25, 3.85, 0.22, SM.curtain, -5.2 + i * 0.23, 3.65, -4.64, false);
    bx(g, 0.25, 3.85, 0.22, SM.curtain, -1.6 - i * 0.23, 3.65, -4.64, false);
  }
  const arts = [['landscape', 1.2, 4.4, 1.4, 1.1], ['bird', 3.2, 4.7, 1.0, 1.3], ['flower', 4.8, 4.3, 1.2, 0.95]];
  for (const [kind, x, y, w, h] of arts) {
    bx(g, w, h, 0.12, SM.beamW, x, y, -4.78, false);
    const pic = add(new THREE.PlaneGeometry(w - 0.18, h - 0.18), clampTex(P.artPaint(kind)), x, y, -4.71, g, { cast: false });
    pic.userData.ndSkip = true;
  }
  bx(g, 0.24, 1.7, 1.8, SM.beamW, -4.3, 0.85, -3.1);
  bx(g, 3.6, 0.55, 1.7, SM.beamW, -2.6, 0.42, -3.1);
  bx(g, 3.4, 0.3, 1.55, SM.bed, -2.6, 0.85, -3.1);
  const cov = add(new THREE.SphereGeometry(1, 16, 10), SM.blanket, -2.65, 0.98, -3.1, g); cov.scale.set(1.42, 0.28, 0.72);
  bx(g, 0.75, 0.24, 1.1, SM.white, -3.95, 1.08, -3.1, false);
  bx(g, 0.95, 0.9, 0.95, SM.beamW, 3.4, 0.45, -3.2);
  bx(g, 0.75, 0.28, 0.06, C('#a8845c'), 3.4, 0.65, -2.72, false);
  add(new THREE.SphereGeometry(0.05, 8, 6), SM.gold, 3.4, 0.65, -2.68, g, { cast: false });
  add(new THREE.CylinderGeometry(0.09, 0.13, 1.1, 8), SM.gold, 3.4, 1.45, -3.2, g);
  add(new THREE.ConeGeometry(0.55, 0.7, 12, 1, true), SM.lamp, 3.4, 2.2, -3.2, g);
  bx(g, 0.7, 0.16, 0.5, C('#7a4a8a'), 2.2, 0.98, -3.2, false); bx(g, 0.6, 0.14, 0.45, C('#4a7a8a'), 2.2, 1.13, -3.2, false);
  add(new THREE.CylinderGeometry(0.44, 0.32, 0.72, 12), C('#a65a3a'), -4.6, 0.36, 2.6, g);
  add(new THREE.CylinderGeometry(0.48, 0.46, 0.12, 12), C('#944c2e'), -4.6, 0.72, 2.6, g);
  for (let i = 0; i < 7; i++) {
    const lf = add(new THREE.ConeGeometry(0.18, 1.55, 6), i % 2 ? SM.leafD : SM.leaf, -4.6 + Math.sin(i * 0.9) * 0.38, 1.38, 2.6 + Math.cos(i * 0.9) * 0.38, g);
    lf.rotation.set(Math.cos(i) * 0.48, 0, Math.sin(i) * 0.48);
  }
}

// SET 2: doors corridor (x=0)
const doorGlow = [];
{
  const g = grp(0);
  // loop14 rematch: white corridor like the reference (white plaster walls, white doors/frames, pale tile floor, deeper pink carpet with gold trim)
  const wallWhite = C('#f0f0f6'), doorCool = C('#e2e8ff');
  plane(g, 9, 70, C('#eceaec'), 0, 0, -24); plane(g, 3.6, 70, texM(P.rug(22, '#c4506f', '#e9d38c', '#a83e5c'), 1, 12), 0, 0.02, -24);
  bx(g, 0.4, 6.5, 70, wallWhite, -3.4, 3.25, -24, false); bx(g, 0.4, 6.5, 70, wallWhite, 3.4, 3.25, -24, false);
  bx(g, 7.2, 0.4, 70, SM.ceil, 0, 6.5, -24, false);
  bx(g, 7.2, 6.5, 0.4, SM.glow, 0, 3.25, -34, false);
  for (let i = 0; i < 13; i++) {
    const z = -1.8 - i * 3.6;
    bx(g, 7.2, 0.35, 0.45, SM.beamW, 0, 6.1, z, false);
    for (const s of [-1, 1]) {
      bx(g, 0.18, 4.4, 2.25, C('#e6e3e4'), s * 3.15, 2.2, z, false);
      bx(g, 0.14, 4.1, 1.95, doorCool, s * 3.08, 2.05, z, false);
      bx(g, 0.1, 1.5, 1.35, C('#e4e7f2'), s * 3.0, 2.9, z, false);
      bx(g, 0.1, 1.1, 1.35, C('#e4e7f2'), s * 3.0, 1.1, z, false);
      add(new THREE.SphereGeometry(0.09, 10, 8), SM.gold, s * 2.95, 2.0, z + 0.72, g, { cast: false });
      const plq = add(new THREE.PlaneGeometry(0.74, 0.74), clampTex(P.doorPlaque(i + (s > 0 ? 3 : 0))), s * 2.97, 3.55, z, g, { cast: false });
      plq.rotation.y = s < 0 ? Math.PI / 2 : -Math.PI / 2; plq.userData.ndSkip = true;
      if (i % 2 === 0) {
        bx(g, 0.12, 0.25, 0.14, SM.gold, s * 3.15, 4.95, z + 1.8, false);
        add(new THREE.SphereGeometry(0.16, 10, 8), SM.windowLit, s * 3.05, 5.2, z + 1.8, g, { cast: false });
      }
    }
  }
  const glow = bx(g, 0.1, 4.1, 1.95, new THREE.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: 0.55 }), 2.98, 2.05, -5.4, false);
  doorGlow.push(glow);
}

// SET 3: winter wall (x=60)
{
  const g = grp(60);
  plane(g, 90, 52, SM.snow, 0, -0.02, -29);
  plane(g, 5.6, 44, C('#dce4f2'), 0, 0.01, -24);
  bx(g, 28, 2.48, 0.75, SM.brick, 0, -0.16, -2.55, false);
  bx(g, 28.4, 0.22, 1.25, SM.snow, 0, 1.19, -2.55, false);

  const bc = document.createElement('canvas'); bc.width = 512; bc.height = 128; const bg = bc.getContext('2d');
  const rngB = P.rng(88);
  for (let i = 0; i < 36; i++) {
    const cx0 = 22 + i * 13 + (rngB() - 0.5) * 8, cy0 = 44 + (rngB() - 0.5) * 42;
    const rx0 = 7 + rngB() * 5, ry0 = 4.5 + rngB() * 3;
    bg.fillStyle = i % 2 ? '#f3c66f' : '#e8b354'; bg.strokeStyle = '#b97e24'; bg.lineWidth = 2.2;
    bg.beginPath(); bg.ellipse(cx0, cy0, rx0, ry0, (rngB() - 0.5) * 0.5, 0, Math.PI * 2); bg.fill(); bg.stroke();
    bg.fillStyle = '#a86e1c';
    bg.beginPath(); bg.arc(cx0 - rx0 * 0.25, cy0, 1.5, 0, Math.PI * 2); bg.arc(cx0 + rx0 * 0.3, cy0 + 1, 1.2, 0, Math.PI * 2); bg.fill();
  }
  const crumbTex = P.tex(bc); crumbTex.wrapS = crumbTex.wrapT = THREE.ClampToEdgeWrapping;
  const crumbsDecal = add(new THREE.PlaneGeometry(2.6, 0.55), new THREE.MeshBasicMaterial({ map: crumbTex, transparent: true, depthWrite: false }), 0.2, 1.305, -2.12, g, { cast: false });
  crumbsDecal.rotation.x = -Math.PI / 2;
  crumbsDecal.userData.ndSkip = true;

  house(g, -4.4, -10.5, 4.2, 3.6, 4.6, 0.48, SM.houseW, SM.roofR, true);
  house(g, 4.6, -12.5, 4.4, 3.6, 4.8, -0.45, C('#f2e6dc'), SM.roofR, true);
  house(g, -4.0, -19.5, 4.0, 3.4, 4.4, 0.35, C('#eef1f7'), SM.roofR, true);
  house(g, 4.2, -22.0, 4.2, 3.4, 4.6, -0.35, SM.houseW, SM.roofR, true);
  house(g, -0.4, -27.5, 4.6, 3.8, 4.8, 0.14, C('#e9eef5'), SM.roofR, true);
  tree(g, -6.5, -13.5, 6.2, SM.leafD, true);
  tree(g, 6.8, -15.0, 6.4, SM.leafD, true);
  tree(g, -5.8, -23.0, 6.0, SM.leaf, true);
  tree(g, 6.0, -24.5, 6.2, SM.leaf, true);
  add(new THREE.CylinderGeometry(0.07, 0.10, 5.2, 8), SM.inkDark, 2.35, 2.6, -7.2, g);
  add(new THREE.SphereGeometry(0.24, 12, 10), SM.windowLit, 2.35, 5.3, -7.2, g, { cast: false });
  add(new THREE.CylinderGeometry(0.06, 0.08, 4.8, 8), SM.inkDark, -2.25, 2.4, -14.5, g);
  add(new THREE.SphereGeometry(0.20, 10, 8), SM.windowLit, -2.25, 4.9, -14.5, g, { cast: false });
  const wh1 = add(new THREE.SphereGeometry(22, 20, 12), C('#cedaf0'), -11, -8, -36, g, { cast: false }); wh1.scale.set(1.5, 0.95, 0.5);
  const wh2 = add(new THREE.SphereGeometry(24, 20, 12), C('#c2d0eb'), 12, -9, -38, g, { cast: false }); wh2.scale.set(1.5, 0.95, 0.5);
}

// SET 4: blue fence with rocket (x=120) — passing t104 intact
{
  const g = grp(120);
  plane(g, 80, 70, SM.grassG, 0, -0.02, -8);
  plane(g, 16, 7.5, SM.paving, 0, 0.01, 3.3);
  for (let i = 0; i < 25; i++) {
    const x = -8.4 + i * 0.7;
    bx(g, 0.62, 2.04, 0.14, i % 2 ? SM.fenceBlueA : SM.fenceBlueB, x, 1.02, 0, false);
    bx(g, 0.06, 2.04, 0.16, SM.fenceSeam, x + 0.35, 1.02, 0, false);
    bx(g, 0.62, 0.08, 0.17, SM.fenceCap, x, 2.08, 0, false);
  }
  bx(g, 18, 0.2, 0.1, SM.fenceCap, 0, 1.88, -0.14, false); bx(g, 18, 0.2, 0.1, SM.fenceCap, 0, 0.68, -0.14, false);
  house(g, -9, -18, 5.4, 4.4, 4.0, 0.22); house(g, 8.5, -19, 5.8, 4.6, 4.2, -0.18);
  tree(g, -4.5, -9, 5.2, SM.leafD); tree(g, 5.2, -10, 5.6, SM.leaf);
  const rc = document.createElement('canvas'); rc.width = 256; rc.height = 384; const rg = rc.getContext('2d');
  rg.lineJoin = 'round'; rg.lineCap = 'round';
  rg.fillStyle = '#e0e3ea'; rg.strokeStyle = '#232026'; rg.lineWidth = 9;
  rg.beginPath(); rg.moveTo(128, 26); rg.quadraticCurveTo(182, 110, 174, 252); rg.lineTo(82, 252); rg.quadraticCurveTo(74, 110, 128, 26); rg.closePath(); rg.fill(); rg.stroke();
  rg.fillStyle = '#cf5c6a'; rg.beginPath(); rg.moveTo(128, 26); rg.quadraticCurveTo(158, 78, 168, 128); rg.lineTo(88, 128); rg.quadraticCurveTo(98, 78, 128, 26); rg.fill(); rg.stroke();
  for (const sd of [-1, 1]) { rg.beginPath(); rg.moveTo(128 + sd * 44, 196); rg.lineTo(128 + sd * 84, 296); rg.lineTo(128 + sd * 42, 288); rg.closePath(); rg.fill(); rg.stroke(); }
  rg.fillStyle = '#6fa8dc'; rg.beginPath(); rg.arc(128, 176, 28, 0, 7); rg.fill(); rg.stroke();
  rg.fillStyle = '#f2a65a'; rg.beginPath(); rg.moveTo(104, 262); rg.lineTo(152, 262); rg.lineTo(128, 336); rg.closePath(); rg.fill(); rg.stroke();
  const rocket = add(new THREE.PlaneGeometry(0.35, 0.52), new THREE.MeshBasicMaterial({ map: P.tex(rc), transparent: true }), 0.92, 1.20, 0.1, g, { cast: false });
  rocket.userData.ndSkip = true;
  add(new THREE.CylinderGeometry(0.135, 0.11, 0.25, 14), C('#1a44c8'), 0.68, 0.125, 0.58, g);
  add(new THREE.CylinderGeometry(0.145, 0.145, 0.035, 14), C('#133399'), 0.68, 0.26, 0.58, g);
  const brush = add(new THREE.CylinderGeometry(0.022, 0.022, 0.32, 8), C('#c8a06a'), 0.75, 0.37, 0.58, g); brush.rotation.z = -0.48;
  bx(g, 0.07, 0.10, 0.045, C('#d6d9e0'), 0.81, 0.24, 0.58, false);
}

// SET 5: empty house interior (x=180) — full broadsheet newspaper filling frame (0% top wood, ~12.5% bottom wood)
{
  const g = grp(180);
  plane(g, 18, 16, SM.woodF, 0, 0, 0);
  plane(g, 4.4, 2.2, SM.carpetD, 0, 0.02, -0.65);
  bx(g, 18, 7.5, 0.4, SM.wallWarm, 0, 3.75, -6, false);
  bx(g, 0.4, 7.5, 16, SM.wallWarm, -7.5, 3.75, 0, false); bx(g, 0.4, 7.5, 16, SM.wallWarm, 7.5, 3.75, 0, false);
  bx(g, 18, 0.4, 16, SM.ceil, 0, 7.5, 0, false);
  bx(g, 15, 0.26, 0.12, SM.beamW, 0, 0.13, -5.76, false);
  bx(g, 3.2, 4.0, 0.14, SM.beamW, -4.2, 4.0, -5.78, false);
  bx(g, 2.9, 3.7, 0.16, SM.windowLit, -4.2, 4.0, -5.74, false);
  bx(g, 0.14, 3.7, 0.18, SM.beamW, -4.2, 4.0, -5.72, false); bx(g, 2.9, 0.14, 0.18, SM.beamW, -4.2, 4.0, -5.72, false);
  for (let i = 0; i < 2; i++) {
    bx(g, 0.3, 4.2, 0.2, SM.curtain, -5.9 + i * 0.28, 4.0, -5.65, false);
    bx(g, 0.3, 4.2, 0.2, SM.curtain, -2.5 - i * 0.28, 4.0, -5.65, false);
  }
  bx(g, 4.6, 1.1, 1.7, SM.sofa, -1.8, 0.75, -3.4); bx(g, 4.6, 1.5, 0.5, SM.sofa, -1.8, 1.6, -4.15);
  for (const s of [-1, 1]) bx(g, 0.6, 1.5, 1.7, SM.sofa, -1.8 + s * 2.5, 1.0, -3.4);
  bx(g, 3.6, 0.8, 2.0, SM.beamW, 3.6, 0.5, -2.2); bx(g, 3.4, 0.4, 1.85, SM.bed, 3.6, 1.05, -2.2);
  bx(g, 1.6, 0.3, 1.85, C('#d9a441'), 4.4, 1.3, -2.2, false);
  bx(g, 2.2, 1.6, 0.14, SM.beamW, 2.6, 4.6, -5.78, false);
  const fpic = add(new THREE.PlaneGeometry(1.92, 1.32), clampTex(P.artPaint('family')), 2.6, 4.6, -5.70, g, { cast: false });
  fpic.userData.ndSkip = true;

  const nc = document.createElement('canvas'); nc.width = 900; nc.height = 1024; const ng = nc.getContext('2d');
  ng.fillStyle = '#f6f1e2'; ng.fillRect(0, 0, 900, 1024); ng.strokeStyle = '#2c2930'; ng.lineWidth = 8; ng.strokeRect(14, 14, 872, 996);
  ng.fillStyle = '#8c2f3e'; ng.fillRect(14, 14, 872, 142);
  ng.fillStyle = '#ffffff'; ng.font = 'bold 88px sans-serif'; ng.textAlign = 'center'; ng.fillText('حادث عائلة', 450, 114);
  ng.fillStyle = '#1e1b22'; ng.font = 'bold 64px sans-serif'; ng.fillText('عائلة من أربعة', 450, 240);
  ng.strokeStyle = '#8c2f3e'; ng.lineWidth = 5; ng.beginPath(); ng.moveTo(70, 272); ng.lineTo(830, 272); ng.stroke();
  ng.font = 'bold 34px sans-serif'; ng.fillStyle = '#3a353e';
  const cols = ['في حادث سيارة', 'على الطريق', 'فقدت العائلة', 'أفرادها الأربعة', 'في يوم واحد', 'وتركت خلفها', 'بيتاً فارغاً', 'وذكريات لا تنسى'];
  cols.forEach((t, i) => { ng.fillText(t, 660 - (i % 2) * 420, 342 + Math.floor(i / 2) * 66); });
  ng.strokeStyle = '#9a948c'; ng.lineWidth = 3; ng.beginPath(); ng.moveTo(450, 296); ng.lineTo(450, 580); ng.stroke();
  ng.fillStyle = '#bcd6ea'; ng.fillRect(90, 610, 720, 300); ng.fillStyle = '#7aa64c'; ng.fillRect(90, 810, 720, 100);
  ng.fillStyle = '#3a6ea8'; ng.fillRect(210, 695, 440, 110); ng.fillRect(300, 620, 260, 85);
  ng.fillStyle = '#232026'; ng.beginPath(); ng.arc(310, 815, 44, 0, 7); ng.arc(550, 815, 44, 0, 7); ng.fill();
  ng.fillStyle = '#4a454e'; ng.font = 'bold 34px sans-serif'; ng.fillText('صورة الحادث المأساوي', 450, 968);
  const newsTex = P.tex(nc); newsTex.wrapS = newsTex.wrapT = THREE.ClampToEdgeWrapping;
  const newsGrp = new THREE.Group(); g.add(newsGrp); window.__newsGrp = newsGrp;

  bx(newsGrp, 2.50, 0.14, 2.20, SM.beamW, 0.0, 0.07, 0.60, false);
  const news = add(new THREE.PlaneGeometry(0.60, 1.34), new THREE.MeshBasicMaterial({ map: newsTex, depthWrite: false }), 0.01, 0.19, 0.32, newsGrp, { cast: false });
  news.rotation.x = -Math.PI / 2 + 0.08; news.rotation.z = -0.03; news.userData.ndSkip = true;

  const pc = document.createElement('canvas'); pc.width = 512; pc.height = 384; const pg2 = pc.getContext('2d');
  pg2.fillStyle = '#ffffff'; pg2.fillRect(0, 0, 512, 384); pg2.strokeStyle = '#cfc8be'; pg2.lineWidth = 8; pg2.strokeRect(4, 4, 504, 376);
  pg2.fillStyle = '#f6d4a8'; pg2.fillRect(26, 26, 460, 300);
  pg2.fillStyle = '#e99b8b'; pg2.fillRect(26, 26, 460, 150);
  pg2.fillStyle = '#87af5e'; pg2.fillRect(26, 266, 460, 60);
  const fig = (x, col, h) => {
    pg2.fillStyle = col; pg2.beginPath(); pg2.roundRect(x - 32, 290 - h, 64, h, 14); pg2.fill();
    pg2.fillStyle = '#f2be9b'; pg2.beginPath(); pg2.arc(x, 266 - h, 30, 0, 7); pg2.fill();
  };
  fig(118, '#263b78', 92); fig(224, '#2f7d32', 98); fig(328, '#f2849e', 76); fig(422, '#e6b325', 82);
  const photoTex = P.tex(pc); photoTex.wrapS = photoTex.wrapT = THREE.ClampToEdgeWrapping;
  const photo = add(new THREE.PlaneGeometry(0.28, 0.21), new THREE.MeshBasicMaterial({ map: photoTex, depthWrite: false }), -0.14, 0.22, 0.28, newsGrp, { cast: false });
  photo.rotation.x = -Math.PI / 2 + 0.08; photo.rotation.z = 0.08; photo.userData.ndSkip = true;

  bx(g, 1.6, 4.4, 0.16, SM.doorW, 6.2, 2.2, -5.78, false);
  for (let i = 0; i < 6; i++) bx(g, 0.45, 0.07, 0.1, SM.inkDark, 5.75, 0.9 + i * 0.42, -5.68, false);
}

// SET 6: sunset hill + readable outdoor memory car (x=240)
{
  const g = grp(240);
  plane(g, 90, 70, SM.grassG, 0, -0.02, -10);
  const hillM = add(new THREE.SphereGeometry(16, 24, 12), SM.hill, 0, -13.2, -4, g, { cast: false }); hillM.scale.set(1.5, 1, 1); window.__hillM = hillM;
  for (let i = 0; i < 7; i++) tree(g, -14 + i * 4.6, -9 - (i % 2) * 2.5, 4.6 + (i % 3), i % 2 ? SM.leafD : SM.leaf);
  house(g, -11, -18, 6, 5, 4.5, 0.3); house(g, 12, -19, 6.5, 5.5, 5, -0.25);
  const dh1 = add(new THREE.SphereGeometry(28, 20, 12), C('#a4ae88'), -18, -22, -46, g, { cast: false }); dh1.scale.set(1.8, 0.7, 0.6);
  const dh2 = add(new THREE.SphereGeometry(30, 20, 12), C('#98a282'), 18, -23, -52, g, { cast: false }); dh2.scale.set(1.8, 0.7, 0.6);
  const memGrp = new THREE.Group(); g.add(memGrp); window.__memGrp = memGrp;
  plane(memGrp, 16, 8, C('#7e7a9a'), 0, 0.01, 1.5);
  const car = new THREE.Group(); car.position.set(0.20, 0, -0.35); car.rotation.y = -0.18; memGrp.add(car);
  bx(car, 4.2, 0.80, 1.55, C('#2258b8'), 0, 0.66, 0);
  bx(car, 2.3, 0.78, 1.38, C('#2b68d4'), -0.1, 1.44, 0);
  bx(car, 1.95, 0.56, 1.42, C('#b6dbf5'), -0.1, 1.44, 0, false);
  bx(car, 0.16, 0.58, 1.44, C('#2258b8'), -0.1, 1.44, 0, false);
  add(new THREE.SphereGeometry(0.14, 10, 8), SM.windowLit, 2.1, 0.72, 0.52, car, { cast: false });
  add(new THREE.SphereGeometry(0.14, 10, 8), SM.windowLit, 2.1, 0.72, -0.52, car, { cast: false });
  for (const wx of [-1.25, 1.30]) {
    const wh = add(new THREE.CylinderGeometry(0.38, 0.38, 1.66, 14), C('#2a282e'), wx, 0.38, 0, car); wh.rotation.x = Math.PI / 2;
    const hb = add(new THREE.CylinderGeometry(0.20, 0.20, 1.70, 12), C('#d8dce4'), wx, 0.38, 0, car, { cast: false }); hb.rotation.x = Math.PI / 2;
  }
}

// clouds: painted billboards far away (no fog, no ink)
const clouds = [];
{ const r = P.rng(90);
  for (let i = 0; i < 14; i++) {
    const c = document.createElement('canvas'); c.width = 600; c.height = 400; const pen = new T.Pen(c.getContext('2d')); pen.ol = 0;
    pen.g.translate(300, 200); pen.g.scale(1.4, 1.2); pen.g.translate(-300, -200); T.fxCloud(pen, i + 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.667), new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true, fog: false, depthWrite: false }));
    const a = r() * Math.PI * 2, d = 650 + r() * 250; m.position.set(90 + Math.cos(a) * d, 120 + r() * 160, Math.sin(a) * d); m.scale.setScalar(160 + r() * 140);
    m.userData.ndSkip = true; m.renderOrder = -1; scene.add(m); clouds.push(m);
  } }

// ---------- cards ----------
const CW = W>=1080?1200:600, CH = W>=1080?2000:1000, CM = 2.25;
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('29,21,32', 0.38));
class Card {
  constructor(scale = 1) {
    [this.c, this.g] = (() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return [c, c.getContext('2d')]; })();
    this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    this.mat = new THREE.MeshBasicMaterial({ map: this.t, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = cardNd(this.t); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.t, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); this.key = ''; this.mesh.visible = this.blob.visible = false;
  }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH); g.setTransform(CW / 600, 0, 0, CH / 1000, 0, 0);
    const p = new T.Pen(g); fn(p); this.t.needsUpdate = true;
  }
}
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());

// ---------- render targets & post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: W>=1080?4:0, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 1.6 }, fogCol: { value: new THREE.Color() },
  sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.22 }, flash: { value: 0 } };
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D col, nd; uniform vec2 res; uniform float px, sat, vig, flash; uniform vec3 fogCol, lift, gain; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;
      if (card) ds = 1e4;
      vec3 ns = s.rgb*2.-1.;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9);
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    float e = edgeAt(vUv, px);
    c = mix(c, vec3(.055,.045,.06), e);
    if (flash < -0.5) c = vec3(e);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain + lift;
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), flash);
    gl_FragColor = vec4(c,1.); }` }));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 } };
const dofScene = fs(new THREE.ShaderMaterial({ uniforms: dofU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src, nd; uniform vec2 res; uniform float focus, cinf, near; varying vec2 vUv;
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 2000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { gl_FragColor = linearToOutputTexel(vec4(texture2D(src, vUv).rgb, 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    gl_FragColor = linearToOutputTexel(vec4(acc/max(wsum,1e-3), 1.)); }` }));
dofScene.children[0].material.toneMapped = false;

// ---------- per-frame state ----------
const tmpV = new THREE.Vector3();
function applyLight(L, f) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor); skyU.sunCol.value.set(L.sunDisc || '#000'); skyU.sunSize.value = L.sunSize || 0;
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000');
}
function placeSun(L, focus) {
  const az = rx(L.az), el = rx(L.el); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  skyU.sunDir.value.copy(tmpV);
  sun.position.copy(focus).addScaledVector(tmpV, 80); sun.target.position.copy(focus);
  const ext = L.shadowExt || 30, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
}

function worldState(S, f) {
  const id = shotAt(f).id;
  for (const d of doorGlow) d.material.opacity = 0.4 + 0.25 * Math.sin(f * 0.15);
  if (window.__newsGrp) window.__newsGrp.visible = ['news', 'houseBirds'].includes(id);
  if (window.__memGrp) window.__memGrp.visible = (id === 'memory');
  if (window.__hillM) window.__hillM.visible = (id !== 'memory');
}

function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i);
    c.draw(a.key, a.draw);
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s * (a.flip ? -1 : 1), s, s);
    c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0);
    c.mat.color.set(a.tint || '#ffffff'); c.mat.opacity = a.alpha ?? 1;
    c.mesh.castShadow = a.shadow !== false;
    c.mesh.renderOrder = a.order || 2;
    if (a.blob !== false) { c.blob.visible = true; c.blob.position.set(a.x, (a.ground ?? a.y) + 0.02, a.z); c.blob.scale.set(1.08 * s, 0.62 * s, 1); }
  });
}

const helmetState = (h) => {};

const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip) { o.userData.vis0 = o.visible; o.visible = false; return; }
      if (o === sky || o.userData.sky) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};

window.renderFrame = (f) => {
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f);
  applyLight(L, f);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const W_ = worldAt(f); worldState(W_, f);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  drawActors([...actorsAt(f, T), ...fxAt(f, T)].filter((a) => !((NOHUM && /^(layan|mother|father|sister)/.test(a.key)) || (NOBIRD && /^(bird|gflock)/.test(a.key)))), camera);   // QA only: ?nohum=1 / ?nobird=1 hide humans / birds so the diff gives their rendered bbox
  helmetState(W_.helmet);
  sky.position.copy(camera.position);
  for (const c of clouds) { c.visible = (S.id !== 'winter'); c.quaternion.copy(camera.quaternion); }
  // pass A: colour
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  if (new URLSearchParams(location.search).get('fast')==='2') { renderer.setRenderTarget(null); renderer.render(scene,camera); return true; }
  // pass B: normal + depth
  const fog = scene.fog; scene.fog = null; const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  if (window.DEBUG_ND) { const dm = new THREE.MeshBasicMaterial({ map: rtNd.texture }); const ds = fs(dm); renderer.setRenderTarget(null); renderer.render(ds, fsCam); return true; }
  // ink + grade
  const D = dofAt(f);
  inkU.px.value = 1.9; inkU.flash.value = window.DEBUG_E ? -1 : (C.flash || 0); inkU.vig.value = L.vig ?? 0.22;
  renderer.setRenderTarget(rtInk); renderer.render(inkScene, fsCam);
  // lens
  dofU.focus.value = D.focus; dofU.cinf.value = new URLSearchParams(location.search).get('fast')?0:D.cinf; dofU.near.value = D.near ?? 1;
  renderer.setRenderTarget(null); renderer.render(dofScene, fsCam);
  return true;
};
window.TOTAL = TOTAL;
window.ready = true;
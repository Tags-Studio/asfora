// Sparrow full film, kit look. Loop1 (Gemini) redraw: soft outlines, detailed cast, hero framing. 30fps, 177s.
export const FPS = 30, TOTAL = 5310, DECK = 0;
const L = [[0,4.5],[4.5,8],[8,11.5],[11.5,16.4],[16.4,19.9],[19.9,23.9],[23.9,27.9],[27.9,30.9],[30.9,33.43],[33.43,37.83],[37.83,42.66],[42.66,46.16],[46.16,50.72],[50.72,54.72],[54.72,59.92],[59.92,62.92],[62.92,66.42],[66.42,70.42],[70.42,72.82],[72.82,76.38],[76.38,79.38],[79.38,83.81],[83.81,88.81],[88.81,93.96],[93.96,98.16],[98.16,102.66],[102.66,106.66],[106.66,111.56],[111.56,116.06],[116.06,120.96],[120.96,124.96],[124.96,127.36],[127.36,131.96],[131.96,135.88],[135.88,138.88],[138.88,141.35],[141.35,146.35],[146.35,151.35],[151.35,155.85],[155.85,159.35],[159.35,163.35],[163.35,168.45],[168.45,173.06],[173.06,176.96]];
export const lineAt = (f) => { const t=f/30; const i=L.findIndex(([a,b])=>t>=a&&t<b); return i<0?44:i+1; };
const SHOTDEF = [
 ['room',1,4,'warm'],['roomCU',5,6,'warm'],['doors',7,10,'corridor'],['search',11,11,'day'],
 ['winter',12,19,'night'],['fly',20,23,'golden'],['fence',24,28,'golden'],['house',29,34,'warm'],
 ['houseBirds',35,39,'warm'],['news',40,42,'warm'],['sunset',43,44,'golden']];
export const SHOTS = SHOTDEF.map(([id,a,b,light])=>({id,light,a:Math.round(L[a-1][0]*30),b:Math.round(L[b-1][1]*30)-1}));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const prog = (f,S)=>clamp((f-S.a)/Math.max(1,S.b-S.a));
// Loop1: background saturation -15..25%, warm whites, sunset sky per spec
export const LIGHTS = {
  day: { az: 140, el: 46, sky: '#d7e2ee', ground: '#9a9278', hemi: 1.12, sun: '#fff1dc', sunI: 2.3, fog: '#dde6ee', fogNear: 70, fogFar: 900,
    skyTop: '#8fb4dc', skyHor: '#e9eff2', sat: 0.82, vig: 0.16, shadowExt: 18 },
  golden: { az: 8, el: 12, sky: '#f0c9a8', ground: '#8a6a58', hemi: 1.22, sun: '#ffb98a', sunI: 2.6, fog: '#f2c9a4', fogNear: 60, fogFar: 760,
    skyTop: '#e99b8b', skyHor: '#f6d4a8', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 0.85, gain: '#fff4e6', vig: 0.2, shadowExt: 18 },
  warm: { az: 200, el: 38, sky: '#f3ead8', ground: '#9a8272', hemi: 1.22, sun: '#ffe6c2', sunI: 1.95, fog: '#eee2cc', fogNear: 40, fogFar: 300,
    skyTop: '#e3d3b4', skyHor: '#f6ecd8', sat: 0.84, vig: 0.22, shadowExt: 14 },
  corridor: { az: 180, el: 50, sky: '#f6f0e2', ground: '#a89a84', hemi: 1.32, sun: '#fff6e0', sunI: 1.85, fog: '#f2ead8', fogNear: 25, fogFar: 160,
    skyTop: '#efe6d2', skyHor: '#faf4e6', sat: 0.83, vig: 0.18, shadowExt: 12 },
  night: { az: 300, el: 42, sky: '#7d8ab4', ground: '#565e78', hemi: 1.18, sun: '#d4defa', sunI: 1.6, fog: '#46507a', fogNear: 45, fogFar: 700,
    skyTop: '#33406e', skyHor: '#7d86a8', sunDisc: '#f4f0dc', sunSize: 0.0028, sat: 0.82, vig: 0.26, shadowExt: 16 },
};
export const lightFor = (S, f) => ({ ...LIGHTS[S.light] });

// Loop1 cameras: vfov 34-38, hero 55-70% of frame height, no edge cropping
const CAMS = {
  room:      { p0:[-60.1,1.8,4.9], p1:[-60.2,1.75,4.3], look:[-60.45,1.32,-0.8], fov:36 },
  roomCU:    { p0:[-60.35,1.8,4.2], p1:[-60.45,1.75,3.5], look:[-60.55,1.45,-0.55], fov:34 },
  doors:     { p0:[1.05,2.05,5.2], p1:[0.85,1.95,4.1], look:[-0.35,1.5,-4], fov:36 },
  search:    { p0:[121.6,3.3,8.6], p1:[120.9,3.15,7.4], look:[120.4,2.9,-2], fov:36 },
  winter:    { p0:[60.15,4.35,7.6], p1:[60.1,4.28,6.6], look:[60.15,3.55,-1.9], fov:36 },
  fly:       { p0:[240.2,4.5,7.2], p1:[239.95,4.35,6.2], look:[240.15,4.05,-2.5], fov:36 },
  fence:     { p0:[120.15,1.72,7.0], p1:[120.55,1.6,6.0], look:[120.75,1.42,0], fov:34 },
  house:     { p0:[180.5,1.9,5.6], p1:[180.42,1.84,4.9], look:[180.2,1.32,-1.3], fov:36 },
  houseBirds:{ p0:[180.5,1.95,5.8], p1:[180.42,1.88,5.0], look:[180.2,1.45,-1.2], fov:36 },
  news:      { p0:[180.55,2.7,5.2], p1:[180.6,2.5,4.5], look:[180.55,0.95,0.9], fov:36 },
  sunset:    { p0:[240.3,3.7,6.4], p1:[240.5,3.62,5.2], look:[240.4,3.3,-2.3], fov:36 },
};
export const camAt = (f) => { const S=shotAt(f), K=CAMS[S.id], t=smooth(prog(f,S));
  const c={pos:lerp3(K.p0,K.p1,t), look:K.look, fov:K.fov, roll:0};
  // micro-motion: never frozen >3 frames
  c.pos[1]+=Math.sin(f*0.11)*0.012; c.pos[0]+=Math.sin(f*0.073+1)*0.01;
  c.flash = (S.id==='roomCU' && f>S.b-14) ? clamp((f-(S.b-14))/14) : 0; return c; };
export const dofAt = (f) => { const S=shotAt(f), C=camAt(f);
  const eye={room:[-60.5,1.6,-0.7],roomCU:[-60.55,1.6,-0.55],doors:[-0.35,1.7,-0.9],search:[120.4,3.3,-1],winter:[60.3,4.1,-1.8],fly:[240.2,4.2,-2.4],fence:[120.6,1.75,0.4],house:[180.2,1.55,-1.2],houseBirds:[180.3,1.7,-0.8],news:[180.4,1.25,1.0],sunset:[240.5,3.45,-2.3]}[S.id];
  const d=Math.hypot(C.pos[0]-eye[0],C.pos[1]-eye[1],C.pos[2]-eye[2]); return {focus:d, cinf:S.id==='doors'?5:6.5}; };
export const worldAt = (f) => ({});
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };

// ================= Loop1 character drawing (600x1000 design space) =================
// outline 4.5-6px plum, round caps/joins; flat soft shading 10-16% darker right side,
// highlight upper-left; cheeks no outline.
const PLUM = '#2e182d';
const shade = (p, pts, col, a=0.14) => { const g=p.g; g.save(); g.globalAlpha=a; p.poly(pts, col, 0); g.restore(); };
const limb = (p, pts, w, col) => { p.stroke(pts, w+11, PLUM); p.stroke(pts, w, col); };
const hand = (p, x, y, r, skin) => p.ell(x, y, r, r*0.94, skin, 5);
function eyes(p, cx, cy, dx, expr, blink, look=0) {
  for (const s of [-1,1]) {
    const x = cx + s*dx;
    if (expr==='happy' || blink>=1) { p.arc(x, cy+6, 21, 17, 195, 345, 6, '#1b171a'); // happy_closed inverted arc
      p.stroke([[x+s*20,cy-2],[x+s*30,cy-9]], 5, '#1b171a'); p.stroke([[x+s*18,cy+6],[x+s*29,cy+3]], 5, '#1b171a'); } // 2 outer lashes
    else if (expr==='sad') { p.ell(x, cy, 17, 20, '#ffffff', 4.5); p.dot(x+look*6, cy+6, 8.5, '#1b171a'); p.dot(x-4+look*6, cy, 3.2, '#ffffff'); }
    else if (expr==='shock') { p.ell(x, cy, 19, 23, '#ffffff', 4.5); p.dot(x+look*5, cy+2, 7.5, '#1b171a'); p.dot(x-4, cy-5, 3, '#ffffff'); }
    else { p.ell(x, cy, 18, 21, '#ffffff', 4.5); p.dot(x+look*7, cy+1, 9, '#1b171a'); p.dot(x-4+look*7, cy-6, 3.4, '#ffffff'); }
  }
}
function brows(p, cx, cy, dx, expr, col='#2e1b15') {
  for (const s of [-1,1]) {
    if (expr==='sad' || expr==='serious') p.stroke([[cx+s*(dx-20),cy+8],[cx+s*dx,cy-4],[cx+s*(dx+20),cy+4]], 6, col);
    else if (expr==='shock') p.arc(cx+s*dx, cy+4, 22, 13, 200, 340, 5.5, col);
    else p.arc(cx+s*dx, cy+6, 23, 14, 205, 335, 5.5, col); // thin arched
  }
}
function mouth(p, cx, cy, expr) {
  if (expr==='happy') { p.ell(cx, cy, 24, 17, '#5c2624', 5); p.ell(cx, cy+8, 15, 9, '#e06d75', 0); p.ell(cx, cy-11, 17, 6, '#ffffff', 0); }
  else if (expr==='smile') { p.arc(cx, cy-8, 26, 19, 25, 155, 6, '#5c2624'); }
  else if (expr==='shock') { p.ell(cx, cy+4, 15, 19, '#5c2624', 5); p.ell(cx, cy+13, 9, 7, '#e06d75', 0); }
  else if (expr==='sad') { p.arc(cx, cy+22, 22, 15, 205, 335, 6, '#5c2624'); }
  else if (expr==='serious') { p.stroke([[cx-16,cy+4],[cx+16,cy+2]], 6, '#5c2624'); }
  else p.arc(cx, cy-6, 20, 14, 30, 150, 5.5, '#5c2624');
}
const cheeks = (p, cx, cy, dx, a=0.55) => { const g=p.g; g.save(); g.globalAlpha=a;
  p.ell(cx-dx, cy, 24, 15, '#f29b88', 0); p.ell(cx+dx, cy, 24, 15, '#f29b88', 0); g.restore(); };
function armPose(p, side, pose, sh, skin, sleeve, wv=0) {
  const [sx, sy] = sh; let el, hd;
  switch (pose) {
    case 'wave': case 'raised': el=[sx+side*62, sy-72]; hd=[sx+side*(96+Math.sin(wv)*14), sy-168]; break; // raised ~135deg
    case 'point': el=[sx+side*70, sy+6]; hd=[sx+side*150, sy-16]; break;
    case 'cheek': el=[sx+side*66, sy+58]; hd=[300+side*102, 330]; break;
    case 'belly': el=[sx+side*58, sy+96]; hd=[300+side*38, sy+178]; break;
    case 'cross': el=[sx+side*52, sy+88]; hd=[300-side*52, sy+118]; break;
    case 'up': el=[sx+side*58, sy-60]; hd=[sx+side*78, sy-158]; break;
    default: el=[sx+side*30, sy+118]; hd=[sx+side*36, sy+228];
  }
  limb(p, [[sx,sy], el], 30, sleeve);       // sleeve upper arm
  limb(p, [el, hd], 20, skin);              // forearm 18-22px skin, jointed
  hand(p, hd[0], hd[1], 17, skin);
}
function legs(p, cx, hipY, sole, pant, skin, shoe='#f5f3ef', step=0) {
  for (const s of [-1,1]) {
    const lift = step ? Math.max(0, Math.sin(step*Math.PI*2 + (s>0?Math.PI:0)))*26 : 0;
    const fx = cx + s*46, fy = sole - lift;
    limb(p, [[cx+s*38, hipY],[cx+s*44,(hipY+fy)/2],[fx, fy-16]], 23, pant);
    p.ell(fx+s*8, fy-8, 34, 15, shoe, 5);
    shade(p, [[fx-24,fy-14],[fx+42,fy-14],[fx+42,fy+4],[fx-24,fy+4]], '#8a7f74', 0.18);
  }
}
export function drawHuman(who, o={}) {
  return (p) => {
    p.ol = 5.5;
    const expr = o.expr==='smile' ? (o.happy?'happy':'smile') : (o.expr||'neutral');
    const bob = (o.bob||0)*260, cx = 300, sole = 968;
    const g = p.g; g.save(); g.translate(0, bob);
    if (o.headTilt) { /* slight whole-card tilt handled by caller roll */ }
    if (who==='layan' || who==='sister') {
      const sis = who==='sister';
      const hair = sis ? '#36221a' : '#3a231b', skin = '#f2be9b';
      // back hair mass (tight curls)
      for (let i=0;i<15;i++){ const a=Math.PI*(0.02+0.96*i/14); p.ell(cx+Math.cos(a)*104, 268-Math.sin(a)*104, 40, 38, hair, 5); }
      for (const s of [-1,1]) for (let i=0;i<3;i++) p.ell(cx+s*112, 300+i*52, 36, 36, hair, 5);
      // legs + body
      legs(p, cx, 700, sole, sis?'#7a5a8c':'#e6b325', skin, '#f5f3ef', o.step||0);
      if (sis) { // striped blouse coral/cream + skirt
        p.poly([[212,392],[388,392],[404,660],[196,660]], '#fff3c4', 5.5);
        for (let i=0;i<6;i++) p.poly([[208-i*2,428+i*42],[392+i*2,428+i*42],[394+i*2,450+i*42],[206-i*2,450+i*42]], '#f2849e', 0);
        shade(p, [[340,392],[388,392],[404,660],[346,660]], '#7a4a5a', 0.14);
        p.poly([[196,660],[404,660],[428,780],[172,780]], '#8a6aa8', 5.5);
      } else { // shirt + overalls
        p.poly([[208,388],[392,388],[400,560],[200,560]], '#f3efe6', 5.5);
        shade(p, [[338,388],[392,388],[400,560],[342,560]], '#9a8f7a', 0.13);
        p.poly([[206,520],[394,520],[398,716],[202,716]], '#e6b325', 5.5);
        shade(p, [[332,520],[394,520],[398,716],[336,716]], '#c79212', 0.35);
        p.poly([[238,392],[272,392],[272,540],[238,540]], '#e6b325', 5);   // straps
        p.poly([[328,392],[362,392],[362,540],[328,540]], '#e6b325', 5);
        p.dot(255, 528, 10, '#8a5a1a'); p.dot(345, 528, 10, '#8a5a1a');     // 2 buttons
        p.poly([[258,582],[342,582],[342,668],[258,668]], '#eec23a', 5);   // square pocket
        shade(p, [[258,582],[342,582],[342,600],[258,600]], '#c79212', 0.3);
      }
      armPose(p, -1, o.L||'hang', [214, 420], skin, sis?'#f2849e':'#f3efe6', o.wv);
      armPose(p,  1, o.R||'hang', [386, 420], skin, sis?'#f2849e':'#f3efe6', o.wv);
      // head 220x224
      p.ell(cx, 262, 110, 112, skin, 5.5);
      shade(p, [[352,168],[408,220],[404,330],[348,366],[338,262]], '#c98a62', 0.16);
      const hl=g; hl.save(); hl.globalAlpha=0.28; p.ell(cx-52, 206, 34, 24, '#fff6e0', 0); hl.restore();
      // wavy fringe 6-7 waves
      for (let i=0;i<7;i++) p.ell(cx-84+i*28, 178+((i%2)*10), 27, 25, hair, 4.5);
      if (!sis) { p.arc(cx, 196, 104, 78, 198, 342, 17, '#f7f5f2'); p.arc(cx, 196, 104, 78, 198, 342, 3, '#cfc8be'); } // white headband
      else p.arc(cx, 200, 100, 74, 205, 335, 10, '#f2849e');
      brows(p, cx, 238, 44, expr);
      eyes(p, cx, 272, 44, expr, o.blink||0, o.look||0);
      cheeks(p, cx, 316, 68, sis?0.45:0.55);
      mouth(p, cx, 330, expr);
    }
    else if (who==='mother') {
      const skin='#f0c4a2';
      // wide polka dress
      p.poly([[218,400],[382,400],[438,900],[162,900]], '#263b78', 5.5);
      shade(p, [[348,400],[382,400],[438,900],[356,900]], '#141f42', 0.4);
      for (let r=0;r<8;r++) for (let c=0;c<5;c++) p.dot(205+c*48+(r%2)*22, 470+r*56, 8, '#f5f2eb');
      p.poly([[210,560],[390,560],[396,596],[204,596]], '#e5be56', 5); // belt
      legs(p, cx, 880, sole, '#263b78', skin, '#3a3230');
      armPose(p, -1, o.L||'belly', [226, 436], skin, '#263b78', o.wv);
      armPose(p,  1, o.R||'belly', [374, 436], skin, '#263b78', o.wv);
      // scarf + round head
      p.ell(cx, 272, 122, 128, '#2c3e75', 5.5);
      p.poly([[196,330],[404,330],[420,520],[180,520]], '#5d4b8c', 5.5);
      shade(p, [[356,330],[404,330],[420,520],[360,520]], '#33284f', 0.35);
      p.ell(cx, 268, 102, 106, skin, 5.5);
      p.arc(cx, 252, 108, 96, 185, 355, 15, '#f4f1ea'); // cream scarf edge
      brows(p, cx, 244, 42, expr==='smile'?'neutral':'serious');
      eyes(p, cx, 278, 42, expr, o.blink||0, o.look||0);
      cheeks(p, cx, 320, 64, 0.45);
      mouth(p, cx, 334, expr==='smile'?'smile':'serious');
    }
    else if (who==='father') {
      const skin='#e8b896', elderly = !!o.elderly;
      legs(p, cx, 700, sole, elderly?'#d8cfc2':'#f4f2ec', skin, '#f5f3ef');
      if (elderly) { // green sweater + white collar
        p.poly([[206,392],[394,392],[402,712],[198,712]], '#2f7d32', 5.5);
        shade(p, [[336,392],[394,392],[402,712],[340,712]], '#225e24', 0.4);
        p.poly([[262,386],[338,386],[300,452]], '#f7f5f2', 5);
      } else { // thobe + buttons
        p.poly([[206,392],[394,392],[406,820],[194,820]], '#f4f2ec', 5.5);
        shade(p, [[340,392],[394,392],[406,820],[346,820]], '#b8b0a0', 0.3);
        p.stroke([[300,410],[300,700]], 5, '#cfc8be');
        for (let i=0;i<5;i++) p.dot(300, 460+i*58, 6.5, '#a89a80');
      }
      armPose(p, -1, o.L||'hang', [214, 424], skin, elderly?'#2f7d32':'#f4f2ec', o.wv);
      armPose(p,  1, o.R||'hang', [386, 424], skin, elderly?'#2f7d32':'#f4f2ec', o.wv);
      // head ~210x200
      p.ell(cx, 264, 105, 100, skin, 5.5);
      shade(p, [[348,180],[404,232],[400,332],[344,358],[336,264]], '#bd8660', 0.16);
      if (elderly) { // silver hair + mustache
        p.arc(cx, 238, 102, 84, 190, 350, 30, '#b8bcc2');
        p.arc(cx, 238, 102, 84, 190, 350, 8, '#969ba3');
        for (const s of [-1,1]) p.ell(cx+s*100, 268, 20, 34, '#b8bcc2', 4.5);
        p.ell(cx, 330, 44, 15, '#8f949c', 4.5);
      } else { // dark hair + beard
        p.arc(cx, 240, 104, 86, 192, 348, 34, '#2b1e19');
        p.ell(cx, 348, 66, 46, '#2b1e19', 5);
        p.ell(cx, 330, 34, 20, skin, 0);
      }
      brows(p, cx, 242, 43, expr, elderly?'#8f949c':'#2b1e19');
      eyes(p, cx, 276, 43, expr, o.blink||0, o.look||0);
      cheeks(p, cx, 318, 66, 0.35);
      mouth(p, cx, elderly?352:336, expr);
    }
    g.restore();
  };
}
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify({...o, bob: Math.round((o.bob||0)/0.006), wv: Math.round((o.wv||0)*2)/2}),
  draw: drawHuman(who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });

// ================= Loop1 birds: plump, soft, big round eyes, thin legs 3 toes =================
export const birdCard = (col, belly, wing, o = {}) => (p) => {
  p.ol = 5.5;
  const { pose = 'stand', expr = 'neutral', flip = 1, view = 'side', phase = 0 } = o;
  const cx = 300, cy = 618;
  const g = p.g; g.save(); g.translate(cx, cy); g.scale(flip, 1); g.translate(-cx, -cy);
  const flap = pose==='fly' ? Math.sin(phase*2.4)*36 : 0;
  // tail
  p.poly([[cx-96,cy+52],[cx-208,cy+118],[cx-192,cy+162],[cx-78,cy+104]], wing, 5.5);
  // thin orange legs, 3 toes (no dangling inflated legs)
  if (pose !== 'fly') for (const dx of [-40, 40]) {
    p.stroke([[cx+dx, cy+128],[cx+dx, cy+212]], 8, '#e0893d');
    for (const a of [-26, 0, 26]) p.stroke([[cx+dx, cy+212],[cx+dx+a, cy+228]], 7, '#e0893d');
  }
  // plump body 240x260
  p.ell(cx, cy, 120, 130, col, 5.5);
  shade(p, [[cx+52,cy-118],[cx+118,cy-30],[cx+112,cy+92],[cx+44,cy+126],[cx+34,cy]], '#173a5c', 0.16);
  g.save(); g.globalAlpha=0.3; p.ell(cx-52, cy-74, 40, 30, '#ffffff', 0); g.restore();
  p.ell(cx+(view==='front'?0:34), cy+58, 74, 78, belly, 0); // chest
  // wings
  if (pose === 'spread') { p.poly([[cx-36,cy-26],[cx-222,cy-176],[cx-238,cy-48],[cx-84,cy+58]], wing, 5.5);
    p.poly([[cx+52,cy-32],[cx+232,cy-186],[cx+242,cy-58],[cx+100,cy+52]], wing, 5.5); }
  else if (pose === 'fly') { p.poly([[cx-28,cy-52],[cx-196,cy-248-flap],[cx-54,cy-268-flap],[cx+52,cy-84]], wing, 5.5); }
  else p.ell(cx-56, cy+26, 62, 88, wing, 5, 0, 360, 16);
  // crest tuft
  p.stroke([[cx+16,cy-124],[cx+34,cy-176]], 10, wing); p.stroke([[cx+48,cy-116],[cx+82,cy-156]], 10, wing);
  const beak = '#e89448';
  if (view === 'front') {
    // frontal questioning: two big round eyes, small conical beak center
    for (const s of [-1,1]) {
      if (expr==='happy') p.arc(cx+s*46, cy-34, 24, 19, 195, 345, 6, '#141518');
      else { p.ell(cx+s*46, cy-42, 25, 29, '#ffffff', 5); p.dot(cx+s*46, cy-40, 12.5, '#141518'); p.dot(cx+s*46-6, cy-52, 4.5, '#ffffff'); }
    }
    p.poly([[cx-24,cy-6],[cx+24,cy-6],[cx,cy+34]], beak, 5);
    shade(p, [[cx,cy-6],[cx+24,cy-6],[cx,cy+34]], '#c9762e', 0.45);
  } else {
    p.poly([[cx+104,cy-44],[cx+188,cy-16],[cx+102,cy+14]], beak, 5.5); // conical beak
    shade(p, [[cx+104,cy-14],[cx+188,cy-16],[cx+102,cy+14]], '#c9762e', 0.45);
    if (expr === 'happy') p.arc(cx+52, cy-48, 26, 21, 195, 345, 6, '#141518');
    else if (expr === 'sad') { p.ell(cx+52, cy-40, 23, 27, '#ffffff', 5); p.dot(cx+56, cy-30, 11, '#141518'); p.dot(cx+48, cy-44, 4, '#ffffff'); }
    else { p.ell(cx+52, cy-50, 25, 29, '#ffffff', 5); p.dot(cx+58, cy-50, 12.5, '#141518'); p.dot(cx+50, cy-62, 4.5, '#ffffff'); }
    // NO angry brows
  }
  g.save(); g.globalAlpha=0.5; p.ell(cx+(view==='front'?-78:6), cy+2, 24, 15, '#f29b88', 0); g.restore();
  g.restore();
};
const BIRD = {
  blue: ['#3a8fd6', '#c4e4fa', '#2b78bd'], grey: ['#a8b0ba', '#e8ecf0', '#7d8794'],
  brown: ['#bd8a5c', '#f2ddc4', '#96683e'], yellow: ['#f2c94a', '#fdf3cf', '#d9a41f'],
};
const bird = (kind, o, pos, s = 0.62, extra = {}) => ({
  key: 'bird' + kind + JSON.stringify({...o, phase: Math.round((o.phase||0)*2)/2}), draw: birdCard(...BIRD[kind], o),
  x: pos[0], y: pos[1], z: pos[2], s, ground: pos[1], ...extra,
});

export const actorsAt = (f, T) => {
  const S = shotAt(f), ln = lineAt(f), out = [], pr = prog(f,S);
  const tint = S.light === 'golden' ? '#ffe9d2' : S.light === 'night' ? '#d8e2fa' : '#ffffff';
  const idle = (seed) => Math.sin(f * 0.14 + seed) * 0.008;
  const hop = (ph, amp=0.05) => Math.abs(Math.sin(f*0.22+ph))*amp;
  switch (S.id) {
    case 'room': {
      const ex = ln<=1?'sad':ln===2?'shock':'sad';
      out.push(R(T,'mother',{seed:5,expr:'sad',L:'belly',R:'belly',blink:blinkAt(f,5),bob:idle(5)},[-61.25,0,-1.15],{tint,s:1.02}));
      out.push(R(T,'layan',{seed:7,expr:ex,L:'cheek',R:'hang',blink:blinkAt(f,7),bob:idle(7)},[-60.45,0,-0.7],{tint,s:0.98}));
      out.push(R(T,'father',{seed:9,expr:'sad',L:'hang',R:'belly',blink:blinkAt(f,9),bob:idle(9)},[-59.7,0,-1.2],{tint,s:1.04}));
      if (ln>=2) out.push(bird(ln===2?'grey':'brown',{pose:'fly',expr:'neutral',flip:ln===2?1:-1,phase:f*0.3},[-58.7+Math.sin(f*0.05)*0.4,3.4+Math.sin(f*0.18)*0.1,-3.4],0.7,{tint,blob:false}));
      break; }
    case 'roomCU':
      out.push(R(T,'layan',{seed:7,expr:ln===5?'sad':'shock',L:'cheek',R:'cheek',blink:ln===6?0:blinkAt(f,7),bob:idle(7)},[-60.55,0,-0.6],{tint,s:1.04}));
      out.push(R(T,'mother',{seed:5,expr:'sad',L:'belly',R:'belly',blink:blinkAt(f,5),bob:idle(5)},[-61.85,0,-2.1],{tint,s:0.98}));
      break;
    case 'doors': {
      // Layan 42-55% frame in hallway, jointed pointing arm, surprised_o
      out.push(R(T,'layan',{seed:7,expr:ln>=9?'smile':'shock',L:'hang',R:'point',look:0.7,blink:blinkAt(f,7),bob:idle(7),step:pr*2},[-0.55+pr*0.45,0,-1.1-pr*1.9],{tint,s:0.96}));
      if (ln>=9) out.push({key:'gsparrow'+Math.round(f/3),draw:(p)=>T.sparrowFront(p,{wingFlap:Math.sin(f*0.3)*0.25,look:0.4}),x:1.15,y:0,z:-3.4-pr*1.2,s:0.78,tint,ground:0});
      break; }
    case 'search':
      out.push(bird('blue',{pose:'fly',expr:'sad',phase:f*0.3},[118.8+pr*3.0,3.3+Math.sin(f*0.2)*0.12,0.6-pr*2.2],0.9,{tint,blob:false}));
      break;
    case 'winter': {
      const tap = ln===15 ? (Math.sin(f*0.55)>0.55?0.09:0) : 0;
      out.push(bird('grey',{pose:ln===13?'spread':'stand',expr:'neutral',phase:f*0.2},[59.15,3.82,-2.0],0.92,{tint}));
      out.push(bird('brown',{pose:'stand',expr:ln===14?'happy':'neutral',flip:1,phase:f*0.2+2},[59.85,3.82+hop(1,0.03),-1.7],0.82,{tint}));
      out.push(bird('blue',{pose:'stand',expr:ln===16?'sad':'neutral',flip:-1,phase:f*0.2+4},[60.6,3.82,-1.9],0.8,{tint}));
      out.push(bird('yellow',{pose:'stand',expr:'happy',flip:-1,phase:f*0.2+6},[61.25,3.82+hop(3,0.04)-tap,-1.6],0.62,{tint}));
      break; }
    case 'fly': {
      const y=4.05+Math.sin(f*0.16)*0.1, drift=Math.sin(f*0.03)*0.45;
      out.push(bird('grey',{pose:'fly',expr:'neutral',phase:f*0.3},[239.15+drift,y+0.25,-2.9],0.88,{tint,blob:false}));
      out.push(bird('brown',{pose:'fly',expr:'neutral',phase:f*0.3+2},[239.8+drift,y,-2.5],0.8,{tint,blob:false}));
      out.push(bird('blue',{pose:'fly',expr:ln>=22?'sad':'neutral',phase:f*0.3+4},[240.6+drift,y+0.12,-2.7],0.76,{tint,blob:false}));
      out.push(bird('yellow',{pose:'fly',expr:'happy',phase:f*0.3+6},[241.2+drift,y-0.05,-2.35],0.58,{tint,blob:false}));
      out.push({key:'gflock'+Math.round(f/3),draw:(p)=>T.flockThreeBirds(p,f/30),x:238.4,y:3.1,z:-7,s:1.5,tint,blob:false});
      break; }
    case 'fence': {
      // 4-phase: entry flight -> perch on fence -> Layan memory happy_closed raised arm -> reaction
      if (ln<=25) out.push(bird('blue',{pose:'fly',expr:ln===25?'shock':'neutral',phase:f*0.3},[118.9+pr*2.6,3.6-Math.sin(pr*Math.PI)*0.35,1.8-pr*1.5],0.88,{tint,blob:false}));
      else out.push(bird('blue',{pose:'stand',expr:ln===28?'happy':'shock',flip:1,phase:f*0.2},[121.3,2.34,0.18],0.62,{tint,ground:2.34}));
      if (ln>=26) { const a = ln===26?0.55:0.97;
        out.push(R(T,'layan',{seed:7,expr:'happy',happy:true,L:'raised',R:'hang',blink:blinkAt(f,7),bob:idle(7)*1.6,wv:f*0.16},[120.35,0,0.62],{tint,s:1.0,alpha:a}));
      }
      break; }
    case 'house': {
      out.push(bird('blue',{pose:ln===29?'fly':'stand',expr:'sad',view:ln>=32?'side':'front',phase:f*0.3},[178.9,ln===29?2.2-pr*0.9:1.0,ln===29?-0.6+pr*1.4:0.8],0.72,{tint,ground:1.05,blob:ln!==29}));
      if (ln>=32) { const a=ln===32?0.6:0.95;
        out.push(R(T,'father',{seed:9,expr:'happy',elderly:true,L:'hang',R:'wave',blink:blinkAt(f,9),bob:idle(9),wv:f*0.2},[179.2,0,-1.25],{tint,s:0.98,alpha:a}));
        out.push(R(T,'mother',{seed:5,expr:'smile',L:'belly',R:'belly',blink:blinkAt(f,5),bob:idle(5)},[179.98,0,-1.4],{tint,s:0.96,alpha:a}));
        out.push(R(T,'sister',{seed:11,expr:'happy',happy:true,L:'hang',R:'hang',blink:blinkAt(f,11),bob:idle(11)*1.8},[180.7,0,-1.3],{tint,s:0.84,alpha:a}));
        out.push(R(T,'layan',{seed:7,expr:'happy',happy:true,L:'hang',R:'wave',blink:blinkAt(f,7),bob:idle(7),wv:f*0.22},[181.36,0,-1.2],{tint,s:0.94,alpha:a}));
      }
      break; }
    case 'houseBirds': {
      const tap = ln===37 ? (Math.sin(f*0.55)>0.55?0.09:0) : 0;
      out.push(bird('blue',{pose:'stand',expr:'shock',view:'front'},[180.65,1.05,0.7],0.88,{tint,ground:1.05}));
      out.push(bird('yellow',{pose:'stand',expr:'happy',flip:-1,phase:f*0.2+3},[179.65,1.05+hop(2,0.04)-tap,-0.2],0.6,{tint,ground:1.05}));
      out.push(bird('brown',{pose:'stand',expr:'happy',flip:1,phase:f*0.2+5},[180.1,1.05,-0.85],0.8,{tint,ground:1.05}));
      out.push(bird('grey',{pose:ln===39?'spread':'stand',expr:'neutral',phase:f*0.2+1},[181.45,1.05,-1.1],0.95,{tint,ground:1.05}));
      break; }
    case 'news':
      // sparrow side/back from right, beak to paper
      out.push(bird('blue',{pose:'stand',expr:ln===42?'sad':'shock',flip:-1,phase:f*0.2},[181.38,0.82,1.2],0.85,{tint,ground:0.92}));
      out.push(bird('yellow',{pose:'stand',expr:'sad',flip:-1,phase:f*0.2+3},[179.45,0.92,-0.5],0.58,{tint,ground:0.92}));
      out.push(bird('brown',{pose:'stand',expr:'sad',phase:f*0.2+5},[181.6,0.92,-0.7],0.78,{tint,ground:0.92}));
      break;
    case 'sunset': {
      const close = ln===44 ? pr : 0;
      out.push(bird('grey',{pose:'stand',expr:'happy',phase:f*0.2},[238.95,2.82,-2.55],0.95,{tint}));
      out.push(bird('brown',{pose:'stand',expr:'happy',phase:f*0.2+2},[239.85,2.88,-2.3],0.85,{tint}));
      out.push(bird('blue',{pose:'stand',expr:'happy',view:'front',phase:f*0.2+4},[240.7+close*0.3,2.9+close*0.12,-2.2+close*0.8],0.82+close*0.45,{tint}));
      out.push(bird('yellow',{pose:'stand',expr:'happy',flip:-1,phase:f*0.2+6},[241.55,2.86,-2.2],0.6,{tint}));
      break; }
  }
  return out;
};
export const fxAt = (f, T) => [];

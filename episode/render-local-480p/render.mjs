// usage: node render.mjs <outdir> <frames: "a-b" or "1,2,3"> [step] [quality]
import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path'; import os from 'os';
const [,, outdir, spec, step = '1', qual = '0.96'] = process.argv;
fs.mkdirSync(outdir, { recursive: true });
let frames = [];
for (const part of spec.split(',')) { if (part.includes('-')) { const [a, b] = part.split('-').map(Number); for (let f = a; f <= b; f += +step) frames.push(f); } else frames.push(+part); }
const root = process.env.WEB || path.resolve('web');
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise(r => srv.on('listening', r));
const ANGLE = process.env.ANGLE || (process.env.GPU ? (process.platform==='win32' ? 'd3d11' : 'vulkan') : 'swiftshader');
const angleArgs = ANGLE==='swiftshader' ? ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
  : ANGLE==='d3d11' ? ['--use-angle=d3d11','--ignore-gpu-blocklist']
  : ['--use-angle=vulkan','--enable-features=Vulkan','--ignore-gpu-blocklist','--enable-unsafe-webgpu'];
console.log('ANGLE', ANGLE);
const b = await chromium.launch({ executablePath: process.env.CHROME || '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell', args: angleArgs });
const Wpx = +(process.env.W||480), Hpx = Math.round(Wpx*16/9/2)*2;
const WORKERS = Math.max(1, Math.min(frames.length, +(process.env.WORKERS||Math.floor(os.cpus().length*0.7)||1)));
console.log(`SIZE ${Wpx}x${Hpx} WORKERS ${WORKERS} (threads ${os.cpus().length})`);
async function makePage(){
  const pg = await b.newPage({ viewport: { width: Wpx, height: Hpx } });
  pg.on('console', m => console.log('PAGE', m.text())); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto(`http://localhost:${srv.address().port}/index.html?w=${Wpx}${process.env.FAST?'&fast='+process.env.FAST:''}${process.env.HASH||""}`);
  await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 180000 });
  if (await pg.evaluate(() => window.err)) { console.log('page error'); process.exit(1); }
  return pg;
}
const t0 = Date.now(); let blackFrames = 0; let doneCount = 0;
const chunks = Array.from({length: WORKERS}, () => []);
frames.forEach((f,i) => chunks[i % WORKERS].push(f));
const pages = await Promise.all(chunks.map(() => makePage()));
await Promise.all(chunks.map(async (chunk, wi) => {
  const pg = pages[wi];
  for (const f of chunk) {
    if (process.env.RESUME && fs.existsSync(path.join(outdir, `f${String(f).padStart(4, '0')}.jpg`))) { doneCount++; continue; }
    const r = await pg.evaluate(([f, q]) => { if (window.location.hash==="#nd") window.DEBUG_ND=1; if (window.location.hash==="#e") window.DEBUG_E=1; window.renderFrame(f);
      const c = document.getElementById('c');
      const s = document.createElement('canvas'); s.width=64; s.height=114;
      const x = s.getContext('2d'); x.drawImage(c,0,0,64,114);
      const px = x.getImageData(0,0,64,114).data; let sum=0; const lum=[];
      for (let i=0;i<px.length;i+=4){ const l=0.2126*px[i]+0.7152*px[i+1]+0.0722*px[i+2]; lum.push(l); sum+=l; }
      const mean=sum/lum.length; let v=0; for (const l of lum) v+=(l-mean)*(l-mean);
      return { d: c.toDataURL('image/jpeg', q), mean, std: Math.sqrt(v/lum.length) }; }, [f, +qual]);
    fs.writeFileSync(path.join(outdir, `f${String(f).padStart(4, '0')}.jpg`), Buffer.from(r.d.split(',')[1], 'base64'));
    doneCount++;
    if (process.env.CHECK) { const black = r.mean<10 && r.std<8; if (black) blackFrames++;
      console.log(`frame ${f} mean=${r.mean.toFixed(1)} std=${r.std.toFixed(1)} ${black?'BLACK':'ok'}`); }
    else if (doneCount % 250 === 0) console.log(`progress ${doneCount}/${frames.length} ${Math.round((Date.now()-t0)/1000)}s`);
  }
}));
console.log(`done ${frames.length} frames, ${((Date.now() - t0) / frames.length / 1000).toFixed(2)} s/frame`);
await b.close(); srv.close();
if (process.env.CHECK && blackFrames>0) { console.log(`SMOKE FAIL: ${blackFrames} black frame(s) with ANGLE=${ANGLE}`); process.exit(3); }
if (process.env.CHECK) console.log(`SMOKE OK: no black frames with ANGLE=${ANGLE}`);

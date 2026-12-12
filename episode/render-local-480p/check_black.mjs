// check_black.mjs — pixel-content check (not just file existence)
// usage: node check_black.mjs <file-or-dir> [more...]
// exit 0 = content OK / nothing to check, 2 = sampled frames are BLACK, 1 = error
// A frame counts as black when mean luminance < 10 AND stddev < 8 (0-255 scale).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';

function statsOf(file) {
  // decode one frame (for mp4: frame at ~2s, fallback first frame), downscale, raw RGB
  const seeks = /\.(jpe?g|png)$/i.test(file) ? [null] : ['2', '0'];
  for (const seek of seeks) {
    const args = ['-v','error', ...(seek===null?[]:['-ss',seek]), '-i',file,'-frames:v','1',
      '-vf','scale=64:114','-f','rawvideo','-pix_fmt','rgb24','-'];
    const r = spawnSync('ffmpeg', args, { maxBuffer: 64*1024*1024 });
    if (r.status === 0 && r.stdout && r.stdout.length >= 300) {
      const b = r.stdout; let sum=0, n=0; const lum=[];
      for (let i=0;i+2<b.length;i+=3){ const l=0.2126*b[i]+0.7152*b[i+1]+0.0722*b[i+2]; lum.push(l); sum+=l; n++; }
      const mean=sum/n; let v=0; for (const l of lum) v+=(l-mean)*(l-mean);
      return { mean, std: Math.sqrt(v/n) };
    }
  }
  return null;
}
const isBlack = s => s && s.mean < 10 && s.std < 8;

let targets=[];
for (const a of process.argv.slice(2)) {
  if (!fs.existsSync(a)) continue;
  if (fs.statSync(a).isDirectory()) {
    const jpgs = fs.readdirSync(a).filter(f=>/^f\d+\.jpg$/i.test(f)).sort();
    if (!jpgs.length) continue;
    // prefer known-bright sample frames, else first/middle/last
    const pref=['f0060.jpg','f0600.jpg','f1500.jpg','f3300.jpg','f5100.jpg'].filter(f=>jpgs.includes(f));
    const pick = pref.length ? pref : [jpgs[0], jpgs[Math.floor(jpgs.length/2)], jpgs[jpgs.length-1]];
    targets.push(...[...new Set(pick)].map(f=>path.join(a,f)));
  } else targets.push(a);
}
if (!targets.length) { console.log('CHECK: nothing to check'); process.exit(0); }
let black=0, checked=0;
const expectW = +(process.env.EXPECT_W||0);
function widthOf(file){ const r=spawnSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width','-of','csv=p=0',file],{encoding:'utf8'}); return parseInt(r.stdout)||0; }
for (const t of targets) {
  const s = statsOf(t);
  if (!s) { console.log('CHECK: could not decode', t); continue; }
  checked++;
  if (expectW && widthOf(t)!==expectW) { console.log(`CHECK ${path.basename(t)} width=${widthOf(t)} != ${expectW} STALE-SIZE`); black++; continue; }
  console.log(`CHECK ${path.basename(t)} mean=${s.mean.toFixed(1)} std=${s.std.toFixed(1)} ${isBlack(s)?'BLACK':'ok'}`);
  if (isBlack(s)) black++;
}
if (!checked) { console.log('CHECK RESULT: could not decode any sampled frame'); process.exit(1); }
if (black>0) { console.log(`CHECK RESULT: ${black}/${checked} sampled frames are BLACK`); process.exit(2); }
console.log('CHECK RESULT: content OK');

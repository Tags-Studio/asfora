import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path';
const root=process.argv[2], out=process.argv[3], page=process.argv[4]||'cards-compare.html';
const srv=http.createServer((q,s)=>{const p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(p)){s.writeHead(404);return s.end();}s.writeHead(200,{'Content-Type':p.endsWith('.js')?'text/javascript':'text/html'});fs.createReadStream(p).pipe(s);}).listen(0);
await new Promise(r=>srv.on('listening',r));
const b=await chromium.launch({executablePath:''+(process.env.CHROME||'/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell')+'',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const pg=await b.newPage({viewport:{width:1800,height:1200}}); pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto(`http://localhost:${srv.address().port}/${page}`); await pg.waitForFunction(()=>window.ready,null,{timeout:60000});
console.log(JSON.stringify(await pg.evaluate(()=>window.bbox)));
await pg.screenshot({path:out,clip:{x:0,y:0,width:1800,height:1200}}); await b.close(); srv.close();

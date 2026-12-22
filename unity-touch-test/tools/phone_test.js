// node tools/phone_test.js <outDir> [url]  - plays the web build with real touches on a phone-sized page.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');
const out = process.argv[2], web = path.join(__dirname, '../web');
const type = f => /\.wasm/.test(f) ? 'application/wasm' : /\.js/.test(f) ? 'text/javascript' : /\.html$/.test(f) ? 'text/html' : 'application/octet-stream';
(async () => {
  let url = process.argv[3], srv;
  if (!url) {
    srv = http.createServer((q, r) => {
      const f = path.join(web, q.url === '/' ? 'index.html' : decodeURIComponent(q.url.split('?')[0]));
      if (!f.startsWith(web) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'Content-Type': type(f), ...(f.endsWith('.br') && { 'Content-Encoding': 'br' }) }); fs.createReadStream(f).pipe(r);
    }).listen(8231); url = 'http://localhost:8231/';
  }
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ ...devices['iPhone 13'], defaultBrowserType: undefined, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = [];
  p.on('console', m => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', e => errs.push(e.stack || String(e)));
  p.on('response', r => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
  const t0 = Date.now(); await p.goto(url); 
  await p.waitForFunction(() => window.game || /Could not/.test(document.getElementById('msg')?.textContent), null, { timeout: 90000 });
  console.log('loaded in', Date.now() - t0, 'ms;', await p.evaluate(() => window.game ? 'running' : document.body.innerText));
  await p.waitForTimeout(3000); await p.screenshot({ path: out + '/1-start.png' });
  const { width: W, height: H } = p.viewportSize(), c = await ctx.newCDPSession(p);
  const touch = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
  const thumb = { x: W * .25, y: H * .75, id: 1 }, held = { x: W * .25 + 60, y: H * .75 - 30, id: 1 };
  await touch('touchStart', [thumb]); await p.waitForTimeout(200); await touch('touchMove', [held]); await p.waitForTimeout(1500);
  await p.screenshot({ path: out + '/2-move.png' });
  const s = Math.max(W / 800, 0), j = { x: W - 140 * s, y: H - 170 * s, id: 2 };
  await touch('touchStart', [held, j]); await p.waitForTimeout(250); await p.screenshot({ path: out + '/3-move-and-jump.png' });
  await touch('touchEnd', []); await p.waitForTimeout(1200); await p.screenshot({ path: out + '/4-released.png' });
  await p.setViewportSize({ width: H, height: W }); await p.waitForTimeout(1500); await p.screenshot({ path: out + '/5-landscape.png' });
  console.log('errors:', errs.length ? errs : 'none'); await b.close(); srv && srv.close();
})().catch(e => { console.error(e); process.exit(1); });

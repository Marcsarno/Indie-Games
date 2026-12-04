// Plays the web build in headless Chromium at a phone size and saves screenshots.
// Usage: node tools/play.cjs [outDir] [query]   (server: python3 tools/serve.py)
// The game publishes its state to window.TENNIS when the URL has debug=1.
const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
const out = process.argv[2] || '/tmp/tennis-shots';
// move=auto also skips the controls menu a first visit opens.
const query = process.argv[3] || 'debug=1&seed=7&move=auto';
const W = +(process.env.W || 390), H = +(process.env.H || 844);
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: +(process.env.DSF || 1) });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
// Set URL to test a deployed build, for example URL=https://kids-tennis.vercel.app
const base = process.env.URL || `http://localhost:${process.env.PORT || 8060}`;
await page.goto(`${base}/?${query}`);
await page.waitForFunction(() => window.LOAD_MS !== undefined, null, { timeout: 120000 });
console.log('load ms', await page.evaluate(() => window.LOAD_MS));
await page.waitForTimeout(1500);
let n = 0;
const shot = async (name) => page.screenshot({ path: `${out}/${String(n++).padStart(2, '0')}-${name}.png` });
const st = () => page.evaluate(() => window.TENNIS || {});
const swipe = async (dx, dy, steps = 4) => {
  const x = W / 2, y = H * 0.75;
  await page.mouse.move(x, y); await page.mouse.down();
  for (let i = 1; i <= steps; i++) await page.mouse.move(x + dx * i / steps, y + dy * i / steps);
  await page.mouse.up();
};
await shot('boot');
await page.mouse.click(W / 2, H / 2);
await page.waitForTimeout(600);

const seen = new Set();
const swings = {};
let hits = 0, last = '', maxRally = 0, fpsSum = 0, fpsN = 0;
const t0 = Date.now();
const limit = +(process.env.SECS || 75) * 1000;
const lanes = [-60, 0, 60, -30, 30];
while (Date.now() - t0 < limit) {
  const s = await st();
  if (s.fps) { fpsSum += s.fps; fpsN++; }
  maxRally = Math.max(maxRally, s.rally || 0);
  for (const c of s.swings || []) swings[c] = 1;
  if (s.state !== last) {
    last = s.state;
    if (s.state === 'POINT_END') console.log('point:', s.last_point);
    if (!seen.has(s.state)) { seen.add(s.state); await page.waitForTimeout(350); await shot(s.state.toLowerCase()); }
    if (s.state === 'MATCH_END') { await page.waitForTimeout(900); await shot('result'); break; }
  }
  if (s.state === 'SERVE' && s.server === 0 && s.state_t > 0.45) { await page.mouse.click(W / 2, H * 0.7); await page.waitForTimeout(120); await swipe(0, -120); }
  else if (s.state === 'RALLY' && s.can_hit && !s.pending && !process.env.NOHIT) {
    // Wait a random part of the window, like a child would, then swipe once.
    await page.waitForTimeout(Math.random() * 350);
    await swipe(lanes[hits % lanes.length], -130);
    hits++;
    if (hits === 2) { await page.waitForTimeout(250); await shot('rally-after-hit'); }
  }
  await page.waitForTimeout(25);
}
const end = await st();
console.log(JSON.stringify({ hits, maxRally, swings: Object.keys(swings), states: [...seen], end, avgFps: fpsN ? Math.round(fpsSum / fpsN) : 0 }));
console.log('console errors:', errors.length ? JSON.stringify(errors.slice(0, 8)) : 'none');
await browser.close();
})();

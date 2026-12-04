// Screenshots of the character viewer (or any URL query) in headless Chromium.
//   node tools/view.cjs <outDir> "<name>=<query>" ["<name>=<query>" ...]
//   e.g. node tools/view.cjs /tmp/v "front=viewer=mina,barnaby,penny&clip=idle&t=0"
// Env: URL (default http://localhost:8060), W, H, DSF, WAIT (ms before the shot),
// CLICK (tap to start the match, then wait this many ms).
const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2];
  const shots = process.argv.slice(3);
  const base = process.env.URL || 'http://localhost:8060';
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({
    viewport: { width: +(process.env.W || 900), height: +(process.env.H || 700) },
    deviceScaleFactor: +(process.env.DSF || 1),
  });
  page.on('console', m => { if (m.type() === 'error') console.log('console error:', m.text()); });
  page.on('pageerror', e => console.log('page error:', e.message));
  for (const s of shots) {
    const i = s.indexOf('=');
    const name = s.slice(0, i), query = s.slice(i + 1);
    await page.goto(`${base}/?debug=1&${query}`);
    await page.waitForFunction(() => window.TENNIS, null, { timeout: 90000 });
    await page.waitForTimeout(+(process.env.WAIT || 1200));
    if (process.env.CLICK) { await page.mouse.click(200, 300); await page.waitForTimeout(+process.env.CLICK); }
    await page.screenshot({ path: `${out}/${name}.png` });
    console.log('saved', `${out}/${name}.png`);
  }
  await browser.close();
})();

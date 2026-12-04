// Shared driver for the browser checks: opens the web build in headless Chromium at a
// phone size and reads the game's debug state (window.TENNIS, needs debug=1 in the URL).
// Positions from the game are in canvas pixels; tapC() converts them to page pixels.
// Env: URL (default http://localhost:8060).
const { chromium } = require('playwright');
const fs = require('fs');
exports.open = async (query, opt = {}) => {
  const W = opt.W || 390, H = opt.H || 844;
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: opt.dsf || +(process.env.DSF || 1), hasTouch: !!opt.touch });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR ' + e.message));
  const base = process.env.URL || 'http://localhost:8060';
  await page.goto(`${base}/?${query}`);
  await page.waitForFunction(() => window.TENNIS, null, { timeout: 120000 });
  await page.waitForTimeout(1500);
  const d = { page, browser, W, H, errors };
  d.st = () => page.evaluate(() => window.TENNIS || {});
  d.css = async (p) => { const s = await d.st(); const k = W / s.view[0]; return [p[0] * k, p[1] * k]; };
  d.tapC = async (p) => { const q = await d.css(p); await page.mouse.click(q[0], q[1]); };
  d.tap = (x, y) => page.mouse.click(x, y);
  d.swipe = async (dx, dy, x = W / 2, y = H * 0.75) => { await page.mouse.move(x, y); await page.mouse.down(); for (let i = 1; i <= 4; i++) await page.mouse.move(x + dx * i / 4, y + dy * i / 4); await page.mouse.up(); };
  d.shot = (path, clip) => page.screenshot({ path, clip });
  d.wait = (ms) => page.waitForTimeout(ms);
  d.opt = async (id) => { const s = await d.st(); if (!s.opt[id]) throw new Error('no option ' + id); await d.tapC(s.opt[id]); await d.wait(250); };
  return d;
};

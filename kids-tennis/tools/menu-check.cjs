// First visit goes straight to the practice rally (no controls menu since phase 3); the
// title menu (sound, music, start the ladder over); pause and quit in a match; and that
// the choices are still there after a reload.  node tools/menu-check.cjs <outDir>
const { open } = require('./drv.cjs');
(async () => {
  const out = process.argv[2]; require('fs').mkdirSync(out, { recursive: true });
  const d = await open('debug=1&seed=5', { dsf: +(process.env.DSF || 1) });
  await d.shot(`${out}/01_title.png`);
  let s = await d.st();
  const view = s.view;
  // The gear on the title opens the menu.
  await d.tapC([view[0] - 66, 74]); await d.wait(400);
  s = await d.st(); console.log('gear: menu', s.menu, 'rects', Object.keys(s.opt || {}).join(','));
  await d.shot(`${out}/02_menu.png`);
  await d.opt('sound_off'); await d.opt('reset'); await d.shot(`${out}/03_reset_armed.png`);
  await d.opt('sound_on'); await d.opt('done'); await d.wait(400);
  // First tap on the court starts the practice rally (first visit), no menu.
  await d.tap(d.W / 2, d.H / 2); await d.wait(900);
  s = await d.st(); console.log('first tap: menu', s.menu, 'state', s.state, 'practice', s.practice, 'move', s.move);
  await d.shot(`${out}/04_practice.png`);
  await d.tapC([view[0] - 66, 74]); await d.wait(400);
  s = await d.st(); console.log('pause: menu', s.menu, 'paused', s.paused, 'state', s.state);
  const t1 = s.state_t; await d.wait(700); s = await d.st(); console.log('state_t frozen:', t1 === s.state_t);
  await d.shot(`${out}/05_pause_menu.png`);
  await d.opt('done'); await d.wait(300);
  s = await d.st(); console.log('resumed: paused', s.paused);
  await d.tapC([view[0] - 66, 74]); await d.wait(300); await d.opt('quit'); await d.wait(600);
  s = await d.st(); console.log('quit: state', s.state, 'paused', s.paused);
  await d.shot(`${out}/06_title_after.png`);
  console.log('saved:', await d.page.evaluate(() => localStorage.getItem('kids-tennis-v1')));
  await d.page.reload(); await d.page.waitForFunction(() => window.TENNIS, null, { timeout: 120000 }); await d.wait(1500);
  await d.tap(d.W / 2, d.H / 2); await d.wait(900);
  s = await d.st(); console.log('after reload + tap: menu', s.menu, 'state', s.state, 'move', s.move);
  console.log('errors:', d.errors.length ? d.errors.slice(0, 5) : 'none');
  await d.browser.close();
})();

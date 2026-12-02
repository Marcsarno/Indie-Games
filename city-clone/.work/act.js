// Phase 3 action button: with rockets + EMP + jump fitted, what does the one button offer and do? node act.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const r = await pg.evaluate(async () => { const C = window.__city, v = C.drive, log = []; C.setManual(true); Object.assign(C.GARX, { rockets: true, emp: true, jump: true });
    v.x = 80; v.z = -430; v.th = -Math.PI / 2; v.vx = 14; v.vz = 0;
    for (let i = 0; i < 40; i++) { v.vx = 14; v.vz = 0; v.th = -Math.PI / 2; C.tick(1 / 30, false); } const a0 = C.actionPick(); log.push(['no police, moving', a0 && a0.k, document.getElementById('b-slam').textContent]);
    C.doAction(); C.tick(1 / 30, false); log.push(['jumped', +(v.air || 0).toFixed(2)]);
    for (let i = 0; i < 60; i++) C.tick(1 / 30, false);
    C.cops.crime('x', 13); let last = '', fired = 0, emps = 0, shots = [];
    for (let i = 0; i < 30 * 70 && (fired < 2 || emps < 1); i++) { if (C.hmode !== 'driving') break; C.game.hp = 100; if (v.x > 380) { v.x = 80; } v.vx = 12; v.vz = 0; v.th = -Math.PI / 2; v.z = -430; C.tick(1 / 30, false); const a = C.actionPick(), k = a ? a.k : '-';
      if (k !== last) { last = k; if (shots.length < 14) shots.push([+(i / 30).toFixed(1), k, C.cops.cops.filter(c => c.on && c.state !== 'WRECKED').length]); }
      if (a && a.k === 'fire') { C.doAction(); fired++; } else if (a && a.k === 'emp') { const n0 = C.cops.cops.filter(c => c.on && c.state === 'WRECKED').length; C.doAction(); emps++; log.push(['emp wrecked', C.cops.cops.filter(c => c.on && c.state === 'WRECKED').length - n0]); }
      if (i % 4 === 0) await new Promise(r => setTimeout(r, 0)); }
    log.push(['picks over time', shots], ['rockets fired', fired, 'emps', emps, 'launcher up', C.DENV.launcher.up, 'stars', C.cops.W.stars, 'hmode', C.hmode]); C.tick(1 / 30, true); return log; });
  for (const l of r) console.log(JSON.stringify(l));
  await pg.screenshot({ path: __dirname + '/r62/act.png' });
  await b.close();
})();

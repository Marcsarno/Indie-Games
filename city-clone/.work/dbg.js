const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.evaluate(async () => { const C = window.__city; C.setManual(true); C.interact(); for (let i = 0; i < 300 && C.hmode !== 'foot'; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 4)); } C.rob.enter(C.rob.shops[0]); for (let i = 0; i < 400 && !C.rob.inside; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } for (let i = 0; i < 40; i++) { C.tick(1 / 30, false); await new Promise(r => setTimeout(r, 5)); } });
  const out = await pg.evaluate(() => { const C = window.__city, I = C.rob.inside; C.foot.x = -599; C.foot.z = 592.6; C.rob.toggleGun(); const res = [];
    for (let i = 0; i < 100; i++) C.tick(1 / 30, false);
    for (const n of I.K.npcs) { const w = {}; for (const k in n.p.act) { const a = n.p.act[k]; if (a.isRunning() || a.getEffectiveWeight() > 0) w[k] = +a.getEffectiveWeight().toFixed(2) + (a.isRunning() ? 'r' : 's') + (a.enabled ? '' : 'x'); } let pel = null; n.p.root.traverse(o => { if (o.name === 'pelvis') pel = o.position.toArray().map(v => +v.toFixed(2)); }); res.push({ st: n.state, t: +n.st.toFixed(1), vis: n.p.root.visible, w, pel }); }
    return res; });
  for (const r of out) console.log(JSON.stringify(r));
  await b.close();
})();

// people / cars within 90 m of the player at a few spots after 20 game-seconds each: node dens.js <world> '[[x,y],...]'
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=' + process.argv[2] + '&fresh&notitle', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  for (const [x, y] of JSON.parse(process.argv[3])) {
    const r = await pg.evaluate(([x, y]) => { const C = window.__city, v = C.drive; C.setManual(true);
      for (let k = 0; k < 600; k++) { v.x = x; v.z = -y; v.vx = v.vz = 0; C.tick(1 / 30, false); }
      const near = L => L.filter(o => Math.hypot((o.x ?? o.g?.position.x) - x, (o.z ?? o.g?.position.z) + y) < 90).length;
      const P = C.ppl && (C.ppl.list || C.ppl.people || C.ppl.P || []); return { cars: near(C.ai.cars), carsAll: C.ai.cars.length, ppl: Array.isArray(P) ? near(P) : Object.keys(C.ppl) }; }, [x, y]);
    console.log(x, y, JSON.stringify(r));
  }
  await b.close();
})();

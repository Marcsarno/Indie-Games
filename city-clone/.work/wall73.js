// Round 73: the low chase camera with a garden wall between it and the car. node wall73.js <tag>  -> r73/<tag>_wall_*.png
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const tag = process.argv[2] || 'before';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 760 }, hasTouch: true, isMobile: true }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const L = JSON.parse(fs.readFileSync(__dirname + '/../viewer/worlds/arcade/colliders.json')).filter(c => c.low && c.t === 'box' && Math.max(c.w, c.d) > 14);
  console.log('long low walls', L.length);
  let k = 0;
  for (const i of [3, 20, 45, 70]) { const c = L[i % L.length]; for (const d of [3.4, 6]) {
    const r = await pg.evaluate(async ([c, d]) => { const C = window.__city; C.setManual(true); if (C.drive.car.kind !== 'jeep') C.swapRide('jeep'); const v = C.drive, long = c.w >= c.d, a = (c.rz || 0) * Math.PI / 180 + (long ? Math.PI / 2 : 0), nx = Math.cos(a), ny = Math.sin(a);      /* the wall's normal in Blender x, y */
      v.x = c.x + nx * d; v.z = -(c.y + ny * d); v.th = Math.atan2(-nx, ny); v.vx = v.vz = v.w = 0; const x0 = v.x, z0 = v.z, th0 = v.th; for (let i = 0; i < 90; i++) { v.x = x0; v.z = z0; v.th = th0; v.vx = v.vz = 0; C.rig.yaw = th0; C.tick(1 / 30, false); if (i % 10 === 0) await new Promise(r => setTimeout(r, 0)); } C.rig.yaw = th0; C.tick(1 / 30, true);
      return { at: [Math.round(v.x), Math.round(-v.z)], cam: [C.camera.position.x - v.x, C.camera.position.y, C.camera.position.z - v.z].map(q => +q.toFixed(1)) }; }, [c, d]);
    await pg.screenshot({ path: `${__dirname}/r73/${tag}_wall_${k++}.png` }); console.log(i, d, JSON.stringify(r), 'wall', c.w, c.d); } }
  await b.close();
})();

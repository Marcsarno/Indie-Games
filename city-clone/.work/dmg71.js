// Round 71: wheels spin and steer, brake lights, damage on the real parts, the small bottom health bar. Portrait phone. node dmg71.js [kind]
const { chromium } = require('playwright');
(async () => {
  const kind = process.argv[2] || 'jeep';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 720 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade', { timeout: 120000 });
  await pg.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('gtcc-')) localStorage.removeItem(k); localStorage.setItem('gtcc-jobs-arcade', JSON.stringify(['dave'])); }); await pg.reload();
  await pg.waitForFunction(() => window.__city && !document.getElementById('title').hidden, null, { timeout: 240000 });
  await pg.click('#t-play'); await pg.waitForTimeout(2500); if (kind !== 'jeep') { await pg.evaluate(k => window.__city.swapRide(k), kind); await pg.waitForTimeout(700); }
  const shot = async (name, fn, arg) => { const r = await pg.evaluate(fn, arg); await pg.screenshot({ path: __dirname + '/r71/' + kind + '_' + name + '.png' }); console.log(name, JSON.stringify(r)); };
  const drive = `async (o) => { const C = window.__city, v = C.drive; C.setManual(true); if (o.reset) { v.x = 250; v.z = -470; v.th = 0; v.vx = v.vz = 0; C.rig.yaw = 0; }
    for (let f = 0; f < o.n; f++) { for (const k in C.input) C.input[k] = false; for (const k of o.keys) C.input[k] = true; C.tick(1 / 30, false); if (f % 10 === 0) await new Promise(r => setTimeout(r, 0)); } C.tick(1 / 30, true);
    const car = v.car; return { kmh: Math.round(Math.hypot(v.vx, v.vz) * 3.6), wheels: car.wheels.length, spin: +car.wheels[0].node.rotation.x.toFixed(1), steer: +car.wheels.find(w => w.front).node.rotation.y.toFixed(2), tail: car.tailK, zone: car.zone, hp: Math.round(C.game.hp), parts: Object.keys(car.parts).map(k => k + (car.parts[k].gone ? ':gone' : '')).join(' ') }; }`;
  await shot('1_drive_left', eval(drive), { reset: true, n: 50, keys: ['gas', 'left'] });
  await shot('2_brake', eval(drive), { n: 8, keys: ['brake'] });
  for (const [name, z, sp] of [['3_front1', 'F', 8], ['4_front2', 'F', 8], ['5_front3', 'F', 14], ['6_rear2', 'R', 14], ['7_side2', 'L', 14]]) {
    await shot(name, async ([z, sp]) => { const C = window.__city, v = C.drive, f = [-Math.sin(v.th), -Math.cos(v.th)], r = [Math.cos(v.th), -Math.sin(v.th)], d = { F: [f[0] * 2.4, f[1] * 2.4], R: [-f[0] * 2.4, -f[1] * 2.4], L: [-r[0], -r[1]], Rt: [r[0], r[1]] }[z];
      v.vx = v.vz = 0; C.game.hp = Math.max(5, C.game.hp - (sp > 12 ? 22 : 12)); C.__zh = C.__zh || 0; window.__zone(v, v.x + d[0], v.z + d[1], sp); for (let i = 0; i < 20; i++) { for (const k in C.input) C.input[k] = false; C.tick(1 / 30, false); } C.tick(1 / 30, true);
      return { zone: v.car.zone, hp: Math.round(C.game.hp), parts: Object.keys(v.car.parts).map(k => k + (v.car.parts[k].gone ? ':gone' : '')).join(' '), loose: window.__loose.length }; }, [z, sp]);
  }
  await shot('8_repaired', async () => { const C = window.__city; C.game.hp = 100; for (let i = 0; i < 10; i++) C.tick(1 / 30, false); C.tick(1 / 30, true); return { zone: C.drive.car.zone, parts: Object.keys(C.drive.car.parts).map(k => k + (C.drive.car.parts[k].gone ? ':gone' : '')).join(' ') }; });
  await b.close();
})();

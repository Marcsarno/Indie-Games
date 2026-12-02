// Line-up of the new vehicles in the Publix lot. node cars1.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 1400, height: 800 }, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&cars=0', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  await pg.addStyleTag({ content: 'body > *:not(canvas) { display: none !important; }' });
  const shoot = (name, kinds, cam, look) => pg.evaluate(([kinds, cam, look]) => { const C = window.__city; C.setManual(true); window.__show = window.__show || []; for (const c of window.__show) C.scene.remove(c.group); window.__show = [];
    const cols = { vortex: '#f2c21c', stingray: '#e2231a', muscle: '#2a55c8', convertible: '#e8508a', wagon: '#7a5a34', limo: '#101014', lifted: '#2f9a3a', schoolbus: '#f2b61c', firetruck: '#d01f1f', mailtruck: '#f4f4f2', icecream: '#f6f2ea', golfcart: '#f4f4f2' };
    const X0 = 150, Z0 = -470; let x = 0; C.drive.x = 5000; C.drive.z = 5000;
    kinds.forEach((k, i) => { const car = C.makeCar(k, cols[k] || '#888'); const W = car.dims[1]; x += W / 2 + 1.1; car.group.position.set(X0 + x, 0, Z0); car.group.rotation.y = Math.PI * .82; if (car.driver) car.driver.visible = true; x += W / 2 + 1.1; window.__show.push(car); });
    for (let i = 0; i < 5; i++) C.tick(1 / 30, false); const cx = X0 + x / 2;
    C.camera.position.set(cx + cam[0], cam[1], Z0 + cam[2]); C.camera.lookAt(cx + look[0], look[1], Z0 + look[2]); C.camera.updateMatrixWorld(); C.scene.traverse(o => { if (o.isMesh && o.parent && window.__show.some(c => { let p = o; while (p) { if (p === c.group) return true; p = p.parent; } return false; })) o.visible = true; });
    for (const c of window.__show) c.group.visible = true; C.renderer.render(C.scene, C.camera); }, [kinds, cam, look]).then(() => pg.screenshot({ path: __dirname + '/r62/' + name + '.png' }));
  await shoot('cars_a', ['vortex', 'stingray', 'muscle', 'convertible'], [3, 7, 12], [0, .6, 0]);
  await shoot('cars_b', ['wagon', 'limo', 'lifted', 'golfcart'], [3, 8, 14], [0, .8, 0]);
  await shoot('cars_c', ['schoolbus', 'firetruck', 'mailtruck', 'icecream'], [3, 10, 18], [0, 1.2, 0]);
  await b.close();
})();

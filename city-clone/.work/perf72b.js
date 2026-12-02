const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 760 } }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const out = await pg.evaluate(async () => { const C = window.__city; C.setManual(true); for (let i = 0; i < 30; i++) C.tick(1 / 30, false); const res = { phys: {} };
    C.scene.traverse(o => { if (!o.isMesh) return; for (const m of [].concat(o.material)) if (m.isMeshPhysicalMaterial) { const k = [m.clearcoat, m.sheen, m.transmission, m.iridescence, m.specularIntensity, m.specularColor.getHexString(), m.ior, m.anisotropy, m.dispersion].join('|'); res.phys[k] = (res.phys[k] || 0) + 1; } });
    let t0 = performance.now(); for (let i = 0; i < 300; i++) C.scene.updateMatrixWorld(); res.allMs = +((performance.now() - t0) / 300).toFixed(3); window.__mx.skip = true; C.scene.updateMatrixWorld(); t0 = performance.now(); for (let i = 0; i < 300; i++) C.scene.updateMatrixWorld(); res.skipHiddenMs = +((performance.now() - t0) / 300).toFixed(3); window.__mx.skip = false;
    let n = 0, stat = 0; const top = {}; for (const c of C.scene.children) { let k = 0; c.traverse(() => k++); top[(c.name || c.type) + ''] = (top[(c.name || c.type) + ''] || 0) + k; } res.top = Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 12);
    return res; });
  console.log(JSON.stringify(out)); await b.close();
})();

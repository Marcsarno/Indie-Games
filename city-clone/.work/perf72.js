// Round 72: what the game draws each frame. Counts draw calls and triangles by owner (main pass and shadow pass apart), and the JS time per system. node perf72.js [phone]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 393, height: 760 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('http://localhost:8102/?world=arcade&fresh&notitle&nomission', { timeout: 120000 });
  await pg.waitForFunction(() => window.__city && document.getElementById('loading').hidden, null, { timeout: 240000 });
  const out = await pg.evaluate(async () => { const C = window.__city, R = C.renderer, cam = C.camera; C.setManual(true); const tick = async (n, draw) => { for (let i = 0; i < n; i++) { C.tick(1 / 30, !!draw && i === n - 1); if (i % 10 === 0) await new Promise(r => setTimeout(r, 0)); } };
    await tick(10); C.swapRide('tesla'); await tick(30); const v = C.drive; const res = {};
    const own = o => { let p = o, path = []; while (p && p.parent) { path.push(p.name || p.type); p = p.parent; } path.reverse(); return path; };
    const orig = R.renderBufferDirect.bind(R); let T = null;
    R.renderBufferDirect = function (camera, scene, geometry, material, object, group) { if (T) { const sh = camera !== cam, p = own(object); let key = p[0] || '?'; if (p[2] === 'car' || p[1] === 'car') { key = 'CAR'; let r = object; while (r.parent && r.parent.name !== 'car' && r.name !== 'car') r = r.parent; (sh ? T.__cs : T.__cm).add(r.parent ? r.parent.uuid : r.uuid); const pn = (object.name || '').replace(/^.*?_/, '_').replace(/_(F|R|M)(L|R)$/, '').replace(/_\d+$/, ''); T.__parts[(sh ? 's ' : 'm ') + pn] = (T.__parts[(sh ? 's ' : 'm ') + pn] || 0) + 1; } else if (key === 'Scene') key = 'Scene/' + (p[1] || '').replace(/[_\d]+.*$/, ''); else if (key === 'Mesh' && object.isInstancedMesh) key = 'Instanced'; else if (object.isSkinnedMesh) key = 'PERSON'; const k = (sh ? 'shadow ' : 'main   ') + key; const tri = (group ? group.count : geometry.index ? geometry.index.count : geometry.attributes.position.count) / 3 * (object.isInstancedMesh ? object.count : 1); const e = T[k] || (T[k] = { calls: 0, tris: 0, ex: p.slice(0, 4).join('/') + ' [' + material.type + ']' }); e.calls++; e.tris += tri; (T.__mat[material.type] = (T.__mat[material.type] || 0) + (sh ? 0 : 1)); } return orig(camera, scene, geometry, material, object, group); };
    const spots = { publix: null, here: null }; const snap = async name => { await tick(60); T = { __mat: {}, __cs: new Set(), __cm: new Set(), __parts: {} }; C.tick(1 / 30, true); const t = T; T = null; const mat = t.__mat, carsMain = t.__cm.size, carsShadow = t.__cs.size, parts = t.__parts; delete t.__mat; delete t.__cs; delete t.__cm; delete t.__parts; const rows = Object.entries(t).sort((a, b) => b[1].calls - a[1].calls); let mc = 0, sc = 0, mt = 0, st = 0; for (const [k, e] of rows) { if (k.startsWith('shadow')) { sc += e.calls; st += e.tris; } else { mc += e.calls; mt += e.tris; } }
      res[name] = { carsMain, carsShadow, parts: Object.entries(parts).sort((a, b) => b[1] - a[1]).slice(0, 14).map(e => e.join(' ')).join(', '), main: mc, shadow: sc, mainTris: Math.round(mt), shadowTris: Math.round(st), info: { calls: R.info.render.calls, tris: R.info.render.triangles, geos: R.info.memory.geometries, tex: R.info.memory.textures, progs: R.info.programs.length }, mat, rows: rows.slice(0, 16).map(([k, e]) => `${k}: ${e.calls} calls, ${Math.round(e.tris)} tris  e.g. ${e.ex}`) }; };
    await snap('start');
    const G = await fetch('worlds/arcade/graph.json').then(r => r.json()); const big = G.nodes.filter(n => !n.dead && n.roads.length >= 2).sort((a, b) => b.r - a.r);
    for (const [nm, n] of [['junctionA', big[0]], ['junctionB', big[5]]]) { v.x = n.x + 3; v.z = -n.y; v.vx = v.vz = 0; await tick(240); await snap(nm); }
    C.cops.crime('job', 13); await tick(300); await snap('chase4stars');
    /* a busy junction: drive for 12 s on autodrive-less gas to pull traffic in */
    let objs = 0, meshes = 0, vis = 0, auto = 0; C.scene.traverse(o => { objs++; if (o.isMesh) meshes++; if (o.matrixAutoUpdate) auto++; }); C.scene.traverseVisible(o => { vis++; }); res.scene = { objects: objs, meshes, visibleObjects: vis, matrixAutoUpdate: auto };
    res.settings = { pixelRatio: R.getPixelRatio(), shadowType: R.shadowMap.type, shadowSize: [...C.scene.children].filter(o => o.isDirectionalLight).map(o => o.shadow.mapSize.x), far: cam.far, fog: C.scene.fog ? [C.scene.fog.near, C.scene.fog.far] : null, canvas: [R.domElement.width, R.domElement.height] };
    /* JS time per system over 300 frames (no drawing: SwiftShader's render time means nothing) */
    const t0 = performance.now(); for (let i = 0; i < 300; i++) C.tick(1 / 30, false); res.jsMsPerFrame = +((performance.now() - t0) / 300).toFixed(2);
    return res; });
  console.log(JSON.stringify(out, null, 1)); await b.close();
})();

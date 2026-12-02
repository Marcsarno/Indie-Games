// Phase 3 (round 62): where the money goes. Two rings on the map:
//  - the garage (world.garage, a Maaco): repair, respray (which also loses the police), upgrades, and a showroom of cars to buy and drive away;
//  - home (world.home, a house): sleep (heal + save) and pick which of your cars to take.
// Upgrades are yours, not the car's: they apply to whatever you are driving. Everything is kept in localStorage (gtcc-garage-<world>).
// The page does the real work through D: money, swapping the ride, repainting, the handling multipliers (D.apply) and the pause.
export const SHOP = {
  up: [
    { id: 'engine', name: 'Engine', desc: 'Higher top speed, quicker off the line', cost: [800, 2000, 4500] },
    { id: 'armor', name: 'Armor', desc: 'Every hit costs less', cost: [700, 1800, 4000] },
    { id: 'tires', name: 'Tires', desc: 'More grip in the corners', cost: [600, 1500] },
    { id: 'slam', name: 'Slam', desc: 'SLAM recharges faster', cost: [900, 2200] },
    { id: 'rockets', name: 'Rockets', desc: 'Roof launcher. The action button fires at police ahead', cost: [5000] },
    { id: 'emp', name: 'EMP', desc: 'Knocks out every police car around you', cost: [4000] },
    { id: 'jump', name: 'Jump', desc: 'Hop over cars, roadblocks and canals', cost: [3000] }],
  cars: [
    { kind: 'golfcart', name: 'Golf cart', price: 400, blurb: 'Slow. Very slow.' }, { kind: 'wagon', name: 'Wagon', price: 1200, blurb: 'Room for the whole crew' },
    { kind: 'mailtruck', name: 'Mail truck', price: 1500, blurb: 'Nobody looks twice' }, { kind: 'icecream', name: 'Ice cream truck', price: 2000, blurb: 'The cone stays on' },
    { kind: 'convertible', name: 'Convertible', price: 3500, blurb: 'Top down, quick enough' }, { kind: 'schoolbus', name: 'School bus', price: 4000, blurb: 'Shoves anything aside' },
    { kind: 'muscle', name: 'Muscle car', price: 6000, blurb: 'Fast in a straight line, loose in the turns' }, { kind: 'lifted', name: 'Lifted truck', price: 6500, blurb: 'Hits like a wall' },
    { kind: 'limo', name: 'Limo', price: 7500, blurb: 'Long. Heavy. Classy.' }, { kind: 'firetruck', name: 'Fire truck', price: 9000, blurb: 'The heaviest thing on the road' },
    { kind: 'stingray', name: 'Stingray', price: 18000, blurb: 'Supercar: the best in the corners' }, { kind: 'vortex', name: 'Vortex', price: 25000, blurb: 'Supercar: nothing is faster' }],
  names: { jeep: 'Jeep', tesla: 'Tesla', moto: 'Motorcycle', sedan: 'Sedan' },
  colors: ['#e2231a', '#f2c21c', '#2a55c8', '#2f9a3a', '#f4f4f2', '#101014', '#e8508a', '#f47b20', '#7a4bd0', '#1f8fa8', '#8d9096', '#7a5a34'],
  respray: 200, perStar: 150, repairPer: 4, engine: .08, armor: .15, tires: .1, slamCool: [5, 3.6, 2.6] };

export function createGarage(D) {
  const { THREE, scene, world, game, banner, groundH } = D;
  const KEY = 'gtcc-garage-' + world.name, start = D.rideKind();
  const G = { up: {}, owned: [start], car: start, color: null };
  try { const sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if (sv && !/[?&]fresh/.test(location.search)) { Object.assign(G.up, sv.up || {}); if (Array.isArray(sv.owned)) for (const k of sv.owned) if (!G.owned.includes(k)) G.owned.push(k); if (sv.car && G.owned.includes(sv.car)) G.car = sv.car; G.color = sv.color || null; } } catch (e) { /* ok */ }
  const save = () => { if (D.noSave && D.noSave()) return; try { localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) { /* ok */ } };
  const lvl = id => G.up[id] || 0, carName = k => (SHOP.cars.find(c => c.kind === k) || {}).name || SHOP.names[k] || k;
  function apply() { D.apply({ top: 1 + SHOP.engine * lvl('engine'), acc: 1 + SHOP.engine * 1.5 * lvl('engine'), grip: 1 + SHOP.tires * lvl('tires'), armor: 1 - SHOP.armor * lvl('armor'), slamCool: SHOP.slamCool[lvl('slam')], rockets: !!lvl('rockets'), emp: !!lvl('emp'), jump: !!lvl('jump') }); }
  apply(); if (G.car !== start || G.color) D.swapRide(G.car, G.color);
  // ---------- rings ----------
  const ringG = new THREE.CylinderGeometry(2.6, 2.6, 1.6, 26, 1, true), mk = (p, col) => { const m = new THREE.Mesh(ringG, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false, fog: false })); m.position.set(p[0], groundH(p[0], -p[1]) + .8, -p[1]); m.raycast = () => {}; scene.add(m); return m; };
  const spots = []; if (world.garage) spots.push({ id: 'garage', name: world.garage.name || 'Garage', x: world.garage.at[0], z: -world.garage.at[1], mark: mk(world.garage.at, '#4fd0ff'), armed: true });
  if (world.home) spots.push({ id: 'home', name: 'Home', x: world.home.at[0], z: -world.home.at[1], mark: mk(world.home.at, '#7dff9a'), armed: true });
  // ---------- menu ----------
  const css = document.createElement('style'); css.textContent = `
#garage { position: fixed; inset: 0; z-index: 40; display: flex; flex-direction: column; background: rgba(8, 11, 16, .93); color: #f2efe6; font: 500 16px/1.25 var(--display, system-ui); letter-spacing: .03em; padding: max(10px, env(safe-area-inset-top, 0px)) max(14px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(14px, env(safe-area-inset-left, 0px)); }
#garage[hidden] { display: none; }
#garage .gh { display: flex; align-items: center; gap: 12px; } #garage .gh h2 { margin: 0; font: 700 26px/1 var(--display, system-ui); letter-spacing: .08em; flex: 1; } #garage .gh b { font: 700 22px/1 var(--display, system-ui); color: #8dff8d; font-variant-numeric: tabular-nums; }
#garage .gx { width: 46px; height: 46px; border-radius: 50%; border: 2px solid #f2efe6; background: none; color: #f2efe6; font: 700 20px/1 system-ui; }
#garage .gt { display: flex; gap: 8px; margin: 10px 0 8px; } #garage .gt button { flex: 1; min-height: 44px; border-radius: 10px; border: 2px solid #3a424e; background: #171c24; color: #c9ccd1; font: 700 15px/1 var(--display, system-ui); letter-spacing: .08em; } #garage .gt button.on { background: #ffd23f; border-color: #ffd23f; color: #111; }
#garage .gl { flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 8px; align-content: start; }
#garage .gr { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; background: #171c24; border: 1px solid #2a313b; } #garage .gr .gi { flex: 1; min-width: 0; } #garage .gr .gi b { display: block; font: 700 17px/1.15 var(--display, system-ui); } #garage .gr .gi span { display: block; font-size: 13px; color: #a9b0ba; }
#garage .gr .pips { margin-top: 4px; } #garage .gr .pips i { display: inline-block; width: 16px; height: 6px; margin-right: 3px; border-radius: 3px; background: #3a424e; } #garage .gr .pips i.on { background: #58d36b; }
#garage .gb { min-width: 96px; min-height: 46px; padding: 0 12px; border-radius: 10px; border: 0; background: #58d36b; color: #08210d; font: 700 16px/1 var(--display, system-ui); letter-spacing: .04em; } #garage .gb.no { background: #3a424e; color: #8a919b; } #garage .gb.done { background: none; border: 2px solid #58d36b; color: #58d36b; }
#garage .sw { display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); gap: 10px; grid-column: 1 / -1; } #garage .sw button { height: 56px; border-radius: 12px; border: 3px solid #2a313b; } #garage .sw button.on { border-color: #fff; }
#garage .note { grid-column: 1 / -1; color: #a9b0ba; font-size: 14px; padding: 2px 2px 6px; }`; document.head.appendChild(css);
  const el = document.createElement('div'); el.id = 'garage'; el.hidden = true; el.innerHTML = '<div class="gh"><h2></h2><b></b><button class="gx" aria-label="Close">✕</button></div><div class="gt"></div><div class="gl"></div>'; document.body.appendChild(el);
  const H2 = el.querySelector('h2'), CASH = el.querySelector('.gh b'), TABS = el.querySelector('.gt'), LIST = el.querySelector('.gl'); let cur = null, tab = '';
  const money = v => '$' + Math.round(v).toLocaleString('en-US');
  function pay(v) { if (game.money < v) { banner('NOT ENOUGH CASH'); return false; } game.money -= v; D.sound('cash'); return true; }
  function row(title, desc, btn, cls, fn, extra) { const r = document.createElement('div'); r.className = 'gr'; r.innerHTML = `<div class="gi"><b></b><span></span>${extra || ''}</div><button class="gb ${cls || ''}"></button>`; r.querySelector('b').textContent = title; r.querySelector('span').textContent = desc; const b = r.querySelector('button'); b.textContent = btn; if (fn) b.addEventListener('click', () => { fn(); draw(); }); LIST.appendChild(r); }
  const note = t => { const n = document.createElement('div'); n.className = 'note'; n.textContent = t; LIST.appendChild(n); };
  function carRows(sell) {
    for (const k of G.owned) row(carName(k), k === G.car ? 'You are driving it' : 'Yours', k === G.car ? 'Driving' : 'Take it', k === G.car ? 'done' : '', k === G.car ? null : () => { G.car = k; G.color = null; D.swapRide(k, null); save(); });
    if (!sell) return;
    for (const c of SHOP.cars) { if (G.owned.includes(c.kind)) continue; const ok = game.money >= c.price; row(c.name, c.blurb, money(c.price), ok ? '' : 'no', () => { if (!pay(c.price)) return; G.owned.push(c.kind); G.car = c.kind; G.color = null; D.swapRide(c.kind, null); save(); banner(c.name.toUpperCase() + ' IS YOURS'); }); }
  }
  function draw() {
    CASH.textContent = money(game.money); LIST.textContent = ''; for (const b of TABS.children) b.classList.toggle('on', b.dataset.t === tab);
    if (tab === 'fix') { const dmg = Math.round(100 - D.carHp()), cost = dmg * SHOP.repairPer; if (dmg <= 0) row('Repair', 'No damage', 'Fine', 'done'); else row('Repair', dmg + '% damaged', money(cost), game.money >= cost ? '' : 'no', () => { if (pay(cost)) { D.repair(); banner('GOOD AS NEW'); } }); note('Damage builds up while you drive and does not heal by itself.'); }
    if (tab === 'paint') { const st = D.stars(), cost = SHOP.respray + SHOP.perStar * st; note(st ? `New paint and the police stop looking for you: ${money(cost)}` : `Pick a colour: ${money(cost)}`); const sw = document.createElement('div'); sw.className = 'sw';
      for (const c of SHOP.colors) { const b = document.createElement('button'); b.style.background = c; if (c === G.color) b.classList.add('on'); b.setAttribute('aria-label', 'Paint ' + c); b.addEventListener('click', () => { if (c === G.color && !D.stars()) return; if (!pay(cost)) return; G.color = c; D.paint(c); if (D.stars()) { D.clearWanted(); banner('CLEAN PLATES'); } save(); draw(); }); sw.appendChild(b); } LIST.appendChild(sw); }
    if (tab === 'up') for (const u of SHOP.up) { const l = lvl(u.id), max = u.cost.length, c = u.cost[l], pips = max > 1 ? '<div class="pips">' + u.cost.map((_, i) => `<i class="${i < l ? 'on' : ''}"></i>`).join('') + '</div>' : '';
      if (l >= max) row(u.name, u.desc, max > 1 ? 'Maxed' : 'Fitted', 'done', null, pips); else row(u.name + (max > 1 ? ' ' + 'I'.repeat(l + 1) : ''), u.desc, money(c), game.money >= c ? '' : 'no', () => { if (!pay(c)) return; G.up[u.id] = l + 1; apply(); save(); banner(u.name.toUpperCase() + (max > 1 ? ' ' + 'I'.repeat(l + 1) : '') + ' FITTED'); }, pips); }
    if (tab === 'cars') { note('Buy one and you drive it away. Your other cars wait here and at home.'); carRows(true); }
    if (tab === 'rest') { row('Sleep', 'Back to full health, game saved', 'Sleep', '', () => { D.heal(); save(); D.save(); banner('GAME SAVED'); close(); }); note('Sleeping saves your cash, your cars and your upgrades.'); }
    if (tab === 'mine') { note('Your cars. Buy more at the garage.'); carRows(false); }
  }
  function open(s) { cur = s; H2.textContent = s.name.toUpperCase(); TABS.textContent = ''; const tabs = s.id === 'garage' ? [['fix', 'Repair'], ['paint', 'Respray'], ['up', 'Upgrades'], ['cars', 'Cars']] : [['rest', 'Rest'], ['mine', 'My cars']];
    for (const [t, n] of tabs) { const b = document.createElement('button'); b.dataset.t = t; b.textContent = n; b.addEventListener('click', () => { tab = t; draw(); }); TABS.appendChild(b); }
    tab = tabs[0][0]; if (s.id === 'garage' && D.carHp() >= 99.5) tab = D.stars() ? 'paint' : 'up'; el.hidden = false; D.pause(true); draw(); }
  function close() { if (el.hidden) return; el.hidden = true; D.pause(false); save(); if (cur) cur.armed = false; cur = null; }
  el.querySelector('.gx').addEventListener('click', close); addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  let told = 0;
  function step(dt) {
    const P = D.ppos(), busy = D.busy(); told -= dt;
    for (const s of spots) { const d = Math.hypot(P.x - s.x, P.z - s.z); s.mark.visible = d < 110 && !D.inside(); if (d > 7) s.armed = true;
      if (!s.armed || busy || d > 2.9 || P.speed > 2.2 || !el.hidden) continue;
      if (s.id === 'garage' && !P.driving) { if (told <= 0) { told = 4; D.say('Bring a car in', 2.5); } continue; }
      if (D.copsNear(45)) { if (told <= 0) { told = 4; D.say('Lose the police first', 2.5); } continue; }
      open(s); }
  }
  return { step, open: id => { const s = spots.find(q => q.id === id); if (s) open(s); }, close, G, SHOP, spots, lvl, apply, save, get isOpen() { return !el.hidden; } };
}

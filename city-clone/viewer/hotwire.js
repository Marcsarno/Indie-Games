// Round 65 (user: "enter any car that's in a parking lot ... similar mini game for hot wire as gta6"). GTA 6's hot-wire shows two half circles over the car,
// L and R, one per stick; you move both sticks to the right spots and hold them until both halves fill and the engine starts. Here each half belongs to a thumb:
// slide the left thumb up / down anywhere on the left half of the screen for L, the right thumb for R (keyboard: W / S and the up / down arrows). Hold each
// needle in its green zone and that half fills; out of the zone it drains. Both full = the engine starts. Take too long and the car alarm goes off (one star).
export const HOT = { fill: .75, drain: 1.1, zone: 15, span: 72, sens: .85, alarm: 7, key: 110 };     // seconds to fill / drain a half, zone half-width and needle travel (degrees), degrees per pixel, seconds before the alarm

export function createHotwire(D) {
  const R = 84, rad = d => d * Math.PI / 180;
  const pt = (s, a) => [(s * R * Math.cos(rad(a))).toFixed(1), (R * Math.sin(rad(a))).toFixed(1)];            // side s (-1 left, +1 right), angle a degrees (0 = middle of the half, + = down)
  const arc = (s, a0, a1) => { const p = pt(s, a0), q = pt(s, a1); return `M${p[0]} ${p[1]} A${R} ${R} 0 0 ${s < 0 ? 0 : 1} ${q[0]} ${q[1]}`; };
  const css = document.createElement('style'); css.textContent = `
#hotwire { position: fixed; inset: 0; z-index: 30; touch-action: none; user-select: none; -webkit-user-select: none; background: radial-gradient(circle at 50% 50%, rgba(8, 11, 16, 0) 22%, rgba(8, 11, 16, .62) 70%); color: #fff; font: 600 14px/1.25 var(--display, system-ui); }
#hotwire[hidden] { display: none; } body.hotw #chars, body.hotw #b-jobs, body.hotw #jobchip { visibility: hidden; } #hotwire svg { position: absolute; left: 50%; top: 50%; width: min(70vh, 62vw, 320px); transform: translate(-50%, -50%); overflow: visible; }
#hotwire .trk { fill: none; stroke: rgba(10, 14, 22, .78); stroke-width: 15; stroke-linecap: round; } #hotwire .zon { fill: none; stroke: #58d36b; stroke-width: 15; opacity: .85; }
#hotwire .bar { fill: none; stroke: #ffd23f; stroke-width: 7; stroke-linecap: round; } #hotwire .ndl circle { fill: #fff; stroke: #111; stroke-width: 2.5; } #hotwire .ndl.in circle { fill: #8dff8d; }
#hotwire .ndl text { font: 800 12px/1 system-ui; fill: #111; text-anchor: middle; dominant-baseline: central; }
#hotwire .hw-t { position: absolute; left: 0; right: 0; top: calc(10px + env(safe-area-inset-top, 0px)); text-align: center; font: 700 22px/1 var(--display, system-ui); letter-spacing: .14em; text-shadow: 0 2px 6px rgba(0, 0, 0, .8); }
#hotwire .hw-t small { display: block; margin-top: 6px; font: 600 13px/1.2 var(--display, system-ui); letter-spacing: .03em; color: #e8eaee; } #hotwire .hw-t.alarm { color: #ff5a4a; }
#hotwire .hw-x { position: absolute; left: 50%; transform: translateX(-50%); bottom: calc(12px + env(safe-area-inset-bottom, 0px)); min-width: 96px; min-height: 44px; padding: 0 16px; border-radius: 10px; border: 2px solid #c9ccd1; background: rgba(10, 14, 22, .8); color: #fff; font: 700 14px/1 var(--display, system-ui); letter-spacing: .08em; }
#hotwire .hw-h { position: absolute; top: 50%; width: 92px; margin-top: -30px; text-align: center; font: 700 12px/1.3 var(--display, system-ui); letter-spacing: .1em; color: #ffd23f; text-shadow: 0 1px 4px rgba(0, 0, 0, .9); } #hotwire .hw-h.l { left: calc(22px + env(safe-area-inset-left, 0px)); } #hotwire .hw-h.r { right: calc(22px + env(safe-area-inset-right, 0px)); }
#hotwire .hw-h i { display: block; font-style: normal; font-size: 26px; line-height: 1; color: #fff; }`; document.head.appendChild(css);
  const el = document.createElement('div'); el.id = 'hotwire'; el.hidden = true;
  el.innerHTML = `<svg viewBox="-110 -110 220 220" aria-hidden="true">${[-1, 1].map(s => `<path class="trk" d="${arc(s, -HOT.span, HOT.span)}"/><path class="zon"/><path class="bar" pathLength="100" d="${arc(s, -HOT.span, HOT.span)}"/><g class="ndl"><circle r="11"/><text>${s < 0 ? 'L' : 'R'}</text></g>`).join('')}</svg>
<div class="hw-t">HOT-WIRE<small>Slide each thumb up or down to its green spot. Hold both there</small></div><div class="hw-h l"><i>↕</i>LEFT THUMB</div><div class="hw-h r"><i>↕</i>RIGHT THUMB</div><button class="hw-x">Get out</button>`;
  document.body.appendChild(el);
  const zon = el.querySelectorAll('.zon'), bar = el.querySelectorAll('.bar'), ndl = el.querySelectorAll('.ndl'), title = el.querySelector('.hw-t');
  const S = [{ s: -1, a: 0, tgt: 0, p: 0, id: null, y0: 0, a0: 0 }, { s: 1, a: 0, tgt: 0, p: 0, id: null, y0: 0, a0: 0 }];
  let done = null, t = 0, alarmed = false, beep = 0; const keys = new Set();
  const clampA = a => Math.max(-HOT.span, Math.min(HOT.span, a));
  function draw() { S.forEach((q, k) => { const p = pt(q.s, q.a); ndl[k].setAttribute('transform', `translate(${p[0]} ${p[1]})`); ndl[k].classList.toggle('in', Math.abs(q.a - q.tgt) < HOT.zone); bar[k].setAttribute('stroke-dasharray', `${(q.p * 100).toFixed(1)} 100`); }); }
  function finish(ok) { if (!done) return; const r = done; done = null; el.hidden = true; document.body.classList.remove('hotw'); keys.clear(); for (const q of S) q.id = null; r(ok); }
  el.addEventListener('pointerdown', e => { if (e.target.closest('.hw-x')) return; e.preventDefault(); const q = S[e.clientX < innerWidth / 2 ? 0 : 1]; q.id = e.pointerId; q.y0 = e.clientY; q.a0 = q.a; try { el.setPointerCapture(e.pointerId); } catch (err) { /* ok */ } });
  el.addEventListener('pointermove', e => { for (const q of S) if (q.id === e.pointerId) q.a = clampA(q.a0 + (e.clientY - q.y0) * HOT.sens); });
  const up = e => { for (const q of S) if (q.id === e.pointerId) q.id = null; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.querySelector('.hw-x').addEventListener('click', () => finish(false));
  addEventListener('keydown', e => { if (done) { keys.add(e.code); if (e.code === 'Escape') finish(false); } }); addEventListener('keyup', e => keys.delete(e.code));
  function run() {                                  // resolves true (engine started) or false (you got out)
    return new Promise(res => { done = res; t = 0; alarmed = false; beep = 0; title.classList.remove('alarm'); title.firstChild.textContent = 'HOT-WIRE';
      S.forEach((q, k) => { q.p = 0; q.id = null; q.tgt = (Math.random() < .5 ? -1 : 1) * (22 + Math.random() * (HOT.span - HOT.zone - 24)); q.a = clampA(q.tgt > 0 ? -30 - Math.random() * 20 : 30 + Math.random() * 20); zon[k].setAttribute('d', arc(q.s, q.tgt - HOT.zone, q.tgt + HOT.zone)); });
      draw(); el.hidden = false; document.body.classList.add('hotw'); });
  }
  function step(dt) {
    if (!done) return; t += dt;
    if (keys.has('KeyW')) S[0].a = clampA(S[0].a - HOT.key * dt); if (keys.has('KeyS')) S[0].a = clampA(S[0].a + HOT.key * dt); if (keys.has('ArrowUp')) S[1].a = clampA(S[1].a - HOT.key * dt); if (keys.has('ArrowDown')) S[1].a = clampA(S[1].a + HOT.key * dt);
    for (const q of S) q.p = Math.max(0, Math.min(1, q.p + (Math.abs(q.a - q.tgt) < HOT.zone ? dt / HOT.fill : -dt / HOT.drain)));
    if (!alarmed && t > HOT.alarm) { alarmed = true; title.classList.add('alarm'); title.firstChild.textContent = 'CAR ALARM'; if (D.alarm) D.alarm(); }
    if (alarmed) { beep -= dt; if (beep <= 0) { beep = .7; if (D.beep) D.beep(); } }
    draw(); if (S[0].p >= 1 && S[1].p >= 1) { if (D.started) D.started(); finish(true); }
  }
  return { run, step, cancel: () => finish(false), S, get active() { return !!done; }, HOT };
}

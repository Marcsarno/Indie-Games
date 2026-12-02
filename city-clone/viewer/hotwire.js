// Round 65 / 69. GTA 6's hot-wire shows two half circles over the car, L and R, one per stick, and you push both sticks until both halves fill and the engine starts.
// Round 69 (user: "it shouldn't be any challenge or game to it ... you just gotta put your fingers in a direction, you make it happen, you go"): there is nothing to find,
// nothing drains and there is no clock. Put a thumb on each half of the screen and slide it (the arrows suggest left thumb up, right thumb down, like twisting two wires,
// but any direction counts); each half fills with how far that thumb has moved, both full = the engine starts. Keyboard: W or S for the left half, an arrow key for the right.
export const HOT = { px: 70, key: 1.6 };            // pixels of thumb travel that fill a half; halves per second from a held key

export function createHotwire(D) {
  const R = 84, SPAN = 72, rad = d => d * Math.PI / 180;
  const pt = (s, a) => [(s * R * Math.cos(rad(a))).toFixed(1), (R * Math.sin(rad(a))).toFixed(1)];            // side s (-1 left, +1 right), angle a degrees (0 = middle of the half, + = down)
  const arc = (s, a0, a1) => { const p = pt(s, a0), q = pt(s, a1); return `M${p[0]} ${p[1]} A${R} ${R} 0 0 ${(a1 > a0) === (s > 0) ? 1 : 0} ${q[0]} ${q[1]}`; };
  const css = document.createElement('style'); css.textContent = `
#hotwire { position: fixed; inset: 0; z-index: 30; touch-action: none; user-select: none; -webkit-user-select: none; background: radial-gradient(circle at 50% 50%, rgba(8, 11, 16, 0) 22%, rgba(8, 11, 16, .62) 70%); color: #fff; font: 600 14px/1.25 var(--display, system-ui); }
#hotwire[hidden] { display: none; } body.hotw #chars, body.hotw #b-jobs, body.hotw #jobchip { visibility: hidden; } #hotwire svg { position: absolute; left: 50%; top: 50%; width: min(70vh, 62vw, 320px); transform: translate(-50%, -50%); overflow: visible; }
#hotwire .trk { fill: none; stroke: rgba(10, 14, 22, .78); stroke-width: 15; stroke-linecap: round; } #hotwire .bar { fill: none; stroke: #ffd23f; stroke-width: 9; stroke-linecap: round; } #hotwire .bar.full { stroke: #58d36b; }
#hotwire .ndl circle { fill: #fff; stroke: #111; stroke-width: 2.5; } #hotwire .ndl.full circle { fill: #8dff8d; } #hotwire .ndl text { font: 800 12px/1 system-ui; fill: #111; text-anchor: middle; dominant-baseline: central; }
#hotwire .hw-t { position: absolute; left: 0; right: 0; top: calc(10px + env(safe-area-inset-top, 0px)); text-align: center; font: 700 22px/1 var(--display, system-ui); letter-spacing: .14em; text-shadow: 0 2px 6px rgba(0, 0, 0, .8); }
#hotwire .hw-t small { display: block; margin-top: 6px; font: 600 13px/1.2 var(--display, system-ui); letter-spacing: .03em; color: #e8eaee; }
#hotwire .hw-x { position: absolute; left: 50%; transform: translateX(-50%); bottom: calc(12px + env(safe-area-inset-bottom, 0px)); min-width: 96px; min-height: 44px; padding: 0 16px; border-radius: 10px; border: 2px solid #c9ccd1; background: rgba(10, 14, 22, .8); color: #fff; font: 700 14px/1 var(--display, system-ui); letter-spacing: .08em; }
#hotwire .hw-h { position: absolute; top: 50%; width: 96px; margin-top: -34px; text-align: center; font: 700 12px/1.3 var(--display, system-ui); letter-spacing: .1em; color: #ffd23f; text-shadow: 0 1px 4px rgba(0, 0, 0, .9); } #hotwire .hw-h.l { left: calc(22px + env(safe-area-inset-left, 0px)); } #hotwire .hw-h.r { right: calc(22px + env(safe-area-inset-right, 0px)); }
#hotwire .hw-h i { display: block; font-style: normal; font-size: 34px; line-height: 1; color: #fff; animation: hwnudge 1s ease-in-out infinite; } #hotwire .hw-h.r i { animation-direction: reverse; } @keyframes hwnudge { 0%, 100% { transform: translateY(7px); } 50% { transform: translateY(-7px); } }`; document.head.appendChild(css);
  const el = document.createElement('div'); el.id = 'hotwire'; el.hidden = true;
  el.innerHTML = `<svg viewBox="-110 -110 220 220" aria-hidden="true">${[-1, 1].map(s => `<path class="trk" d="${arc(s, s < 0 ? SPAN : -SPAN, s < 0 ? -SPAN : SPAN)}"/><path class="bar" pathLength="100" d="${arc(s, s < 0 ? SPAN : -SPAN, s < 0 ? -SPAN : SPAN)}"/><g class="ndl"><circle r="11"/><text>${s < 0 ? 'L' : 'R'}</text></g>`).join('')}</svg>
<div class="hw-t">HOT-WIRE<small>Slide both thumbs</small></div><div class="hw-h l"><i>↑</i>LEFT THUMB</div><div class="hw-h r"><i>↓</i>RIGHT THUMB</div><button class="hw-x">Get out</button>`;
  document.body.appendChild(el);
  const bar = el.querySelectorAll('.bar'), ndl = el.querySelectorAll('.ndl');
  const S = [{ s: -1, p: 0, id: null, x0: 0, y0: 0, p0: 0 }, { s: 1, p: 0, id: null, x0: 0, y0: 0, p0: 0 }];      // p: 0..1 filled; the left half fills upward, the right half downward
  let done = null; const keys = new Set();
  function draw() { S.forEach((q, k) => { const a = (q.s < 0 ? 1 : -1) * SPAN * (1 - 2 * q.p), p = pt(q.s, a); ndl[k].setAttribute('transform', `translate(${p[0]} ${p[1]})`); ndl[k].classList.toggle('full', q.p >= 1); bar[k].classList.toggle('full', q.p >= 1); bar[k].setAttribute('stroke-dasharray', `${(q.p * 100).toFixed(1)} 100`); }); }
  function finish(ok) { if (!done) return; const r = done; done = null; el.hidden = true; document.body.classList.remove('hotw'); keys.clear(); for (const q of S) q.id = null; r(ok); }
  el.addEventListener('pointerdown', e => { if (e.target.closest('.hw-x')) return; e.preventDefault(); const q = S[e.clientX < innerWidth / 2 ? 0 : 1]; q.id = e.pointerId; q.x0 = e.clientX; q.y0 = e.clientY; q.p0 = q.p; try { el.setPointerCapture(e.pointerId); } catch (err) { /* ok */ } });
  el.addEventListener('pointermove', e => { for (const q of S) if (q.id === e.pointerId) q.p = Math.max(q.p, Math.min(1, q.p0 + Math.hypot(e.clientX - q.x0, e.clientY - q.y0) / HOT.px)); });
  const up = e => { for (const q of S) if (q.id === e.pointerId) q.id = null; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.querySelector('.hw-x').addEventListener('click', () => finish(false));
  addEventListener('keydown', e => { if (done) { keys.add(e.code); if (e.code === 'Escape') finish(false); } }); addEventListener('keyup', e => keys.delete(e.code));
  function run() { return new Promise(res => { done = res; for (const q of S) { q.p = 0; q.id = null; } draw(); el.hidden = false; document.body.classList.add('hotw'); }); }      // resolves true (engine started) or false (you got out)
  function step(dt) {
    if (!done) return;
    if (keys.has('KeyW') || keys.has('KeyS')) S[0].p = Math.min(1, S[0].p + HOT.key * dt); if (keys.has('ArrowUp') || keys.has('ArrowDown') || keys.has('ArrowLeft') || keys.has('ArrowRight')) S[1].p = Math.min(1, S[1].p + HOT.key * dt);
    draw(); if (S[0].p >= 1 && S[1].p >= 1) { if (D.started) D.started(); finish(true); }
  }
  return { run, step, cancel: () => finish(false), S, get active() { return !!done; }, HOT };
}

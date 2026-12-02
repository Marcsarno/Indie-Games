# Performance research (round 72, 2026-12-02)

What the user asked: "do a giant optimization research pass ... research tricks on how we can optimize performance."
Two parts: what our own game does each frame (measured), and what the three.js / iPhone Safari world says works (web research, sources at the end).
Nothing here has been measured on a real phone yet. The headless test machine has no real GPU, so it can count what is drawn and time the game code, but it cannot say how long a phone's GPU takes.
**To get real numbers: open the game with `?perf` on the end of the address** (`.../?world=arcade&perf`), drive for a minute, screenshot the small readout under the Jobs button
(frames a second, draw calls, resolution, milliseconds of game code, milliseconds of drawing). That one screenshot decides which of the steps below is worth doing first.

## 1. What our game draws (measured with `.work/perf72.js`, world `arcade`, Tesla, low chase camera)

"Draw call" = one instruction to the graphics chip to draw one piece. Phones choke on the number of calls long before they choke on the number of triangles. Rule-of-thumb budgets for phones: 100 to 250 a frame.

| Spot | Draw calls BEFORE round 72 | AFTER round 72 | of which shadow pass before -> after |
|---|---|---|---|
| Publix car park (start) | 558 | 437 | 201 -> 65 |
| Big junction A | 618 | 473 | 186 -> 89 |
| Big junction B | 549 | 455 | 149 -> 95 |
| 4-star chase | 948 (13 cars in view) | 758 (16 cars in view) | 333 -> 77 |

(Traffic is random, so the car counts differ between runs; the shadow column is the like-for-like part.)

Where the calls go (4-star chase, before): cars 404 (270 + 134 shadow), people 253 (136 + 117 shadow), instanced scenery (trees, lamps, props) 110, the player's own car 76, roads and ground about 50, merged buildings about 20.
- **A car is about 20 draw calls**: the body is 5 (one per material), then 4 wheels, 4 doors, 2 bumpers, hood, trunk, each separate so they can spin, open and fall off. The whole frame is only about 175,000 triangles, which is small. The problem is the count, not the detail.
- **A passer-by is about 7 calls** (rigid body parts on a skeleton), drawn again for shadows.
- **Every car and person material is `MeshPhysicalMaterial`**, the most expensive kind in three.js (2,441 of them). It comes from the Blender export (a "specular" setting). None of the costly extras (clear coat, sheen, glass) are on, so it is close to the ordinary "Standard" cost, but that is still the dear per-pixel lighting, on every pedestrian.
- Scene size: 8,254 objects, 5,020 of them re-positioned by three.js every frame whether they are visible or not; only about 2,500 are visible.
- Game code (physics, traffic, police, animation) is about 1 ms a frame on the test machine, so roughly 3 to 5 ms on a phone. Not the bottleneck.
- Settings: resolution capped at 2x and it steps down to 0.7x when below 27 fps (it never steps back up); shadow map 1024 on phones, soft filter; far plane 300 m with fog ending at 165 m.

## 2. Applied in round 72 (safe: same picture)

1. **One shadow per car.** A hidden merged copy of each car casts its shadow in one call instead of about 17 (`SHADG`, `shadow_proxy` in `makeCar`). Before/after picture `.work/r72/shadow_ab.jpg`: 162 pixels of 1.2 million differ.
   Trade-off: an open door or a fallen bumper does not change the shadow.
2. **People cast shadows only within 30 m** (`PEDSHADOW`). Past that the shadow is a couple of pixels.
3. **Hidden objects are no longer re-positioned every frame** (`MX`, a wrapper round three.js `updateMatrixWorld` that is only active while the frame is drawn; a hidden branch is fully refreshed when it is shown again). Kill switch: `?nomx`.
4. **`powerPreference: 'high-performance'` is no longer asked for on phones.** A WebKit bug (276959, fixed August 2024) made that setting plus antialiasing several times slower on iPhones; phones have one GPU, so there is nothing to gain from it.
5. **`?perf` readout** for measuring on the phone.

## 3. Ranked plan (not built; biggest expected win first)

1. **Measure on the phone with `?perf`.** If "draw" is the big number and it shrinks when the resolution drops, the phone is pixel-bound (do 4, 5, 6). If it does not, it is call-bound (do 2, 3).
2. **Far cars as one piece.** Past about 40 m (and while undamaged with doors shut) swap a car for a single merged mesh with baked colours: 20 calls -> 1 or 2. In the chase that is roughly 250 fewer calls. Can be built in the page at load, no Blender work. About half a day with tests.
3. **Car bodies as one material** (colours baked into the vertices in `vehicles.py` / `hero_cars.py`, paint kept re-colourable by a flag): 5 calls -> 1 or 2 for every near car too. Wheels of all cars as one instanced batch: 4 calls a car -> 1 for all cars.
4. **Cheaper materials for traffic and people** (Lambert instead of Physical; keep the shiny one for the player's car). Changes the look slightly, so it needs a side-by-side picture for the user first.
5. **Shadows**: plain filter instead of soft on phones, and refresh the shadow map every second frame. Needs a side-by-side picture.
6. **Resolution**: let it step back up when the frame rate recovers; treat a steady 30 fps as "Low Power Mode" rather than "slow" (iPhones cap pages at 30 in Low Power Mode).
7. **People**: update the animation of far ones every third frame; one mesh per person instead of 7 parts would need a re-export.
8. **Small things**: the per-frame `[...Object.values(allCars)]` list and a few other per-frame allocations; `renderer.sortObjects = false`; pre-compile shaders at load; the autodrive re-routes every 0.6 s (a full shortest-path search), fine on a laptop, worth timing on the phone.
9. **Loading only** (does not change frame rate): meshopt-compressed models, long cache headers.

## 4. What the research says (summary)

- **Draw calls**: each material on a mesh is its own call; merge materials (vertex colours or a palette texture), use `InstancedMesh` for repeated things (wheels), `BatchedMesh` (three r159+, uses `WEBGL_multi_draw`, in Safari since iOS 15) for many different shapes with one material, though forum measurements found it slower than a plain merged mesh in some cases, so test before trusting it.
- **Materials**: cost rises Basic < Lambert < Phong < Standard < Physical. Environment-map lighting on Standard is the usual phone killer. If the frame rate drops when objects fill the screen, the phone is pixel-bound.
- **Apple GPUs** (tile-based): draw opaque things first, then cut-out, then see-through; see-through sprites (smoke) cost every pixel they cover every time; "discard" in a shader defeats the chip's hidden-surface trick.
- **Shadows**: every caster is drawn twice. Fewer casters, a tight shadow box, a 1024 map, and not refreshing every frame are the standard savings; blob shadows for small movers. The soft filter is deprecated in three r182.
- **Resolution**: cap the pixel ratio at 2 (iPhones report 3; 2 is 56 % fewer pixels), change it rarely (each change re-allocates), and use two thresholds so it does not flip-flop.
- **People**: the cost is the per-character animation mixer and bone updates; update only the near, visible ones, stagger the rest.
- **JavaScript**: no per-frame allocations (garbage collection hitches), freeze matrices of things that never move, avoid reading back from the GPU.
- **Safari**: Low Power Mode caps at 30 fps; 120 Hz iPhones still give web pages 60; Safari reloads the tab when memory runs out, with no warning to the page.
- **Measuring**: Safari Web Inspector over USB (Timelines, Canvas tab) is the real tool; `renderer.info` for calls; shrink the resolution to tell pixel-bound from call-bound.

## Sources
PlayCanvas optimisation guidelines (developer.playcanvas.com/user-manual/optimization/guidelines); MDN WebGL best practices; discoverthreejs.com/tips-and-tricks; three.js docs for InstancedMesh, BatchedMesh, GLTFLoader and the migration guide (github.com/mrdoob/three.js/wiki/Migration-Guide);
three.js forum threads 24476 (draw calls), 8771 (multiple materials), 67324 (BatchedMesh slower than merged), 26854 (car visualisation), 13643 (mobile slowdowns), 58196 (many skinned meshes), 74262 (static matrices), 67687 (shadow caching after r164);
Apple WWDC 2020 session 10632 (tile-based GPUs); WebKit bugs 276959 (antialias + high-performance), 215745 (Low Power Mode 30 fps), 173434 (120 Hz), 300782 (tab reload on memory); webkit.org Web Inspector Timelines and Canvas pages;
gltf-transform.dev (palette, join, meshopt); drei PerformanceMonitor docs; caniuse WEBGL_multi_draw; github.com/RenaudRohlinger/stats-gl; github.com/BabylonJS/Spector.js.

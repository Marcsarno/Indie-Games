# Kids Tennis Game: Phase 1 Plan

Dec 3, 2026. Copied into the repo from the user's planning document.

## Concept

Recommendation: build a one-thumb, swipe-to-aim tennis game for ages 5–10, with auto-running characters, 2–3 minute matches and an original human-and-animal roster, shipped as a Godot 4 web build on Vercel.

Four design pillars:

1. **Instantly playable.** The character runs by itself. The player swipes to hit. First to 3–4 points wins.
2. **Depth to grow into.** Spin, lobs, charged special shots and six character archetypes give older kids something to master.
3. **Everybody wins something.** No fail states. A loss still earns stars, and every point ends in a celebration.
4. **Fully scripted pipeline.** Characters, court and animations are generated with Blender Python. A GitHub push builds and deploys the game to a Vercel URL that opens in iPhone Safari with no install.

## Core gameplay

The recommended loop is auto-run plus swipe-to-hit, on a slightly tilted top-down camera (about 60°), with a one-tap timing mode as the Easy setting.

| Control scheme | Pros | Cons | Verdict |
| --- | --- | --- | --- |
| A. Swipe to aim, character auto-runs | One thumb, fits portrait, aim is skill-based | Swipe precision, so it needs generous angle snapping | Recommended |
| B. Virtual joystick plus buttons | Familiar to console players | Thumbs cover the court, needs two hands, too hard at age 5 | Skip |
| C. Auto-move plus timing meter (Wii Sports style) | Easiest for ages 5–7 | Least depth | Easy mode inside A |

**Shots by gesture**

- Swipe up: flat shot. Swipe angle sets direction, swipe length sets power.
- Curved swipe: slice or topspin.
- Short tap: drop shot. Long swipe: lob.
- Hold, then release: charged shot. A special-shot gauge fills during rallies and stores up to two charges.

**Kid-friendly rules**

- The character always auto-runs to a visible landing ring. Ball, shadow and landing marker are oversized so a 5-year-old can read the ball.
- Wide hit window with a bonus for a perfect hit. After repeated misses, an adaptive assist widens the window.
- Matches are first to 3 or 4 points. A loss still earns stars.
- Touch targets are at least 2 cm. Tap and drag both work for the same menu action. Instructions use icons and voice, with almost no text.
- The tutorial is under about 60 seconds.

**Modes and progression**

- Quick Match, Tournament Cup (3 cups of 3 matches), Target Practice (hit rings for stars), co-op Rally Challenge, and pass-and-play on one phone.
- Stars unlock characters and courts. Coins buy cosmetics. No ads and no coin betting.
- Themed courts add simple gimmicks: a trampoline tile, a sticky puddle, a moving bumper.

## Physics

Use a custom kinematic ball, not Godot's RigidBody3D: tennis feel comes from tuned arcs, spin and assisted aiming, and a rigid-body solver adds jitter and fast-ball tunnelling on a tight WebAssembly CPU budget.

The ball is a plain Node3D, stepped in the fixed physics tick (60 Hz, or 120 Hz with a substep):

```
a = g - k_d |v| v + k_m (ω × v)
```

Integrate with semi-implicit Euler (velocity first, then position). On a court bounce, flip the vertical speed using the restitution value, scale horizontal speed by the surface friction, and apply a spin kick: topspin speeds the ball up, slice slows it and keeps it low. The net, lines and in/out calls are plain geometry tests, with no collision shapes.

**The arcade trick: a predictive arc solver.** For a target point T, a start point P and a chosen flight time t, solve for the launch velocity: v = (T − P) / t − ½ g t. Then correct for drag with 2–3 simulate-and-adjust passes. The same function draws the landing marker and drives the AI, so every shot is deterministic and replayable.

**Assisted hits.** The predicted landing spot lets the character auto-run to the ball. Swipe timing picks the hit quality, and the swipe direction picks a target that is clamped to the court and blended toward a good target (assist about 0.6–0.8 for kids).

| Parameter | Starting value |
| --- | --- |
| Gravity | 9.8 m/s² (try 12–14 for snappier arcs) |
| Ball radius | 0.033 m (render larger for readability) |
| Drag k_d | 0.01–0.02 |
| Magnus k_m | 0.002–0.005 |
| Bounce restitution | 0.75 |
| Court friction | 0.8 hard, 0.65 clay, 0.9 grass |
| Shot speed | 12–28 m/s by quality tier |
| Flight time | 0.8–1.0 s flat, 1.5–2.0 s lob |
| Hit windows | Perfect ±60 ms, Good ±150 ms, Early/Late ±250 ms |
| Court scale | About 70% of real size, so rallies feel fast on a phone |

These are starting values from common arcade-game practice, not sourced figures. Tune them in a test scene before building anything on top.

## Characters

Ten original characters, seven animals and three humans, cover six archetypes: all-around, power, speed, technical, tricky and defense. Each has four stats from 1 to 5: Speed, Power, Control and Spin.

Every character gets the same 12-point budget, so none is strictly better. That balance rule is a proposal, and the stat values are first drafts to playtest.

| Character | Type | Archetype | Speed | Power | Control | Spin |
| --- | --- | --- | --- | --- | --- | --- |
| Penny Puffin | Puffin | All-around | 3 | 3 | 3 | 3 |
| Barnaby Bear | Bear | Power | 2 | 5 | 2 | 3 |
| Zip the Hare | Hare | Speed | 5 | 2 | 3 | 2 |
| Mina | Human girl | Technical | 3 | 2 | 4 | 3 |
| Captain Pogo | Human boy in a hat | Defense, long reach | 3 | 3 | 4 | 2 |
| Luna Lynx | Lynx | Tricky, slice shots | 4 | 2 | 2 | 4 |
| Gus Gator | Alligator | Power, stamina | 2 | 5 | 3 | 2 |
| Kiki Koala | Koala | Defense | 2 | 2 | 5 | 3 |
| Professor Wobble | Elderly human, big moustache | Trick shots | 2 | 3 | 3 | 4 |
| Dash Dingo | Dingo | Speed, volleys | 5 | 3 | 2 | 2 |

The names and concepts are original ideas from the art research, so check each against trademark databases before committing. Every character uses the same skeleton and animations (see the art section), so animals play as upright toy-style characters, not four-legged runners.

## Art and Blender pipeline

Use one "chunky toy cel" style for everything, built entirely from Blender Python scripts, with all characters sharing one skeleton so animations are authored once.

**Style**

- Proportions: about 3 heads tall, head roughly 40% of body height, bean-shaped torso, stubby limbs, mitten hands, big round feet, oversized colorful racket.
- Faces: a small atlas of expressions (for example 4x4 faces in a 256x256 sheet), swapped by shifting UVs for happy, strain, win and lose.
- Color: 3–4 flat colors per character, baked as vertex colors or mapped to one shared palette strip.
- Shading: one cel shader with 2–3 light bands and a rim light, plus an inverted-hull outline (second material pass, front faces culled). It is cheap in WebGL2 and avoids costly post-processing.

**Starting budgets** (rules of thumb to confirm on a real iPhone, not benchmarks)

| Item | Target |
| --- | --- |
| Triangles per character | 2,000–3,500 |
| Bones, influences per vertex | 20–25 bones, max 4 influences |
| Textures | Under 1024 px, VRAM-compressed (ETC2/ASTC) for 3D |
| Draw calls per frame | Under 100, ideally under 50 |
| Whole scene | Under about 60k triangles |
| First download (.pck) | Under about 10 MB, hard cap 25 MB |
| Shadows | Blob quad under each character, no shadow maps |

**Pipeline**

1. A `build_char.py` script builds each character from primitives, modifiers and `bmesh` (one humanoid base with parameters for head, ears, tail, muzzle, belly, limb thickness, hat or hair and palette).
2. Vertex groups are assigned by region for deterministic skin weights, then the mesh is triangulated.
3. A second script keyframes the shared rig with `pose.bones[...].keyframe_insert`, producing named actions such as `idle-loop`, `run-loop`, `forehand`, `backhand`, `serve`, `smash`, `dive`, `win`, `lose`. About 14–16 clips at 24–30 fps.
4. Export with `blender --background --python build_char.py -- --id fox --out out/fox.glb`. Export one animations GLB and mesh-only character GLBs, so animations are not duplicated per character.
5. In Godot, load the animations into one shared AnimationLibrary, swap in the shared toon material through an import script, and add contact-frame method tracks on swing clips for hit timing.

**Gotchas.** Model characters facing −Y in Blender so they face +Z in glTF. Apply scale and rotation before export. The `-loop` and `-cycle` name suffixes make Godot import a clip as looping. Never export lights or cameras. Render headless contact sheets to check poses without opening the Blender GUI.

**Other assets.** Court, net, ball and four racket variants are simple generated geometry. Four starter themes, each a small prop atlas plus a gradient sky: beach, jungle, snow and candy. Particles use CPUParticles3D, which is safer on web. UI is built from Godot Control nodes with 48 px minimum touch targets. For audio, prefer CC0 sources (Kenney, filtered Freesound or OpenGameArt) or generate your own, and keep a license manifest in the repo.

## Tech stack and deployment

Build with Godot 4.7.x on the Compatibility renderer, export single-threaded, build in GitHub Actions, and deploy the finished static folder to Vercel with the Vercel CLI.

**Engine and web facts**

- Godot's web export targets WebGL 2.0 with the Compatibility renderer only. WebGPU is not supported, so Forward+ and Mobile renderers are unavailable on the web ([Godot docs](https://docs.godotengine.org/en/latest/tutorials/export/exporting_for_web.html)).
- Single-threaded export has been the default since Godot 4.3, needs no COOP/COEP headers, and the docs say it works well on macOS and iOS ([Godot 4.4 docs](https://docs.godotengine.org/en/4.4/tutorials/export/exporting_for_web.html)).
- Latest stable seen by the research agent: 4.7.2 (Aug 2026), with a 4.8 beta in testing. Pin a 4.7.x version for Phase 1.
- C# projects cannot export to the web in Godot 4, so use GDScript.

**iPhone Safari constraints to design around**

- Audio starts only after a tap, so the first screen is a "Tap to Play" splash. The phone's silent switch also mutes web audio.
- Safari has no Fullscreen API. Add to Home Screen gives a full-screen launch, and the game shows a "rotate to portrait" overlay in landscape because Safari cannot lock orientation.
- Memory is tight. Agent-found forum reports suggest tabs above roughly 300 MB can reload, so keep textures at 1024 px or smaller and load themes lazily.
- A Godot 4.7.1 web build failed on iOS 15.8 in a forum report, likely from WebAssembly SIMD. Plan on iOS 16 or newer and test on real devices.
- Use portrait base resolution 540x960 or 720x1280, stretch mode `canvas_items`, aspect `expand`, and read safe-area insets from CSS through `JavaScriptBridge`. Use `100dvh` in the HTML shell.

**Repo layout**

- `/project` holds the Godot project and `export_presets.cfg`.
- `/blender` holds the `bpy` generator scripts.
- `/web-shell` holds the custom HTML shell.
- `/.github/workflows` holds the CI workflow, and `vercel.json` goes in the deployed output folder.

**Deploy flow**

1. Push to a branch. GitHub Actions runs the `barichello/godot-ci` container (pinned to the Godot version).
2. Run `godot --headless --path project --export-release "Web" ../build/web/index.html`.
3. Copy `vercel.json` into `build/web`, then run `vercel pull` and `vercel deploy --prebuilt`. Pull requests get preview URLs, and `main` gets `--prod`.
4. Turn off Vercel's own Git auto-deploy for this project, because Vercel's build image does not include Godot.
5. Store `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` as GitHub secrets.

Starter `vercel.json`. The COOP/COEP headers are left out on purpose because single-threaded builds do not need them. Godot's output files are not hashed, so these headers use revalidation instead of long-lived caching:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "headers": [
    { "source": "/(.*).wasm", "headers": [
      { "key": "Content-Type", "value": "application/wasm" },
      { "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" } ] },
    { "source": "/(.*).pck", "headers": [
      { "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" } ] }
  ]
}
```

**Vercel Hobby limits that matter** ([Vercel limits](https://vercel.com/docs/limits), last updated Sep 2026)

| Limit | Hobby |
| --- | --- |
| Deployments per day | 100 |
| Static file upload (CLI) | 100 MB |
| Git org-owned repos | Not supported, so use a personal repo or a Vercel team |

Hobby is also meant for non-commercial use under Vercel's usual terms, which were not re-verified. If this ever becomes a paid or public product, plan on Pro. A Godot web build is typically 30–40 MB uncompressed, mostly the .wasm. Enable compression and build a custom export template with unused modules off to shrink it. The exact 4.7 build size and how Vercel treats pre-compressed `.br` files were not verified, so measure both in the first spike.

## Risks and what to validate first

The biggest unknown is how a 3D toon-shaded scene actually runs in iPhone Safari, so the first prototype should test that before any content is built.

| Risk | Why it matters | Mitigation |
| --- | --- | --- |
| iPhone memory limit and WebGL context loss | Safari can reload heavy tabs, which would look like a crash | Small VRAM-compressed textures, per-theme loading, test on real phones early |
| Frame rate with outline shader and skinned characters | Fill rate dominates on iPhone WebGL | One shared material, inverted-hull outline, blob shadows, render-scale fallback of about 0.75 |
| Older iOS versions | A forum report shows a WebAssembly failure on iOS 15.8 | Set a minimum of about iOS 16 and show a friendly unsupported message |
| Swipe feels imprecise for small hands | Core control for the whole game | Angle snapping, assist slider, Easy timing mode, test with real kids early |
| Silent switch mutes audio | Kids will think the game is broken | Add a visible mute-switch hint on the splash screen |
| First-load size | A 30–40 MB build is slow on cellular | Custom export template, compression, lazy-loaded themes |
| Procedural animation quality | Hand-coded poses need many iterations | Headless contact-sheet previews, a small clip list first, polish later |
| Hobby plan terms | Non-commercial use and no org-owned repos | Use a personal repo for now, revisit before any public launch |

**First spike (about one focused weekend):** one placeholder character, a flat court, the kinematic ball with the arc solver, and a swipe hit, exported to Vercel and played on a real iPhone. Record frame rate, load time and memory. Those numbers set the final budgets in the art section.

## Open decisions and Phase 2

Phase 2 should lock six decisions, then start the iPhone spike.

- **Camera:** tilted top-down (recommended for readability) or behind-the-baseline 3D (more like console tennis, harder to judge depth)?
- **Players:** single player versus CPU only, or also two players on one phone?
- **Minimum iPhone and iOS version:** is iOS 16 or newer acceptable?
- **Hosting plan:** Vercel Hobby with a personal repo for now, or a Pro or team setup from the start?
- **Game name and tone:** a working title, plus how silly versus sporty the characters and courts should feel.
- **Launch scope:** how many characters and courts the first playable version needs (suggestion: 4 characters, 2 courts, Quick Match only).

**Proposed Phase 2 steps**

1. Decide the open questions above.
2. Spike: placeholder character, court, kinematic ball and swipe hit, deployed to Vercel and tested on a real iPhone.
3. Set up the GitHub repo and the Actions-to-Vercel pipeline, with a preview URL on every pull request.
4. Build the shared Blender rig, one finished character and three animations (idle, run, forehand), and import them into Godot.
5. Tune the core loop (swipe, timing windows, assist) in a playtest, ideally with kids in the target age range.
6. Write a Phase 2 build plan with milestones, then scale to the full roster, courts and modes.

## Sources and confidence

Three research agents covered gameplay, art and physics/web tech. The Godot web export facts and the Vercel Hobby limits were re-checked directly; everything else below is as reported by the agents.

**Checked directly**

- Godot web export: Compatibility renderer only, single-threaded export default since 4.3 ([Godot docs](https://docs.godotengine.org/en/latest/tutorials/export/exporting_for_web.html), [4.3 progress report](https://godotengine.org/article/progress-report-web-export-in-4-3/), [4.4 docs](https://docs.godotengine.org/en/4.4/tutorials/export/exporting_for_web.html)).
- Vercel Hobby limits ([Vercel limits](https://vercel.com/docs/limits)).

**Reported by agents, not independently re-checked**

- Mario Tennis mechanics ([Mario Tennis Fever](https://mariowiki.com/Mario_Tennis_Fever), [Aces](https://www.mariowiki.com/Mario_Tennis_Aces), [Open](https://www.mariowiki.com/Mario_Tennis_Open), [Ultra Smash](https://www.mariowiki.com/Mario_Tennis:_Ultra_Smash)) and mobile tennis design ([Tennis Clash analysis](https://gameanalytics.com/blog/how-tennis-clash-scored-a-golden-set/)).
- Kids' UX guidance ([NN/g](https://www.nngroup.com/articles/children-ux-physical-development/), [Google](https://developers.google.com/building-for-kids/designing-engaging-apps)) and Wii Sports design ([Nintendo developer interview](https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-5-nintendo-switch-sports/)).
- Blender glTF export options ([Blender API docs](https://docs.blender.org/api/current/bpy.ops.export_scene.html)) and Godot import conventions ([Godot docs](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/node_type_customization.html)).
- iOS Safari issues from forum threads ([iOS 15.8 failure](https://forum.godotengine.org/t/html5-export-doesnt-work-on-ios-15-8/142529), [silent-mode audio](https://forum.godotengine.org/t/iphone-web-app-no-audio-in-silent-mode-using-4-3/77674), [mobile web stutter benchmarks](https://forum.godotengine.org/t/godot-4-web-export-stutters-on-mobile-its-probably-your-art-pipeline-not-your-code-31fps-to-60fps-benchmarks-inside/143268)).

**Estimates, to be validated:** all physics parameters, triangle, texture and download budgets, character stats, the "about one weekend" spike, and the Tennis Clash camera view, Wii Sports auto-move and Golf Clash details, which came from the agents' background knowledge and were not fetched.

# Phase 2: Build Plan

Dec 3, 2026. Copied into the repo from the user's planning document. `NOTES.md` lists where
the build has since differed from this plan.

## Decisions locked and working assumptions

| Decision | Choice | Status |
| --- | --- | --- |
| Camera | Tilted top-down, about 60° | Locked by the user |
| Players | Solo vs CPU, plus pass-and-play on one phone | Locked by the user |
| First playable | 4 characters, 2 courts, Quick Match only | Locked by the user |
| First four characters | Penny Puffin (all-around), Barnaby Bear (power), Zip the Hare (speed), Mina (technical, human) | Assumption, to confirm |
| First two courts | Stadium (blue hard court with orange surround, from the concept art) and Beach. Snow moves to a later release | Assumption, to confirm |
| Language | GDScript only, because C# cannot export to Godot web | Fact from the Godot docs |
| Minimum device | iPhone on iOS 16 or newer | Assumption, to confirm |
| Repo and hosting | Personal GitHub repo, Vercel Hobby for now | Assumption, to confirm |
| Kids' privacy | No accounts, no ads, no analytics, saves stay on the device | Recommendation |

One consequence of these choices: pass-and-play puts two players at opposite ends of one screen, so the camera angle becomes a setting. Solo play uses about 60°. Two-player mode uses a steeper angle (about 80–85°) so the far player's end is not tiny.

**Concept art (visual target, `Concept Art.png`)**

- The view is from behind the player's baseline, tilted high enough to show the whole court, with the far end clearly narrower. This matches the solo camera in this plan: about 60°, the player's end slightly closer.
- Blue hard court, white lines, orange run-off area, navy net with orange post caps, and stands plus a scoreboard at the far end. This becomes the Stadium court, the first court built.
- Chunky toy characters with big heads and soft lighting. Treat the soft look as the target and approximate it with the toon shader's soft light ramp and baked blob shadows, because real soft shading is too costly on iPhone web.
- Soft oval shadows sit under both characters and the ball, and a white ring on the court marks the landing spot. Both are already in this plan.
- The opponent is Penny Puffin with a teal headband, so add the headband to her design. The player is a girl with a ponytail seen from behind, in a coral shirt, navy shorts with a white stripe and white shoes. Use her as Mina, with a ponytail instead of buns.
- The concept shows no score or special gauge, so use the HUD layout in this plan.
- It is a concept, not a spec. Where it conflicts with the triangle, draw-call or outline budgets, the budgets win.

## Godot architecture

Keep the ball physics, shot solving and scoring in plain GDScript classes with no scene dependencies, so they can be unit tested headlessly and reused by both the player and the CPU opponent.

```text
project/
  project.godot, export_presets.cfg
  addons/gut/                  unit test framework
  autoload/   game.gd, save_store.gd, audio_bus.gd, web_platform.gd
  core/       ball_sim.gd, shot_solver.gd, scoring.gd, rng.gd   (no Node code)
  data/       characters/*.tres, courts/*.tres, difficulty/*.tres, shot_table.tres
  match/      match_controller.gd, ball.gd, player.gd, ai_controller.gd,
              swipe_detector.gd, hit_resolver.gd, camera_rig.gd, hud.gd
  scenes/     boot, menu, character_select, match, results
  art/        generated GLBs, toon shader, outline shader, UI theme
  web/        shell.html (custom HTML shell)
  tests/      GUT tests
```

**Autoloads** (always loaded): `Game` holds settings and the current selection; `SaveStore` wraps browser `localStorage` through `JavaScriptBridge` with a `user://` fallback; `AudioBus` caps simultaneous sounds at 8–16; `WebPlatform` reads safe-area insets, shows the portrait overlay and mute-switch hint.

**Scene flow:** Boot (Tap to Play) → Main Menu → Character Select → Match → Results → back to menu.

**Match state machine**

| State | What happens | Leaves when |
| --- | --- | --- |
| Intro | Short camera move, players walk on, skippable | Two seconds pass or the player taps |
| Serve | Server tosses the ball and hits once, no second serve | Ball is struck |
| Rally | Ball in play, players auto-run, hits resolve | A point-ending event happens |
| PointEnd | Celebration or groan, score update, serve switches | Two seconds pass |
| MatchEnd | Winner dances, stars awarded, results screen | Player taps continue |

A point ends on a second bounce on one side, a ball landing out, or a ball that hits the net and falls back. A serve that clips the net is simply replayed.

**Core pieces and how they connect**

- `SwipeDetector` turns touches into a shot intent: angle, length, curve, duration, and whether the finger was held.
- `HitResolver` combines the intent, hit timing and the character's stats into a shot spec: target point, flight time, spin and power tier.
- `ShotSolver` converts a shot spec into a launch velocity with the arc solver from Phase 1. `BallSim` then steps the ball each fixed tick.
- `AIController` produces the same kind of shot intent as a finger would, with deliberate errors, so both sides share one rule path.
- `Player` auto-runs to the predicted landing point and plays swing animations through an `AnimationTree`. `CameraRig` holds the tilt, height and field of view as parameters.

**Rules that keep it fast and testable**

- No `PhysicsBody3D` nodes at all. The ball is a `Node3D` stepped by `BallSim`, and the physics modules can be dropped from the custom export template.
- Fixed 60 Hz simulation tick, with all randomness from one seeded generator per match, so a match can be replayed from its seed.
- Characters and courts are `.tres` data files, not hard-coded, so adding a fifth character is data plus art.

**Stats to gameplay** (starting ranges, to tune in playtests)

| Stat (1–5) | Drives |
| --- | --- |
| Speed | Run speed, about 4.5–7.5 m/s, and how early the character reaches the ball |
| Power | Shot speed multiplier, 0.85–1.15 |
| Control | Size of the random aim error around the target, large at 1 and small at 5 |
| Spin | Strength of the topspin and slice kick on bounce |

## Controls, scoring and CPU opponent

Every number here is a first guess to tune in playtests. The structure matters more than the values.

**Swipe recognition**

| Gesture | Detected as | Result |
| --- | --- | --- |
| Touch down in your half, move over 40 px in under 300 ms, release | Swipe | Flat shot. Angle sets the aim, length sets power |
| Same swipe with a clear sideways bend | Curved swipe | Slice if bending one way, topspin the other |
| Touch and release in place, under 150 ms | Tap | Drop shot |
| Swipe longer than about 60% of the screen height | Long swipe | Lob |
| Hold at least 400 ms, then release or swipe | Charged shot | Stronger shot, spends one special charge |

- Aim angle snaps to the nearest of 5 lanes across the court, so a shaky small thumb still lands in a sensible place. The assist slider blends the final target toward the safest lane.
- Touch-cancel is treated as a release. Only the first touch in each player's half counts, so a stray palm does nothing.
- A swipe made slightly before the ball is in the ring is remembered for about 150 ms, which forgives early swipes.

**Serve:** a tap launches the toss, and a second tap near the top of the toss hits the ball. A larger window gives a normal serve and a smaller center gives a strong one. The CPU serves automatically.

**Scoring:** points count 1, 2, 3 (not tennis 15/30/40), first to 3 wins in the default match, with first to 4 as a longer option. No deuce. The server switches every point. Each point adds a rally count, and long rallies fill the special gauge.

**Special shot:** the gauge fills with good hits and perfect hits. It stores up to two charges. Each character gets one signature special (for example a fast flat smash for the bear, a curved shot for the lynx), with no quick-time prompt.

**CPU opponent**

The CPU uses the same shot pipeline as the player, so it can never cheat on physics. Difficulty comes from five numbers:

| Parameter | Easy | Medium | Hard |
| --- | --- | --- | --- |
| Reaction delay before moving | 350 ms | 200 ms | 100 ms |
| Run speed vs character stat | 80% | 95% | 105% |
| Aim error radius | Large | Medium | Small |
| Chance of choosing a hard-to-return shot | 10% | 30% | 55% |
| Chance of a perfect hit | 10% | 25% | 45% |

The game starts new players on Easy and moves up or down one level after a few matches based on win rate, so kids are not asked to choose. A headless simulation of 1,000 CPU-versus-CPU matches checks that the four archetypes win roughly evenly against each other.

## Camera, court and portrait layout

Start with a stylised court about 14 m long and 7 m wide, running up the screen, because a real-proportion court at 70% scale (about 16.6 m by 5.8 m) would leave nearly half of a portrait screen empty. This replaces the Phase 1 "about 70% of real size" note. The spike should compare both.

**Camera starting values**

| Setting | Solo | Pass-and-play |
| --- | --- | --- |
| Tilt from horizontal | About 60° | About 80–85° |
| Field of view | About 40° | About 40° |
| Framing | Whole court plus 1–2 m of run-off, player's end slightly closer | Whole court centered, both ends equal |
| Follow behavior | Fixed, with a small shake on smashes | Fixed |

The camera is fixed during a rally (no chasing the ball), because a moving camera makes a swipe's meaning harder for small children to predict.

**Screen zones in portrait**

- **Top strip:** score as large numbers, with each character's portrait. A pause button at top right, at least 48 px, kept at least 20 px away from every edge and inside the iPhone's safe area.
- **Court:** the middle of the screen, with the sky or backdrop visible beside it.
- **Swipe zone:** the whole lower half of the screen. Swipes cannot begin in the bottom 40 px, because swiping up from the bottom edge triggers the iPhone's home gesture.
- **Special gauge:** a large ring near the bottom center that glows when a charge is ready.

**Pass-and-play layout**

- Player 1 uses the bottom half and Player 2 uses the top half. Each half has its own swipe zone and gauge.
- Directions are relative to your own end: for the top player, "forward" is down the screen. The score is shown in the top strip for both, and the top player's gauge and hints are rotated 180°.
- Each half tracks its own first touch, so both kids can swipe at the same time.

**Menus and select screen:** buttons are large and icon-led. Character select is a 2x2 grid of cards (4 characters). Stats appear as four icon bars (shoe for speed, fist for power, target for control, spiral for spin), not numbers.

**Rendering settings to start with:** base resolution 720x1280, stretch mode `canvas_items`, aspect `expand`, Compatibility renderer, no real-time shadow maps, and a dynamic render-scale fallback of about 0.75 if the frame rate stays under 40 fps.

## Blender asset specs

The Blender side is a small Python library plus one JSON file per character or court, so a new asset is data, and every build is repeatable.

```text
blender/
  lib/        rig.py, character.py, anim.py, court.py, export.py
  chars/      penny.json, barnaby.json, zip.json, mina.json
  courts/     beach.json, snow.json
  build_all.py   validate.py   preview.py
```

**Shared rig** (24 bones, no finger bones): `root`, `hips`, `spine`, `chest`, `neck`, `head`, `upper_arm.L/R`, `forearm.L/R`, `hand.L/R`, `thigh.L/R`, `shin.L/R`, `foot.L/R`, `racket_attach` (child of the right hand), `tail1–3` and `ear.L/R`. Characters without a tail or ears keep those bones unweighted, so one skeleton fits everyone.

**Animation clips** (30 fps, 16 clips). The contact frame is where the ball is hit, and becomes a method track in Godot.

| Clip | Frames | Loops | Contact frame |
| --- | --- | --- | --- |
| idle-loop, ready-loop | 60, 40 | Yes | none |
| run-loop, sidestep-loop | 24, 24 | Yes | none |
| forehand, backhand | 30 each | No | 12 |
| drop, lob | 24, 30 | No | 10, 13 |
| serve-toss, serve-hit | 24, 24 | No | hit at 10 |
| smash | 36 | No | 16 |
| special | 48 | No | 24 |
| dive, getup | 36, 24 | No | none |
| win-loop, lose | 60, 48 | Loop on win | none |

**Character parameters** (one JSON file each): head scale, torso and belly size, limb thickness, ear type and size, tail type, snout or beak type, hat or hair, face atlas row, and a palette of 3–4 hex colors. The four first characters:

| Character | Build | Ears and tail | Face feature | Palette (main, second, accent) |
| --- | --- | --- | --- | --- |
| Penny Puffin | Round, medium | No ears, short tail | Large orange beak | `#2B2D42`, `#FFFFFF`, `#FF8C42` |
| Barnaby Bear | Wide, thick limbs | Round ears, stub tail | Short snout, red headband | `#8B5A2B`, `#D9B382`, `#E63946` |
| Zip the Hare | Slim, tall | Long ears, puff tail | Small snout | `#A8B5C9`, `#F4F4F4`, `#FFD23F` |
| Mina | Small, medium head | No ears or tail | Ponytail, skin tone from a set of 6 | `#2A9D8F`, `#F4A261`, `#264653` |

**Face atlas:** 4x4 grid of expressions in a 256x256 sheet: neutral, happy, effort, strain, surprised, win, lose, blink, plus spares.

**Courts and props**

- Stadium: blue hard court with an orange run-off area, white lines, navy net with orange post caps, stands and a scoreboard at the far end, green bushes and sky (see Concept art). Beach: sand-colored court, three palm trees, two umbrellas, beach balls and a wave strip as backdrop.
- Snow (later release): ice-blue court, pine trees, an igloo, a snowman and sparkles.
- Court lines are thin white quads, not textures, so they stay crisp at low resolution. The net is a low-poly grid mesh with two posts. The ball is an 80-triangle icosphere with a vertex-colored stripe. There are 4 racket variants.

**Exports:** one `anims.glb` with the rig and every clip and no mesh, one mesh-only `<id>.glb` per character, and one `<id>.glb` per court. Godot turns `anims.glb` into a shared animation library. The spike must confirm this works, because it is the least certain part of the pipeline.

**Validation script (`validate.py`)** fails the build on any of these: more than 3,500 triangles, more than 25 bones, more than 4 weights per vertex, unapplied scale or rotation, a character not facing the right way, a clip name missing from the table above, a looping clip whose first and last poses differ, or a character file over 400 KB. Building twice must give identical files, so changes show up cleanly in Git. A `preview.py` renders a contact sheet of each clip so poses can be checked without opening Blender's interface.

## Repo, CI/CD and environments

Every pull request builds the game, runs the tests, checks size budgets and gets its own Vercel preview URL to open on the iPhone. Merging to `main` publishes the production URL.

**Tool versions to pin**

- Godot 4.7.2. The godot-ci container's latest release is 4.7.2-stable ([GitHub Marketplace](https://github.com/marketplace/actions/godot-ci)), so the build container and the editor can match exactly.
- GUT 9.7.1 for unit tests. Its `godot_4_7` branch is the one for Godot 4.7.x ([GUT README](https://raw.githubusercontent.com/bitwes/Gut/main/README.md)).
- One Blender 4.x release, chosen when the build machine is set up, so generated files never change because of a Blender update.

**Top-level repo layout:** `project/` (Godot), `blender/` (generator scripts and JSON), `tools/` (size check, local server), `.github/workflows/`, `docs/` (these plans), and a `README` with the three commands a new contributor needs.

**Asset policy:** the generated GLB and PNG files are committed. They are small, and CI then needs only Godot, not Blender. A later optional job can rebuild assets with Blender and fail if the output differs from what is committed.

**Workflows**

| Workflow | Runs on | Steps |
| --- | --- | --- |
| `ci.yml` | Pull requests | Run GUT headless, export Web, check size gates, deploy a preview, comment the URL |
| `release.yml` | Push to `main` | Same steps, then deploy with `--prod` |

**Size gates (fail the build):** the `.pck` over 25 MB, or the whole build folder over 45 MB. These match the Phase 1 budgets, and the thresholds are placeholders until the spike measures a real build.

**Secrets:** `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` in GitHub. Turn off Vercel's own Git auto-deploy, since Vercel's build image has no Godot.

**Build stamp:** the short Git commit and build date are written into the HTML shell and shown small in the menu corner, so a playtester can say which build they were on.

**Hobby plan note:** Vercel allows 100 deployments per day on Hobby ([Vercel limits](https://vercel.com/docs/limits)), and every preview counts, so CI deploys only when a pull request is opened or updated, not on every push to every branch.

**Local commands to provide:** `assets` (rebuild Blender outputs), `test` (run GUT), `export-web`, and `serve` (a local server that sends the right file types). Testing on the iPhone uses the Vercel preview URL, which avoids local-network and HTTPS issues.

**Where the building will happen:** the planning workspace had neither Godot nor Blender, so it could not run the spike or the asset scripts. (The Claude Code cloud sessions that build the game can install both; see `NOTES.md`.)

## Milestones and exit criteria

Seven milestones, in order. The two riskiest things, iPhone performance and the Blender-to-Godot animation path, are tested in M0–M2 before any game content is built.

| Milestone | What gets built | Exit criteria | Size |
| --- | --- | --- | --- |
| M0 Pipeline hello-world | Repo, empty Godot project, CI, Vercel preview, custom HTML shell | Preview URL opens on a real iPhone, Tap to Play works, sound plays after the tap, layout respects safe areas | S |
| M1 Feel spike | Flat court, placeholder players, kinematic ball, arc solver, swipe hit, both court proportions and both camera angles | A child returns 5 balls in a row by swiping. Frame rate, load time and memory are recorded on the test iPhone | M |
| M2 Asset pipeline | Shared rig, one character (Penny), idle, run and forehand clips, toon and outline shaders, shared animation library | Character runs and swings in the web build with the contact-frame event firing, at the frame-rate target. Real triangle and size numbers replace the Phase 1 guesses | M |
| M3 Match loop | State machine, scoring, serve, CPU on Easy, HUD, placeholder celebrations | A full match to 3 points plays from start to finish against the CPU | L |
| M4 Content | 4 characters, 2 courts, all 16 clips, special shots, audio, menus, character select, results, saved stars | `validate.py` and all size gates pass in CI | L |
| M5 Pass-and-play and polish | Two-half layout, simultaneous touches, tutorial under 60 s, Easy timing mode, adaptive difficulty, settings | Two kids can play a match together without help | M |
| M6 Playtest and release | Kid playtests, device matrix, fixes, production deploy | The playtest and device criteria in the test plan are met | M |

Sizes are relative effort (S, M, L), not calendar estimates. Dates come after M1 and M2 show how fast the work goes.

**Gate before M3:** M1 and M2 must meet the frame-rate target on the test iPhone. If they do not, work down this fallback ladder one step at a time and re-measure: lower the render scale to about 0.75, remove the outline pass, cut character triangles, simplify the toon shader to flat shading, cut particle counts, and finally drop to a simpler fixed backdrop.

## Test plan

Three kinds of testing: automated tests for the simulation, a real-device checklist for iPhone Safari, and short playtests with kids.

**Automated tests (GUT, run in CI)**

- `BallSim`: the same seed gives the same path every time, a bounce loses a sensible amount of energy, and the ball is called out, in, or net correctly at the edges.
- `ShotSolver`: for every shot type and many target points, the ball lands within about 5 cm of the target.
- `SwipeDetector`: recorded touch sequences are classified as swipe, curve, tap, lob or hold, including edge cases such as touch-cancel and two fingers.
- `HitResolver`: the timing windows switch tier exactly at their boundaries.
- `Scoring`: the winner is decided at 3 or 4, the server alternates, and there is no deuce.

**Headless balance simulation:** 1,000 CPU-versus-CPU matches for each pair of the four archetypes. Target: no character wins more than about 65% against any other, and the typical rally lasts several shots, not one.

**Real-device checklist (every milestone from M0)**

- Frame rate, load time and memory on at least one older and one recent iPhone, both on the minimum iOS version or newer.
- Play in Safari and from Add to Home Screen.
- Phone mute switch on and off, low power mode, locking and unlocking the screen, switching apps and coming back, and rotating to landscape.
- A 10-minute continuous play session, watching for memory growth or a forced reload.
- Swipes near the screen edges, and two thumbs on the screen in pass-and-play.

**Kid playtests (M1, M3, M5, M6):** watch 3–5 children aged 5–10 with a parent present.

- Can they start a match without help in about 30 seconds?
- Do they return a ball in their first rally?
- Do they finish a match, and do they ask to play again?
- Where do they get stuck, and does a younger child need the Easy timing mode?
- Record only observer notes. The game itself collects no data.

**Release checklist:** asset license manifest complete, character names checked against trademark databases, no network requests other than loading the game files, saves work and stay local, and a short privacy note on the menu. If this ever becomes a public product aimed at children, check the kids' privacy and consumer rules that apply where it is offered; they have not been researched.

## Remaining questions

- **Which iPhone and iOS version will the user test on?** This sets the frame-rate target and confirms the iOS 16 minimum. A second, older iPhone would help.
- **Confirm the assumptions:** first four characters (Penny, Barnaby, Zip, Mina), first two courts (Stadium, Beach), and iOS 16 or newer.

**Can wait until later:** the game's name, music and sound effects approach, whether characters get voices, and a mascot or logo.

**Optional extra planning:** screen mockups for the menu, character select, match HUD and results; an audio plan; a longer-term progression and unlock design.

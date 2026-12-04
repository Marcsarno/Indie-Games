# Kids Tennis (working title)

A one-thumb, swipe-to-aim tennis game for ages 5-10. Godot 4.7.2, Compatibility renderer,
single-threaded web export, played in iPhone Safari. The full design is in `docs/PHASE1.md`
(concept, physics, characters, art pipeline) and `docs/PHASE2.md` (build plan, milestones,
test plan). `docs/Concept Art.png` is the visual target.

Play link: see "Deploy" below.

## Where it stands (Dec 3, 2026)

Done: M0 (pipeline) and M1 (feel spike), plus a basic match loop from M3.
Not started: M2 (Blender rig, real characters, toon and outline shaders), menus,
character select, pass-and-play, tutorial, music.

What is playable now:

- Tap to Play screen, then a match to 3 points against the CPU on the Stadium court.
- Serve: tap to toss, swipe (or tap) to hit. A missed toss is caught and retried, no fault.
- Rally: the character auto-runs to the ball. Swipe to hit. The ring under the player turns
  green while a swipe will connect. A white ring shows where each ball will land.
- Swipe angle picks one of 5 lanes, length picks depth and power, a curved swipe is topspin
  (bend right) or slice (bend left), a tap is a drop shot, a long swipe is a lob, hold then
  swipe spends a stored charge on a fast shot.
- Special gauge (bottom centre) fills on good and perfect hits and stores two charges.
- CPU on Easy, Medium or Hard. It uses the same resolver and solver as the player.
- Points count 1, 2, 3. The server switches every point. A loss still earns stars.
- Placeholder Mina (near) and Penny Puffin (far), built from primitives in code.
- Sounds are generated in code (`autoload/sfx.gd`), so there are no audio files yet.

## Still waiting on the user

The spike's whole point is numbers from a real iPhone, which only the user can get:
frame rate (shown bottom left with the render scale and build stamp), load time, whether
sound plays after the tap, whether the layout respects the notch and home bar, and whether
a child can return five balls in a row. Also still open from the plan: which iPhone and iOS
version, and confirmation of the first four characters and two courts.

## Run, test, build

```bash
python3 tools/setup_godot.py /opt/godot       # Godot 4.7.2 + web template; prints the binary path
ln -sf /opt/godot/Godot_v4.7.2-stable_linux.x86_64 /usr/local/bin/godot
godot --headless --path project --import      # once, and after adding scripts
godot --headless --path project -s tests/run_tests.gd   # 32 checks on the sim core
bash tools/export-web.sh                      # build/web
python3 tools/serve.py 8060 &                 # local server
node tools/play.cjs /tmp/shots                # plays a match in headless Chromium, saves screenshots
```

`tools/setup_godot.py` reads the one 10 MB web template out of the 1.3 GB template archive
with HTTP range requests. Every fresh cloud session needs it again (the container is wiped).

`tools/play.cjs` needs `debug=1` in the URL: the game then publishes its state to
`window.TENNIS` every frame, and the script taps and swipes with the mouse. Frame rates in
headless Chromium are software-rendered and mean nothing for the iPhone.

URL parameters for tuning on the phone: `diff=0|1|2`, `assist=0..1`, `points=N`, `cam=<tilt>`,
`fov=<deg>`, `cscale=<character size>`, `court=real` (real proportions at 70%), `seed=N`,
`debug=1`. Example: `?diff=1&cam=55&fov=50`.

## Deploy

Vercel project `kids-tennis` (team `marcsarno`, id `prj_kX0A78vN4EZ35MqhpgqOTgdnSUkV`),
connected to this repo with root directory `kids-tennis`. Vercel runs `bash build.sh`, which
downloads Godot and exports the game on Vercel's own build machine, so nothing built is
committed and no GitHub secrets are needed. `vercel.json` holds the build settings and the
`.wasm` / `.pck` headers. A push is skipped unless its last commit touches `kids-tennis/`.

Production follows `main`. To publish from another branch, use the Vercel MCP
`create_deployment` with `gitSource {type: github, org: Marcsarno, repo: Indie-Games,
ref: <branch>}` and `target: production`.

This replaces the plan's GitHub Actions + `vercel deploy --prebuilt` flow. Reasons: this
session cannot set GitHub secrets, and the 38 MB `.wasm` cannot be uploaded through the
Vercel connector. The Actions flow is still possible later if a `VERCEL_TOKEN` is added.

## Code map (`project/`)

- `core/` has no node code and is what the tests cover: `court_spec.gd` (sizes, in/out),
  `ball_sim.gd` (gravity, drag, Magnus, bounce, net; fixed 120 Hz steps, two per tick),
  `shot_solver.gd` (`solve` for a launch velocity, `predict` for landing and hit points),
  `hit_resolver.gd` (intent + timing quality + stats -> target, flight time, spin),
  `scoring.gd`.
- `match/match.gd` builds the scene and runs the state machine
  Boot -> Serve -> Toss -> Rally -> PointEnd -> MatchEnd. `swipe_detector.gd` (touches ->
  intent; `classify` is static and tested), `ai_controller.gd`, `player.gd` (placeholder
  body, auto-run, code-driven swing), `ball.gd`, `camera_rig.gd` (fits the court to any
  portrait size), `court_view.gd` (Stadium court), `hud.gd`, `look.gd` (shared materials).
- `autoload/game.gd` holds every tuning table: difficulty rows, character stats, hit
  windows, reach, camera defaults. `sfx.gd` makes the sounds. `web_platform.gd` reads the
  safe-area insets from CSS.
- `web/shell.html` is the HTML shell: loading bar, rotate-to-portrait overlay, an
  unsupported-browser message, and the build stamp.
- The main scene is `scenes/main.tscn`, one node with `match.gd`; everything else is made in code.

Side 0 is the player at z > 0, hitting towards -z. Side 1 is the CPU. Y is up.

## Where the build differs from the plan, and why

- **Characters are drawn 1.7x life size** (`Game.char_scale`) and the ball is drawn at 0.2 m
  while it is simulated at 0.09 m. The concept art has the same oversized look, and at true
  size the players were about 50 px tall on a phone.
- **Camera**: tilt 60 degrees as locked, field of view 48 instead of 40. That gives the far
  end the narrower look of the concept art while the court still fills the screen.
- **Gravity 12**, not 9.8 (the plan suggested trying 12-14).
- **Hit window** is per difficulty (`early`, `late`, `qscale` in the difficulty rows): on
  Easy a swipe counts from 0.60 s before the ideal moment to 0.30 s after, which is most of
  the ball's flight towards you. The first swipe in the window is the one that counts, and
  an early swipe is held until the ball is 0.10 s away, so the racket still meets the ball
  near the player. Quality comes from when the finger swiped: perfect +-0.07 s and good
  +-0.16 s, times `qscale` (1.4 on Easy). After two missed balls in a row the window widens
  (up to 1.6x). Much wider than the plan's numbers on purpose: with the plan's +-0.25 s the
  ring was green for too short a time to react to.
- **Easy is slower**: each difficulty has a `pace` that stretches every flight time (1.22 on
  Easy), and a `fumble` chance that the CPU swings and misses a ball it reached (22% on Easy,
  more against perfect or charged shots, and rising through a long rally). Without it the
  Easy CPU returned 17 balls in a row.
- **With assist at 0.5 or more the player cannot hit out.** Targets are clamped inside the
  lines. The CPU has no clamp, so its misses are real.
- **Swipes have no time limit** (the plan said under 300 ms), and a lob is a swipe over 50%
  of the screen height instead of 60%.
- **Serve**: any landing in the opponent's court is good; there are no service boxes yet.
- **Tests** use a small runner (`tests/run_tests.gd`) instead of GUT, because GUT could not
  be downloaded in the build session. The assert style is the same.
- **Bounce contact is exact**: the ball is moved back to the contact point inside the step.
  Without that, landing spots were quantised by up to 20 cm and the solver could not hit
  its 5 cm target.

## Next steps

1. Get the iPhone numbers from the user and tune hit windows, pace and camera from them.
2. M2: shared Blender rig, Penny, three clips, toon and outline shaders, shared animation
   library in Godot. `gobble-kitchen/scripts/setup-blender.sh` installs headless Blender 4.2.
3. Headless CPU-versus-CPU balance simulation (needs the match rules moved out of
   `match.gd` into a node-free class).
4. Menus, character select, results with saved stars, pass-and-play, tutorial.

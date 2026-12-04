# Kids Tennis (working title)

A one-thumb, swipe-to-aim tennis game for ages 5-10. Godot 4.7.2, Compatibility renderer,
single-threaded web export, played in iPhone Safari. The full design is in `docs/PHASE1.md`
(concept, physics, characters, art pipeline) and `docs/PHASE2.md` (build plan, milestones,
test plan). `docs/Concept Art.png` is the visual target.

Play link: see "Deploy" below.

## Where it stands (Dec 4, 2026)

Done: M0 (pipeline), M1 (feel spike), a basic match loop from M3, and most of M2: the
full roster of ten is rigged, animated and in the game. Three are the user's own models
(Mina, Barnaby Bear, Penny Puffin); seven were modelled here from the user's concept
turnarounds (Zip the Hare, Captain Pogo, Luna Lynx, Gus Gator, Kiki Koala, Professor
Wobble, Dash Dingo). The title screen has a character picker. See "Characters" below.
Added later the same day at the user's request ("give me the new version"): a ladder of
nine opponents that gets a little harder with every win, a controls menu with three ways
to move (auto-run, tap where to run, on-screen joystick), a pause button, saved progress,
and a CPU that is seen to swing and miss. See "Ladder, controls and the CPU's misses".
Not started: pass-and-play, tutorial, music, the second court.

What is playable now:

- Title screen with the character picker: the chosen character stands in front of the
  court with its name and four stats, the arrows either side step through all ten, a tap
  anywhere else starts. Under the title a row of nine dots shows the ladder (stars for
  matches won) and names the next opponent; the gear opens the controls menu. Then a
  match to 3 points against that opponent on the Stadium court. After a match a tap
  starts the next one (or the same one again after a loss); MENU goes back to the title.
- The very first tap on a new device opens the controls menu before the first match.
- Serve: tap to toss, swipe (or tap) to hit. A missed toss is caught and retried, no fault.
- Rally: swipe to hit. The ring under the player turns green while a swipe will connect.
  A white ring shows where each ball will land. How the character gets to the ball is the
  player's choice: AUTO (runs by itself, the default), TAP (tap the court to run there) or
  STICK (joystick in a bottom corner, swipe with the other thumb).
- Swipe angle picks one of 5 lanes, length picks depth and power, a curved swipe is topspin
  (bend right) or slice (bend left), a tap is a drop shot, a long swipe is a lob, hold then
  swipe spends a stored charge on a fast shot.
- Special gauge (bottom centre) fills on good and perfect hits and stores two charges.
- The CPU's level is a number from 0 (Easy) to 2 (Hard) that blends the difficulty rows;
  the ladder sets it. It uses the same resolver and solver as the player.
- Points count 1, 2, 3. The server switches every point. A loss still earns stars.
- The opponent comes from the ladder and is named at the start ("MATCH 3", "VS LUNA").
  `?p1=gus&p2=kiki` sets the starting pick and fixes the opponent (such a match does not
  count for the ladder). The stats shown are the plan's first drafts; only Speed changes
  play so far.
  Each has nine clips: idle, ready, run, forehand, backhand, serve toss, serve hit, win, lose.
  The swing starts before the ball arrives so the racket meets it, and the player picks
  forehand or backhand from the side the ball is on.
- Sounds are generated in code (`autoload/sfx.gd`), so there are no audio files yet.

## Still waiting on the user

The camera tilt (see "Next steps", item 2). And numbers from a real iPhone, which only the user can get:
frame rate (shown bottom left with the render scale and build stamp), load time, whether
sound plays after the tap, whether the layout respects the notch and home bar, and whether
a child can return five balls in a row. Also still open from the plan: which iPhone and iOS
version, and confirmation of the first four characters and two courts.

## Ladder, controls and the CPU's misses

**Ladder** (`Game.LADDER`, `match_level`, `record_result`): the nine characters other than
the player's own, gentlest first (Penny, Kiki, Mina, Barnaby, Wobble, Pogo, Gus, Luna, Zip,
Dash). A win moves one step up and each step is 0.2 of a difficulty row harder, so match 1
is Easy, match 6 is Medium and match 9 is 1.6. A loss repeats the same opponent 0.1
easier (at most 0.3). Beating all nine shows CHAMPION, counts a cup and starts again 0.3
harder. Stars from every match add up (top left of the title). This replaces the plan's
"move up or down a level by win rate".

**Saved** in the browser's `localStorage` under `kids-tennis-v1` (a file in `user://`
outside the browser): ladder step, cups, losses in a row, stars, move mode, stick side,
sound, chosen character, and that the controls menu has been seen. A `move=` or `rung=`
in the page address turns saving off for that visit, so tests do not write over it.

**Controls menu** (`hud.gd`: `show_options`, `_opt_layout`, `_draw_options`; `match.gd`:
`_open_options`, `_options_tap`): three cards for the move mode, stick side (left or
right), sound on or off, "start the ladder over" (two taps), DONE. Opened by the gear on
the title, by the pause button in a match (the game pauses; "quit this match" is there),
and by itself on the first visit. While the tree is paused the HUD, the touch reader and
the sounds keep running (`PROCESS_MODE_ALWAYS`); the debug hook hangs off the tree's
`process_frame` signal for the same reason.

**Moving by hand** (`match.gd`: `_manual`, `_tap_move`, `_stick_to`; `player.gd`: `drive`,
`bounds`):
- A green ring with two footprints marks where to stand for the coming ball. The rule is
  what is drawn: the player can return the ball when standing inside that ring
  (`REACH_MANUAL`), and only then does the ring under the player turn green.
- TAP: a tap during a rally runs to that spot on the player's own half. A tap within
  2.2 m of the landing ring, the green ring or the ball's hit point goes to the green
  ring, so a child who taps the white ring still ends up in the right place. Because a
  tap now means "run", the drop shot in this mode is a swipe pulled back towards
  yourself (that swipe is a drop shot in every mode; a tap still is one in AUTO and STICK).
- STICK: a touch within 175 px of the stick takes hold of it and only that finger moves
  it; any other finger swipes as usual (checked with two real touch points). Arrow keys
  work too. The stick sits bottom left, or bottom right from the menu.
- After a shot the player stays put (in AUTO they run back to the middle).
- Against a player who moves by hand the CPU's ordinary shots are spread over 60% of the
  court's width at level 0 and 95% at level 2, instead of landing next to the player.
  Without that there was nowhere to run: the first test bot won without moving once.
- Until the player has moved once in a match the hint says "TAP WHERE TO RUN!" or
  "DRAG THE STICK!".
- Open question: the standing spot is usually behind the baseline at the bottom edge of
  the screen, a long way from the white landing ring, and partly under the special gauge.

**The CPU's misses** (`ai_controller.gd`: `fumble`, `whiff_dt`, `whiff_off`): a fumble used
to be a swing at exactly the right moment from the right spot, so the ball went through
the racket. Now the CPU runs to a spot 0.5 to 0.9 m too far from the ball and swings 0.2
to 0.3 s late (two times in three) or early, with a whoosh, so the ball is seen to go
past. A ball it cannot reach it still runs for and swings at. It does not swing at balls
that are going out or into the net. `?fumble=1` makes every reached ball a fumble, to
look at it.

## Characters

The user supplied the models on Dec 4, 2026 (`blender/sources/`: GLBs, their own build
scripts and reference renders) and set them as the quality floor: the game may not look
worse than those renders. They arrive static: separate named parts, no rig, no animation.

On the same day the user sent seven concept turnarounds ("more character ideas"; kept in
`blender/sources/concepts/`). `blender/make_models.py` models those seven in code and
writes them in the same form as the supplied ones: `blender/sources/generated/<id>.glb`
(static, named parts, racket under its own grip pivot) plus the matching
`blender/chars/<id>.json`. From there they take the same road as the user's three.

```bash
blender42 -b --disable-autoexec --python blender/make_models.py -- --shots /tmp/turn
```

- The body is one shared build with a `stocky` setting: 0 is Mina's measurements, 1 is
  Barnaby's (read from the user's own build script), and stockier characters stand lower
  the same way Barnaby does. Limbs and sneakers are thicker than Mina's because the
  concepts are chunkier.
- Each character adds its own head function (`head_gus`, `head_luna`, ...) and options:
  T-shirt or tank top, collar, sneakers or bare paws, shorts stripe, wristband.
- `lib/model.py` has the shapes: `ball` (ellipsoid, can be squared off or given bumps, e.g.
  the gator's eye ridges), `loft`, `limb`, `tube` (tails, moustache, smiles), `blade`
  (ears), `shell` (a pad of clay lying on the head: hair, the cap), `ring`, `weld` (the
  user's remesh-and-smooth join for arm+hand, leg+paw, jersey+sleeves), and `Surf`, which
  finds the head's surface so eyes, brows and smiles sit on it instead of being placed by
  hand.
- `--shots` renders front, three-quarter and back pictures in the same studio as the
  user's renders, to hold next to the concept sheet.
- To add a character: add a head function and a `ROSTER` entry there, a row in
  `Game.CHARACTERS`, and copy a `.glb.import` file (delete its `uid` line).

`blender/build_all.py` turns each source model into a game character. Nothing is modelled
by hand, so a character from a supplied model is a new `blender/chars/<id>.json` and one
command:

```bash
bash ../gobble-kitchen/scripts/setup-blender.sh     # headless Blender 4.2 as `blender42`
blender42 -b --disable-autoexec --python blender/build_all.py
blender42 -b --disable-autoexec --python blender/build_all.py -- --only mina \
    --preview /tmp/pv --clips "forehand:5,9,12"     # Cycles pictures of single poses
```

- `chars/<id>.json`: joint positions, and a rule per part name saying which bones move it
  (`rigid`, `side`, `arm`, `leg`, `jersey`, `shorts`). The racket hangs off its own bone.
- `lib/rig.py`: one 19-bone skeleton for everyone. Every bone points straight up, so every
  rest rotation is the identity in Blender, glTF and Godot.
- `lib/character.py`: skin weights by rule, extra edge rings at the knees, baked soft
  shading (ambient occlusion by ray casts, kept apart per body part so it stays true when
  limbs move), everything joined into one mesh with one material. Triangle counts are kept
  (Mina 10.7k, Barnaby 10.1k, Penny 4.0k; the generated seven are 10.6k to 11.6k, limit
  12k); nothing is decimated.
- `lib/clips.py`: the nine clips, written once as pose tables in the character's own terms
  (which way each arm segment points, where the feet stand, how far the hips drop) and
  solved per character, legs by two-bone IK. The same table works on all ten bodies.
- Output: `project/art/chars/<id>.glb` (mesh, skeleton, clips) and `clip_table.gd`, which
  tells the game each clip's length and where and when a swing meets the ball.

In Godot: `art/chars/character.gdshader` (vertex colour is the base colour, its alpha the
baked shading, UV.x marks glossy parts; wrapped soft light, a rim, no outline, to match
the clay look of the renders), `match/player.gd` (model, clips, run facing),
`match/spring_bones.gd` (ponytail, tail and ears lag and swing; those bones are not keyed).
The `.glb.import` files are committed because they turn off LODs and track stripping.

Things that were not obvious:

- Godot decodes vertex colours from sRGB by itself. The colours are therefore stored
  sRGB-encoded (which also avoids banding in the dark navy) and the shader must not
  decode them again; doing so made everything dark and oversaturated.
- Godot drops the `-loop` suffix from clip names on import (`idle-loop` becomes `idle`).
- Blender's glTF export uses the scene frame rate, so the scene is set to 30 fps.
- A mesh attribute reference goes stale as soon as another attribute is added; fetch it
  again by name.

Checking the look: `node tools/view.cjs <dir> "name=viewer=mina,barnaby,penny&clip=forehand&t=0.3&yaw=15"`
opens the character viewer (`match/viewer.gd`) in the web build and saves a picture.
`?speed=0.3` slows the whole game for looking at swings.

## Run, test, build

```bash
python3 tools/setup_godot.py /opt/godot       # Godot 4.7.2 + web template; prints the binary path
ln -sf /opt/godot/Godot_v4.7.2-stable_linux.x86_64 /usr/local/bin/godot
godot --headless --path project --import      # once, and after adding scripts
godot --headless --path project -s tests/run_tests.gd   # 32 checks on the sim core
bash tools/export-web.sh                      # build/web
python3 tools/serve.py 8060 &                 # local server
node tools/play.cjs /tmp/shots                # plays a match in headless Chromium, saves screenshots
node tools/play-modes.cjs /tmp/m "debug=1&seed=3&move=tap"    # a match moving by taps (or move=stick)
node tools/ladder-check.cjs /tmp/l "debug=1&seed=21&points=2" # two wins, then a loss: who and how hard
node tools/menu-check.cjs /tmp/menu           # first visit, every menu control, pause, quit, reload
node tools/two-finger.cjs                     # joystick held by one finger while another serves
```

`tools/setup_godot.py` reads the one 10 MB web template out of the 1.3 GB template archive
with HTTP range requests. Every fresh cloud session needs it again (the container is wiped).

`tools/play.cjs` needs `debug=1` in the URL: the game then publishes its state to
`window.TENNIS` every frame, and the script taps and swipes with the mouse. Frame rates in
headless Chromium are software-rendered and mean nothing for the iPhone.

URL parameters for tuning on the phone: `diff=0..2` (where the ladder starts, may be a
fraction), `move=auto|tap|stick`, `rung=0..8` (ladder step), `fumble=1`, `assist=0..1`, `points=N`, `cam=<tilt>`,
`fov=<deg>`, `cscale=<character size>`, `court=real` (real proportions at 70%), `seed=N`,
`debug=1`, `p1=` and `p2=` (any id in `Game.CHARACTERS`), `speed=<time scale>`,
`viewer=<ids>` with `clip=`, `t=`, `yaw=`, `pitch=`, `dist=`. Example: `?diff=1&cam=55&fov=50`.

`speed=` used to slow the players and the clocks but not the ball (the ball took a fixed
two steps per tick), which made the CPU look frozen in slow motion. The ball now takes as
many steps as the tick's length allows, so slow motion is true to the game.

Filming: screenshots are too slow to catch a swing. Record the page instead
(`recordVideo` on the Playwright context) and cut frames out with `ffmpeg`.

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
  intent; `classify` is static and tested; `touched` reports every touch first, and a
  listener that uses it for a button or the joystick sets `eat` so no swipe starts;
  `dragged` and `released` report the touches that are not the swipe), `ai_controller.gd`,
  `player.gd` (rigged model, clips, auto-run or `drive`), `spring_bones.gd`, `viewer.gd`, `ball.gd`, `camera_rig.gd` (fits the court to any
  portrait size), `court_view.gd` (Stadium court), `hud.gd`, `look.gd` (shared materials).
- `autoload/game.gd` holds every tuning table: difficulty rows, character stats, hit
  windows, reach, camera defaults, the ladder and the saved settings. `sfx.gd` makes the sounds. `web_platform.gd` reads the
  safe-area insets from CSS.
- `web/shell.html` is the HTML shell: loading bar, rotate-to-portrait overlay, an
  unsupported-browser message, and the build stamp.
- The main scene is `scenes/main.tscn`, one node with `main.gd`, which starts the match or
  the character viewer; everything else is made in code.

Side 0 is the player at z > 0, hitting towards -z. Side 1 is the CPU. Y is up.

## Where the build differs from the plan, and why

- **Clips are baked into each character's file**, not kept in one shared animation
  library. They are still written once: the build solves the same pose tables for each
  body, which fits each character better than replaying one set of bone angles would.
- **No outline and no hard toon bands.** The user's reference renders are soft and matte,
  so the shader copies that.
- **Standing spot**: a player now runs to where the chosen swing puts the racket on the
  ball (about 1.2 m to the side and 1 m behind it at this character size), and the ball
  is hit at the top of its bounce or 0.4 m past the baseline, whichever comes first.
  A player who does not get all the way there can still return any ball within the old
  reach distance, so the game is as forgiving as before.
- **Serve**: the ball is held in the free hand, tossed to where the serve swing meets it,
  and hit 0.1 s after the swipe so the racket is seen to arrive.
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

- **A joystick**: the plan's control table says "Skip" for a virtual joystick (thumbs cover
  the court, two hands, too hard at age 5). It is built anyway, as one of three choices,
  because the user asked for it; AUTO stays the default.

## Next steps

1. Get the iPhone numbers from the user and tune hit windows, pace and camera from them.
   Two skinned 10k-triangle characters are new since the last numbers, and the download
   now carries ten of them (the whole `.pck` is 2.1 MB; the 38 MB engine file is unchanged).
2. Camera: at the planned 60 degree tilt the near player is mostly the top of a head. 52
   shows the new models much better (`?cam=52`). Waiting for the user to choose.
3. Characters: faces do not change yet (no blink, no mouth shapes); swing height does not
   follow the ball's height. The generated seven keep the rest pose of the user's models
   (arms down), not the raised racket of the concept sheets. Power, Control and Spin are
   shown in the picker but only Speed is wired into play. The names are the plan's and
   still need the trademark check the plan asks for.
4. Headless CPU-versus-CPU balance simulation (needs the match rules moved out of
   `match.gd` into a node-free class).
5. Pass-and-play, tutorial. Stars are saved and counted but buy nothing yet: unlocking
   characters with them is not built.
6. Moving by hand needs a real child's hands: whether the green ring at the bottom edge
   is findable, whether the higher ladder steps are still playable with TAP, and whether
   the joystick should float under the thumb instead of sitting in a corner.

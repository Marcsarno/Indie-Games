# Kids Tennis (working title)

A one-thumb, swipe-to-aim tennis game for ages 5-10, made first for an 8-year-old (the
user's correction of the plan's age 5, Dec 4, 2026). Godot 4.7.2, Compatibility renderer,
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

Second round the same day ("Camera is ok as is now. Same names as plan. Upgrade the court
to look better. Do all the things"): the camera stays at tilt 60 and the names stay as in
the plan. Added: a richer Stadium and a second court (Beach); a practice rally and picture
hints; stars unlock characters and the Beach; service boxes and faults; a walk-on intro,
a win celebration and music; pass-and-play for two children on one phone; low and high
swings, a racket-up idle, blinking, thicker limbs; a floating joystick; a balance
simulation, which led to a gentler ladder; then, at the user's next request, a lower
camera (45 degrees instead of 60). See "Second round" below. Before and after
pictures are in `docs/shots/`.

Third round the same day ("The game is for an 8 year old, not 5. I like the ideas, but I
do want the characters slightly smaller, and I do want the courts, net to be more
detailed. I like your other ideas. Let's do it"): smaller characters, a detailed net, more
detailed court surfaces, and a camera that slides sideways with the player. See "Third
round" below.

What is playable now:

- Title screen with the character picker: the chosen character stands in front of the
  court with its name and four stats, the arrows either side step through all ten (a
  locked one is a dark shape with the stars it needs), a tap anywhere else starts. A court
  button switches Stadium and Beach, a 2P button turns on pass-and-play. Under the title a row of nine dots shows the ladder (stars for
  matches won) and names the next opponent; the gear opens the controls menu. Then a
  match to 3 points against that opponent on the Stadium court. After a match a tap
  starts the next one (or the same one again after a loss); MENU goes back to the title.
- The very first tap on a new device opens the controls menu, then a practice rally.
- Serve: tap to toss, swipe (or tap) to hit, into the glowing service box diagonally
  across. A serve outside it is a FAULT; a second fault loses the point. A missed toss is
  caught and retried, no fault.
- Rally: swipe to hit. The ring under the player turns green while a swipe will connect.
  A white ring shows where each ball will land. How the character gets to the ball is the
  player's choice: AUTO (runs by itself, the default), TAP (tap the court to run there) or
  STICK (a joystick that comes to the thumb in a bottom corner, swipe with the other thumb).
- Swipe angle picks one of 5 lanes, length picks depth and power, a curved swipe is topspin
  (bend right) or slice (bend left), a tap is a drop shot, a long swipe is a lob, hold then
  swipe spends a stored charge on a fast shot.
- Special gauge (bottom centre) fills on good and perfect hits and stores two charges.
- The CPU's level is a number from 0 (Easy) to 2 (Hard) that blends the difficulty rows;
  the ladder sets it. It uses the same resolver and solver as the player.
- Points count 1, 2, 3. The server switches every point. A loss still earns stars.
- The opponent comes from the ladder and gets a card at the start (name, funny line, rank).
  `?p1=gus&p2=kiki` sets the starting pick and fixes the opponent (such a match does not
  count for the ladder). The stats are the plan's first drafts. All four change play:
  Speed the run speed, Power the shot's pace, Control the scatter, Spin the curve
  (`HitResolver.resolve`).
  Each has seventeen clips: idle, ready, run, sprint, a side-step shuffle, forehand and
  backhand (each also low and high), serve toss, serve hit, win, cheer, lose, shrug. The swing starts before the ball arrives so the
  racket meets it; the player picks forehand or backhand from the side the ball is on, and
  the low, plain or high version from its height.
- Sound effects are files made by `tools/make_sfx.py` (built from tones, noise and filters,
  no recordings) in `project/audio/sfx/`, played by `autoload/sfx.gd` with a crowd murmur
  that follows the rally. The music is the user's two songs (`project/audio/music/`),
  played one after the other as a soundtrack that keeps going across screens.

## Still waiting on the user

Numbers from a real iPhone, which only the user can get:
frame rate (shown bottom left with the render scale and build stamp), load time, whether
sound plays after the tap, whether the layout respects the notch and home bar, and whether
a child can return five balls in a row. Also still open from the plan: which iPhone and iOS
version, and confirmation of the first four characters and two courts.

## Ladder, controls and the CPU's misses

**Ladder** (`Game.LADDER`, `match_level`, `record_result`): the nine characters other than
the player's own, gentlest first (Penny, Kiki, Mina, Barnaby, Wobble, Pogo, Gus, Luna, Zip,
Dash). A win moves one step up and each step is 0.15 of a difficulty row harder, so
match 1 is Easy and match 9 is 1.2 (a little past Medium). A loss repeats the same
opponent 0.1 easier (at most 0.3). Beating all nine shows CHAMPION, counts a cup and
starts again 0.5 harder, so later ladders reach Hard and then Super (level 3). The steps
were 0.2 and 0.3 until the balance simulation ("Second round") showed them too steep. Stars from every match add up (top left of the title). This replaces the plan's
"move up or down a level by win rate".

**Saved** in the browser's `localStorage` under `kids-tennis-v1` (a file in `user://`
outside the browser): ladder step, cups, losses in a row, stars, move mode, stick side,
sound, music, chosen character and court, unlocked characters and courts, each
character's own ladder progress, and that the controls menu and the practice were seen. A `move=` or `rung=`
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
- STICK: a touch in the lower corner on the stick's side (46% of the width, the bottom
  40% of the height), or within 175 px of the stick, takes hold of it and only that
  finger moves it; any other finger swipes as usual (checked with two real touch points).
  The stick's base comes to the thumb (a touch on the drawn stick pushes it from home
  instead) and goes back home on release. Arrow keys work too. Its home is bottom left,
  or bottom right from the menu.
- After a shot the player stays put (in AUTO they run back to the middle).
- Against a player who moves by hand the CPU's ordinary shots are spread over 60% of the
  court's width at level 0 and 95% at level 2, instead of landing next to the player.
  Without that there was nowhere to run: the first test bot won without moving once.
- Until the player has moved once in a match the hint says "TAP WHERE TO RUN!" or
  "DRAG THE STICK!".
- The standing spot is kept on screen (clamped to just inside the edges), a dotted trail
  and an arrow lead from the player to it, and the hints show a finger doing what to do.

**The CPU's misses** (replaced by "The CPU always tries" below: it no longer plans misses
on balls it can reach). What follows is history. (`ai_controller.gd`: `fumble`, `whiff_dt`, `whiff_off`): a fumble used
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
  concepts are chunkier (`chunk_leg`, `chunk_arm`; raised in the second round,
  `docs/shots/limbs_before_after.png`).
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
- `lib/rig.py`: one 21-bone skeleton for everyone. Every bone points straight up, so every
  rest rotation is the identity in Blender, glTF and Godot. Two of them, `eye.R` and
  `eye.L`, sit at the centre of each eye (found from the parts named "... eye +1/-1") and
  carry only the eye's vertices, so the game can squash them to blink.
- `lib/character.py`: skin weights by rule, extra edge rings at the knees, baked soft
  shading (ambient occlusion by ray casts, kept apart per body part so it stays true when
  limbs move), everything joined into one mesh with one material. Triangle counts are kept
  (Mina 10.7k, Barnaby 10.1k, Penny 4.0k; the generated seven are 10.6k to 11.6k, limit
  12k); nothing is decimated.
- `lib/clips.py`: the seventeen clips (the side-step shuffle added in "The CPU always tries"), written once as pose tables in the character's own terms
  (which way each arm segment points, where the feet stand, how far the hips drop) and
  solved per character, legs by two-bone IK. The same table works on all ten bodies.
- Output: `project/art/chars/<id>.glb` (mesh, skeleton, clips) and `clip_table.gd`, which
  tells the game each clip's length and where and when a swing meets the ball.

In Godot: `art/chars/character.gdshader` (vertex colour is the base colour, its alpha the
baked shading, UV.x marks glossy parts; wrapped soft light, a rim, no outline, to match
the clay look of the renders), `match/player.gd` (model, clips, run facing),
`match/spring_bones.gd` (ponytail, tail and ears lag and swing; those bones are not keyed),
`match/eye_bones.gd` (blinks every 2.5 to 5 s, sometimes twice, and squints after a won
point; `?viewer=mina&eyes=0.1` holds the eyes at that openness).
The `.glb.import` files are committed because they turn off LODs and track stripping.

Things that were not obvious:

- Godot decodes vertex colours from sRGB by itself. The colours are therefore stored
  sRGB-encoded (which also avoids banding in the dark navy) and the shader must not
  decode them again; doing so made everything dark and oversaturated.
- Godot drops the `-loop` suffix from clip names on import (`idle-loop` becomes `idle`).
- Blender's glTF export uses the scene frame rate, so the scene is set to 30 fps.
- The glTF export writes a track for every bone in every clip, even bones that are never
  keyed, so a bone pose set from a script is overwritten on the next frame. Bones the game
  moves itself (springs, eyes) are moved by a `SkeletonModifier3D`, which runs after the
  clips.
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
godot --headless --path project -s tests/run_tests.gd   # 115 checks: sim core, serves, ladder, clips
godot --headless --path project -s tests/balance.gd     # serve fault rates and whole matches (40 s)
bash tools/export-web.sh                      # build/web
python3 tools/serve.py 8060 &                 # local server
node tools/play.cjs /tmp/shots                # plays a match in headless Chromium, saves screenshots
node tools/play-modes.cjs /tmp/m "debug=1&seed=3&move=tap"    # a match moving by taps (or move=stick)
node tools/ladder-check.cjs /tmp/l "debug=1&seed=21&points=2" # two wins, then a loss: who and how hard
node tools/menu-check.cjs /tmp/menu           # first visit, every menu control, pause, quit, reload
node tools/two-finger.cjs                     # joystick held by one finger while another serves
node tools/serve-check.cjs "debug=1&move=auto&seed=3&assist=0.3" 90   # serves: boxes and faults
node tools/timing-check.cjs "debug=1&seed=5&practice=1&speed=0.3" 20  # the timing meter vs the real hit
blender42 -b --disable-autoexec --python blender/make_courts.py   # the court scenery and light maps (about 1 min a court)
```

Headless Chromium needs about 120 ms between the serve's tap and its swipe; the bots wait
that long.

`tools/setup_godot.py` reads the one 10 MB web template out of the 1.3 GB template archive
with HTTP range requests. Every fresh cloud session needs it again (the container is wiped).

`tools/play.cjs` needs `debug=1` in the URL: the game then publishes its state to
`window.TENNIS` every frame, and the script taps and swipes with the mouse. Frame rates in
headless Chromium are software-rendered and mean nothing for the iPhone.

URL parameters for tuning on the phone: `diff=0..2` (where the ladder starts, may be a
fraction), `move=auto|tap|stick`, `rung=0..8` (ladder step), `fumble=1`, `assist=0..1`, `points=N`, `cam=<tilt>`,
`crop=<m>`, `fov=<deg>`, `cscale=<character size>`, `court=real` (real proportions at 70%), `seed=N`,
`debug=1`, `p1=` and `p2=` (any id in `Game.CHARACTERS`), `speed=<time scale>`,
`viewer=<ids>` with `clip=`, `t=`, `yaw=`, `pitch=`, `dist=`, `eyes=`; `unlock=1` (every character),
`laps=N`, `fault=1` (serves fault), `practice=1` (play the practice rally), `music=0|1`,
`lag=<ms>` (the phone's touch and screen delay taken off every swipe's time, default 50),
`two=1` (pass-and-play), `pan=0..1` (how far the camera follows the player sideways; 0 keeps
it still), `camat=x,y,z,lx,ly,lz` (test only: a fixed camera, used for close-ups). Example: `?diff=1&cam=55&fov=50`.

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
  `tactics.gd` (where shots go, how stretched a player is, when the CPU gets a ball
  wrong; shared with the balance simulation), `scoring.gd`.
- `match/match.gd` builds the scene and runs the state machine
  Boot -> Intro -> Serve -> Toss -> Rally -> PointEnd -> MatchEnd. `swipe_detector.gd` (touches ->
  intent; `classify` is static and tested; `touched` reports every touch first, and a
  listener that uses it for a button or the joystick sets `eat` so no swipe starts;
  `dragged` and `released` report the touches that are not the swipe), `ai_controller.gd`,
  `player.gd` (rigged model, clips, auto-run or `drive`), `spring_bones.gd`, `viewer.gd`, `ball.gd`, `camera_rig.gd` (fits the court to any
  portrait size, flies in for the intro, slides with the player, leans in on perfect hits), `court_view.gd` (the two courts: surface, lines,
  service-box glow, scenery, scoreboard, the sea), `net_view.gd` (the net and its ripple), `eye_bones.gd`, `hud.gd`, `look.gd`
  (shared materials).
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
- **Characters are drawn 1.15x life size** (1.7 until the third round, then 1.45 until the phase 3 playtest) (`Game.char_scale`) and the ball is drawn at 0.2 m
  while it is simulated at 0.09 m. The concept art has the same oversized look, and at true
  size the players were about 50 px tall on a phone.
- **Camera**: tilt 45 degrees (`Game.cam_tilt_deg`), not the plan's 60: the user first kept
  60, then asked for a lower camera the same day. At 45 the near character is seen from
  behind and above instead of as the top of a head (`docs/shots/camera_before_after.png`).
  A lower camera makes the court's near end wide, so the fit (`CameraRig._points`) lets the
  screen cut 1.0 m into the run-off beside the near corners (`near_crop`, `?crop=`; 0.7
  before the camera followed the player, see "Third round"); 40 was tried and hides too much court behind the near player. The scoreboard's own score
  is hidden whenever the HUD's score strip would cover part of it (`CourtView.fit_board`),
  and the hint word moved up to 58% of the screen height (`Hud.HINT_Y`), above the player.
  Field of view 48 instead of 40. That gives the far
  end the narrower look of the concept art while the court still fills the screen.
- **Gravity 12**, not 9.8 (the plan suggested trying 12-14).
- **Hit window** is per difficulty (`early`, `late`, `qscale` in the difficulty rows): on
  Easy a swipe counts from 0.60 s before the ideal moment to 0.40 s after, which is most of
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
- **Serve**: service boxes as in tennis, but forgiving: the child's serve is pulled into
  the box when assist is high (always at 0.85 or more, on a second serve at 0.4 or more),
  and the box glows while serving.
- **Tests** use a small runner (`tests/run_tests.gd`) instead of GUT, because GUT could not
  be downloaded in the build session. The assert style is the same.
- **Bounce contact is exact**: the ball is moved back to the contact point inside the step.
  Without that, landing spots were quantised by up to 20 cm and the solver could not hit
  its 5 cm target.

- **A joystick**: the plan's control table says "Skip" for a virtual joystick (thumbs cover
  the court, two hands, too hard at age 5). It is built anyway, as one of three choices,
  because the user asked for it; AUTO stays the default.

## Second round (Dec 4, 2026)

- **Courts** (`blender/make_courts.py`, `art/courts/`): the Stadium has stands with a crowd
  that jumps on a won point, a scoreboard showing the score, an umpire's chair, ball kids,
  flags and trees; the court shader draws soft line edges and the service-box glow. The
  Beach is a second court with sand, palms, umbrellas and an animated sea with foam. The
  Beach unlocks at 8 stars. `docs/shots/courts_before_after.png`.
- **Finding the ball**: the standing ring stays on screen with a trail and arrow to it,
  hints show a finger doing the move, and the first visit plays a practice rally that ends
  after 3 returns or 8 balls (`docs/shots/practice.png`).
- **Unlocks** (`Game.STARTERS`, `UNLOCK_STARS`, `COURT_STARS`): Mina, Penny, Barnaby and Zip
  from the start; Kiki at 5 stars, Wobble 10, Pogo 15, Gus 20, Luna 25, Dash 30, or by
  beating them on the ladder. Each character keeps its own ladder progress
  (`docs/shots/unlocks.png`).
- **Intro and celebration**: the players walk on while the camera flies in (2.6 s, a tap
  skips); a won match brings confetti and a cheer; music on the title and, quieter, in a
  match, switchable in the menu (`docs/shots/intro_win.png`).
- **Pass-and-play** (2P on the title): both children pick a character, the near one swipes
  in the bottom half and the far one in the top half; the result names the winner
  (`docs/shots/two_players.png`).
- **Animation**: low and high swings, chosen from the ball's height (`_with_height` in
  `match.gd`); the idle holds the racket up as in the concept sheets; blinking and a happy
  squint (`docs/shots/swings.png`: low, plain and high swings and the idle, front and side;
  `docs/shots/blink.png`).
- **Balance simulation** (`tests/balance.gd`): whole matches to 3 against the CPU at each
  level, every shot through the game's resolver, solver and ball simulation, for three
  modelled children (swipe timing late on average by 0.04/0.08/0.12 s, spread 0.14/0.26/0.42
  s). It moves by AUTO and leaves out charged and drop shots. Child's match wins now:

  | level | 0 | 0.3 | 0.6 | 0.9 | 1.2 | 1.7 | 2.2 | 3.0 |
  |---|---|---|---|---|---|---|---|---|
  | steady | 100% | 100% | 100% | 100% | 100% | 87% | 66% | 30% |
  | typical | 91% | 87% | 74% | 56% | 35% | 14% | 2% | 3% |
  | wild | 61% | 50% | 28% | 15% | 5% | 3% | 1% | 0% |

  Before the change a typical child won 8% of the first ladder's last match, mostly from
  late swipes. The late side of the hit window went up (Easy 0.40 s, Medium 0.32, Hard
  0.26, Super 0.22) and the ladder steps came down (above). The children are guesses
  until a real child plays: the timing spread is the number to measure.

## Third round (Dec 4, 2026)

The user's words: "The game is for an 8 year old, not 5. I like the ideas, but I do want
the characters slightly smaller, and I do want the courts, net to be more detailed. I like
your other ideas. Let's do it". The ideas came from a study of store screenshots and
reviews of other tennis games (Tennis Clash and Tennis Arena in portrait, Stick Tennis and
Stick Tennis Tour in landscape, TopSpin 2K25's camera options): the portrait games' camera
moves with the near player, and none of them chase the ball.

- **Smaller characters**: `Game.char_scale` 1.45 instead of 1.7 (`?cscale=`).
- **Net** (`match/net_view.gd`, new; the old one was a flat strip in `court_view.gd`): a
  cord mesh about 7 cm a cell that bellies away from the tape and fades to an even tone
  where the cells get too small to draw (no shimmer); a navy bottom band and end bands; a
  white headband with thickness, stitching, printed balls and KIDS TENNIS on both halves
  and both faces; the cable to a winder with a handle on each post; the centre strap with
  its buckle and ground anchor. A ball into the net makes the cords ripple out from where
  it hit (`CourtView.net_hit`). The tape's top stays at the simulated net height.
- **Court surfaces** (`art/courts/court.gdshader`): a wider run-off in a darker shade
  (`apron` per court in `CourtView.COURTS`), worn patches behind each baseline where
  players stand, faint ball marks inside the court, a soft sheen towards the far end;
  at the Beach, sand drifts onto the edges of the run-off and a few faint patches inside.
- **Camera that follows** (`match/camera_rig.gd`, `Match._cam_follow`): it slides left and
  right, never turning, towards where the near player is going: the player's x, blended
  half way to the spot they should run to while a ball is coming; the server's x while
  serving. It follows 40% of that (`Game.cam_pan`, `?pan=`), 60% of that when moving by
  TAP (so the court does not slide much under the finger), not at all in two-player
  games, at most 1.5 m, eased over about half a second. Because it follows, the fit may
  cut 1.0 m into the near run-off instead of 0.7, which brings the court a little closer.
  A perfect hit leans the camera 0.35 m in and back over half a second (`CameraRig.push`).
  The scoreboard check and the hint positions still work from the settled view.
- Before and after: `docs/shots/round3_before_after.png` (the same moment: smaller
  players, the net, the run-off and wear, the slight zoom), `docs/shots/net_closeup.png`
  and `docs/shots/camera_follow.png` (the camera to the left, centred, and to the right).

## Phase 3 build (Dec 4, 2026)

The plan is `docs/PHASE3.md`; the user said "go ahead, start building". Done so far:

- **Arianna**: Mina is shown as Arianna (the id stays `mina`, so saves and files keep
  working). Matches go to 5 points (`Game.points_to_win`, `?points=`); the names sit under
  the score circles and MATCH POINT! is called. The controls menu is gone: the gear and
  pause menus keep sound, music and quit (and "start the ladder over" on the title);
  `?move=tap|stick` still reaches the other move modes for testing. The frame-rate line
  shows only with `?debug=1`.
- **The CPU returns her first ball** (`core/odds.gd`): its miss chance on a ball is
  `tire` × (its returns so far in the point, at most 3), plus `beat` of the rest if her
  ball was PERFECT, plus 0.5 for a super. So it never misses its first return of a point
  unless the ball was perfect (the user: about 10% and only after a perfect hit, "or it
  won't feel as special"). PERFECT is rarer (`HitResolver.PERFECT_T` 0.036 s, was 0.07)
  and feels like one: a moment of slow motion, a gold comet, the camera leaning in, and
  WINNER! if the CPU misses it.
- **Ladder**: `LADDER_STEP` 0.25 (was 0.15), so match 9 is level 2.0 (Hard).
- **Super shot** (the user's idea): her third hit in a point fills the meter (three dots,
  bottom centre); it stays full into the next point. While a ball comes to her it becomes
  a big pulsing SUPER button whose gold ring runs down until the ball arrives. A tap runs
  her to the ball, slows time (0.6, easing to 0.3), swings the camera beside her
  (`CameraRig.cinematic`), and she crouches, jumps and spins with a glow
  (`TennisPlayer.super_jump`); at contact a white flash, a shock ring, a comet in her
  colour and the shot's name (`Game.SUPERS`: STAR SHOT for Arianna, one per character).
  The shot is perfect, charged, aimed at the open side, and adds 0.5 to the CPU's miss
  chance. SUPER WINNER! makes the opponent spin dizzy; WHAT A SAVE! if it comes back.
  The finger tip "TAP SUPER!" shows for her first three supers.

- **Swipe to run** (her idea, `docs/PHASE3.md` section 3): a swipe more than 60° from
  straight up (and not pulled back down) is a run to that side
  (`SwipeDetector.classify` sets `run`); swipes cannot start within 20 px of the side
  edges, where Safari's back gesture is. A ball whose standing spot is more than 1.4 m to
  her side (`Match.WIDE`) is wide: chevrons slide out beside her with SWIPE, and a finger
  shows the swipe for her first three runs. In matches 1 and 2 and the practice she still
  runs there by herself (the arrow teaches it); from match 3 (`_run_required`) she only
  jogs towards it at a quarter of her speed (`JOG`) until she swipes, then sprints at
  twice it (`DASH_SPEED`). A swipe the wrong way takes a step that way (she can swipe
  back); a sideways swipe never pulls her off a ball she is already running to, and when
  the ball is already hers to hit it is a hit to the outer lane, as before. The CPU's
  friendly shots now use 30% of the court's width at level 0 up to 70% at level 2, so
  there are wide balls to run for (about 6 a match at match 3, 10 at match 9).
  Where the build differs from the plan: the plan had her only shuffle without the
  swipe, so a missed swipe always lost the ball; the simulation showed that made match 3
  a cliff (85% down to 68% for a typical child, match 9 at 5%) while the sprint speed
  made no difference. The quarter-speed jog loses about 1 wide ball in 20 without the
  swipe; at half speed the swipe made no difference at all. `LADDER_STEP` went to 0.22.
  `tests/balance.gd -- quick [dash=] [spread=lo,hi] [wide=] [slow=]` is the quick sweep
  used to choose these (typical child, odd rungs, 120 matches, a minute or two).
  The test browser is too slow for a bot to swipe in time (one swipe takes about 900 ms
  there), so the browser checks of the run use `?speed=0.4`.

Balance with swipe-to-run (tests/balance.gd, 240 matches a cell; the ladder's levels are
0.22 a match, read between the table's columns): the child wins

| child | 1 | 3 | 5 | 7 | 9 |
|---|---|---|---|---|---|
| steady | 100% | 100% | 100% | 100% | 98% |
| typical | 97% | 83% | 64% | 41% | 21% |
| wild | 36% | 25% | 9% | 4% | 2% |

The typical child loses about 1 wide ball in 25 (no swipe, then too slow at a jog), the
wild one about 1 in 10. `docs/shots/swipe_run_arrow.png` shows the arrow (with the SUPER
button, its finger tip and the swipe finger at once, the busiest the screen gets).

Balance after the super shot (tests/balance.gd, 240 matches a cell, before swipe-to-run): the
child wins match 1 / 3 / 5 / 7 / 9 (levels 0, 0.5, 1.0, 1.5, 2.0):

| child | 1 | 3 | 5 | 7 | 9 |
|---|---|---|---|---|---|
| steady | 100% | 100% | 100% | 100% | 100% |
| typical | 97% | 85% | 61% | 45% | 18% |
| wild | 41% | 26% | 15% | 4% | 2% |

About 1 hit in 6 of the typical child's is PERFECT, the CPU misses 10 to 13% of its first
returns on the early matches (only after perfect balls), rallies run 5 shots a point, and
she gets about 3.4 supers a match, of which the CPU misses about 60%. The old build had
the CPU fumble 27% of first returns, a third of her hits perfect, and 3.4 shots a point.

## After the Phase 3 playtest (Dec 4, 2026)

The user: "Still too easy in terms of not enough volleys. You don't even get a chance to
use super shot until match 4. I don't even think swiping works ... whether you tap or swipe
it registers the same. I want to do another pass on animations. I want the buttons for
going forward to the next match to be less confusing and easier. I want some sort of
animation of climbing the ladder to the next opponent."

- **Swipe vs tap.** Real touch events in the browser (CDP `Input.dispatchTouchEvent`)
  showed both did return the ball: a tap was a drop shot, a swipe aimed by lane, so a
  swipe felt pointless. Now a tap during a rally plays nothing and shows SWIPE!; the serve
  needs a swipe too (tap tosses, swipe hits). The finger leaves a fading gold trail
  (`Hud.trail_point`, fed by `SwipeDetector.stroke`), special shots say their name
  (TOPSPIN!, SLICE!, LOB!, DROP SHOT!), the power range is wider (flight time 1.12 s soft
  to 0.72 s hard, was 1.05 to 0.8), and the SUPER button sits right of centre so a swipe
  from the bottom middle can't set it off. Checked: tap gives no shot, up-left goes to
  lane 0 (x -2.9), up-right to lane 4 (x 2.9), a long swipe is a lob.
- **Longer rallies.** `Odds.FREE_HITS` 3: the CPU returns every one of her first three
  rally hits in a point (unless she charged it), and hustles for them (`ai_hustle`: no
  reaction delay, at least 1.7 speed, 0.8 m more reach). So the super fills in any point
  she keeps going, from match 1. `LADDER_STEP` 0.2.
- **End of a match** (replaced the same day by the rankings, see the next section). The ladder climbs: every opponent's face beside a rung (a gold star
  once beaten), her face hops up to the next rung, which grows and says NEXT: NAME (VS
  NAME after a loss; a cup at the top for a champion). Then one big green button with the
  next opponent's face (NEXT MATCH, TRY AGAIN, PLAY AGAIN) and a white MENU under it.
  Nothing answers a tap until the buttons are in, and nothing but them after.
  Faces are `art/portraits/<id>.png`, rendered from the game models by
  `blender/render_portraits.py` (ready pose, no racket, transparent).
  `docs/shots/end_screen_ladder.png` shows it (first panel: the first try, with the title
  on the score and the button text cut off). Checked by a bot that wins a 1-point match
  (`?points=1&fumble=1&rung=2`): a stray tap does nothing, NEXT starts match 4.
- **Animation pass** (`blender/lib/clips.py`, now sixteen clips): the run bounces (both
  feet leave the ground between steps), sways towards the standing foot, lifts the knees
  and pumps the arms at a right angle, racket out to the side; a new `sprint` (deeper
  lean, longer strides, bigger pumps) plays while she dashes after a swipe or the CPU
  hustles (`speed_scale` >= 1.4); a won point alternates the old jump (`win`) with a
  new fist pump (`cheer`), a lost point alternates `lose` (now shaking the head and
  scuffing a foot) with a new shrug (`shrug`); the match winner always does the big jump.
  `docs/shots/animation_pass.png` is the before and after.

- **Bigger court** ("make the court bigger, characters are too big for the court"): the
  court already fills the phone's width, so the court got bigger relative to the players
  by drawing them smaller, `Game.char_scale` 1.15 (was 1.45; `?cscale=` to compare). Play
  is in court metres and doesn't change: reach, run speed and ball flight are the same,
  and the balance simulation doesn't use the size. A wide ball's standing spot moves about
  0.2 m further out (the arm is shorter), a few hundredths of a second at her speed.
  The camera, which fits the far player's head, comes in a little. Before and after:
  `docs/shots/bigger_court.png`.

Balance now (tests/balance.gd, 240 matches a cell; the ladder is 0.2 a match, so match
n is level 0.2(n-1)): the child wins

| child | L0 (1) | L0.5 (3-4) | L1.0 (6) | L1.5 (8-9) | L2.0 |
|---|---|---|---|---|---|
| steady | 100% | 100% | 100% | 99% | 96% |
| typical | 93% | 78% | 55% | 25% | 10% |
| wild | 30% | 15% | 2% | 0% | 0% |

Rallies are longer: a typical child plays 6.2 shots a point at match 1 (5 before), and
gets 4.5 super shots a match (3.4 before). Each lost match in a row takes 0.1 off the
next try (at most three), which softens the top rungs.

## Timing meter, super every four hits, rankings, opponent cards (Dec 4, 2026)

Her next message: "It's hard to tell when to swipe, which direction to swipe, or what it
does, or when the perfect timing is. Can you add a sort of meter and hint so you can learn
the timing. Just leave it on. Let's test it and make sure the prompt matches when you
should do it. Also, it's still too hard to build up the super. I think every 4 volleys
whether consecutive or not can build it. Also. It doesn't actually have to be a picture or
a ladder you climb... I just meant climb the rankings. Needs to look and feel rewarding as
you win, and interesting to have the next challenger. Give them interesting openings,
sort of borderlands style."

- **Timing meter**, always on, just above her player (`Hud._draw_meter`, fed by
  `Match._update_meter` each frame). A bar: grey while it is too early, pale green
  for an OK hit, green for GOOD, a gold stripe at the ideal moment for PERFECT. A tennis
  ball slides along it in time with the real ball. Above it, the word for now: WAIT...,
  READY..., SWIPE UP!, NOW! (gold, bigger), QUICK!, or RUN! when she has to swipe sideways
  first. An arrow leans towards the open side of the far court, and a dotted line runs
  from the meter to a pulsing ring there, where a swipe that way sends the ball. After a
  swipe, a tick on the bar where it began and what it was: PERFECT!, GOOD!, EARLY,
  LATE, TOO EARLY! or TOO LATE!. A swipe too early doesn't count; once the window opens
  the live word is back, so she can still swipe. The serve has the same meter against
  the top of the toss. The practice rally's "SWIPE UP!" line went; a finger under the
  meter's left end shows the swipe instead.
  - The words and the hit share one rule, `HitResolver.timing_label` (built on
    `quality_for`), with the same window and widths the hit uses, so they can't
    disagree.
  - A swipe is now timed from when the finger **began to move**
    (`swipe_detector.gd` sends `lag`, the time since then). It used to be timed at the
    lift, so a child who started on NOW! with a slow swipe was marked late. A slow swipe
    begun inside the window still counts for up to `LATE_GRACE` (0.2 s) after it shuts.
  - A swipe is judged at the meter frame that was on screen when the finger began to
    move (`_frame_time`, at most a frame earlier), so the word she saw is the word she
    gets, even at a zone's edge.
  - On a wide ball she has to run to (from match 3), the meter says RUN!, and a swipe up
    before she has run says RUN FIRST! and doesn't count; she can still run and swipe.
    It used to count, then miss because she never got there. In matches 1 and 2 she runs
    by herself and the meter keeps the timing word.
  - A swipe after the ball has gone by (even after its second bounce, or as the point
    ends) says TOO LATE! on the fading bar instead of nothing.
  - The late part of the window now shuts `Game.LATE_MARGIN` (0.15 s) before the ball's
    second bounce (`Game.late_window`, from `pred.second_t`), when that comes sooner
    than the difficulty's own late window. The balance simulation uses the same rule. Before, on a low ball the meter could still say
    QUICK! (late) while a swipe begun then finished after the ball had bounced twice,
    and was then called TOO LATE!. The meter's zones are cut where the window shuts. A
    swipe begun on RUN! that only arrives after the point is RUN FIRST!, not TOO LATE!.
  - Plain GOOD and OK no longer flash in the middle of the screen (the meter says them);
    PERFECT! and the shot names still do.
  - **Checked by `tools/timing-check.cjs`**: real touch swipes at chosen points on the
    meter (perfect, good and OK on both sides, too early, the edges, serves). For each, the
    word on screen in the frame the finger started moving, what the meter then said, and
    the hit the game made. The test measures its own input lag and aims ahead of it.
    20 swipes in the practice rally (`?practice=1&speed=0.3`): all 20 agree, every
    word seen (perfect, good, early, late, too early, the serve). The first run in a real
    match (`?rung=4&points=99&speed=0.5`) found the RUN FIRST! and TOO LATE! cases above
    (17 of 18 agreed, four late swipes got no word). The second run found the late
    window outlasting the second bounce (22 of 24). After the fixes all 24 swipes in a
    match agree (perfect, good, early, too early, too late, run first, the serve), and
    the practice rally is still 20 of 20 (with late). Run it again after any change to
    the window, the meter or the swipe:
    `node tools/timing-check.cjs "debug=1&seed=7&practice=0&rung=4&points=99&speed=0.5" 24`.
- **Super every four hits**, counted across points (`Game.SUPER_HITS` 4; it was three
  in one point). The count carries over and empties when the super is used or the match
  ends. Its ring shows four dots. In the balance simulation the number of supers a
  match barely changes: a typical child gets 4.1 at match 1 (4.5 with three in one
  point) and a wild one 2.8 (2.9). The CPU returns her first balls of each point, so
  the simulated children often reached three in a point anyway. What changes is that
  no hit is lost when a point ends. If it still feels slow, `SUPER_HITS` 3 is a
  one-line change. The win rates moved a few points (same table as above, after):

  | child | L0 (1) | L0.5 (3-4) | L1.0 (6) | L1.5 (8-9) | L2.0 |
  |---|---|---|---|---|---|
  | steady | 100% | 100% | 100% | 100% | 96% |
  | typical | 91% | 75% | 50% | 24% | 8% |
  | wild | 31% | 13% | 2% | 0% | 0% |

  With the late window shut before the second bounce (above), the same simulation reads:

  | child | L0 (1) | L0.5 (3-4) | L1.0 (6) | L1.5 (8-9) | L2.0 |
  |---|---|---|---|---|---|
  | steady | 100% | 100% | 100% | 98% | 95% |
  | typical | 86% | 69% | 41% | 19% | 5% |
  | wild | 15% | 8% | 3% | 0% | 0% |

  Most of that drop is the old simulation being generous, not the game getting harder.
  After two misses the window widens (up to 1.6 times), and the old simulation then
  counted late swipes up to 0.64 s at match 1, after the ball had already bounced twice
  (half the balls bounce again 0.6 s after the ideal moment, one in ten by 0.47 s). The
  game never allowed those. What the game itself lost is at most 0.05 s of late window
  (0.15 s before the second bounce instead of about a swipe's length, 0.1 s), on the
  balls where that comes before the late window shuts: 38% of them at match 1, 22% at
  match 6, under 10% from match 8. If she finds the first matches harder than before,
  the gentle fix is a slower, higher CPU ball at the lowest levels, not a later window.
- **Rankings instead of the ladder picture** (`Hud._draw_rankings`). A board of #1 to
  #10: she starts at #10 under the nine opponents (gentlest at #9, Dash at #1). Five rows
  show around her: the next challenger and the two above, one below. After a win her
  gold row slides up past the one she beat (the board stays put on where she ends up, so
  the move is seen), her number pops (#8 to #7), RANK UP! stamps onto her row with a
  chime and confetti, then the next challenger's row lights up in their colour with a
  bigger bobbing face, their kind (POWER, THE WALL...) and NEXT!. After a loss the one
  she lost to lights up with AGAIN!. A champion reaches #1 with a crown.
  `Scoring.ranks()` is the ordering (tested in `run_tests.gd`).
- **Opponent cards** as a match starts (`Hud.show_intro`, an original comic-style card).
  The camera holds on the opponent, already in place and fist-pumping. A slanted band in
  their colour slides in over paint splats, their name slams down in big slanted letters
  with a thick outline and a little shake, their line slides in on a dark strip, and a
  RANK #n badge and what kind of player they are stamp onto the band. After 2.3 s it
  slides away and the camera swoops back as she walks on; a tap skips it. The lines are
  in `Game.INTROS`, for example Penny: "Eats fish for breakfast. Aces for lunch.";
  Wobble: "Did the math. The math says you lose."; Dash: "Number one. Never lost.
  Until today?". Two players still get the old walk-on.

Pictures: `docs/shots/timing_meter.png`, `docs/shots/rankings.png`,
`docs/shots/opponent_card.png`.

## The CPU always tries; forehand, backhand and slam; a harder ladder (Dec 4, 2026)

Her next message: "She beat the whole thing with out losing many points at all. You have
to add some more challenge. You can't have it where the opponent is standing next to the
ball without even having to move and then not swing. They need to always at least make
an attempt to the swing, which also means the the times you should get the most points
are when you're hitting it, not in an easy spot for them to return. Like in rare
occasions, they can miss the swing sure, but there shouldn't be any occasions where they
don't swing at all unless they're so far away from the ball, so for the majority of the
returns, you should have to have them, you know, sidestep and run and try to return the
ball and also send the ball in a way where you might have to move and get to it to make
it more realistic like tennis and then again, having to swipe left for your backhand or
right for the forehand, I think is important, or if you want to slam it, you can swipe
straight forward, but you have to add some more difficulty and you need to add more
variety of where the ball lands and clean up the way they run and maneuver to get and
return the ball"

- **A bug made the CPU give up on her balls.** `_tick_rally` read the ball's clock once
  at the top of the frame; when her hit in that same frame started a new ball (whose
  clock starts again at 0), the CPU's part of the frame still had the old ball's time.
  Whenever the CPU's ball had taken longer to reach her than hers would take to come
  back, the CPU swung at nothing at once and was marked as beaten, then stood still. That
  is exactly what she saw ("standing next to the ball ... and then not swing"), and it
  happened on a large share of her balls, so the game was much easier than the balance
  simulation said. The clock is now read again after her hit. Found by filming the CPU
  after the other changes (it was "short by 2 m" while standing at home).
- **The CPU goes for every ball** (`core/tactics.gd`, `ai_controller.gd`, `match.gd`):
  the planned misses (`core/odds.gd`, gone) are replaced by physics and a stretch. It runs
  for every ball that is going in and always swings. It misses only a ball it cannot
  reach (it lunges with the low swing), or gets a ball wrong with a real swing that puts
  it into the net (about half), long or wide (`Tactics.cpu_error`: `err` on a comfortable
  ball plus `press` times the stretch squared). The stretch (`Tactics.stretch`) is how
  little time it had to spare getting to the spot: arriving 0.5 s early or more is no
  stretch, arriving just in reach is 1. So **her good shots win points**: a fast ball to
  the far corner stretches it, and a stretched CPU errs more and hits a softer, more
  central ball. Against a super shot it may lunge and just miss. Debug shows
  `cpu_stretch` and the CPU's error in `cpu_note`.
- **Her strokes** (`swipe_detector.gd` `side`, `match.gd` `_stroke_for`, `Tactics.her_intent`):
  - Swipe **right = forehand**, **left = backhand** (more than 30 degrees from up),
    **straight up = SLAM**, pulled back = drop shot (as before). The ball's side decides
    which is right (`side_need`); a ball straight at her takes either (`side_either`).
  - **Her timing decides where the ball goes**: PERFECT goes deep and fast to the far
    corner away from the CPU, GOOD to the open side, OK a slower ball near the middle (an
    easy one the CPU attacks). With the CPU in the middle she goes cross-court.
  - **The wrong way** comes off the frame: WRONG WAY! on the meter, a slow loopy ball to
    the middle that the CPU attacks.
  - **SLAM** is the fastest ball and needs GOOD timing: an OK slam goes long (early) or
    wide (late). PERFECT SLAM! and SLAM! flash.
  - A sideways swipe before the ball is hers to hit, or towards a wide ball she has not
    run to, is still a run; the swipe in the window is the stroke. A sideways swipe too
    early or too late says TOO EARLY! / TOO LATE! on the meter.
  - In pass-and-play and when moving by hand (TAP, STICK) the swipe still aims by its
    angle, as before.
- **The meter** shows the stroke: a big green arrow at the bar's end with FOREHAND or
  BACKHAND (both when either works), bobbing in the GOOD and PERFECT zones; a small SLAM
  mark under the middle. The old aim arrow and dotted path are gone. The finger hint
  swipes sideways the way the arrow points. `tools/timing-check.cjs` now swipes the way
  the arrow points (and once the wrong way); 17 of 17 swipes agreed in a match before its
  time limit (serves, perfect, good, early, too early, too late, edges).
- **The CPU's shots vary** (`Tactics.cpu_intent`): ordinary balls land anywhere across
  `width` of the court at depths from short to deep and paces from soft to firm; a
  comfortable CPU attacks (`hard`) away from her, deep and fast, sometimes with topspin
  or a drop shot when she is deep; her weak balls (OK, wrong way) get attacked much more
  often; a stretched CPU hits softer and nearer the middle. Its serves go anywhere across
  the box.
- **Movement** (`player.gd`, `clips.py`): players speed up over `Tactics.ACCEL_T`
  (0.18 s) and brake into their spot instead of starting and stopping at full speed; a
  change of direction costs speed. A **split step** (a small hop) as the other player
  hits. With time to spare and the spot near, they **side-step** facing the net (the new
  `shuffle` clip, at 0.55 of full speed, `SHUFFLE_K`) instead of turning and running;
  that is also how they drift back to the middle after a shot. A far ball is a run or a
  sprint as before. The CPU lunges (low swing) at a ball it only just reaches.
- **Run from match 2** (`_run_required`, rung 1 on): wide balls need the sideways swipe
  from the second match (it was the third).
- **Difficulty** (`Game.DIFFICULTY`, new columns `err`, `press`, `super`; `tire` and
  `beat` gone): the super shot still adds the user's 50% on Easy, but the later
  opponents save more of them (`super` 0.36 Medium, 0.2 Hard, 0.1 Super); with the CPU
  returning everything, rallies are longer and she gets a super nearly every point, so
  it decided almost every point at match 9. Her timing window narrows a little with each
  match (late 0.45 s on Easy to 0.2 on Hard). Comfortable-ball errors: 10% on Easy, 3%
  Medium, under 1% Hard.
- **Balance simulation** (`tests/balance.gd`) rewritten on the same rules (`Tactics`,
  reach with acceleration, side steps). A fourth child, "sharp" (timing within 0.08 s,
  always the right way), joins steady, typical and wild. `-- quick kid=steady
  set=err:0.1,0.03,0.008,0.004` tries other values for a column. Before the change
  (old rules, quick run) a steady child won 88 to 100% of every match and 65% of the
  points at match 9; the real game was easier still because of the bug above.
  After, the full run (240 matches a cell; the match number is the first ladder):

  | child | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
  |---|---|---|---|---|---|---|---|---|---|
  | sharp | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 100% |
  | steady | 100% | 100% | 100% | 100% | 100% | 95% | 88% | 65% | 51% |
  | typical | 88% | 77% | 66% | 47% | 32% | 12% | 5% | 6% | 0% |
  | wild | 38% | 21% | 18% | 8% | 3% | 0% | 0% | 0% | 0% |

  A steady child wins 95% of the points at match 1, 80% at match 5 and 50% at match 9,
  with rallies about twice as long (4.7 shots a point at match 1, 10.8 at match 9). The
  CPU gets 23% of her plain balls wrong at match 1 and 3% at match 9; it saves 6% of her
  supers at match 1 and 66% at match 9. A "sharp" child (timing within 0.08 s, always
  the right way) still wins everything: nothing in this game is out of reach for a child
  who swipes early to run, so a perfect player cannot lose. If she is that good, the next
  lever is faster CPU balls at the top (`pace`), which also make the forehand/backhand
  choice harder. A typical child now stops around match 5 (32%; 40% after three losses
  ease it). Second ladder, first match (level 0.5): steady 100%, typical 54%.

Pictures: `docs/shots/cpu_chases.png` (before: her perfect ball goes to the middle and the
CPU waits; after: it goes to the far corner and the CPU runs for it),
`docs/shots/strokes_meter.png` (the forehand and backhand arrows, WRONG WAY!, GOOD!).

## The timing meter, made plainer (Dec 5, 2026)

The user found the meter confusing at first ("the meter charges from left to right" while
the backhand is a swipe left), tried a mirrored version, then changed their mind ("I
understand the meter for timing better now") and asked to keep it left-to-right but tune
it so it "looks and behaves well and an 8 year old can understand it". The mirrored and
vertical meters were thrown away; nothing of them shipped.

What changed (`match/hud.gd` `_draw_meter`):

- **One big round button says which way**, over the end of the bar on that side: an arrow
  in a disc, FOREHAND or BACKHAND under it. Before, two thin arrows with both words sat
  over the bar on every ball, even when only one way was right; on a ball straight at her
  (either way works) it now shows one. Its colour is the timing: grey while it is too
  early, white when READY, green and pulsing on SWIPE! and QUICK! (a late swipe still
  hits), gold on NOW! (perfect; a navy arrow there, white would vanish on gold). Once the
  chance has gone it goes away.
- **Serve:** the button points UP. **A wide ball:** the button turns orange and says RUN,
  pointing the way to run (the yellow chevrons by her feet still show it too).
- **WRONG WAY!:** the button flashes red and points the right way, so the mistake teaches.
- **A small arrow on the gold** points the same way as the button: when the ball is on it,
  swipe that way. SLAM (up) stays small under the middle while it is good.
- **A bigger ball** (25 px against 20) with a three-dot trail, so the way it is moving
  reads at a glance.

Two behaviour fixes found while filming it (`match/match.gd`):

- A sideways swipe stayed a run for a wide ball even after she had got there and the
  meter said SWIPE!: her forehand made her dash instead of hit. `_on_intent` now asks
  `_must_run()` (what the meter shows as RUN!), not the raw `run_need`.
- A swipe the wrong way while a wide ball was coming stepped her off it with nothing on
  the meter. `_dash` now ignores any swipe away from a coming ball.

Checked: tests 147/0; `tools/timing-check.cjs` (every shown word matches the real hit; it
now expects WRONG WAY! for its deliberate wrong-way swipe instead of the timing word);
filmed frames of a wrong-way swipe, a backhand, a serve and a run. Picture:
`docs/shots/meter_badge.png` (before: two arrows and a small ball; now: the button in
each state).

## The timing meter follows her, perfect in the middle (Dec 5, 2026)

The user: "The timing is off on the meter. When I swipe when it's middle... it usually
shows always as early.. not even close to the mark where the tennis ball shows. Plus the
meter is off to the side, not where you are heading to the ball. I think it should move to
the appropriate place where you have to go to hit. Make the visual indicator better,
better looking, easier to read, more accurate."

Why it said EARLY: the bar showed 0.35 s of "wait" plus the whole early window before the
perfect moment and only the late window after it, so the gold sat about 70% along (Easy:
0.95 s before, 0.3 to 0.45 s after). A swipe with the ball in the middle of the bar was
0.3 s early, an OK hit, every time. The hit itself was timed right; the picture misled.

What changed:

- **Symmetric bar** (`hud.gd` `_meter_x`, `_meter_half`): it shows the same time either
  side of the perfect moment (`max(early, late) + METER_PRE`, 0.2 s), so the middle is
  PERFECT. Gold notches above and below point at it, the gold glows while the ball is
  within GOOD, and the part after the window shuts is red. The ball still moves at a
  steady speed, in time with the real one.
- **It moves to her spot** (`_meter_goal`, fed `at` by `match.gd` `_update_meter`: the
  screen point of `stand[HUMAN]`, or her feet on a serve): centred under the spot she has
  to reach, `METER_BELOW` (140 px) below its feet, gliding there. Measured with the new
  debug fields `ball_px` and `hit_px`, the real ball comes down the court, bounces in front
  of her and meets her at about head height, so the strip under her feet is the one place
  it never flies; the old bar at 62% of the height sat over the bounce. It is kept on
  screen with room for the round button at either end, and above the SUPER button
  (`METER_BOTTOM`), so when she is deep behind the baseline it sits over her legs.
- **Look**: a shadow, navy rim and a shine on the bar; the round button sits on the bar's
  end on the swipe's side (FOREHAND, BACKHAND, UP, RUN); the word above the bar; SLAM under
  the middle; the swipe hint's finger under the bar. With the meter showing, the run
  chevrons drop their SWIPE word (the meter says RUN!).
- **Phone lag** (`Game.input_lag`, 0.05 s, `?lag=<ms>`; `match.gd` `_swipe_lag`): every
  swipe is timed that much earlier, for the touch reaching the game and the meter's
  picture reaching the screen. A first guess for an iPhone, to tune if her PERFECTs come
  out LATE (raise it) or EARLY (lower it). Because a swipe now counts from earlier but
  still ends when it ends, the late window also shuts that much sooner before a second
  bounce (`Game.late_window(..., extra)`; the balance simulation passes nothing).

Checked: tests 147/0; `tools/timing-check.cjs` practice 20 of 20 and match 24 of 24. The
check now accepts a swipe whose start (moved back by the input lag) fell on the last
RUN! frame but which the game counted because she was in reach when it heard the swipe
(generous to her, marked in its output). Picture: `docs/shots/meter_follow.png` (before:
the bar in the middle of the screen with the gold 70% along; now: under her spot, gold in
the middle, a PERFECT! and a RUN!).

## Baked court light and soft shadows (Dec 6, 2026)

The user asked how much closer the courts and characters can get to the concept art and
said "Do it" to the first step proposed: bake the courts' lighting in Blender.

- **Light maps** (`blender/make_courts.py` `bake_lightmap`, `--samples N`, default 96,
  `--no-light` skips it): Cycles bakes the light on the ground around each court into
  `project/art/courts/<court>_light.png` (1024 px over x -12..12, y -11..13 m, 2.3 cm a
  pixel): red is the sky's light (ambient occlusion reaching `AO_REACH` 4 m: soft shade at
  the foot of walls, stands, posts, benches, the umpire's chair, ball kids), green the
  sun's soft shadows (`SUN_DIR`, `SUN_ANGLE` 24 degrees). A stand-in net casts its shadow:
  the tape and bands solid, the mesh letting half the light through, and no sky shade
  from the mesh. The stand-ins and the bake plane are removed before the scenery is
  exported, so the `.glb` files do not change.
- The baked light comes **high and a little from the far side**, as in the concept art,
  not from the game's sun (behind the camera, `look.gd`): from there every ground shadow
  fell out of sight behind what cast it. The characters keep the game's sun.
- `court.gdshader` and, for the ground, `prop.gdshader` multiply by it (`ao_tint` and
  `sun_shade`, cool, as the concept's shadows), with `CourtView.LM_RECT` (Godot x0, z0,
  x1, z1). The court shader's painted net shadow is gone. The PNGs are imported lossless
  with mipmaps (their `.import` files are committed with `detect_3d/compress_to=0`); they
  add 0.64 MB to the game data (8.9 to 9.5 MB).
- **Soft contact shadows** (`Look.blob`): a quad with a radial fade instead of a flat
  disc, for the players (radius 0.42 of the model scale, was 0.33) and the ball (0.3).

What it does on screen: the far end reads as grounded (shade along the wall, the ball
kids now stand on the court), and every shadow is soft. The open court changes little, as
in the concept, where the court is flat colour. The biggest difference left in the frame
is colour: the concept's court sits on orange, ours on a navy run-off (chosen in round 3).
`?runoff=concept` shows it in orange, waiting on the user. Picture:
`docs/shots/court_light.png` (concept, Stadium before and now, now with the orange
run-off, Beach before and now, and a close-up of the far end).

The next steps on the look were done in the round below.

## Closer to the concept: shading, heads, rackets, orange run-off (Dec 6, 2026)

The user asked for the whole list, one step at a time, each checked with pictures. All
in `docs/shots/concept_push.png` (concept sheets against the seven generated models
before and after; concept against the match frame before and after; Mina and Barnaby's
shading before and after).

- **Character shading** (`art/chars/character.gdshader`, all ten characters): a faint
  two-octave value-noise grain in model space (`grain` 0.022, `grain_scale` 80, none on
  glossy parts) for the matte clay of the source renders; a warm band where light turns to
  shade (`terminator_tint`, `terminator` 0.22), as light scatters in clay; a small
  window catch-light on dark glossy parts only (eyes, noses: `catch_light`), always
  up and left of the camera so the eyes look alive at any angle. A first try with
  coarser grain looked blotchy and lit the penguin's whole beak; both fixed. The baked
  per-vertex shade was left as it was: at match distance it already reads, and finer
  shade would need denser meshes.
- **Bigger heads** (`blender/make_models.py`, the seven generated characters only): the
  concept sheets draw the head wider than the shirt; ours were narrower. Every part the
  head function makes (not tails) now grows by `HEAD_SCALE` 1.14 about the neck
  (`NECK`, z 1.10), so it stays on the collar; the ear and hair joints move with it. A
  character can set `head_scale` to differ. Mina, Barnaby and Penny are the user's own
  models and are unchanged.
- **Rackets** (`lib/model.py` `racket()`, the seven generated): thick cream strings
  (radius 0.0085, was 0.0055) in a 7 by 9 grid (was 5 by 7) and a slightly thicker rim
  (0.031), as the concept draws them. The racket's size is unchanged, so the swing
  contact points in `clip_table.gd` did not move. Triangles stay under the 12k cap
  (9.9k to 11.2k).
- **Orange run-off** on the Stadium by default (the concept's look; the user agreed to do
  the whole list). The `?runoff=` test switch is gone. The Beach keeps its own colours.
  The far end was checked against the concept (`docs/shots/far_end.png`: concept, the
  whole court from high up, the far end close): sky, round green bushes, navy stands
  and the orange-topped board are already the concept's. The one difference, cream
  benches in the concept where we have stands with the crowd that follows the rally,
  was kept on purpose.

Checked: 147 tests pass, the timing check agrees on 20 of 20 swipes, and the swing poses
of all seven re-rigged characters show no head and racket clash in the viewer.

## Link preview picture (Dec 6, 2026)

The user's own "Arianna's Tennis" picture (1200 by 630) shows when the link is texted or
shared: `web/share.jpg` (saved again without metadata), copied into the build by
`tools/export-web.sh`, named by Open Graph and Twitter tags in `project/web/shell.html`
(title "Arianna's Tennis", absolute URL https://kids-tennis.vercel.app/share.jpg).
Messages caches a link's preview on the phone, so a link sent before this may keep the
old plain look; a new one shows the picture.

The game is now called "Arianna's Tennis" everywhere a player sees its name (the user's
ask): the title screen (font 62 in the picker, was 72, so the longer name fits a 375 px
wide phone), the loading screen, the browser tab and home-screen name
(`config/name` in `project.godot`) and the print on the net's tape. The folder and the
Vercel project keep the name kids-tennis.

## Sound effects remade, and a crowd (Dec 5, 2026)

The user: "Sound effects and music will make a big difference. You work on sound effects.
I'll go find some music." Every sound used to be a single code-made tone (the racket was a
420 Hz blip). Now `tools/make_sfx.py` builds 49 files (numpy and ffmpeg, about 20 s; no
recordings, so the set is original and can be remade) into `project/audio/sfx/`:

- **Rackets:** her knock (three variants), a ringing one with a chime for PERFECT, a crack
  and thump for a slam, the CPU's knock duller and further away, a boom and sparkles for
  the super shot.
- **The ball:** a knock on the hard court and a puff on the sand (each softer on the far
  side and for a slow ball), the net rattling, the serve toss.
- **Bodies:** a whoosh on every swing (hers and, quieter, the CPU's), a whoosh and a
  sneaker squeak (a sand crunch at the beach) when she swipes to run.
- **The crowd:** a murmur under every match that grows as a rally gets longer (its player
  goes from -14 dB between points to -8 dB at a rally of 10; quieter at the beach), a
  small cheer or a big roar for her points (a winner, a super, or a rally of 6 or more),
  an "ooh" for a ball just out or the CPU lunging and missing, a kind "aww" when she loses
  a rally of 5 or more, applause at the end. The voices are buzzy sources through vowel
  formant filters, many at once, with claps and whistles.
- **Calls and screens:** a soft "uh-oh" for a fault, chimes for her point and a softer two
  notes for theirs, a drum roll at MATCH POINT!, a trumpet fanfare for a win and a gentle
  tune for a loss, a whoosh, slam and sparkle for the opponent card, three rising star
  dings, a riser and a chime run for the rankings climb, taps and pops for the buttons.

`autoload/sfx.gd` loads them by name (a table with each one's variants, volume, random
pitch change and whether it is long), plays a random variant at a slightly random pitch,
gives the long crowd and fanfare sounds four voices of their own so knocks never cut them
off, and loops the crowd murmur at the level `match.gd` `_crowd_level()` asks for each
frame. WAVs for the short knocks (Godot stores them compressed, QOA), Ogg for the rest:
the game data grew from 4.18 MB to 4.92 MB.

Checked: tests 147/0; a browser bot played a whole match and the debug hook's `sfx` list
(`Sfx.recent`) and `crowd` level showed every hit, bounce, swing, cheer, the drum roll,
fanfare, applause, star dings, climb and rank-up, the crowd rising with the rally, and no
console errors. Listening clips (the same 21 s of a match with the old tones and the new
sounds) were sent to the user; the levels were set from measurements of that mix.

Music: the user is finding songs (they came the same day; see "The soundtrack" below).

## The soundtrack (Dec 5, 2026)

The user sent two songs ("Suno tennis song" and "Generic tennis song", about 3:26 and
3:38, made with Suno) and asked for them as the game's soundtrack. They replace the two
code-made loops (`music_title.ogg`, `music_match.ogg` and `tools/make_music.py` are gone).

- Files: `project/audio/music/song_1.ogg` (the Suno tennis song) and `song_2.ogg` (the
  generic one). Made from the MP3s with ffmpeg: tags stripped, a fixed gain to -18 LUFS
  (the old title loop's loudness, so the effects' mix holds; -4.4 and -4.8 dB, peaks
  about -3.5 dBFS, no limiter), 44.1 kHz stereo Vorbis `-q:a 1` (about 75 kb/s, 2 MB each):
  `ffmpeg -i in.mp3 -map_metadata -1 -af volume=-4.4dB -ar 44100 -ac 2 -c:a libvorbis -q:a 1 out.ogg`.
  The source MP3s are not in the repo. The game data grew from 4.9 MB to 8.9 MB.
- `autoload/sfx.gd`: `SONGS` in playing order; the first song of a visit is random and
  each song is followed by the other. `music("title" | "match" | "")` no longer restarts
  anything: it sets the volume (`MUSIC_DB`: -9 dB on the title, -13 dB under a match,
  gliding 12 dB/s) and starts or fades out the player. Both songs open loud and end with a
  fade of about 10 s, so they were not trimmed to loop. The debug hook shows `music`
  (song and volume).

Checked: tests 147/0; in the browser build the song carried on from the title into the
match and slid from -9 to -13 dB, no console errors; a headless run seeking to a song's end
showed the next song starting, and the music turning off and on again.

## Next steps

**Phase 4, polish and improvements, is planned in `docs/PHASE4.md`** (Dec 5, 2026, after a
fresh play-through of the live build; the rough spots are in `docs/shots/phase4_now.png`).
It folds in what is left of phase 3 (rally counter, shrinking tips, signature moves, the
ladder path and cups, the home-screen app) and comes first: quick fixes to the end
screens and the point calls, hit feel, sound, then new things to play for.

**Phase 3 is planned in `docs/PHASE3.md`** (Dec 4, 2026, after the user's playtest: too
easy, no rallies, no felt difference between matches). Its order of work replaces the list
below where they overlap: Arianna, 5-point matches, a real difficulty curve, swipe
sideways to run, a signature move per opponent, shrinking tips, cups and a ladder path,
and no settings ("just for my daughter").

1. Get the iPhone numbers from the user and tune hit windows, pace and camera from them.
   The download now carries ten characters with seventeen clips each and two courts.
2. Watch a real child play: whether the practice rally and the finger hints are enough,
   how late their swipes are (the balance table's "typical" is a guess), whether TAP and
   the floating stick are usable, and whether the sliding camera helps or distracts. The
   player the game is made for is 8: the "typical" child in the balance table is meant
   as that age, and the "wild" one as a younger sibling.
3. Faces: blinking is in; mouth shapes are not. The names are the plan's and still need
   the trademark check the plan asks for.
4. The balance simulation covers AUTO only; TAP and STICK depend on how fast a child
   moves, which needs measuring first.
5. The late part of the hit window lets a swipe count after the ball has passed the ideal
   point; the ball is then hit from where it is, a little behind the player. Fine for
   the age, but worth a look on the phone.

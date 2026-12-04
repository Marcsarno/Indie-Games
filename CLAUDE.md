# Indie Games

Read `diablo-clone/NOTES.md` first: it has the project state, how the code-drawn art engine
works, the review loop, research findings, what's waiting on the user, and next steps.

- `mario-clone/` is a separate NES-style World 1-1 recreation; read `mario-clone/NOTES.md` for it.
- `city-clone/` is "Grand Theft Coconut Creek", a top-down open-city game in 3D (Three.js, models made with headless Blender scripts, set in Coconut Creek FL); the current map is world `arcade` (low chase camera, robberies with walk-in shops, partners, a garage, hot-wiring parked cars, ten jobs with checkpoints, a car radio waiting for three Suno songs: `city-clone/SONGS.md`; the Jeep has roof rockets, the Tesla an EMP and an autodrive button, the bike a jump; performance research and plan in `city-clone/PERF.md`); start with `city-clone/NOTES.md` (HANDOFF.md is only the original brief).
- `survivors/` is a Vampire Survivors / Brotato style game built on the Diablo game's code (art, classes, skills); four heroes, the camp, unlocks and four difficulty levels are playable; read `survivors/NOTES.md` first.
- `doodle-clone/` is a Halloween Doodle Jump clone in Three.js (2.5D, outfits unlocked with candy, sprites keyed from green-screen video); plan only so far, read `doodle-clone/NOTES.md`.
- `gobble-kitchen/` is "Gobble Gobble Kitchen", a Thanksgiving cooking toy for ages 4-8 in 3D (Vite + three.js + TypeScript, models from headless Blender 4.2 scripts); eight jobs (seven recipes plus Set the Table), the family guests and the dinner are playable; read `gobble-kitchen/NOTES.md` first (`PLAN.md` is the full design plan).
- `kids-tennis/` is a one-thumb swipe tennis game for ages 5-10 (made first for an 8-year-old) in Godot 4.7.2 (GDScript, Compatibility renderer, web export for iPhone Safari, live at https://kids-tennis.vercel.app); a ladder of nine CPU matches to 5 points (a little harder with each win, progress saved, a card for each opponent as the match starts and a rankings climb from #10 to #1 after each win), swipe to hit with an always-on timing meter (`tools/timing-check.cjs` checks it against the real hit) and swipe sideways to run, a super shot every four hits, two courts (Stadium, Beach) with a detailed net that ripples, a camera that slides sideways with the player, service boxes, a practice rally, star unlocks, music and pass-and-play are playable with a roster of ten rigged characters (sixteen clips each: low/high swings, run and sprint, cheers, blinking) and a picker on the title screen; no settings by design (it is for the user's daughter); `tests/balance.gd` simulates whole matches (Mina, Barnaby and Penny are the user's own models and their source renders are the quality floor; the other seven are modelled from the user's concept sheets by `blender/make_models.py`; `blender/build_all.py` rigs all ten); read `kids-tennis/NOTES.md` first (`docs/PHASE1.md` and `docs/PHASE2.md` are the full plans).
- Main game: `diablo-clone/game/` (classic scripts, no build, no image assets; open `index.html`).
  The earlier single-file prototype `diablo-clone/prototype-simple/` is the before/after baseline.
- After changing the game, republish it to the same artifact (see NOTES.md) so the phone link updates.
- Any sprite or art change goes through the `pixel-sprite` skill and `diablo-clone/art/RUBRIC.md`.
- Show changes as before/after comparisons; shader changes get a blind A/B for the user.
- Keep `diablo-clone/NOTES.md` updated when a round of work finishes.
- Commit and push to `main`.

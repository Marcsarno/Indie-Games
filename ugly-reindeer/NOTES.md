# Ugly Christmas Cube Attack

**Play:** https://ugly-christmas-cube-attack.vercel.app (Vercel project `ugly-christmas-cube-attack`, root `ugly-reindeer`, GitHub repo linked).
Production was deployed by hand from branch `claude/eloquent-cori-zv12z1`; pushes to that branch only make previews. To update the live link, create a
production deployment from the new commit (Vercel MCP `create_deployment`, `target: production`) or merge to `main`.

## Round 4: you aim by turning him, and cubes really break
- **The rule** (`src/sight.js`): a gift only fires at cubes that are in view. Each frame a small depth picture is drawn from the eye; the eye also leans about
  14 degrees left, right and up, so the edge of the view counts too. One swipe across the screen is one full turn, a flick carries on, up/down tips him
  (-20 to +54 degrees), arrow keys work on a computer. No automatic spin, apart from one showing-off turn at the start and the last five gifts.
- **Nobody gets stuck:** a gift that sees nothing leans the way to turn, arrows in its colour show at the side (`guide`, `bestTurn`), after 2.2 s he
  turns by himself, and a gift that still sees nothing (or whose cubes no turn can show) helps itself for a moment. Waiting to be shown cubes is never a loss.
- **Breaking** (`src/smash.js`): white-hot swell, split along the cube's own edges, sparks, ring, a ripple of light and lift through the neighbours (worked out
  in the shader, 16 at a time), rubble that bounces, a bigger bang for the last cube of a gift, a combo count. `loose()`: pieces of up to 80 cubes that nothing
  holds up fall and smash; their colours are taken off the gifts that are left (`absorb`), so the numbers still add up.
- Sounds `crunch`, `boom`, `crack`, `tick` in `src/audio.js`; one dizzy line per character (`*_spin`) after a hard flick.
- Tests: `tools/turning.cjs` (real swipes, and every shot checked against the rule), `tools/spinbots.cjs` (turner and lazy player on all levels),
  `tools/film.cjs` (films a page frame by frame), `tools/chain.cjs`, `tools/balance_real.cjs`. Turning yourself: 81 to 106 s a level; never turning: 119 to 161 s.

## Round 3: five levels, balance, animation
- `src/levels.js` holds the levels: reindeer, fruitcake from 1987, melting snowman, cat in the tree, legs in a chimney. Santa is stuck inside every one.
  Sculpts are in `src/models/` (made with `kit.js`; look at one with `node tools/look.mjs <id> out.png`). Portraits: `tools/faces.mjs`.
- **Balance.** Before: every loss came in the first 12 to 18 s, then nobody could lose. Now gifts finish the outside before digging into Santa's box
  (`Board.inner`), and gifts for the sealed layer turn up early at a chosen point (`peaks`). Targets: careful play always wins, casual about 90%, careless
  60 to 75%, no loss in the opening, 70 to 100 s a level. `node tools/balance.mjs all` measures, `tune <level>` searches; `tools/balance_real.cjs` plays the real page.
  Dead air on level 1 fell from 79 s to 7 s (gifts wait half a second for a cube to turn into view, then take any).
- Sources: Pixel Flow averages 71 s for normal and 143 s for hard levels (Gamigion data in `research_notes/`); SayGames on "close wins" and tension peaks
  (blog.say.games); medium and high "juice" beat both none and extreme (survey arXiv 2011.09201), so reactions are short and tied to events.
- Animation: drop from the sky, hop when a key part goes, own idle motion per character, laughing when you lose, the most useful gift hops if you hesitate.
- **Credits screen** (between title and first level): its text and pictures are in `private/`, which is NOT in git because the repository is public.
  `credits.enc` is the encrypted copy; the key is `CREDITS_KEY` in Vercel. `tools/vercel.mjs` puts it back in at build time. `private/` exists only in
  the container that made it, so to change the credits, make a new `private/thanks.json`, pictures and `private/key`, build, and update the variable.
- `node tools/chain.cjs <out>` plays all five levels through the real buttons.

(First called That Is One Ugly Reindeer; the folder keeps that name.)

A one-level holiday gag game for a presentation. Portrait only (a wide screen shows a centred portrait stage).
Same rules as the iPhone cube shooters researched in `research_notes/Cube Land puzzle game/`, with our own
characters, art, music, name and level.

**How it plays:** tap the front gift of a column; it hops into one of five slots and rattles off cubes of its colour
that can be reached. Clear every cube and Santa, who was stuck inside the costume, steps out and dances. A full
tray where nothing fits is a loss (a cookie bribe continues for free). Helpers: fruitcake (blasts a hole), candy cane
hook (takes any gift), cookie (sixth slot). Keys 1-4 tap the columns on a laptop.

- `src/grid.js` grid and palette, `src/reindeer.js` and `src/santa.js` the sculpts, `src/level.js` rules and queue
- `src/main.js` the game, `src/meshes.js` shapes and the cube shading, `src/audio.js` music and effects (all synthesised)
- `src/title.js` the animated title (five picture layers from `tools/title_art.mjs`, debris and snow drawn between them)
- `src/lines.js` what they say; `tools/voices.mjs` records it (AI voices), `tools/images.mjs` + `pack_images.py` make the pictures
- `npm i && npm run build` writes `dist/index.html`, one file that also works offline
- `node tools/sim.mjs 2` plays the level many times; run it after any change to the reindeer or queue
- `node tools/shoot.mjs phone` plays the built game and takes pictures (`CUT=0.985` jumps to the ending, `LOSE=1`, `COST=1`)

The polish target for the game screen was made by repainting a real screenshot (`target` in `tools/title_art.mjs`);
`art/before-after-polish.jpg` shows the result. The announcer shouts on long streaks, and the last five gifts send themselves.

Concept art the sculpts follow: `art/reindeer.jpg`, `art/santa.jpg`. Not tested on a real phone; nobody has listened to the audio yet.

Private phone link: https://claude.ai/artifact/GDifbaMHrdsXH4xFWZPHnq (republish `dist/index.html` to the same artifact).

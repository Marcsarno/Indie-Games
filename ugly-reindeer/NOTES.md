# Ugly Christmas Cube Attack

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

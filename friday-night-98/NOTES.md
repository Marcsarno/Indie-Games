# Friday Night '98 basement

The basement with the user's games on the TV, live at https://friday-night-98.vercel.app (public, no sign-in). Its own Vercel project `friday-night-98`, root directory `friday-night-98`.

- `public/` is an unmodified copy of `site/` from `Basement for the public link.zip` (Dropbox main folder, 2026-12-29): plain static files, no build. Its `vercel.json` caching header is merged into the one here.
- `public/games.js` is the TV's game list. To retire a game set `retired: true`; to add one, copy a line and add `public/assets/c-<id>.webp` (366 x 456).
- Five games were left off on purpose, because their links showed a username. Do not bring them back from an older zip.
- Files under `assets/` are cached by browsers for a week: give a changed picture or model a new name (and update `files.js`) if it must show at once.
- This repo is public. The source, models and Blender files are not copied here.
- To update: replace what is in `public/`, commit and push to `main`. The same link then serves it.
- `vercel.json` skips pushes whose last commit does not touch this folder.

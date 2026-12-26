# Cube Land Puzzle Game: models and presentation

Notes for a design document; nothing is being built. Researched 26 Dec 2026. App Store id 6757154335 (Rotatelab).
Rules, review complaints, rivals, business and psychology are in other notes.

Tags: **[C]** confirmed (source URL), **[S]** seen in an image, **[M]** measured (method given), **[I]** inferred, **[?]** unknown.
Web content is third-party and unverified.

## Sources

| Key | Source | What it is |
|---|---|---|
| CL | https://clashiverse.com/cube-land-levels-1-100-guide/ and -101-200, -201-300, -301-400, -401-500 | fan site: per-level name, cubes, colours, difficulty, plus 10 picture sheets of all 500 models |
| AS | https://apps.apple.com/us/app/cube-land-puzzle-game/id6757154335 | 6 store screenshots |
| GP | https://play.google.com/store/apps/details?id=com.rotatelab.cubeblast | screenshots, description |
| RL | https://rotatelab.com/games/cube-land/ (video: /assets/cubeland/cube-gameplay.mp4) | developer's 30 s gameplay advert, 720x1280, **no audio track** |
| PV | https://www.youtube.com/watch?v=vcnsxpTRgjA | developer's "Cube Land Promo Video" (thumbnails only) |
| YT | public thumbnails and search listings from youtube.com (frames from videos EaNLgKeM2To, FxryFtK2pJw, el1Lh8GnCIM, lQ99-eWF49k, YiK5b56hTrk, JQAZmohDOY8) | real gameplay frames |
| SP | https://socialpeta.com/en/google-play/com.rotatelab.cubeblast | ad-tracking listing |
| DOF | https://www.deconstructoroffun.com/blog/cube-land-how-rotatelab-built-a-hit-from-gaziantep | industry article |
| R | Apple customer-review RSS, 1,190 Cube Land reviews (collected by the rules researcher) | player reports |

Limits: YouTube watch pages hit the bot check (not bypassed). TikTok returns an empty shell and Instagram returns 429, so
**nothing is known about TikTok or Instagram**. No sound was heard from any source.

## 1. The models

### Method
[M] All 500 levels parsed from CL by script; theme assigned by hand from each name **and** the picture sheets (9 levels have no
picture: 44, 93, 169, 234, 256, 315, 358, 400, 481; those were judged by name). Borderline calls are mine, so
read theme counts as about +/-5. CL's pictures are the fan site's own renders, not game screenshots.

| Theme | Levels | Share | Median cubes (min-max) | Median colours (min-max) | Per 100 levels (1-100 ... 401-500) | Normal / Hard / Super |
|---|---|---|---|---|---|---|
| Objects, tools, tech, furniture | 89 | 17.8% | 2,713 (996-5,225) | 9 (2-19) | 6, 15, 21, 27, 20 | 65/19/5 |
| Abstract cubes, spheres, patterns, mechanic boxes | 83 | 16.6% | 2,625 (up to 5,625) | 8 (up to 17) | 21, 15, 13, 16, 18 | 61/14/8 |
| Food and drink | 78 | 15.6% | 2,819 (812-5,494) | 9 (4-14) | 15, 20, 15, 13, 15 | 58/15/5 |
| Animals and creatures | 62 | 12.4% | 2,760 (870-5,369) | 8 (3-17) | 21, 13, 9, 10, 9 | 39/11/12 |
| Vehicles and craft | 47 | 9.4% | 2,786 (1,401-5,304) | 10 (6-14) | 3, 10, 14, 12, 8 | 35/8/4 |
| Characters, people, faces, emoji | 36 | 7.2% | 3,322 (1,228-5,503) | 9 (5-15) | 15, 4, 7, 6, 4 | 28/6/2 |
| Buildings, landmarks, mazes | 28 | 5.6% | 3,280 (1,765-5,991) | 10 (6-17) | 4, 2, 10, 5, 7 | 17/6/5 |
| Nature, plants, space | 28 | 5.6% | 2,650 (1,205-5,306) | 8 (4-13) | 8, 8, 4, 3, 5 | 19/8/1 |
| Sport, games, leisure | 24 | 4.8% | 2,638 (1,172-4,787) | 9 (5-15) | 3, 9, 2, 3, 7 | 16/5/3 |
| Symbols, flags, letters | 16 | 3.2% | 3,414 (2,194-5,491) | 8 (5-14) | 4, 0, 2, 3, 7 | 9/5/2 |
| Musical instruments | 9 | 1.8% | 1,893 (1,369-5,469) | 10 (5-13) | 0, 4, 3, 2, 0 | 8/0/1 |

(Levels 176 and 398, "Large Cube", are listed with 0 cubes and 0 colours, probably because they are made of big numbered blocks [I].)

### Order
- [M] Themes are not scheduled: a level has the same theme as the one before 61 times; chance alone would give 61.
- [M] The first 100 levels lean on the most readable subjects: animals 21, characters/emoji 15, food 15, plus 21 abstract or box levels (including the
  mechanic lessons). Objects rise from 6 to 27 per hundred later, vehicles from 3 to about 12.
- [M] Mechanic-introduction levels are all plain boxes (1, 9, 13, 20, 30, 40, 50, 60, 80, 100, 120, 140, 170, 201, 251, 301,
  351, 401, 451). Levels ending 0 are abstract/box 18 times in 50.
- [M] 64 of 500 are repeats of a name (8 "Large Cube"; 5 each "Diamond", "Mandala", "Geometric Shape"; 2 each Robot, Ufo, Donut,
  Sneakers, Snowman and so on). Most repeats look like new builds or recolours [S].
- **Level numbering differs between builds.** [S] Google Play shows level 68 as a green patterned ball, 255 as a red checker cube
  and 226 as an eyeshadow palette; CL has 68 Wedding Cake, 255 Sphere, 228 Eye Palette (and 165 Checker Box). RL shows 202 as a
  teddy bear; CL's 202 is named "Skull" and pictured as a gold coin. Do not treat a level number as fixed.
- [C R] Level 666 exists as a "666" with horns (many US/CA complaints, latest 24 Dec 2026). It is outside 1-500.

### Hard and Super Hard
| Median (10th-90th percentile) | Normal (355) | Hard (97) | Super Hard (48) |
|---|---|---|---|
| Cubes | 2,460 (1,331-3,768) | 3,490 (2,368-4,358) | 4,330 (3,149-5,369) |
| Colours | 9 (5-12) | 9 (7-14) | 10 (7-13) |
| Shooters | 42 (24-63) | 55 (37-73) | 68 (47-83) |
| Columns | 4 (3-5) | 4 (4-5) | 5 (4-5) |
| Cubes per colour | 295 | 353 | 415 |

- [M] What they share is **size**: about 40% and 75% more cubes, more shooters, more columns. Colour count barely changes. Cubes
  per shooter stays about 60.
- [M] Theme is not the difference, except that animals are 25% of Super Hard against 11% of Normal (26% of all levels ending 9).
- [M] Biggest: L309 Medieval Castle 5,991; L449 "Harder Than It Looks" 5,625; L203 Snowman 5,503; L185 Bread 5,494; L499 letter
  cube 5,491; L119 Piano 5,469. Most colours: L336 potion 19; L228 eye palette 18.

### Favourites
- [?] **Players hardly name any model.** In 1,190 written reviews the praise is for "shapes", "3D", "graphics" and "variety"
  ("Interesting shapes", FR 5★). Named models come up as complaints (666; one Canadian objecting to the US flag).
- [C YT] Most-watched walkthroughs are by level number (300, 199, 250), which tracks sticking points more than liking [I].

### What is inside the models
- [S] Level 19 bear: brown shell over rainbow stripes (GP). Level 84 pumpkin: rainbow core, visible through the face (GP).
  Checker cube: orange/red shell over a green block with pink dots (GP). Pineapple: orange skin over a **second, turquoise
  pineapple** (RL, removed with the vacuum). Grey wall cube smashed by a hammer: rainbow diagonal stripes (RL). Level 68 ball:
  green skin, white lattice, then red/yellow/blue/orange blocks (GP). Level 194 tub: large numbered blocks inside (RL). Striped
  box (251): layers of white/purple, orange, brown, pink (RL). Gift-wrapped levels hide the whole model (RL).
- [C R] "the inner layers of the puzzles often have hidden Easter eggs that are adorable!" (5★ US 2026-08-14).
- [C https://cubelandpuzzlegame.gtyx.net/] A fan site: a board "can resemble a familiar object while still hiding a more
  complicated arrangement of colors inside".
- [I] Recurring recipe: a recognisable skin, a contrasting (often rainbow) filling, sometimes a second object or a message
  ("HARDER THAN IT LOOKS" L449, "LAND CUBE" L499 are on the outside).

## 2. Look

### Cubes [S/M, store image AS 3 and video frames]
- True cubes, near-zero gap: only a thin seam, about 2-4% of an edge (by eye on a 1320 px image).
- Each face is a soft "pillow" tile: rounded inner square (corner radius roughly 20% of edge) with a lighter rim on the top and
  left and a small glossy highlight. Plastic-toy finish, no texture.
- [M, pixel samples] Flat three-tone shading: red front #D5201F / side #B80A09 / top #D30F0D; white #FEEDEF / #D1ADA4 / #FFEDEE;
  yellow #FFB41C / #D76E00; black #4C4A4F / #271C1B. Shadows are warm (white goes pinkish-brown, yellow goes orange).
- Size on screen: about 5% of screen width on a small model (chick), about 3% on a 750-level cube.
- A soft, blurred oval drop shadow floats under the model on the plain background. No floor, no horizon.

### Screen layout [M: pixel positions on a 332x720 gameplay frame from YT, about +/-1%]
| Band | From top | Share of height |
|---|---|---|
| Status bar, coins, "LEVEL N", 5-icon level strip, cog | 0-14% | 14% |
| Model (turning on empty background) | 14-62% | about 48% |
| 5 slots (shooters sit in them) | 62-72% | 10% |
| Shooter columns (front bright, next rows dimmed) | 74-92% | 18% |
| Booster bar (overlaps the third shooter row) | 90-100% | 10% |

Model width is 70-90% of screen width. A slot is about 13% of width, a shooter about 11%.

### Parts
- **Backgrounds** [M]: in-game navy, about #273A64 to #24365A (GP). Also seen: blue #107AD7, purple #462756, slate #31445B,
  red #B7191B, green #1F552D (AS); the booster bar recolours too (purple, blue, crimson). Looks like selectable or level-based
  themes [I].
- **Shooter** [S]: a rounded cube "pack" in its own colour with a nozzle hump, two stubby feet and a thick black outline; no
  face. Glossy top, darker lower third. Linked shooters are joined by a bar; hidden ones are slate with "?" pattern; frozen
  ones are cyan ice.
- **Numbers** [S]: heavy rounded sans, white with a thick dark outline, on the shooter front. Looks like a Lilita One type
  face [I]. Queued rows use faded numbers.
- **Slots** [S]: recessed rounded squares, a darker shade of the background.
- **Shots** [S]: white round-headed bolts with a tapering, translucent grey-white tail, several per shooter in flight at once,
  converging on the model. Not coloured.
- **Debris** [S]: hit cubes break into smaller cubes of the same colour that scatter with short streaks and shrink. A gift box
  bursts into heart/shard confetti.
- **Boosters** [S RL]: round white badges with a count or green "+". RL also shows a **cannon booster** with the prompt "Tap a
  cube to blast big!", and a vacuum cleaner that sucks one colour off as a stream of cubes.

### Palette [M]
CL's descriptions use 20 colour names: Orange, Black, White, Red, Purple, Blue, Dark Orange, Peach, Pink, Dark Green, Brown,
Turquoise, Green, Raspberry, Dark Red, Yellow, Light Gray, Dark Gray, Teal, Lilac (+ Golden, wall grey).

In-game samples (upper face of shooters in store images, or video frames, +/-10 per channel):

| Colour | Hex | Colour | Hex |
|---|---|---|---|
| Yellow | #FFFF00 | Turquoise | #44FFFF |
| Orange | #FCA404 | Green | #04D45C |
| Dark Orange | #E85004 | Dark Green | #0C8404 |
| Red | #DC1414 | Brown | #865B2B |
| Dark Red | #8C0404 | Peach | #FFEABE |
| Pink | #FF57FF | White | #FCF5FB |
| Lilac | #CE83E6 | Black | #36353D |
| Purple | #8C1CD4 | Raspberry* | #CC1464 |
| Blue | #3087DF | Teal*, Light/Dark Gray* | #1E8C78, #A8A0A0, #706868 |

\* estimated from the fan renders, not sampled in game.

### Siblings [S, App Store screenshots via itunes.apple.com/search; M for hex]
| | Pixel Flow! (6751056652) | Cube Smash (6786206777) | Voxel Blast Jam (6756567755) |
|---|---|---|---|
| Model | flat pixel picture, seen nearly head-on | **true 3D voxel model**, closest to Cube Land | flat or low-relief pixel picture, slightly tilted |
| Frame | rounded conveyor track | none; planter blocks in the corners | rounded conveyor track |
| Background | dusky violet-grey #433F60 / #4B4A6A | warm grey about #72626C | grey to blue-violet |
| Shooter | cube pig with face, ears, feet | bean/egg capsule, no face | round turret with a face |
| Slots | 5 dark squares | 5 in a metal tray with stars | 5 squares, red-rimmed when full |
| Effects | sparkles, big character reveals | large fire/explosion booster, cannon | glowing blue beam shots |
| Store banner | coloured slant banner + big mascot | flat colour bar, two words | slant banner + alien mascot |
| Dominant colours | blues #1050F0 #10B0F0, coral #F05050, yellow | yellow #F0D010, orange #F09010, blue #3050F0 | cyan #10F0F0, yellow, red #F01010, magenta #F010F0 |

Cube Land differs by: a plain saturated background with no track or scenery, a model that fills half the screen, faceless
shooters, and white shot trails.

## 3. Motion and sound

### Motion
- [C R; DOF] The model turns by itself and can be dragged. A German review (4★ 2026-09-10): after you stop it, it resumes after
  1-2 seconds. DOF: when no shot is possible it rotates itself looking for one.
- [M, rough, RL] Idle turn is roughly 20-40 degrees per second (judged from face widths across frames).
- [M, RL, level 251 frames at 10 fps] A shooter's counter falls about **27 per second**; several shooters fire in parallel. A
  tapped shooter reaches its slot in about 0.2 s and starts firing at once; shooters wobble and tilt while firing; a spent one
  pops as it leaves. This is an advert, so it may be sped up.
- [C R] Near the end the game auto-places the last shooters and spins fast. Loved ("I love the fast spin at the end of a
  round!", 5★ US 2026-07-23) and hated ("the most satisfying part of the game I never get to play", 3★ US 2026-06-23). At least
  one stuck level came from the spin being too fast for shots to connect (3★ US 2026-03-27).
- [C R] Since about Aug 2026 shooters slide left when a slot empties.
- [?] Easing curves, hit-stop, screen shake, level-clear sequence.

### Sound and vibration
- [C R] Cube hits make a **popping** sound, the most-mentioned sound: "the popping sounds" (3★ US 2026-07-27), "the cute sound
  it makes while popping the cubes" (4★ CA 2026-06-17, the reason for downloading), "ASMR feel" (3★ US 2026-09-29), JP 5★
  2026-06-14 praises the clearing sound.
- [C R] Music exists and one player calls it "mellow" (5★ US 2026-10-22); one asks for "better music" (5★ AU 2026-07-25).
- [C R] The screw sound (tool box, level 170) is disliked: "like nails on a chalk board" (2★ CA 2026-10-23); also 5★ AU.
- [C R] Separate audio types: "sfx, music and level complete" (2★ US 2026-09-11). One says sound settings reset on reopening
  (3★ US 2026-07-30). Ads ignore the mute.
- [C R] Phone vibration while shooting is praised once (3★ US 2026-06-23).
- [?] Full settings menu, whether vibration has its own switch, pitch changes on streaks, how sound scales with many shooters.
- [C R] Settings players ask for: auto-rotate off, auto-finish off.

## 4. Videos and adverts

### YouTube [C: search results pages, 26 Dec 2026]
| Views | Channel | Title |
|---|---|---|
| 61,014 (third-party count, cached Aug 2026) | Marketing Rotatelab | Cube Land Promo Video (PV) |
| 16,944 | Daisy Gaming | Cube Land Puzzle Level 300 Walkthrough |
| 12,296 | two & a half gamers | Cube Land: How RotateLab went from idea to $300K/Day in Just 6 Months |
| 11,663 | Daisy Gaming | ... Level 199 Walkthrough |
| 5,602 / 5,470 | Daisy Gaming | ... Level 250 / 386 Walkthrough |
| 4,750 | Bamsi Gaming 2.0 | ... Levels 1-20 Gameplay Walkthrough |
| 4,664 | Cube Land攻略 | Level 750 Super Hard Walkthrough |
| 4,201 | The Logic Gaming | ... Level 259 Walkthrough Solution |
| 3,980 | IOSTouchplayHD | ... IOS Gameplay Video (HD) |

- Third-party count source: https://returnyoutubedislikeapi.com/votes?videoId=vcnsxpTRgjA
- Shorts are small: the top one is "Cube Land Level 2 - So Satisfying!" at 1.5K views; then "SUPERHARD LVL" 1.4K. Hooks used
  by others: "So Satisfying", "Can You Beat This Hard ... Level?", "I thought this level was really hard", "Can You Reach the
  Green Core?".
- [I] There is no viral creator scene on YouTube; views are help-seeking (walkthroughs). ("Cube Land" searches are swamped by an
  unrelated 34M-view Minecraft song.)
- Uploads now reach levels 884-899 and "Round 60" (after the journey ends), higher than the level counts in the rules notes.

### Adverts
- [C SP] Video ads 58-59 s on AppLovin and Unity Ads (the longest-seen run 140-194 active days), several AppLovin playables, and
  static images with "Choose the right shooter" / "Match colors and clear 3D cube blocks in relaxing block blast puzzles!".
  SP counts 2,341 creatives in the last 30 days.
- [C DOF] About 200-250 creatives over the 30-day scaling window. **Conflicts with SP's 2,341** (different periods or counting).
- [S RL, 30 s] Fast montage of real-looking gameplay with a hand cursor, a new model every 2-4 s, level number visible:
  teddy bear, lattice cube, tub of numbered blocks, vacuum stripping a pineapple to a turquoise one, rainbow mandala drum,
  gift box counting 4-3-2-1 to scissors, giant cat hit by a cannon ("Tap a cube to blast big!"), Rubik cube, striped box,
  yacht, pink box, hammer breaking a grey cube to rainbow; ends on the logo with a voxel street, teddy bear and DOWNLOAD.
- [S PV thumbnails] Gift box bursting into confetti with a huge "3"; vacuum on a pineapple; same end card.
- [I] The hooks are transformation and reveal (skin off, something else inside), countdowns and big single actions, not
  queue strategy.
- [?] What the 59 s network ads actually show: SP gives no description and none was viewed.

### Do players say it matches the ads?
- Mostly silent; the few comments split. Yes: "The actual game is just like the ads" (5★ US 2026-08-10); "thought it looked
  fake but it's actually real" (5★ US 2026-07-09); "does exactly as advertised" (5★ US 2026-08-22).
- No: "I really wish the puzzles were as amazing as the ones in the adds but they are very juvenile" (1★ US 2026-09-15); a
  playable ad did not let you turn the picture and did not auto-finish, and the player preferred it (4★ US 2026-09-23); "not
  like the advert" (3★ GB 2026-09-11).

## 5. Colour clarity

### Method
[M] CIEDE2000 between the 20 colours above, normal vision and simulated deuteranopia and protanopia (Machado 2009, full
severity, in linear RGB). Run twice: in-game samples (4 of them estimated) and, as a check, the fan renders (one consistent
lighting, darker). This is flat-colour maths: real cubes add shading, motion and small size, so it is optimistic. Rule of thumb
used [I]: under 10 = easy to confuse at a glance, 10-15 = care needed.

### Pairs (in-game palette; lower is worse)
| Vision | Under 10 | 10-15 (selection) |
|---|---|---|
| Normal | Pink/Lilac 9.5 | Red/Dark Orange 12.1 |
| Deuteranopia | Pink/Lilac 3.6, Dark Green/Brown 4.4, Teal/Dark Gray 6.0, Red/Dark Green 7.0, Red/Dark Orange 7.1, Raspberry/Dark Gray 9.7, Dark Red/Brown 9.9 | Orange/Green 10.3, Purple/Blue 11.2, Turquoise/White 12.0, Yellow/Orange 13.4 |
| Protanopia | Dark Orange/Dark Green 3.4, Turquoise/White 3.5, Pink/Blue 4.2, Red/Brown 4.4, Lilac/Blue 4.7, Pink/Lilac 5.9, Orange/Green 7.0, Dark Orange/Brown 9.0 | Red/Dark Orange 10.6, Red/Dark Red 12.2, Yellow/Green 13.9 |

- Both palettes agree on: Pink/Lilac, Dark Green/Brown, Red/Brown, Teal/Dark Gray, Pink/Blue and Lilac/Blue (protan),
  Turquoise/White (protan), Dark Orange/Dark Green (protan), Orange/Green (protan).
- Shade risk [I]: a shaded side face of Red (#B80A09) drifts toward Dark Red; shaded Orange/Yellow drift toward Dark Orange.
  Fan renders already put Red/Dark Red at 12.5 for normal vision.
- [C R] Only one colour complaint found: three yellows side by side (TR 4★ 2026-10-08).

### How many stay readable at once
[M] Largest subset of the 20 with every pair above a threshold:

| Threshold | Normal vision (in-game / renders) | All three vision types (in-game / renders) |
|---|---|---|
| 10 | 19 / 19 | 12 / 10 |
| 15 | 18 / 17 | 10 / 7 |
| 20 | 16 / 12 | 8 / 5 |

- So about **8-10 colours** is the safe ceiling for colour-blind players without symbols; a 10-colour-safe set at 15: Pink,
  Yellow, Dark Gray, White, Light Gray, Dark Orange, Black, Dark Red, Peach, Purple.
- [M] The game exceeds that often: 285 of 498 levels use more than 8 colours, 132 more than 10, 63 more than 12, max 19.
  Among just the listed main colours, Orange and Dark Orange appear together in 134 levels, Red and Dark Red in 63, Red and
  Dark Orange in 37, Brown and Dark Green in 17.
- [S] No colour symbols or colour-blind mode seen; no source says one exists [?].

## Appendix: level numbers by theme (CL numbering, hand-classified)

- **Animals**: 4, 5, 6, 7, 11, 14, 17, 19, 28, 38, 39, 46, 49, 54, 71, 74, 75, 83, 86, 89, 95, 122, 125, 139, 141, 159, 163, 173, 187, 193, 197, 198, 199, 200, 207, 211, 212, 229, 231, 256, 283, 291, 299, 305, 312, 321, 322, 344, 348, 349, 379, 390, 394, 415, 439, 441, 446, 450, 459, 484, 490, 496
- **Food/drink**: 2, 16, 29, 42, 53, 57, 61, 65, 68, 72, 73, 77, 78, 81, 98, 101, 108, 112, 117, 130, 133, 144, 146, 151, 153, 155, 157, 164, 174, 181, 185, 186, 190, 195, 196, 204, 210, 225, 226, 230, 234, 235, 236, 239, 242, 246, 247, 272, 289, 295, 314, 316, 324, 332, 338, 341, 360, 376, 378, 388, 391, 393, 399, 404, 431, 434, 436, 442, 458, 462, 464, 469, 474, 476, 477, 480, 481, 498
- **Vehicles**: 45, 56, 87, 121, 123, 135, 150, 156, 160, 162, 167, 171, 189, 206, 209, 217, 237, 241, 249, 257, 262, 267, 282, 288, 290, 292, 300, 323, 325, 330, 363, 365, 369, 371, 377, 381, 382, 384, 386, 405, 412, 444, 467, 468, 482, 483, 492
- **Buildings**: 18, 27, 69, 91, 107, 142, 223, 232, 253, 254, 259, 261, 265, 269, 271, 286, 306, 309, 318, 368, 392, 402, 407, 416, 426, 438, 479, 485
- **Characters**: 10, 12, 21, 31, 33, 35, 37, 44, 47, 48, 52, 58, 67, 82, 93, 104, 105, 115, 161, 202, 203, 224, 243, 270, 279, 296, 311, 315, 327, 358, 375, 400, 409, 433, 470, 491
- **Nature/space**: 15, 24, 25, 34, 43, 62, 84, 96, 106, 109, 113, 131, 137, 148, 166, 182, 220, 245, 266, 278, 320, 333, 334, 425, 448, 452, 456, 472
- **Sport/games**: 8, 32, 59, 110, 116, 118, 147, 154, 178, 183, 191, 194, 238, 287, 342, 357, 366, 414, 419, 429, 440, 443, 460, 493
- **Music**: 102, 119, 172, 180, 208, 285, 298, 354, 387
- **Objects**: 3, 63, 92, 94, 97, 99, 103, 111, 114, 126, 134, 136, 138, 143, 145, 158, 168, 169, 175, 184, 192, 205, 214, 215, 216, 218, 221, 222, 227, 228, 244, 248, 252, 260, 264, 268, 273, 274, 281, 293, 294, 297, 302, 303, 307, 308, 313, 319, 326, 335, 336, 337, 339, 340, 345, 347, 352, 355, 356, 361, 362, 367, 373, 374, 383, 385, 389, 395, 397, 403, 406, 411, 413, 417, 418, 421, 422, 424, 428, 430, 432, 435, 445, 465, 466, 475, 487, 488, 494
- **Symbols**: 22, 23, 26, 36, 219, 280, 317, 328, 380, 408, 410, 420, 423, 455, 486, 499
- **Abstract/boxes**: 1, 9, 13, 20, 30, 40, 41, 50, 51, 55, 60, 64, 66, 70, 76, 79, 80, 85, 88, 90, 100, 120, 124, 127, 128, 129, 132, 140, 149, 152, 165, 170, 176, 177, 179, 188, 201, 213, 233, 240, 250, 251, 255, 258, 263, 275, 276, 277, 284, 301, 304, 310, 329, 331, 343, 346, 350, 351, 353, 359, 364, 370, 372, 396, 398, 401, 427, 437, 447, 449, 451, 453, 454, 457, 461, 463, 471, 473, 478, 489, 495, 497, 500

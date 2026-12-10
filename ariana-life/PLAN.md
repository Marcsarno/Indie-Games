# Ariana's Life (working title) — plan, draft 1

Status: **planning only** (Dec 10, 2026). No art, no code yet. This draft holds the concept,
what we reuse from the other games, the tech plan and the open questions. Questions still
open are marked **(Q#)**.

**Decided by the user (Dec 10, 2026):** Ariana drives her own kid car; the game is played in
**landscape**; the town is an **invented cute town** (no real map or photos); the first
version has **room decorating, outfits, a pet and the Christmas season**.

## 1. The idea in one paragraph

A cosy, kid-friendly 3D life simulator starring Ariana (8). She wakes up in her own house,
looks for her elf, then plans her day: drive around town, go to martial arts, have a tennis
lesson, hunt for squishies, come home. Every activity is a short, fun mini-game. Nothing
can be failed, everything earns something (stars, squishies, stickers, outfits, room
decorations). It runs in the phone's browser, made in three.js with every model built by
Blender scripts, like Gobble Gobble Kitchen.

## 2. Design rules (from the other kids' games and the user's notes)

1. **One clear way to play.** No settings menus or option toggles; tuning switches are URL
   parameters only (the rule from the tennis game).
2. **Phone first, landscape.** iPhone Safari held sideways, touch only, finger gestures
   (swipes, taps, drags). If the phone is upright the game turns itself, like the kitchen game.
3. **Never lose.** No game over, no timers that punish. A miss is funny, not a fail.
4. **Short loops.** Each activity is 1 to 4 minutes; a whole "day" is about 15 to 20 minutes.
5. **Every touch does something.** Things in the house wobble, squeak, light up.
6. **Kid friendly.** None of the city game's crime, police, crashes with people or blood.
   Pedestrians step aside; bumping a car is a cartoon "boing".
7. **Judge every change by whether it is more fun for her.**

## 3. The day loop

```
Wake up (bedroom) -> Find the elf -> Breakfast -> Pick the day's plans
   -> Drive to a place -> Activity -> (more places) -> Drive home
   -> Evening: show off new squishies, decorate the room -> Bedtime (save)
```

- A friendly clock moves through morning, afternoon, evening (sky colour and light change),
  but it only moves when an activity finishes, never in real time, so nothing is rushed.
- **Day planner:** a picture card board (tennis racket, karate belt, squishy, house) where she
  picks two or three things for today. The car's map shows them as glowing pins.
- Free roam is always allowed: she can skip the plan and just drive or explore the house.

## 4. Places and activities

### 4.1 Home (hub)
- An invented, cosy toy house: bedroom, kitchen, living room, playroom, bathroom,
  backyard, garage with her kid car. Christmas tree and lights inside and out.
- Walk with a tap-to-move or floating joystick (the tennis game's floating stick).
- **Find the Elf** (every morning): her elf hides somewhere new in the house in a funny
  pose (in the cereal box, hanging from the lamp, making flour angels, zip-lining on a
  string of lights). She searches the rooms; a sparkle trail and "warmer / colder" jingle
  help if she is slow (hints after 20 s, 40 s). Found = a little scene + elf note + sticker.
  We design our own elf (name and outfit from Ariana), not the branded one. **(Q3)**
- **Her room:** squishy shelf and bed where the collected squishies sit, outfits wardrobe,
  decorations she can place (the classic life-sim "make it yours" part).
- **Outfits:** a wardrobe of clothes, shoes and hairstyles unlocked with stars; her dojo
  uniform and tennis clothes switch on by themselves at those places.
- **Pet:** lives at home, follows her around the house, can ride along in the car. Feed it,
  play fetch, give it a bath; it gets its own hat and collar items. **(Q3: which animal)**
- Small home moments: breakfast (pour cereal, flip a pancake), brush teeth.

### 4.2 Driving around town
- **Ariana drives her own kid car** (decided): a bright, chunky mini car she can repaint
  and add stickers to; later maybe a scooter or bike for the park paths.
- Driving code from `city-clone/` (see 6.2): arcade handling, the low chase camera that
  turns to keep the road going up, on-screen arrows + gas/brake, the road assist,
  ambient traffic that follows lanes. Autodrive (from the Tesla) to a chosen pin is a
  great fit for a child: hold the gas, the car steers itself.
- An invented small cute town, not a big city: home street, the dojo, the tennis club,
  a toy store, a park, an ice-cream stop, a pet shop, Grandma's house. Bright, sunny,
  Florida-ish palms, decorated for Christmas (lights on the houses, a town tree, no snow
  or a little magic snow at the town tree).
- Collectibles on the road: squishy balloons, gold stars, car-wash, honk-at-friends.
- **Christmas season:** lights, a town tree to light up, presents to deliver to
  neighbours as a little driving job, the elf's daily mischief at home.

### 4.3 Martial arts (dojo)
- Which art? (karate, taekwondo, jiu-jitsu...) and her real belt colour. **(Q3)**
- Lesson mini-games, each a minute or two:
  - **Kata / forms:** a follow-the-moves rhythm game: arrows and pictures of punches,
    kicks and blocks slide in, she swipes the matching gesture on the beat.
  - **Board breaking:** hold to charge, release in the green, the board splits. Thicker
    boards as she goes.
  - **Pad drills with the teacher:** pads pop up left/right/high/low, tap or swipe to hit.
- Earning stripes on the belt; a **belt test** after enough stripes with a little
  ceremony, the new belt shows on her model everywhere in the game.

### 4.4 Tennis lessons (tennis club)
- Built from the tennis game's mechanics: swipe to hit (angle = lane, length = depth,
  curve = spin, tap = drop shot), the green ring when a swing will connect, the landing
  ring, auto-run so she only swipes.
- In this game it is a **lesson**, not the full ladder: coach feeds balls, targets to hit
  (cones, buckets, a giant target), then a short match against the coach or a friend.
- Note: the tennis game is **Godot**, not three.js, so its code is ported to TypeScript
  (the swipe resolver, the hit timing, the ball flight solver, the CPU), not copied.
  Its Blender character pipeline (`kids-tennis/blender/lib/rig.py`, `clips.py`) is Python
  and carries straight over.

### 4.5 Squishy hunting
- Collectible soft toys, our own designs (not the branded ones): a dumpling, a cat, a
  frog, a cupcake, an axolotl, a cow, a narwhal... each with a name, a squeeze sound and
  a rarity (common, sparkly, golden). The dumpling one is in the first set.
- Where they are: hidden around the house and town (behind the couch, in a tree at the
  park, on the dojo roof), in the toy store (spend stars), from a claw machine (a gentle,
  always-wins-eventually one), and as rewards from the other activities.
- **Squishy book:** a grid of silhouettes that fill in. Tapping one squishes it.
- In her room they pile up on the bed and shelf.

## 5. Characters
- **Ariana** — fully rigged and animated (walk, run, idle, sit, drive, cheer, punch, kick,
  block, bow, tennis swings, search, squeeze, sleep). Start from the kitchen game's
  "Arianna" likeness (ponytail, white tee with blue print) and the tennis game's rig.
  Spelling: the kitchen game uses "Arianna"; this plan uses "Ariana" as typed. **(Q1)**
- **Family:** Mom, Dad, little sister Lilah, the grandparents (Grammy, Babcia, Dziadziu)
  already exist as toy likenesses in the kitchen game and can be reused. **(Q1)**
- **Elf**, **martial arts teacher**, **tennis coach**, **the pet**, friends. **(Q1, Q3)**
- Style: the same bright toy look as the kitchen game (soft shading, chunky proportions).

## 6. Tech plan

### 6.1 Stack (same as Gobble Gobble Kitchen)
- Vite + three.js + TypeScript; one single-file build for the private artifact (phone link).
- Models from **headless Blender 4.2** Python scripts (`blender/`), exported as glTF,
  compressed with meshopt, textures as small KTX2/WebP atlases.
- One shared character rig and clip table for every person (Ariana, family, coach...).
- Sound: synthesised SFX (as in the city and tennis games), narrator lines from Kokoro TTS
  (`gobble-kitchen/tools/voice`), music from the user's Suno songs if wanted.

### 6.2 What we reuse and from where
| Need | Source | How |
|---|---|---|
| Build, single-file artifact, asset script, Blender setup | `gobble-kitchen/` (`scripts/`, `vite.config.ts`, `blender/lib`) | copy and trim |
| Ariana and family likenesses | `gobble-kitchen/blender/assets/guest.py`, `src/game/guests.ts` | upgrade to a full rig |
| Character rig + animation clips | `kids-tennis/blender/lib/rig.py`, `clips.py` (branch `claude/kids-tennis-phase-1-dlmh5q`) | copy, add new clips |
| Tennis swipe, hit timing, ball flight, CPU | `kids-tennis/project/` (GDScript) | port to TypeScript |
| Car handling, chase camera, arrows + gas UI, autodrive, traffic, walkers | `city-clone/viewer/index.html` (driving block, `ARCADE` constants), `traffic.js`, `people.js`, `track.js` | pull out into a clean `drive/` module; drop police, robbery, damage, rockets |
| Car models (Blender) | `city-clone/blender/scripts/export_cars.py` | reuse, repaint kid-friendly |
| Road kit (curved roads, junctions, lakes) | `city-clone/blender/scripts/roads.py` | reuse for the small town |
| Performance lessons | `city-clone/PERF.md` | follow from day one |

### 6.3 Making it fast on a phone (budget, set before any art)
- **Per scene:** under ~120 draw calls, under ~250k triangles, one shadow-casting light,
  textures in a few atlases. Measured on her phone before every round.
- **Separate scenes, loaded on demand:** House, Town, Dojo, Tennis Club, Toy Store. Only one
  is in memory; a quick, fun transition (car pulling up, door opening) hides loading.
- **Baked light:** lighting and soft shadows baked into the textures in Blender for
  houses and buildings (it looks good and costs nothing at run time); real-time shadow
  only for Ariana and moving things.
- Instancing for trees, fences, squishies, traffic; tiles culled by distance in town
  (what the city game already does).
- Frame-rate guard: lower the render scale automatically if the phone drops below 50 fps.

### 6.4 Saving
- Progress (squishies, belt, stars, room decorations, the elf's found spots) saved in
  the browser's local storage, like the tennis and kitchen games.

## 7. Build order (once the questions are answered)

1. **Phase 0 — skeleton:** project setup, Ariana placeholder walking in a grey-box house,
   scene loading, save. Measure on her phone.
2. **Phase 1 — Home + Elf:** the house in Blender, the elf hunt, her room, squishy shelf.
3. **Phase 2 — Driving:** the driving module from the city game, small town, map pins.
4. **Phase 3 — Tennis lesson:** port of the tennis mechanics, the club scene.
5. **Phase 4 — Martial arts:** dojo, kata rhythm, boards, pads, belt test.
6. **Phase 5 — Squishies everywhere:** set of ~24, toy store, claw machine, book.
7. **Phase 6 — The day loop:** planner, clock, evening and bedtime, polish, sound, voice.

Each phase ends with a playable build on the phone link and before/after pictures.

## 8. Open questions for the user
1. **Q1 People:** name spelling (Ariana as typed, or Arianna as in the kitchen game)? Who
   else to include (family, friends, teachers, coach)? Reuse the kitchen game's family?
2. **Q2 Her kid car:** what should it look like (colour, style: mini Jeep, golf cart,
   convertible, something silly)?
3. **Q3 Details:** which martial art, and her real belt colour? The elf's name and look?
   Her favourite real squishies (ours stay original but in the same spirit)? Which pet?

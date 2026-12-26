# Cube Land Puzzle Game (Rotatelab): rules and players

Passes 1 and 2 of 3. Notes for a design document; nothing is being built. Researched 26 Dec 2026.
App Store id 6757154335, Android `com.rotatelab.cubeblast`. Not Picroma's "Cube World".

See "Pass 2 changes" at the end. Tags: **[C]** confirmed by a written source; **[S]** seen in a store screenshot or video thumbnail;
**[I]** inferred; **[?]** unknown. Sources are keyed below. Web content here is third-party and unverified.

## Sources

| Key | Source | Weight |
|---|---|---|
| AS | https://apps.apple.com/us/app/cube-land-puzzle-game/id6757154335 (+ https://itunes.apple.com/lookup?id=6757154335) | official listing |
| GP | https://play.google.com/store/apps/details?id=com.rotatelab.cubeblast | official listing |
| CM | https://clashiverse.com/cube-land-mechanics-guide/ (6 Dec 2026, covers v0.6.6) | fan site; says it is "based on how the game is built", method not shown |
| CB | https://clashiverse.com/cube-land-beginner-guide/ , https://clashiverse.com/cube-land-wiki/ | same site |
| CL | https://clashiverse.com/cube-land-levels-1-100-guide/ (and -101-200, -201-300, -301-400, -401-500) | same site, per-level data |
| FGD | https://friendlygamedev.com/game-reviews/cube-land/ (28 Aug 2026) | industry write-up |
| POD | "two & a half gamers", 30 Jul 2026 episode notes: https://podcasts.apple.com/us/podcast/cube-land-how-rotatelab-went-from-idea-to-%24300k-day/id1605244897?i=1000779107434 | industry, notes only (audio not heard) |
| GAM | https://gamigion.substack.com/p/cube-land-level-deconstruction-1 and .../cube-smash-level-deconstruction-1 | industry, free part only (rest paywalled) |
| PG | https://pocketgamer.biz/trkiye-studio-rotatelab-secures-investment-from-arcadia-and-laton/ | trade press |
| DOF | https://www.deconstructoroffun.com/blog/cube-land-how-rotatelab-built-a-hit-from-gaziantep (Aylin Yazıcı, 9 Nov 2026) | industry analyst who describes play |
| VID | still frames (i.ytimg.com `maxres1-3`) from the walkthrough videos linked at https://cubelandpuzzlegame.gtyx.net/level-N/ ; 67 videos, levels 1-701; channels Cotton Games, The Logic Gaming, Daisy Gaming and others; the dates obtained run Jun-Oct 2026 | first-hand screen evidence, older builds. No video was downloaded |
| R | Apple customer-review RSS, 46 storefronts (see Players) | player reports |

Low-quality and not relied on: playcubeland.com (names boosters "Paint" and "Hammer" and says each level has five stages;
both conflict with CM and the screenshots). Its mention of hearts and timed unlimited hearts matches reviews.

## A. Rules

### Screen
- [S] Top: coin counter (+), "LEVEL N", a strip of 5 small level icons with the current one highlighted in the middle
  (previous two levels ticked, next two locked: a level preview [S VID]), settings cog. Then the voxel model, 5 slots, shooter columns, booster bar.
  Portrait. App Store art omits the level number; Google Play art and videos show it.
- [S] Shooters are small coloured blocks with an ammo number. Columns show the front one plus the ones behind, dimmed.
- [C CL, S VID] 2 to 5 columns (median 4).
- [S VID] Level 1 opens with "Tap To Select" and a pointing hand. A win shows "Well Done! / Tap to Skip" with confetti, then
  "Level Complete!": a bear-shaped preview of the next obstacle with a "NEXT FEATURE n%" bar (100% = "UNLOCKED"), coins,
  "Claim" (30) and a rewarded-ad "x2" (60, seen from level 11). From about level 27 also crowns (x2, x6) and a cube item.
  A new obstacle gets a full-screen "New Item" card (level 100: "Wall Unlocked! Can't shoot past through it!").

### Turn flow
| Rule | Tag |
|---|---|
| Only the front shooter of a column can be tapped; it moves into a slot | [C CB wiki] |
| 5 slots; a sixth via the Extra Slot booster | [C CM] |
| A tapped shooter flies to a free slot (leftmost first). Videos show gaps left where one emptied; since about Aug 2026 the rest slide left, with a "pop" | [S VID] + [C R: 2★ US 2026-08-19] |
| It fires by itself at visible cubes of its colour; no aiming | [C CB, DOF] (store text says "aim", but no aiming control appears anywhere) |
| One bullet = one cube; each colour's ammo equals its cube count (checked on level 1 only, 3 of 3 colours) | [S VID + CL], see "Ammo" |
| All slotted shooters fire at the same time, several streams at once; hit cubes burst into debris | [S] |
| You can tap while others fire: a new shooter is seen flying in mid-volley | [S VID] |
| A shooter with nothing reachable waits in its slot and keeps its ammo | [C CB] |
| A shooter leaves and frees the slot when its ammo reaches 0 | [C CB] |
| Unlike Pixel Flow there is no conveyor: a slotted shooter stays put; you cannot cycle extras round | [C R: 2★ US 2026-08-03] |
| Same-colour shooters do **not** merge; several of one colour sit side by side (61/61/71 pink; five green at level 68) | [S] |
| Which cube is hit first (nearest, lowest, row order) | [?] |

- **Reachable** [C CB, CL, DOF]: only exposed cubes on the outer layer. Inner colours wait until what covers them is gone.
  Walls (L100) block shots.
- **Far side** [C DOF]: the game fails a level only when the slots are full and none of the shooters can reach a visible cube
  of its colour, and before that "the game rotates the object by itself to search for a valid shot", so a cube on the far
  side does not cost the level. One June player saw otherwise: "I have had it end games when their were playable pieces
  left it just needed to spin more." (4★, US, 2026-06-20), an older build or a bug [I].
- **Rotation** [C FGD, DOF]: the model turns by itself and the player can drag it. A German review (4★, 2026-09-10) says it
  resumes turning 1 to 2 seconds after you stop it. Several players ask to switch auto-spin off.
- **Inner layers** are hidden until exposed [C CL, DOF, R; S VID]. Players report surprise patterns inside.
- **Loose parts stay floating**: detached towers (L25) and slabs (L51) hang in mid-air; nothing falls [S VID].

### Win, lose, finish
- Win: every destructible cube cleared [C wiki].
- [C R, many] **Auto-finish**: once the shooters left fit in the slots, the game sends them all up itself and speeds up the
  spin. No off switch. Trigger: "when u get to the last 5 blocks", "puts the last five shooters up on its own" (two US
  players, May and Jul); a Korean player also calls it the clear state entered with the last 5 cannons. So the trigger is
  "5 or fewer shooters left" [C R]; whether free slots or linked groups change that [?].
- Lose: slots full and none can reach a visible cube of its colour [C DOF, wiki]. An "Oops" popup appears [I from R]. Offers:
  continue for **900 coins** (R: 4 reports, US/GB, Aug-Dec), a rewarded ad while the allowance lasts, or a paid offer;
  otherwise lose a life. A Korean review (3★, 2026-07-28) says 900 also bought hearts. What "continue" does to the board [?]
  (adding a slot or removing shooters are guesses; no source).
- No level timer [C AS, CB].
- Glitch class: [C R] some players end with cubes left and no matching ammo, or ammo left over (levels 86, 125, 236, 644).
  Level 644 ("one black cube left") is the best attested.

### Obstacles, with first level [C CM and wiki, v0.6.6]
"Also" marks what the video frames or players show independently.

| L | Element | Rule as described | Also |
|---|---|---|---|
| 9 | Hidden Shooter | shows "?" until it reaches the front | S at video L8 (order differs) |
| 13 | Connected Shooters | 2+ joined, across columns (up to 5 seen [S VID]); leave together, take one slot each, stay until **all** are empty (a "0" still holds its slot [S]) | S L13 |
| 30 | Frozen Shooter | each shooter placed melts some ice | S L30 |
| 40 | Key & Lock | release a key from a column to unlock shooters/columns | S L40 |
| 50 | Large Cube | one big block needing N bullets | S large numbered blocks at L51 |
| 60 | Frozen Cube | part of the model iced; placing shooters melts it | **not found** |
| 80 | Double Shooter | two colours in one; first, then second | S at L81 |
| 100 | Wall | grey, indestructible, blocks shots | S in-game card at L100 |
| 120 | Gift Box | hides cubes; release scissors from a column | S L120 |
| 140 | Shooter Generator | box in a column that feeds several shooters | S L140 |
| 170 | Tool Box | remove 4 coloured screws with matching shooters | S L170; R "around level 170" |
| 201 | Golden Shooter | shoots golden cubes, which pay coins | S L201 |
| 251 | Gate | shoot it in its colour to roll it open | S L251 |
| 301 | Hammer | release from a column to smash walls | S L301 |
| 351 | Pilot Shooter | takes off and flies when tapped instead of waiting in line | S L351 (flies round the model) |
| 401 | Chained Shooters | unusable until brought to the front | S L401 |
| 451 | Color Box | breaks only to its own colour | S L451 |
| 501 | Propeller | release to blast a group of cubes | S L501 |
| 601 | Double Color Cube | large block; finish both colours | S L601 |
| 701 | Stop Sign | holds back the shooters behind it until removed | **not seen** at L701 |
| 801 | Ivy Lock | ivy blocks a slot until cut | no video |

How a column item is "released" (key, scissors, hammer, propeller) is presumably by reaching the front [I].

### Boosters
| Booster | Unlock in VID builds [S] | Unlock per CM (v0.6.6) | Effect [C CM] |
|---|---|---|---|
| Magnet | 6 (no booster bar at L1-5) | 4 | pull any shooter, however deep, into a slot |
| Magic Wand | 9 | 6 | shuffle the shooters in the columns |
| Bounce | 12 | 8 | send a slotted shooter back out, freeing the slot |
| Vacuum | 15 | 10 | remove cubes of a chosen colour |
| Extra Slot | 18 | 12 | 6 slots for this level |

- Locked buttons read "LV 9", "LV 12", "LV 15", "LV 18" [S VID, levels 6-17]. Either the unlocks moved by v0.6.6 or CM is
  wrong; use 6/9/12/15/18 as the seen values. Names are matched to icons by their order [I].
- Each arrives with a free use; counts show on the buttons and pile up (level 50: 9, 8, 6, 1, 1; level 120: 17, 16, 12, 1, 1) [S VID].
- Bought with coins [C wiki]; also rewarded ads [C FGD, R], daily rewards, events. Coin price: only "2,100" for an extra slot
  (one report, 2★, GB, 2026-08-03). Where Bounce puts the shooter (column front or back) [?]. Players report the wand
  reshuffling them into a dead end, and the magnet or vacuum sometimes not working (single reports).

### Economy, lives, meta
- Start with 1,000 coins; each level pays **30, 60 with an ad** [S VID] (5★ US 2026-08-04 and 2★ GB 2026-08-03 agree). The
  counter rises by 30 a level, with an extra 50 after levels 19 and 29 [S VID]. Others say 20
  (1★ 2026-09-25) or 50 (3★ 2026-08-08). FGD mentions reward multipliers tied to difficulty; the 5★ player says it is flat.
- Coins also from golden cubes, chests, daily rewards, events [C wiki].
- Lives: 5 hearts, 10 with Cube Pass [C R: 3★ AU 2026-08-30, a JP review 2026-08-21]. Refill by waiting, coins or ad.
  Refill time [?] (one player: still not full after 8+ hours, reported as a bug). Timed unlimited lives (15 min; 60 min on daily-reward day 7) [C R: 5★ US 2026-09-11].
- Events named in game files [C wiki]: Cube League, Crown Tournament (timed leaderboard), Cloud Rush, Jewel Heist, Pirate Hunt,
  Crazy Coins, Skylift, Rainbow Shooter; plus Cube Pass (season pass), daily rewards, Bonus Bank; journey map of themed cities
  (New York, Tokyo, Paris, Rome, Istanbul, Berlin; store art adds Brazil, Egypt).
- Event rules, as far as known: Crown Tournament is a timed leaderboard fed by crowns from level wins; Sky Lift advances after
  each level [C R, DOF]; a milestone reward track [C DOF, POD]. Rewards, lengths and entry level [?] (crowns appear on win
  screens from about L27 [S VID]).
- Win streaks: no source says so. Win screens show crowns as x2 or x6 from about L27, so a multiplier exists; whether it
  comes from difficulty or a streak [?].
- US in-app purchases [C AS]: $0.99 Minimum Pack; $0.99 Starter Bundle; $1.99 1,000 coins; $4.99 Fail-Proof Offer; $6.99
  Essential Bundle; $7.99 5,000 coins; $9.99 Cube Pass; $14.99 10,000 coins; $14.99 Deluxe; $29.99 Premium. Players put
  ad removal at $6.99 ("$7"); which SKU is the no-ads one is not stated [I: Essential Bundle]. Japan about 1,100 yen.
- Ads [C FGD]: forced interstitials from level 20; rewarded on coin multiplier, lives, some boosters. Players add a bottom
  banner from about level 21. DOF: an interstitial after nearly every level, with a cooldown so quick fails do not each
  trigger one, and a start point that differs between players. Rewarded caps reported: "up to five" (2★, US, 2026-12-04, says
  the option then disappeared) and 10 a day (1★, US, 2026-11-05); no official number.

### Levels and difficulty
Computed by script over CL's 500 levels (`scratchpad/s1/lv.py`, medians):

| Levels | cubes | colours | shooters | columns |
|---|---|---|---|---|
| 1-10 | 1,068 | 4 | 18 | 3 |
| 11-50 | 2,823 | 7 | 44 | 4 |
| 51-100 | 3,191 | 8 | 55 | 4 |
| 101-200 | 2,652 | 8 | 43 | 4 |
| 201-300 | 2,794 | 10 | 46 | 4 |
| 301-400 | 2,772 | 9 | 46 | 4 |
| 401-500 | 3,119 | 10 | 52 | 4 |

| Label | levels (of 500) | cubes | shooters | columns |
|---|---|---|---|---|
| Normal | 355 | 2,466 | 42 | 4 |
| Hard | 97 | 3,504 | 55 | 4 |
| Super Hard | 48 | 4,331 | 68 | 5 |

- Fixed rhythm [C CB, checked against CL]: Hard on levels ending 3 and 6, Super Hard on 9 (from 29; level 19 is only Hard).
  Check against VID: Hard levels show a red settings cog and booster bar, Super Hard purple [I from the pattern]. Red at 19,
  33, 36 and purple at 29, 39, 49 fit. Red at 24, 26, 28 (and blue at 23) do not. In the Daisy Gaming videos 75, 263, 300,
  350, 400, 450 and 500 are purple though the guide does not call them all Super Hard. **Rhythm only partly confirmed.**
- Level 1 is a box of 180 cubes, 3 colours, 8 shooters; level 2 is already 812 cubes. Biggest in 1-500: Medieval Castle,
  L309, 5,991 cubes. Most colours: 19 (L336).
- Difficulty is flat after about level 50 by size; it rises through new obstacles and queue design [I].
- Levels are fixed layouts, not random [C FGD]. But they change between versions (see "Testing the guide"): gtyx fan site warns of it, and players say
  YouTube solutions no longer match (1★ DE storefront, 2026-12-12, English). One says a retry "comes back with completely
  different colors" (1★ US 2026-11-14). So remote re-tuning or per-attempt variation is possible [?].
- **Level count conflicts**: 650 (POD Jul; players), about 670 (FR 5★ Aug), 800 (gtyx.net, Nov; player Oct), 850 in the
  v0.6.6 level list (CB). After the last level the game serves repeats ("Rounds" / Cube League), or restarts the numbering.
- **Commonly cited sticking points** (R, all languages, mentions of the number, any reason): 644 (11, a bug), 216 (6), 200 (6),
  85 (5), 666 (6, offence at the 666 model, not difficulty). Single or double reports of "impossible": 84, 125, 129/130, 139,
  165, 172, 175, 179, 236, 259, 263, 266, 289, 389, 411, 460. Japanese players single out 263 as the hardest.

### Testing the guide (Clashiverse, CL/CM) against video frames
67 videos opened; 2 are mislabelled (level 10 shows 15; level 15 is another game) and 3 (501, 601, 701) are past CL's data.
Models were identified by eye from mid-level frames.

| Of 58 levels comparable | count |
|---|---|
| Same model (or same new obstacle) at the same level number | 35 |
| Same model, moved by 1-4 places (3, 4, 5, 8, 9, 12, 23, 24, 25, 27, 80, 350) | 12 |
| Model not matched (11, 28, 50, 52, 60, 61, 83, 170, 263, 300, 500) | 11 |

- Column counts: agreed on all 42 matched levels where they were compared (e.g. L1 2, L22 5, L75 5, L251 2).
- Front colours and hidden-shooter colours: testable only at level 1 (blue and pink fronts: match). Otherwise **untested**.
- Ammo against cube counts: level 1 is exact. Video queue: blue 20+20+26 = 66, pink 20+20+26 = 66, orange 24+24 = 48, 8
  shooters in 2 columns, the same as CL's cube counts (180). Other levels were not checked this way.
- Obstacle first levels: 18 of 21 supported (9, 50 and 80 within one level); Frozen Cube 60, Stop Sign 701, Ivy Lock 801 not.
- Booster unlock levels: **not supported** (see Boosters).
- Order: an older order (3 chicken, 4 sheep, 5 cup) also appears in trickystorywalkthrough.com (5 Aug), against CL's cup,
  chick, sheep. So level order changed between builds. trickystory's step numbers look machine-written; not otherwise used.
- Verdict: CL's per-level counts and obstacle list are good; treat level numbers as "v0.6.6, may move" and boosters as unsure.

### How the first 30 levels teach (CL, v0.6.6 order; booster levels and notes from VID)
| L | model | cubes | colours | shooters / columns | new |
|---|---|---|---|---|---|
| 1 | Box | 180 | 3 | 8 / 2 | tap-to-select hand; a colour under a colour |
| 2 | Banana | 812 | 4 | 20 / 3 | a real object, 4x the cubes |
| 3 | Cup Half | 996 | 2 | 14 / 2 | |
| 4 | Chick | 870 | 4 | 15 / 3 | (CM: Magnet) |
| 5 | Sheep | 1,030 | 4 | 17 / 3 | level strip appears [S] |
| 6 | Bee | 1,105 | 5 | 15 / 3 | Magnet [S] (CM: Wand) |
| 7 | Cat Head | 1,300 | 5 | 23 / 3 | |
| 8 | Dice | 2,197 | 8 | 38 / 4 | (CM: Bounce) |
| 9 | Hidden Box | 1,331 | 3 | 24 / 3 | Hidden Shooter; Magic Wand [S] |
| 10 | Bust Statue | 1,476 | 6 | 19 / 3 | (CM: Vacuum) |
| 11 | Dog | 1,769 | 4 | 30 / 4 | |
| 12 | Astronaut | 1,995 | 5 | 35 / 3 | third booster [S] (CM: Extra Slot) |
| 13 | Connected Box | 1,331 | 5 | 20 / 2 | Connected Shooters |
| 14 | Duck | 2,190 | 3 | 30 / 3 | |
| 15 | Moon | 2,400 | 10 | 43 / 4 | fourth booster [S] |
| 16 | Watermelon | 2,840 | 5 | 51 / 3 | |
| 17 | Dodo Bird | 1,622 | 6 | 28 / 3 | |
| 18 | House | 2,420 | 6 | 39 / 4 | fifth booster [S] |
| 19 | Bear | 3,300 | 6 | 54 / 4 | first Hard |
| 20 | Traditional Box | 2,197 | 3 | 37 / 3 | ads start about here [C FGD] |
| 21 | Emoji Sick | 3,654 | 6 | 61 / 4 | |
| 22 | 8 Star | 2,816 | 10 | 42 / 5 | first 5 columns |
| 23 | Heart | 2,570 | 9 | 44 / 4 | Hard |
| 24 | Earth | 2,400 | 9 | 44 / 3 | |
| 25 | Mysterious Planet | 2,868 | 7 | 46 / 3 | |
| 26 | Yin Yang | 2,829 | 14 | 47 / 4 | Hard |
| 27 | Castle | 2,880 | 7 | 39 / 3 | |
| 28 | Starfish | 2,072 | 10 | 33 / 4 | |
| 29 | Hamburger | 3,717 | 12 | 59 / 4 | first Super Hard |
| 30 | Iced Blaster Box | 1,331 | 3 | 22 / 3 | Frozen Shooter |

Pattern: each obstacle debuts on a plain, small "box" level with 2-3 columns and few colours (13, 30, 40, 50, 60, 80, 100,
120, 140, 170, 201, 251, 301, 351, 401, 451), then returns on picture models.

### Ammo, shooters per colour, slot pressure
- Ammo equals cubes per colour (above). Large cubes show their own counter (e.g. 43, 50; a Color Box 250) and soak that many
  bullets [C CM, S]. Whether CL's cube totals include those could not be checked: it lists only the main colours.
- Distribution, **from 353 not-yet-fired shooters read by eye on the first frame of 37 levels** (`scratchpad/s1/p2/ammo.py`):
  min 18, median 60, max 96; 80% multiples of 10, 85% multiples of 5, 92% even. Most common: 80, 40, 70, 50, 60. Slots show
  values up to 99. This is a sample biased to the front of queues, not the whole game.
- Shooters per colour: only level 1 is complete (blue 3, pink 3, orange 2). Elsewhere roughly cubes / 60 [I].
- **Simulating the slots needed at the tightest point cannot be done.** No source publishes the queue order (CL gives only
  front and hidden colours) or the voxel positions that decide what is exposed. Indirect difficulty signals: medians of
  42 / 55 / 68 shooters and 4 / 4 / 5 columns for Normal / Hard / Super Hard.

### Versions
- Released 18 Jan 2026 [C AS]. Earliest reviewed build 0.0.8 (27 Mar); 0.1.9 seen 5 May.
- App Store history: 0.4.0 (29 Jul) to 0.6.9 (21 Dec), about weekly; every note reads "Performance improvements and bug
  fixes." [C AS]. So changes must be dated from player reports.
- POD: idea Nov 2025, build from late Dec, market test Jan. GAM: real growth from May-Jun.

### Only known from sibling games, not confirmed here
Tapping a linked pair only when every partner can reach the front is the genre rule (Pixel Flow family); not confirmed here.
Slot-to-slot merging and conveyor re-circulation do not exist here. A player note (3★, US, 2026-12-12) that "joined bullets
have to push bar in between colors" and linked shooters seen joined across different depths leave the tap rule open.

### Market context
PG: past 2 million downloads, US top-80 grossing (Aug), Arcadia + Laton seed round, team of 21. GAM quoting AppMagic:
over $2.5M IAP and 2.3M downloads (Aug), about 60k installs a day (Nov). POD estimates about $90k/day visible IAP and
perhaps $300k/day with ads (hosts' estimate). DOF (Sensor Tower, last 30 days at 9 Nov): 1.3M downloads, $5.2M IAP, 308K
DAU, 46.7 minutes a day per player; about $350k a day with ads (author's estimate). Its headline says "$170M in a Year",
which its own figures do not support. Global launch 2 July 2026 (DOF). GP: 4.6 stars, 92.8K reviews, 5M+ downloads. AS: 4.67 from 61.8k US ratings.

## B. Players

### Sample and bias
- 1,190 unique written reviews from Apple's RSS (most recent and most helpful, 46 storefronts; US 577, JP 84, GB 81),
  27 Mar to 24 Dec 2026. Scripts: `scratchpad/r2/fetch.py`; analysis `scratchpad/s1/th.py`, `lv2.py`.
- Theme counts use the **822 English** reviews (filter: non-Latin script and common foreign words removed; rough).
  Stars: 1★ 284, 2★ 130, 3★ 115, 4★ 73, 5★ 220; mean **2.77**.
- The store average is 4.67. Written reviews are a tiny, much angrier slice; many stars come from the in-game rating prompt,
  which players say appears just before ads start. Use counts to rank themes, not as player percentages.
- Counting: one regex per theme; a review counts once per theme; themes overlap. Only spot-checked, so roughly right.
  Google Play text reviews: only three seen.

### What they like (all mentions; "4-5★" is the safer praise count, out of 293 such reviews)
| Theme | mentions | 4-5★ |
|---|---|---|
| Challenge, has to think | 76 | 39 |
| Addictive, daily habit | 57 | 40 |
| Satisfying destruction | 42 | 25 |
| Models, 3D, look | 38 | 17 |
| Relaxing | 37 | 23 |
| Few or tolerable ads | (53, mostly false matches) | 14 |
| Sound | 16 | 7 |
| Vibration | 1 | 0 |

- "Instead of removing pixels from a flat image, you are slowly destroying a rotating 3D object." (5★, US, 2026-09-05)
- "there's just something oddly satisfying about it" (same review)
- "This game is highly addictive but with a zen like experience." (5★, US, 2026-08-30)
- "I love playing before bed it makes me feel relaxed." (5★, US, 2026-08-03)
- "the inner layers of the puzzles often have hidden Easter eggs that are adorable!" (5★, US, 2026-08-14)
- "And I love the fast spin at the end of a round!" (5★, US, 2026-07-23)
- "The sound of the cubes being eliminated is quite pleasant." (2★, CA, 2026-10-23); the screw sound at L170 is disliked.

### What they dislike (822 English reviews)
| Theme | count |
|---|---|
| Ads, any mention | 284 (35%) |
| - after every level / too many | 101 |
| - long (60 s+) | 25 |
| - inappropriate content (sexual, gambling) | 17 |
| - freeze / cannot close | 9 (undercounts) |
| Levels impossible / rigged | 109 (13%) |
| Pay pressure / pay-to-win | 96 (12%) |
| Game bugs, freezes, crashes | 49 |
| Repeats / out of levels | 44 |
| Needs boosters to pass | 42 |
| Auto-finish or auto-spin | 26 |
| Luck / hidden information | 26 |
| Ad-removal price or purchase mentioned | 23 |
| Lives | 16 |
| Too easy | 16 |
| Explicit "too hard" wording | 13 (most difficulty anger is under "impossible") |
| Paid but not delivered | 10 |
| Lost progress / reset | 9 |
| Heat, battery, lag | 3 |
| Colours hard to tell apart | 0 English (1 Turkish: three shades of yellow side by side) |

**Ads.** None for about the first 20 levels, then after wins, fails and restarts, plus a banner. Reported lengths run from
15-30 s to 60, 90, 120 s, occasionally 4-5 min. Declining the 2x-coins ad still plays an ad (several reports). Rewarded help
is limited per day (one says 10) and several say some offers lost the ad option later.
- "A 120 second ad??" (3★, US, 2026-07-25)
- "every level starts and ends with an ad" (1★, US, 2026-05-19)

**Ad removal.** About $6.99. Of the matched reviews, several payers are happy ("I paid to remove the ads, and it's a perfect
game after that", 5★, US, 2026-09-11); three say ads continued ("I bought the “Ads free” box but I’m still getting ads",
2★, US, 2026-07-27; also 26 Jun AU, and a JP 5★ 2026-08-20 about a no-ads purchase). Rewarded ads remain useful even to
payers. Several call the price steep. Some paid and then hit levels they could not pass without boosters.

**Spikes and pressure.**
- "900 coins to continue playing is way to much." (1★, US, 2026-08-09)
- "you only earn 20 per level" (1★, US, 2026-09-25)
- Counter-view: "Finally a game where u don't have to spend real money to progress." (5★, US, 2026-06-25); Japanese and
  German players report passing 300-600 levels without paying, using patience and rewarded ads.

**Auto-finish** is notably a Cube Land complaint (3% here, 1% Pixel Flow): "I want to do it myself." (4★, US, 2026-06-14).
Others like it (a JP 5★ 2026-09-25 praises the fast-forward finish).

**Offline.** Store says it plays offline; a few players say an early-August update required a connection to launch
("Latest update now requires Internet to launch the app", 1★, US, 2026-08-03). Current state [?].

### Levels reached and stopping
164 reviews in any language name a level or level count (rough: includes "ads start at 20"). Median 200.

| Level named | reviews | 1-2★ | 4-5★ |
|---|---|---|---|
| under 30 | 29 | 21 | 6 |
| 30-99 | 17 | 10 | 3 |
| 100-199 | 32 | 18 | 8 |
| 200-299 | 28 | 19 | 6 |
| 300-499 | 11 | 6 | 3 |
| 500-849 | 45 | 16 | 17 |
| 850+ | 2 | 2 | 0 |

101 English reviews say they deleted or quit; of those 48 mention ads, 37 pay/impossible/booster, 9 bugs or lost progress,
5 repeats (overlapping). Early quitters leave over ads at about 20; mid-game quitters over walls; late players run out of
levels.

The habit, in their words: "I’ve never been hooked on a game like this. It’s relaxing and challenging at the same time."
(5★, US, 2026-10-13); "It keeps me entertained for hours." (5★, US, 2026-07-23); played before bed, on commutes, offline.

### Genre or this game?
Same script on siblings (English reviews: Pixel Flow! 2,368, mean 2.99; Cube Smash 280, 2.85; Voxel Blast Jam 188, 3.52;
Jelly Cube Shooter 23, too few to judge).

| Theme % | Cube Land | Pixel Flow | Cube Smash | Blast Jam | Jelly (n=23) |
|---|---|---|---|---|---|
| Addictive | 7 | 10 | 9 | 4 | 0 |
| Satisfying | 5 | 3 | 2 | 3 | 0 |
| Relaxing | 5 | 5 | 5 | 6 | 9 |
| Challenge | 9 | 8 | 10 | 8 | 9 |
| Ads mentioned | 35 | 34 | 27 | 18 | 13 |
| Ad every level | 12 | 13 | 6 | 4 | 4 |
| Impossible/rigged | 13 | 12 | 14 | 13 | 26 |
| Pay pressure | 12 | 12 | 19 | 7 | 0 |
| Repeats/no content | 5 | 4 | 2 | 2 | 0 |
| Auto-finish/spin | 3 | 1 | 1 | 0 | 0 |
| Game bugs | 6 | 10 | 4 | 7 | 26 |
| Heat/battery/lag | 0 | 4 | 0 | 1 | 0 |
| Colour confusion | 0 | 0 | 3 | 0 | 0 |

- **Genre**: relaxing-but-thinking appeal; walls that need boosters; "hidden colour buried" anger; expensive continue;
  interstitial fatigue; asks for more levels.
- **Cube Land more than others**: satisfying 3D dismantling and hidden insides; auto-finish and auto-spin complaints; no
  conveyor, so dead slots punish harder ("Right away this game is harder than others", 2★, US, 2026-08-03).
- **Siblings more than Cube Land**: Pixel Flow lag and haptics; Cube Smash near-identical colour shades. GAM (Nov) says
  Cube Smash uses more colours (39 v 20 in first 100 levels, Aug builds) and more art-like models; it left Google Play in
  late Nov.

### What players ask for
Explicit requests found by regex over wish-like sentences (92 of 822 English reviews have one; `scratchpad/s1/th.py` plus a
wish filter), with the broader complaint count where it is larger. Overlapping, spot-read, approximate.

| Request | explicit | wider mentions |
|---|---|---|
| Let me turn auto-finish off | 5 | 22 (all languages) |
| Fix bugged or unbeatable boards and features | 11 | 109 "impossible/rigged" |
| Add more levels, sooner | 11 | 44 |
| Let an ad buy help or continues (and bring the option back) | 9 | - |
| Cheaper continues and boosters, or more coins per win | - | 96 pay pressure |
| Fewer, shorter, age-suitable ads | 2 | 284 mention ads; 17 inappropriate |
| Level select, replay, or do not restart the repeat rounds | 4 | - |
| Let me stop the auto-spin | 3 (+1 German) | - |
| One-step undo (mis-taps) | 2 (US, FR) | - |
| Rotate the screen / fit folding phones | 2 | - |
| Other modes or daily puzzles | 2 | - |

Also asked: show queued colours before starting; remove the level 666 devil model (6 complaints in all).

## Contradictions
1. Level count 650 / 800 / 850, depending on date and source.
2. Coins per level 20, 30 or 50; multiplier by difficulty (FGD) v flat 30 (player).
3. "Offline" (stores, CB) v reports that launch needs internet.
4. "Every level handcrafted and solvable" (store, one fan) v bug-class unsolvable boards and many "rigged" claims. Guides and
   other players clear levels booster-free; neither is proven.
5. Booster unlocks 4/6/8/10/12 (CM) v 6/9/12/15/18 on screen (older builds).
6. Fixed layouts (FGD) v "retry gives different colours" and changed layouts.
7. Store promises "no timers and no pressure" (GP) v lives, timed events and paid continues.

## Still unknown
Which cube is hit first; what the 900-coin continue does to the board; where Bounce sends a shooter; the connected-shooter tap
condition; booster coin prices (one extra-slot figure only); life refill time; event rules; whether there is a win streak;
official rewarded-ad caps; current offline behaviour; queue order and voxel data (so no solver or slot-pressure model);
whether Frozen Cube, Stop Sign and Ivy Lock behave as listed.
Checked without result: App Store and Google Play pages in 10 locales (no developer replies or in-app events seen),
rotatelab.com privacy and news pages (nothing on rules), web searches for Reddit, TikTok and Japanese guides.

## Pass 2 changes
- **Now confirmed:** ammo equals cube count (level 1 only); far-side cubes are handled by auto-rotation (DOF); lose condition; loose parts
  float; tapping during fire; auto-finish starts at about 5 shooters left; 30/60 coins and 1,000 to start; 18 of 21 obstacle
  levels; feature-progress and win screens.
- **Overturned or weakened:** booster unlock levels (seen 6/9/12/15/18, not 4-12); CL's level numbering is version-specific
  (12 of 58 moved, 11 unmatched); "Hard on 3/6, Super Hard on 9" is only partly visible on screen; connected groups reach 5,
  not 4.
- **Added:** first-30-levels table, ammo distribution, player requests, analyst market figures (DOF).
- **Not possible:** slot-pressure simulation; full per-colour ammo check.

# Kids Tennis, phase 3: harder, longer rallies, and a reason to play the next match

Planning only. Written Dec 4, 2026 after the user's playtest. The user's words: "It plays ok.
I think it's too easy. I don't think it's fun you dont get a chance to at least do a few
volleys. Change the main character's name to Arianna. Make the matches to 5 points. Give
each opponent a signature move [...] think about progression [...] Right now I didn't feel
any difficulty difference. I like the swipe mechanic. I think adding a left swipe when you
have to back hand, or a right swipe when you have to run to the right for a forehand can
add some dynamics to the game without having to add the joystick. For the first few
matches add the tips... and have them slowly get smaller. [...] this is just for my
daughter... no need to add weird options or settings. Just a fun game for her to play on
browser."

The player is the user's daughter, 8. Every change below is judged by one test: is it more
fun for her? Nothing here adds a setting.

## 1. Why it is too easy, and why every match felt the same

Measured from the code and `tests/balance.gd`, not guessed:

- **The ladder barely climbs.** Each of the nine matches adds 0.15 to the CPU's level
  (`Game.LADDER_STEP`), so the ladder runs from Easy (0) to just past Medium (1.2). The
  first four matches are all within 0.45 of Easy. There was no difficulty difference to feel.
- **The easy CPU gives points away.** On Easy it misses 22% of the balls it reaches
  (`fumble 0.22`), is slow to react (0.35 s) and runs at 80% speed, so many balls it should
  get end the point at once.
- **So the points are short.** The simulation's typical child wins 76% of points on Easy,
  with 3.4 shots a point on average: serve, return, one more. A steady child wins 99%.
  That is the "no chance to do a few volleys".
- **3-point matches** are over in about a minute, too short for anything to build.

The fix is not "make the CPU better" across the board. It is: **the CPU should keep the
ball in play early in a point and win points by making her move**, not lose them by
fumbling. Difficulty then comes from where and how fast the CPU hits, which she can see
and learn, rather than from how often it misses, which she cannot.

"Volleys" is read here as back-and-forth rallies. Real volleys (hitting the ball before it
bounces, at the net) arrive as the last opponent's signature move (section 4) and could
become hers later.

## 2. Small, direct changes

- **Mina becomes Arianna** everywhere she is named: the picker, the VS card, the score,
  the ladder. Only the shown name changes; the model and the saved progress stay.
- **Matches to 5 points**, first to 5, no deuce. The serve still switches every point.
  Score strip shows names and a "MATCH POINT!" call at 4.
- **The controls menu goes away.** The new swipe-to-run (section 3) is the one way to
  play. Tap-to-move and the joystick stay in the code, off the menus.

## 3. Swipe left or right to run

Her idea, kept as she described it: a swipe sideways sends the character to the ball, and
the swipe up hits it, as now.

- When a ball is coming wide, an arrow shows on that side of the player (`← SWIPE` or
  `SWIPE →`). A quick **sideways swipe** sends the character dashing to the ball: left means
  a backhand, right means a forehand, and the character turns ready for that swing.
- Then the **swipe up** hits, exactly as today: angle aims, length for depth, a curve
  for spin, a long swipe for a lob.
- Balls close to her need no sideways swipe; the character steps to them by itself, as
  now. Running forward and back stays automatic too. Only wide balls need it, so it is
  a decision, not a chore.
- Without the sideways swipe, the character only shuffles, and a wide ball goes past.
  That is the new skill and the new way to lose a point.
- Telling the two apart: a hit stays within 40° of straight up (unchanged); a run is a
  swipe more than 60° from straight up. Between the two counts as a hit to the outer lane,
  as today. Unit tests on recorded swipes, as the classifier has now.
- How it grows: matches 1 and 2 still run to wide balls by themselves and only show the
  arrow (so she learns it with no cost); from match 3 wide balls need the swipe; later
  opponents aim wider, so more of them.
- To check before building it in: a ball takes 1.2 to 1.8 s to cross. The simulation gets
  a model of a child's sideways swipe (how soon, how often) so the two swipes are proven to
  fit in that time at every rung.

## 4. A signature move for each opponent

Each opponent has one special shot. It has three parts, so it is fair and learnable:

1. **The tell**: a wind-up animation of its own (about a second, a new clip per character
   through `blender/build_all.py`, with the same rig) and its name in a banner ("BEAR
   BOOM!").
2. **The shot**: a real change to the ball through the existing solver and ball physics,
   with a coloured trail, so she sees it is different.
3. **The answer**: something she can do about it, told once on the VS card before the
   first match against them ("Bear Boom is fast: swipe early!").

A signature appears once or twice a match against early opponents and more often later.
Proposed, in ladder order (gentlest first), matched to the characters' plan roles:

| # | Opponent | Move | What the ball does | Her answer |
|---|---|---|---|---|
| 1 | Penny Puffin | Puffin Pop | very high, slow floater | wait for it, swipe late |
| 2 | Kiki Koala | Sleepy Dink | soft drop just over the net (Zzz trail) | the character runs in; swipe early |
| 3 | Barnaby Bear | Bear Boom | big fast flat ball, the ground shakes | swipe early |
| 4 | Professor Wobble | Wobble Ball | wobbles side to side in the air, lands where the ring says | trust the ring, not the ball |
| 5 | Captain Pogo | Pogo Bounce | heavy topspin, bounces extra high | a high swing (automatic), swipe late |
| 6 | Gus Gator | Chomp Shot | low skidding slice that stays down | swipe a little early |
| 7 | Luna Lynx | Moon Curve | curves hard sideways in the air | swipe to run late, when it bends |
| 8 | Zip the Hare | Zip Zap | the fastest ball, wide cross-court | swipe to run at once |
| 9 | Dash Dingo | Dingo Rush | runs to the net and volleys everything back quickly | lob over him (long swipe) |

The last one ends the ladder by asking for the one shot she has never needed: the lob.

**Her own special**: the charged shot (hold, then swipe) becomes the character's own
signature when she plays as them. Arianna's is a "Star Shot" (sparkle trail, extra pace).
Unlocking a character then also means a new special to try.

## 5. Progression: why play the next match

- **The ladder becomes a path** on the title screen: nine opponent faces along a road,
  beaten ones with a trophy, the next one lit, the rest as shadows. Under it: "Next:
  Barnaby. Watch out for the Bear Boom!"
- **Every match is new**: a new opponent with a new move, and each one a clear step
  harder (section 6).
- **Cups at matches 3, 6 and 9** (bronze, silver, gold), each with the win celebration
  and a cup on the title screen. The Beach court opens with the bronze cup.
- **Stars mean something**: 1 for winning, 1 for winning by 3 or more, 1 for a rally of 8
  or more. Characters still unlock with stars, as now.
- **Rally counter**: during a point, a number pops up from the third shot on ("3", "4",
  "5!"), with a little sparkle at 5 and 10, and her best rally is kept on the title screen.
  This rewards exactly the rallies she is missing.
- **After the gold cup**: the Champion Tour, the same nine again, harder, with signature
  moves twice as often.
- Losing still makes the next try a little easier (as now), quietly.

## 6. The difficulty curve, set by the simulation

`tests/balance.gd` grows to cover 5-point matches, swipe-to-run and the signature shots,
and the numbers are set from it, not by feel:

- The nine matches spread over **Easy to Hard (0 to about 2.2)**, not 0 to 1.2.
- **Early in a point the CPU does not fumble**: on Easy it misses only after a few shots
  and hits back near her, so points last. As the ladder climbs it aims wider and deeper,
  hits faster, and misses later in the point.
- Targets for the typical 8-year-old: **match 1** about 95% wins with 6+ shots a point;
  **match 5** about 60%; **match 9** about 35% (a few tries); the Champion Tour harder still.
  The win chance should drop at each step by an amount she can feel.

## 7. Tips that shrink

- **Match 1**: big words and the moving finger for each step (tap to serve, swipe up,
  swipe sideways to run), as the practice rally does now.
- **Match 2**: smaller words, the finger only.
- **Match 3**: a small icon only, and only when needed.
- **From match 4**: no tips, unless she misses three balls in a row; then one comes back,
  once.
- New things get one card when they first matter: the first match where she must swipe to
  run, and each opponent's signature move on the VS card.

## 8. Quality of life, with no settings

- **Opens like an app**: an icon for the iPhone/iPad home screen, full screen, no Safari
  bars (Godot's web app option, now off).
- **Pauses by itself** when she switches apps or the screen locks (it does not now).
- **A loading screen** with a bouncing ball and a progress bar (the download is about 40 MB).
- **Fewer taps**: a big NEXT MATCH or TRY AGAIN button after each match; the intro is
  skipped with a tap (already) and is shorter after the first time.
- **No grown-up text on screen**: the frame rate and build stamp show only with `?debug=1`.
- **The score with names** and the match-point call (section 2).

## 9. Order of work

Each step ends with the tests, the bots playing whole matches, a before/after, a deploy,
and a check of the live build stamp.

1. Arianna, 5-point matches, the controls menu removed, the debug text hidden.
2. The simulation extended; the new difficulty curve and the CPU that keeps rallies going.
3. Swipe sideways to run (with its tests and simulation model).
4. Tips that shrink; rally counter; stars for rallies.
5. Signature moves: the shots and banners first, then the nine wind-up animations.
6. Ladder path, cups, the Champion Tour.
7. App icon and full screen, auto-pause, loading screen.

## 10. Questions for the user

1. "Volleys": rallies (as read here), or real volleys at the net for her as well?
2. Does she play on an iPhone, an iPad, or a computer? It decides how the screen is laid
   out and whether swipes are thumbs or a mouse.

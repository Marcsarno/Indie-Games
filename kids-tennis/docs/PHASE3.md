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

The player is the user's daughter, 8. She plays only on a phone, with her fingers. Every
change below is judged by one test: is it more fun for her? Nothing here adds a setting.

The user's second message, on how points should end: "Yes, it should usually hit back at
least once. Missing 20 % returns should be lowered to 10% for the first hit. It's not fun.
Unless there is a perfect hit that feels rewarding where it feels good or fun for the kid.
But it should be only 10% because it won't feel as special." See section 1b.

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

Why each point ends, from the simulation with the typical modelled child on Easy:

| | now |
|---|---|
| CPU misses its first return | 27% (a random fumble) |
| CPU misses a later return | 36% |
| her hits that count as PERFECT | 32% (a steady child: 49%) |
| her swipes that miss the ball (timing) | 12% |
| her shots that go out or into the net | none (the aim help pulls them in) |

So almost every point she wins, she wins because the CPU fumbled, often on its first ball,
and PERFECT comes up so often that it means little.

The fix is not "make the CPU better" across the board. It is: **the CPU should keep the
ball in play early in a point and win points by making her move**, not lose them by
fumbling. Difficulty then comes from where and how fast the CPU hits, which she can see
and learn, rather than from how often it misses, which she cannot.

## 1b. How a point should end (decided by the user)

- **The CPU returns her first ball.** On its first return of a point (the return of her
  serve, or its first shot after her return of its serve) it misses **about 10% of the
  time**, not 27%, and only after a **perfect hit** from her. A plain hit is always
  returned the first time. No random fumbles on the first ball, at any level.
- **A perfect hit is special because it is rare.** Today 1 in 3 of her hits is PERFECT.
  The perfect timing window narrows so that a typical 8-year-old gets PERFECT on about
  **1 hit in 7**, and on Easy about two thirds of those beat the CPU's first return:
  1/7 x 2/3 is close to the 10%. On harder rungs a perfect still beats the CPU, but less
  often, and the CPU's later misses shrink too.
- **Later in the point the CPU can tire.** From its second return on, a small miss chance
  that grows with the length of the point (on Easy: 5% on the second, 10% on the third,
  15% from the fourth), so points last but do end. Harder opponents start missing later
  and win more points by making her run.
- **A perfect hit has to feel like one**, whatever happens next: a short slow-motion
  moment at contact (about 0.15 s), the camera lean-in (already there), a sparkle trail on
  the ball, its own sound and a crowd cheer, and a big PERFECT! word. When it beats the
  CPU, a second pop: "WINNER!".
- **Targets for the simulation** (typical child, Easy): CPU misses its first return about
  10% of the time, all after perfects; PERFECT on about 14% of her hits; about 6 or more
  shots a point; she still wins the first match nearly every time.

"Volleys" is read here as back-and-forth rallies (the user confirmed: "it should usually
hit back at least once"). Real volleys (hitting the ball before it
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

**Her own special** is the super shot (section 4b): each character's super has its own
colour, trail and name; Arianna's is the "Star Shot". Unlocking a character then also
means a new super to see.

**The opponents use theirs the same way**: a signature move mostly comes after the CPU
has hit three balls in a point, so she learns that long points are when the big shots
happen, on both sides of the net.

## 4b. The super shot (the user's idea)

The user's words: "Once you hit the 3rd volley, if you haven't scored yet, it charges a
meter for a super shot, which a button prompt will appear that you have to tap for
forgiving timing, and it will be a cinematic, slow motion shot, that will add an extra 50%
chance of scoring the point. You'll have to add a fun, epic animation."

**It replaces the special gauge there is now** (it fills on good hits over several points,
stores two charges, and is spent by holding a finger down before a swipe, which a child
seldom discovers). One special, earned in a way she can see, is simpler.

How it plays:

1. **Charging**: the meter at the bottom centre fills one third with each of her hits in
   a point. Her third hit, with the point still going, fills it: the meter flashes and
   says "SUPER!".
2. **The button**: on the next ball coming to her, a big round SUPER button pulses at the
   bottom centre, under her thumb, with a ring around it that runs down while the ball
   comes. Any tap on it before the ball reaches her counts: that is the forgiving timing.
   A swipe instead plays a normal shot and the meter stays full for the next ball.
3. **She cannot fluff it**: the tap runs her to the ball (even a wide one), swings at
   the perfect moment, and aims at the open side of the court, away from the opponent.
4. **The odds**: the CPU's chance of missing that ball goes up by 50 points: on Easy
   from about 15% to 65%, on Hard from about 5% to 55%. If the CPU does get it back,
   the point goes on ("What a save!"), and her meter starts again.
5. **A full meter stays full** until she uses it, even into the next point, so a long
   point is never wasted. It cannot be used on a serve.

The cinematic, about 2 seconds of game time:

| time | what she sees |
|---|---|
| tap | a "SUPER!" burst on the button, the screen edges darken, speed lines |
| 0.0 to 0.4 s | time slows to about a fifth; the camera swings from behind her to a low view beside her, close |
| 0.4 to 1.2 s | her super animation: crouch, a big jump with a spin, the racket glowing and leaving a light trail, sparkles gathering on the ball |
| contact | a white flash, a shock ring in the air, a big sound and the crowd roaring |
| 1.2 to 2.0 s | the camera rushes back behind her and follows the ball, now a comet in her colour; time speeds back up before the ball crosses the net |
| after | if the CPU misses: the opponent spins round dizzy and sits down, "SUPER WINNER!"; if not: "What a save!" |

What has to be made for it:

- **The super animation**: one new clip, the jump-spin smash, made once in Blender and
  put on all ten rigs by `blender/build_all.py` (the rigs share their bones), so every
  character has it; Arianna's is checked first and most closely against her source renders.
- **A dizzy reaction clip** for the opponent who misses a super (also for all ten).
- **In the game**: a camera path for the cinematic (as the intro fly-in has one), slow
  motion through `Engine.time_scale` (the ball already follows it, as `?speed=` shows), a
  light trail on the racket and the ball, sparkle and shock-ring effects kept small for the
  iPhone, the darkened edges and speed lines on the HUD, a rising whoosh, a hit sound and
  a music sting.
- **The SUPER button**, which must not also count as a tap for a drop shot (the swipe
  detector already lets a button take a touch).

How it changes the balance, checked in the simulation before tuning anything else: points
that reach her third hit become much easier to win, so a long point turns into her
chance. That suits the CPU that returns her first ball (section 1b): early, points last;
from the third hit on she has a way to finish them. The simulation gets the super shot
(and the opponents' signature moves) so the win rates in section 6 include it.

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
  run, the first time the super meter fills ("TAP SUPER!" with the finger), and each
  opponent's signature move on the VS card.

## 8. Phone only, fingers only

She plays only on a phone. Already in place (`project/web/shell.html`): portrait with a
"turn your phone" picture, no zoom, no page scrolling or pull-to-reload, no long-press
menu or text selection when she holds a finger down, and swipes cannot start at the very
bottom (the iPhone home bar). To add:

- **Side edges**: in Safari a sideways swipe that starts at the screen edge goes back a
  page. Once sideways swipes run (section 3), swipes starting within about 20 px of either
  side are ignored, and the home-screen app (section 9) removes Safari's back swipe
  altogether.
- **No vibration**: iPhone Safari does not allow it, so every reward must be seen and heard.
- **Sound starts on the first tap** (Safari's rule): the title screen's first tap does it,
  as now.

## 9. Quality of life, with no settings

- **Opens like an app**: an icon for the iPhone/iPad home screen, full screen, no Safari
  bars (Godot's web app option, now off).
- **Pauses by itself** when she switches apps or the screen locks (it does not now).
- **A loading screen** with a bouncing ball and a progress bar (the download is about 40 MB).
- **Fewer taps**: a big NEXT MATCH or TRY AGAIN button after each match; the intro is
  skipped with a tap (already) and is shorter after the first time.
- **No grown-up text on screen**: the frame rate and build stamp show only with `?debug=1`.
- **The score with names** and the match-point call (section 2).

## 10. Order of work

Each step ends with the tests, the bots playing whole matches, a before/after, a deploy,
and a check of the live build stamp.

1. Arianna, 5-point matches, the controls menu removed, the debug text hidden.
2. The simulation extended; the CPU that returns the first ball (section 1b), the
   narrower perfect window and its reward, the new difficulty curve.
3. Swipe sideways to run (with its tests and simulation model).
4. Tips that shrink; rally counter; stars for rallies.
5. The super shot: meter, button and the CPU's odds first (simulation), then the
   cinematic: camera, slow motion, effects, sounds, then the jump-spin and dizzy clips.
6. Signature moves: the shots and banners first, then the nine wind-up animations.
7. Ladder path, cups, the Champion Tour.
8. App icon and full screen, auto-pause, loading screen.

## 11. Answered

1. "Volleys" means rallies: the CPU should usually hit back at least once.
2. She plays only on a phone, with finger gestures.

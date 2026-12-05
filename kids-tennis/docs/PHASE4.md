# Kids Tennis, phase 4: polish and improvements

Written Dec 5, 2026, after the timing-meter tune-up, at the user's request ("Make a plan
for more polish and improvements"). It comes from a fresh play-through of the live build
in a phone-sized browser (first open, the practice rally, two matches won, one lost) and
from the parts of `docs/PHASE3.md` that are not built yet. The rough spots are in
`docs/shots/phase4_now.png`.

The rules stay the same. The game is for one 8-year-old on an iPhone, played with her
fingers, in portrait. It has no settings and no menus; debug switches stay as URL
parameters. Each change is judged by one question: is it more fun for her? Every step ends
with the tests, the bots playing whole matches, a before/after picture, a deploy and a
check of the live build stamp.

## 1. What the play-through showed

**Looks unfinished**

1. **A blank white board over the stands.** The stadium scoreboard hides its text when the
   score bubbles would cover it (`court_view.fit_board`). That leaves an empty white panel
   at the top of every screen. It is biggest behind the opponent card.
2. **Words on top of words after a match.** YOU WIN! and NICE TRY! are drawn over the score
   bubbles and their names. During the rankings climb, the RANK UP! tag covers her name.
3. **Who won the point is unclear.** When the CPU hits the net, the word is NET in gold;
   when she does, it is NET in white. Only the colour tells them apart, and the score
   bubble changes a moment later. Every point she loses says NICE TRY!, with no hint of
   what to do next time.
4. **The sounds are beeps.** Every sound is a single tone made in code (the racket hit is
   a 420 Hz blip). There is no crowd noise, no footsteps and no "pock" off the strings.
5. **Small grown-up text.** MATCH 1 OF 9 · NEXT: PENNY, the four stat rows, "1 PLAYER",
   TAP TO PLAY on the opponent card and the names under the score bubbles are all about
   10 to 12 px on the phone. She can read, but she will not read these in the middle of a
   point.
6. **Trying again is slow.** After a loss, TRY AGAIN plays the whole opponent card again.

**Still to build from phase 3**

- A rally counter, her best rally, stars for long rallies, and tips that shrink (P3.4).
- A signature move for each opponent (P3.6).
- The ladder as a path, cups at matches 3, 6 and 9, and the Champion Tour (P3.7).
- An icon for the home screen, pausing by itself, and a better loading screen (P3.8).

**Already good, keep as it is:** the opponent cards, the rankings climb, the new timing
meter, the super shot, the crowd jumping, MATCH POINT!, and the confetti.

**A number corrected:** the download is about 14 MB (9.5 MB of compressed engine plus
4.2 MB of game data), not the 40 MB phase 3 assumed. That is still several seconds on a
phone network, so the loading screen matters.

## 2. Feel: make every hit and every point land

- **Hit impact.** On a good or perfect hit, freeze the game for 50 to 80 ms (a "hit stop"),
  squash the ball, and flash a white star at the racket. A perfect hit adds a gold burst
  and 0.15 s of slow motion; the camera push-in is already there. The CPU's hits get a
  smaller version, so she sees the ball leave its racket.
- **A ball trail** that grows with speed, so a fast ball looks fast.
- **Bounces she can see:** a puff of dust on the hard court and of sand on the Beach, and a
  mark that fades. A ball that lands on a line gets a small spark and "JUST IN!".
- **The point flies to the score.** When she wins a point, a star flies from the court into
  her score bubble, which pops; her character cheers and the opponent shrugs (both clips
  exist). When the CPU wins it, a smaller grey version.
- **Rally counter (from P3.4).** From the third shot, a number above the net counts up (3,
  4, 5!), with a sparkle at 5 and 10. The crowd gets louder as it climbs. Her best rally
  is kept and shown on the title screen.
- **The big screen comes alive.** The white panel becomes a screen in the stadium. It
  shows both players' faces (the portraits exist) with a happy or sad look after each
  point, the rally count, and MATCH POINT!. The score bubbles stay the real score.

## 3. Sound

- **A new set of sounds, still made by a script and not downloaded:** `tools/make_sfx.py`,
  like `make_music.py`, writes files into `project/audio/`. It includes:
  - a hollow racket "pock" (a short noise burst through a resonant filter, over a low
    thump), brighter with a chime on a perfect hit;
  - a bounce that differs by court ("tok" on the hard court, "pff" on sand);
  - a soft rattle when the ball hits the net;
  - shoe squeaks when she sprints, and a whoosh on each swing;
  - the crowd: a low murmur that swells, cheers, an "ooh" for a near miss or a net cord,
    and applause at the end.
- **Music moments:** a short fanfare for a win and a gentle "aww" for a loss in place of
  the tones; the match music speeds up a little at match point; a drum roll under the
  opponent card.
- **An experiment: a voice.** Safari on the iPhone can speak with the phone's own voices.
  It could say "Match point!", "Point, Arianna!" and the opponent's name on the card. Keep
  it only if it sounds good on her phone; otherwise drop it. Either way there is no switch
  for it.
- **Checked by ear:** besides the deploy, a short before/after recording of a rally for the
  user to play.

## 4. Fewer words, clearer words

- **Who scored.** A big POINT! in gold when she wins one, with the reason small under it
  ("Kiki hit the net"). When she loses one, the reason plus the one tip that would have
  fixed it, in the meter's own words: TOO LATE → "Swipe on green", WRONG WAY → the arrow
  picture, missed a wide ball → "RUN!". This replaces the bare NET / OUT / NICE TRY! and
  joins the shrinking tips (P3.4): once she stops making a mistake, its tip stops coming.
- **Faces instead of names** beside the score bubbles.
- **Bigger, fewer words on the title and the opponent card:** a big TAP TO PLAY with the
  moving finger, the stats as four small icons, and no "No sound?" line once sound has
  played.
- **Fix the overlaps after a match:** YOU WIN! / NICE TRY! sits under the score bubbles
  (or the bubbles hide on the end screen), and RANK UP! moves to the right end of her row.

## 5. Screens and flow

- **A new title screen, with the ladder path (P3.7).** It shows her character, a big PLAY
  button with the next opponent's face ("Next: Kiki!"), and the nine opponents as a path
  (beaten ones with a trophy, the next one lit, the rest as shadows), plus her cups, stars
  and best rally. The court, two-player and gear buttons stay as small corner icons.
- **TRY AGAIN is quick:** a one-second "Round 2!" card instead of the full opponent card.
- **A friendlier loading screen.** Today it shows KIDS TENNIS and a yellow bar. It gets a
  bouncing ball, a picture of the characters, and the bar as a ball rolling across the
  court.
- **Opens like an app (P3.8):** a home-screen icon and full screen with no Safari bars.
  That also removes Safari's swipe-back from the screen edge. The user adds it to the
  phone's home screen once.
- **Pauses by itself (P3.8)** when she switches apps or the screen locks, and comes back
  with a big PLAY.
- **Quick wipes** between screens instead of hard cuts.

## 6. New things to play for (from phase 3)

- **Signature moves (P3.6),** as planned in `PHASE3.md` section 4: the shot, its banner and
  its coloured trail come first, then a wind-up animation for each of the nine opponents.
  Dash Dingo's answer is a lob; whether a long swipe still lobs under the new
  forehand/backhand/slam controls gets settled when he is built.
- **Cups at matches 3, 6 and 9** (bronze, silver, gold), each with a ceremony and a place on
  the title screen; the Beach opens with the bronze cup. After the gold cup comes the
  **Champion Tour** (P3.7).
- **Stars for rallies (P3.4):** one star for winning, one for winning by 3 or more, one for
  a rally of 8 or more. Today a loss gets 2 stars for a rally of 4.
- **A trophy shelf** on the title screen: cups, best rally, and characters unlocked.

## 7. What only the phone can tell (needs the user)

- **The numbers still owed from earlier:** frame rate, load time, whether sound plays, and
  whether the notch and home bar are clear. Opening the game with `?debug=1` shows the
  frame rate at the bottom; a screenshot of that is enough.
- **Ten minutes of watching her play the new, harder ladder.** Where does she get stuck?
  Does she understand the new meter button? Does she want to play the next match? This
  decides how far section 6 needs to go.

## 8. Order of work

| Step | What | Size | Done when |
|---|---|---|---|
| 1 | Quick fixes: the end-screen overlaps, RANK UP!, who scored and why, faces by the score, quick TRY AGAIN, the big screen showing faces | small | before/after of each screen; tests; deploy |
| 2 | Hit feel: hit stop, impact star, ball trail, bounce puffs, the point flying to the score | medium | filmed strips before/after; timing check still 100% |
| 3 | Sound remake, crowd, rally counter, best rally (sounds and crowd done Dec 5; music coming from the user) | medium | a recording before/after; the crowd follows the rally count |
| 4 | Loading screen, home-screen app, pausing by itself | small | checked in the browser; the user adds it to the home screen |
| 5 | Title screen with the ladder path, cups, trophy shelf; stars for rallies | medium | ladder bot run through cups 1 to 3 |
| 6 | Tips that shrink and point-loss tips | small | a bot that keeps making one mistake sees its tip, then not once it stops |
| 7 | Signature moves: shots and banners, then the nine wind-up animations | large | balance simulation with the moves in; each move filmed |
| 8 | Champion Tour | small | balance run of the second lap |

Steps 1 to 4 are polish on what exists and can ship one by one in a few rounds. Steps 5 to
8 add new things to play for and are best decided after watching her (section 7). The
voice experiment fits in step 3.

## 9. Not doing

- No settings, difficulty picker or volume sliders. The gear's existing sound, music and
  start-over choices stay as they are.
- No accounts, ads or anything online.
- No vibration: Safari on the iPhone does not allow it, so every reward has to be seen and
  heard.

## 10. Ideas for later, only if she wants more after the gold cup

- Outfits and racket colours bought with stars.
- A third court (a park, or snow).
- A target-practice mini-game: hit the cans for stars.
- A replay of a long rally on the big screen.

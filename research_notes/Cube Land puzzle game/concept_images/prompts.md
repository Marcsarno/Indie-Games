# Concept image prompts

Made with OpenAI's image API (quality: high). Every picture after the first used one of our own earlier pictures as its reference through the images/edits endpoint; no store screenshots or other games' art were sent. Where a picture took several steps, the last step is the file saved here. Finals were converted to JPG and scaled to at most 2000 px on the longest side.

## key_screen.jpg

Saved at 1125 x 2000.

**Step 1 of 3** - model `gpt-image-2.6-sunburst`, size 1152x2048, reference: none (images/generations)

```text
A full-screen portrait screen from an original relaxing phone puzzle game, flat straight-on screenshot, no phone frame around it.
ART STYLE: polished 3D mobile game render, calm and cosy, like glazed ceramic toys photographed in soft morning light. Background is a smooth warm cream fading to soft peach. Palette limited to coral red-orange, marigold yellow, mint teal, deep plum, soft cream, and dusty blue. All models are built only from equal-size glossy cubes with slightly bevelled edges, sitting on one strict 3D grid, each cube separately visible with thin dark seams, no curved surfaces, no half cubes.
SHOOTER CHARACTER: a chubby rounded-cube animal, one solid colour, with two tiny round ears on its top corners, two small black dot eyes high on its face, a short round puckered spout mouth between the eyes that it fires from, and on its belly a large cream-coloured round badge holding a bold dark plum number. No arms, tiny stub feet.

LAYOUT from top to bottom:
1. Top edge: only a small round cream pause button at the top right, and a slim rounded progress bar with no text at the top centre, about one third filled in marigold.
2. Upper half: a big floating 3D cube-built SNAIL, seen three-quarter from the front left, about 18 cubes long. Mint teal body and eye stalks, deep plum eyes, a tall round shell made of coral and marigold cubes in a clear spiral. A soft shadow on the ground under it. On the teal neck a small patch of cubes has just been knocked away, showing cream cubes behind, with a few loose teal cubes tumbling.
3. Middle: a pale birch-wood tray with exactly FIVE equal round-cornered shallow cups in one row. The first cup on the left holds a mint teal shooter with the number 18, tilted up, spitting a thin curved stream of tiny teal cubes up to the teal neck of the snail. The other four cups are empty.
4. Lower part: exactly FOUR vertical columns of shooters, three rows deep, neatly aligned. The front (top) row is bright and full size: coral 40, marigold 25, plum 10, mint teal 30. The second row, slightly dimmer: marigold 20, coral 35, mint teal 15, coral 20. The third row, dimmer still: mint teal 25, marigold 30, coral 10, plum 12.
5. Bottom edge: three round cream buttons, each with one simple icon: a small toy crane claw, a paint brush, a wooden cup with a plus sign.

No words anywhere, no logo, no title. Every number is crisp and easy to read. Exactly five cups. All cups and columns evenly spaced and centred.
```

**Step 2 of 3** - model `gpt-image-2.6-sunburst`, size 1152x2048, reference: key_screen step 1 (images/edits)

```text
Edit this phone game screen. Keep everything exactly the same (layout, all shooters, all numbers, five cups, buttons, colours, lighting) except the snail model. Repair the snail so that every cube is a full equal-size cube on one strict regular 3D grid: tidy the neck and chest area under the head so the cubes line up in clean rows and columns with no thin slices, no half cubes and no crooked cubes, and the head is solidly joined to the body by a neck three cubes wide. Keep a small neat square-edged bite in the neck where about six teal cubes are missing, showing full cream cubes one layer deeper. Keep the three loose teal cubes tumbling out and the stream of tiny teal cubes from the shooter. The flat foot of the snail is one straight even row.
```

**Step 3 of 3** - model `gpt-image-2.6-sunburst`, size 1152x2048, reference: key_screen step 2 (images/edits)

```text
Edit this phone game screen. Keep the layout, all shooters, all numbers, the five cups, buttons, bar, colours, lighting, shell, eye stalks and camera angle exactly the same. Change only the snail's head, neck and foot, and the shots:
1. The snail's face must be calm and clean: remove the cream cubes and the opening completely. Head and neck are solid mint teal, every cube a full equal-size cube in straight rows and columns. The only facial features are the plum eyes on the stalks.
2. The damage is on the FOOT instead, at the bottom front corner below the neck: the foot is three cube rows tall there, and about five teal cubes have been knocked out of its long front side in a stepped, irregular blocky shape, showing full marigold cubes one layer deeper. It must read as cubes missing from the side of the body, never as a mouth or teeth.
3. The teal shooter's thin stream of tiny teal cubes curves up to that damaged spot; three loose full-size teal cubes tumble away from it.
4. Remove the small stray shadow blob above the tray; keep one soft shadow under the snail.
```

## core_loop.jpg

Saved at 2000 x 1125.

**Step 1 of 2** - model `gpt-image-2.6-sunburst`, size 2560x1440, reference: the final key_screen (images/edits)

```text
Use the attached picture as the exact reference for art style, palette, lighting, cube look and shooter character design.
ART STYLE: polished 3D mobile game render, calm and cosy, like glazed ceramic toys photographed in soft morning light. Background is a smooth warm cream fading to soft peach. Palette limited to coral red-orange, marigold yellow, mint teal, deep plum, soft cream, and dusty blue. All models are built only from equal-size glossy cubes with slightly bevelled edges, sitting on one strict 3D grid, each cube separately visible with thin dark seams, no curved surfaces, no half cubes.
SHOOTER CHARACTER: a chubby rounded-cube animal, one solid colour, with two tiny round ears on its top corners, two small black dot eyes high on its face, a short round puckered spout mouth between the eyes that it fires from, and on its belly a large cream-coloured round badge holding a bold dark plum number. No arms, tiny stub feet.
SHOOTER BODY RULE: the shooter animals are smooth one-piece rounded blocks with NO seams, NO grid lines and small ROUND ball ears, exactly like the reference. Only the big models are made of cubes.
Make a wide storyboard: exactly FOUR separate portrait phone screens side by side, equal size, evenly spaced, each a tall rounded rectangle with a thin plum border, on a plain cream backdrop. Every screen shows the same simplified layout: the floating cube-built snail in the upper half (same snail as the reference: straight solid teal neck, stalk eyes, coral and marigold spiral shell, all cubes on one strict grid), a birch-wood tray with exactly FIVE cups in one row in the middle, and below it THREE columns of shooters, two rows deep. No buttons, no progress bar, no pause button.
Screen 1, TAP: the snail is COMPLETE and undamaged, no missing cubes, no loose cubes. All five cups empty. Front row: teal 30, coral 40, marigold 20. Second row dimmer: coral 25, marigold 15, teal 10. A simple cream cartoon hand with a pointing finger taps the lower edge of the front teal shooter without covering its number 30, with a soft ring ripple.
Screen 2, HOP AND FIRE: the teal shooter now sits in the first cup, tilted up, its badge now shows 22, spitting a stream of tiny teal cubes at the snail's neck; about eight teal cubes have popped off the neck side in a neat stepped gap showing marigold cubes behind, a few loose teal cubes tumble. A dashed curved cream arrow shows its hop from the first column up to the first cup. Front row now, all bright: coral 25, coral 40, marigold 20. Second row dimmer: first place empty, marigold 15, teal 10.
Screen 3, HALF EATEN: the whole head, neck and stalks are gone, and the front half of the shell is eaten away in clean blocky stair steps following the grid, showing full marigold cubes and full cream cubes in the inner layers; the back half of the shell and the teal foot remain, every cube whole. The first cup holds a coral shooter with badge 12, the second cup a marigold shooter with badge 8, both tilted up and firing streams of tiny cubes in their own colour that reach the SHELL. The other three cups are empty. Below, one bright row of two shooters: marigold 15 and teal 10.
Screen 4, CLEARED: the snail is completely gone; in its place a cheerful burst of little coral, marigold, teal and plum cubes flying outward like confetti around one big golden cube-built five-petal flower. All five cups empty. Below the tray two shooters, one coral and one teal, jump for joy with closed happy eyes and blank cream badges without numbers.
No words, no letters, no captions, no logos.
```

**Step 2 of 2** - model `gpt-image-2.6-sunburst`, size 2560x1440, reference: core_loop step 1 (images/edits)

```text
Edit this storyboard of four phone screens. Keep everything the same (frames, trays with five cups, all shooters and numbers, colours, lighting) except these repairs:
1. FIRST screen: the snail must be whole and undamaged. Replace the yellow patch at the bottom of its foot with full mint teal cubes in straight rows, so head, neck and foot are entirely teal.
2. THIRD screen: the stream of tiny coral cubes from the coral shooter 12 must curve up and reach the CORAL cubes of the shell, passing in front of the eaten part; the stream of tiny marigold cubes from the marigold shooter 8 must reach the marigold stair-step cubes, not the teal foot. The front end of the teal foot is made of whole equal cubes.
3. FOURTH screen: replace the flower by one big marigold HEART built only from equal-size full 3D cubes on a strict square grid, with stair-step edges, two cubes deep, no curved outlines and no cut cubes. Keep the confetti of cubes around it and the two happy jumping shooters.
No words, no logos.
```

## shooter_sheet.jpg

Saved at 2000 x 2000.

**Step 1 of 2** - model `gpt-image-2.6-sunburst`, size 2048x2048, reference: the final key_screen (images/edits)

```text
Use the attached picture as the exact reference for art style, palette, lighting, cube look and shooter character design.
ART STYLE: polished 3D mobile game render, calm and cosy, like glazed ceramic toys photographed in soft morning light. Background is a smooth warm cream fading to soft peach. Palette limited to coral red-orange, marigold yellow, mint teal, deep plum, soft cream, and dusty blue. All models are built only from equal-size glossy cubes with slightly bevelled edges, sitting on one strict 3D grid, each cube separately visible with thin dark seams, no curved surfaces, no half cubes.
SHOOTER CHARACTER: a chubby rounded-cube animal, one solid colour, with two tiny round ears on its top corners, two small black dot eyes high on its face, a short round puckered spout mouth between the eyes that it fires from, and on its belly a large cream-coloured round badge holding a bold dark plum number. No arms, tiny stub feet.
SHOOTER BODY RULE: the shooter animals are smooth one-piece rounded blocks with NO seams, NO grid lines and small ROUND ball ears, exactly like the reference. Only the big models are made of cubes.
A clean character sheet on a plain warm cream background, a grid of three columns and three rows, generous even spacing, each character full body, front three-quarter view, same size, soft shadow. No captions, no letters, no words.
Row 1, waiting in different colours: coral shooter badge 40; marigold shooter badge 25; mint teal shooter badge 30, all calm.
Row 2: (a) plum shooter badge 18, FIRING: leaning back, cheeks puffed, a stream of tiny plum cubes shooting up out of its round spout mouth; (b) dusty blue shooter badge 2, NEARLY EMPTY: slightly deflated and squashed, droopy tired eyes, a bead of sweat, one last tiny blue cube at its mouth; (c) HIDDEN shooter: same body shape but covered by a grey-lilac cloth-like shell, closed eyes, badge showing only a bold question mark.
Row 3: (d) TWO coral shooters LINKED side by side by a short chunky wooden chain link between them, badges 20 and 35; this pair takes the first two places of the row; (e) a mint teal shooter badge 15 FROZEN inside a clear pale blue chunky ice block with small snowflake frost at the corners, badge still clearly readable through the ice.
```

**Step 2 of 2** - model `gpt-image-2.6-sunburst`, size 2048x2048, reference: shooter_sheet step 1 (images/edits)

```text
Edit this character sheet. Keep everything exactly the same except the plum firing shooter on the left of the middle row (badge 18). Redraw it so its face matches the others: same smooth one-piece rounded block, turned the same three-quarter way and tilted back a little, BOTH small black dot eyes clearly visible, one on each side above the round spout mouth, cheeks only slightly puffed and low, round ball ears, badge 18 fully visible. A stream of five equal small plum cubes comes straight out of the middle of the spout and flies up to the right. No words.
```

## model_sheet.jpg

Saved at 2000 x 2000.

**Step 1 of 2** - model `gpt-image-2.6-sunburst`, size 2048x2048, reference: key_screen step 1 (images/edits)

```text
Use the attached picture as the exact reference for art style, palette, lighting, cube look and shooter character design.
ART STYLE: polished 3D mobile game render, calm and cosy, like glazed ceramic toys photographed in soft morning light. Background is a smooth warm cream fading to soft peach. Palette limited to coral red-orange, marigold yellow, mint teal, deep plum, soft cream, and dusty blue. All models are built only from equal-size glossy cubes with slightly bevelled edges, sitting on one strict 3D grid, each cube separately visible with thin dark seams, no curved surfaces, no half cubes.
SHOOTER CHARACTER: a chubby rounded-cube animal, one solid colour, with two tiny round ears on its top corners, two small black dot eyes high on its face, a short round puckered spout mouth between the eyes that it fires from, and on its belly a large cream-coloured round badge holding a bold dark plum number. No arms, tiny stub feet. For this sheet the palette may also include leaf green, soft pink and warm brown.
A model sheet: exactly NINE different floating 3D models in a neat grid of three columns by three rows, on a plain warm cream background, each with a soft shadow and same three-quarter view, all fully inside their cell with generous space. Each model is built purely of equal-size full cubes on a strict grid. No shooters, no words, no numbers, no logos.
Row 1, EASY, small and chunky, only two or three colours: a mushroom (coral cap with cream spots, cream stem); a watermelon slice (coral flesh, green rind, few plum seeds); a cactus in a pot (green cactus, brown pot, one pink flower).
Row 2, MEDIUM, more cubes and four or five colours: a sailboat (brown hull, cream and coral sails, small marigold flag); a teapot (dusty blue with marigold bands, spout and handle); a toucan on a branch (plum body, cream chest, big marigold and coral beak, green leaves).
Row 3, HARD, clearly larger and made of many smaller cubes, six or more colours and deep nested parts: a lighthouse on a rocky island with waves and a tiny house; a curled sleeping dragon with wings, belly stripes and horns; a round carousel with striped roof, golden pole and little horses inside.
```

**Step 2 of 2** - model `gpt-image-2.6-sunburst`, size 2048x2048, reference: model_sheet step 1 (images/edits)

```text
Edit this sheet of nine cube-built models. Keep the background, layout, lighting, cube style and these models unchanged: mushroom, cactus, sailboat, teapot, toucan, lighthouse island. Change only three:
1. Top middle: replace the watermelon slice with an ICE LOLLY standing upright: a tall chunky block with a stepped rounded top, three broad horizontal stripes (coral, cream, dusty blue), one bite of two cubes missing at the top right corner, and a brown stick two cubes wide below. No seeds, no face.
2. Bottom middle: rebuild the sleeping dragon so all its cubes are full equal-size cubes lined up on one strict axis-aligned 3D grid, with every curve made as blocky stair steps, never bent or rotated rows. Same colours: coral body, cream belly, plum and cream wings, marigold horns, teal back spikes, closed eyes made of plum cubes.
3. Bottom right: rebuild the carousel the same strict way: stepped square-grid octagon base and roof made only of whole cubes in straight rows, no wedge-shaped or curved pieces, coral and cream striped stepped roof, dusty blue rim, golden poles, three little cream horses.
Every cube in the whole picture is a full cube with equal size inside its model. No words, no numbers.
```

## impact_closeup.jpg

Saved at 2000 x 1328.

**Step 1 of 1** - model `gpt-image-2.6-sunburst`, size 2048x1360, reference: the final key_screen (images/edits)

```text
Use the attached picture as the exact reference for art style, palette, lighting, cube look and shooter character design.
ART STYLE: polished 3D mobile game render, calm and cosy, like glazed ceramic toys photographed in soft morning light. Background is a smooth warm cream fading to soft peach. Palette limited to coral red-orange, marigold yellow, mint teal, deep plum, soft cream, and dusty blue. All models are built only from equal-size glossy cubes with slightly bevelled edges, sitting on one strict 3D grid, each cube separately visible with thin dark seams, no curved surfaces, no half cubes.
SHOOTER CHARACTER: a chubby rounded-cube animal, one solid colour, with two tiny round ears on its top corners, two small black dot eyes high on its face, a short round puckered spout mouth between the eyes that it fires from, and on its belly a large cream-coloured round badge holding a bold dark plum number. No arms, tiny stub feet.
SHOOTER BODY RULE: the shooter animals are smooth one-piece rounded blocks with NO seams, NO grid lines and small ROUND ball ears, exactly like the reference. Only the big models are made of cubes.
Dramatic close-up of the moment of impact, showing satisfying game feel. A big FLAT wall of a cube-built model fills the right two thirds, seen at a slight angle, its corner edge straight and vertical at the left. The wall is a perfectly regular grid of large identical glossy cubes, all rows and columns dead straight, no bending, no merged cubes, no warped cubes: mostly coral, with a broad diagonal band of marigold cubes. In the middle exactly a group of six neighbouring coral cubes has popped out, leaving a crisp square-edged stepped hole exactly one cube deep, with six full mint teal cubes visible at its bottom. Those popped coral cubes, same size as the wall cubes, fly toward the viewer and tumble at different angles, with short motion trails, small soft puffs of cream dust, tiny round golden sparks and one thin soft light ring. From the lower left a curving stream of small coral cubes with short motion trails flies into the hole. In the lower left corner, slightly out of focus, the top of the coral shooter animal's face looking up at the wall, stream coming straight out of its round spout mouth. No words, no numbers, no logos.
```

## layers_cutaway.jpg

Saved at 2000 x 1328.

**Step 1 of 1** - model `gpt-image-2.6-sunburst`, size 2048x1360, reference: the final key_screen (images/edits)

```text
Use the attached picture as the exact reference for art style, palette, lighting and cube look.
ART STYLE: polished 3D mobile game render, calm and cosy, like glazed ceramic toys photographed in soft morning light. Background is a smooth warm cream fading to soft peach. Palette limited to coral red-orange, marigold yellow, mint teal, deep plum, soft cream, and dusty blue. All models are built only from equal-size glossy cubes with slightly bevelled edges, sitting on one strict 3D grid, each cube separately visible with thin dark seams, no curved surfaces, no half cubes.
SHOOTER CHARACTER: a chubby rounded-cube animal, one solid colour, with two tiny round ears on its top corners, two small black dot eyes high on its face, a short round puckered spout mouth between the eyes that it fires from, and on its belly a large cream-coloured round badge holding a bold dark plum number. No arms, tiny stub feet.
A cutaway illustration of one single large cube-built WHALE in side view facing left, seen slightly from above, floating on a plain warm cream to peach background with a soft shadow. It is chunky and toy-like, about 20 cubes long, 11 cubes tall and 8 cubes deep, built like real toy blocks: every cube is identical in size, axis-aligned, in dead straight rows and columns, round shapes only as stair steps. Outer skin dusty blue, lower belly cream, one plum eye near the front, small raised tail fluke of whole blue cubes at the right.
In the middle of its near side a big window has been eaten away as if sliced by one FLAT vertical plane, so we look straight at a flat wall of whole cubes inside the body, like a cut layered cake seen face-on. This flat cross-section shows concentric stepped rings, each ring exactly ONE cube thick: outermost dusty blue, then coral, then marigold, then mint teal filling the centre, and in the very centre a small glowing golden heart of a few cubes. Every cube has only one colour. The rim of the window is a clean stair-step edge. Four loose cubes of the same size, two blue, one coral, one marigold, drift away above the cut.
Only this one model: no shooters, no tray, no arrows, no buttons, no labels, no words, no numbers.
```

## boosters.jpg

Saved at 2000 x 943. Height squeezed by about 6% after generation so the round buttons are true circles.

**Step 1 of 1** - model `gpt-image-2.6-sunburst`, size 2048x1024, reference: the final key_screen (images/edits)

```text
Use the attached picture as the exact reference for art style, palette, lighting, cube look and shooter character design.
ART STYLE: polished 3D mobile game render, calm and cosy, like glazed ceramic toys photographed in soft morning light. Background is a smooth warm cream fading to soft peach. Palette limited to coral red-orange, marigold yellow, mint teal, deep plum, soft cream, and dusty blue. All models are built only from equal-size glossy cubes with slightly bevelled edges, sitting on one strict 3D grid, each cube separately visible with thin dark seams, no curved surfaces, no half cubes.
SHOOTER CHARACTER: a chubby rounded-cube animal, one solid colour, with two tiny round ears on its top corners, two small black dot eyes high on its face, a short round puckered spout mouth between the eyes that it fires from, and on its belly a large cream-coloured round badge holding a bold dark plum number. No arms, tiny stub feet.
SHOOTER BODY RULE: the shooter animals are smooth one-piece rounded blocks with NO seams, NO grid lines and small ROUND ball ears, exactly like the reference. Only the big models are made of cubes.
Exactly THREE large game booster icons in one horizontal row, on a plain warm peach background with wide margins on all sides and clear gaps between them. Each button is a PERFECT CIRCLE, same size, cream ceramic with a thick deep plum rim and a soft shadow. The 3D illustration sits centred and mostly inside the circle.
Left icon, PULL OUT A BURIED SHOOTER: a toy crane claw in plum and marigold lifts one bright mint teal shooter animal straight up; below it a vertical-looking gap between dimmer coral shooters in front, showing it came from behind them. Badges are blank cream.
Middle icon, CLEAR ONE COLOUR: a wide paint brush with plum handle and cream bristles sweeps over a small flat wall of cubes on a grid; the coral cubes in the wall break off and fly away with little sparkles leaving empty places, while teal and marigold cubes stay firmly in place.
Right icon, ADD AN EXTRA SLOT: a birch-wood tray with exactly FIVE small cream round-cornered cups in a row, and a SIXTH cup, glowing marigold, clicking onto the right end, with a bold marigold plus sign above that sixth cup.
No words, no letters, no numbers, no logos.
```

## two_directions.jpg

Saved at 2000 x 1719.

**Step 1 of 1** - model `gpt-image-2.6-sunburst`, size 2048x1760, reference: the final key_screen (images/edits)

```text
Use the attached picture only for the layout and the character shape: a portrait phone puzzle screen with a cube-built snail, a tray with five cups in a row, and four columns of numbered cube animals with round ears, dot eyes, spout mouth and a round number badge.
Make one wide picture with exactly TWO portrait phone screens side by side, same size, small gap between, plain neutral light grey backdrop. Both show the SAME game moment and the SAME layout, in two clearly different art styles. In both: snail floating in the upper half, built of equal full cubes on a strict grid; a tray with exactly FIVE cups in one row, the first cup holds a teal shooter with number 18 firing a stream of tiny teal cubes at the foot of the snail, the other four empty; the snail has a straight solid neck and a clean face like the reference; below exactly FOUR columns, two rows deep, front row coral 40, yellow 25, purple 10, teal 30, second row dimmer yellow 20, coral 35, teal 15, coral 20.
LEFT SCREEN style, GLASS LANTERNS AT NIGHT: deep midnight indigo background with a faint aurora glow, cubes of translucent jelly-like coloured glass softly lit from inside, shooters are little glowing glass lantern animals with dark badges and glowing cream numbers, the tray is smoked glass with thin glowing rims.
RIGHT SCREEN style, PAINTED WOOD TOYS: sage green paper background, daylight, cubes are matte hand-painted wooden toy blocks with visible wood grain and slightly worn edges, shooters are wooden toy animals with stamped cream badges and dark numbers, the tray is woven felt and wood.
All numbers crisp and correct. No words, no logos, no title, no buttons.
```

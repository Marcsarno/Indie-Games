# Cube Land: genre, studio, money, psychology, level design, web feasibility

Passes 1-2 of 3. Researched 26 December 2026 (see "Pass 2 changes" at the end). Research notes only; nothing is being built.
Subject: "Cube Land Puzzle Game", App Store id 6757154335, Rotatelab. Not Picroma's "Cube World".
Exact rules and player reviews are covered by another researcher.

Tags: **[Fact]** store record, company statement or published paper. **[Est]** third-party estimate (estimator named).
**[Claim]** an article or podcast author's assertion. **[Inf]** my own inference.

## Sources (short keys used below)

- AS: https://apps.apple.com/us/app/cube-land-puzzle-game/id6757154335 (read 26 Dec 2026)
- IT: Apple lookup/search API, `https://itunes.apple.com/lookup?country=us&id=<id>` (26 Dec 2026)
- RSS: https://itunes.apple.com/us/rss/topgrossingapplications/limit=100/genre=7012/json (also genre=6014, and topfreeapplications; 26 Dec 2026)
- DOF-CL: https://www.deconstructoroffun.com/blog/cube-land-how-rotatelab-built-a-hit-from-gaziantep (Aylin Yazici, 9 Nov 2026)
- DOF-PF: https://www.deconstructoroffun.com/blog/2026/2/13/pixel-flow-the-publishers-dream (13 Feb 2026)
- MOBI-SEED: Mobidictum, "Rotatelab raises seed round", 13 Aug 2026 (https://mobidictum.com)
- MOBI-Q3: Mobidictum summary of AppMagic "Top 10 Hybridcasual Puzzles Q3 2026", 17 Nov 2026
- MOBI-AD: https://mobidictum.com/pixel-flow-deconstructing-creatives-sort-puzzles/ (ads seen Aug 2026)
- GM: https://www.gamermarkt.com/blog/turkish-mobile-game-studios/ (data to 23 Dec 2026)
- GAM-CL: https://gamigion.substack.com/p/cube-land-level-deconstruction-1 (6 Aug 2026, mostly paywalled)
- GAM-PF: Gamigion "Pixel Flow Level Deconstruction (1-300)", Yagiz Gur, 3 Feb 2026 (https://gamigion.substack.com)
- GAM-CS: https://gamigion.substack.com/p/cube-smash-level-deconstruction-1
- 25G: two & a half gamers, "Cube Land: from idea to $300K/Day", 30 Jul 2026 (episode description) https://podcasts.apple.com/us/podcast/cube-land-how-rotatelab-went-from-idea-to-%24300k-day/id1605244897?i=1000779107434
- FGD: https://friendlygamedev.com/game-reviews/cube-land/ (28 Aug 2026)
- PGB: PocketGamer.biz, Pixel Flow first-year revenue, 24 Aug 2026 (https://www.pocketgamer.biz)
- PGB-3: https://www.pocketgamer.biz/one-genre-three-strategies-how-magic-sort-knit-out-and-pixel-flow-are-redefining-sort-puzzle-monetisation/

**Access problems:** gamigion.com (403), dockets.justia.com (403), courtlistener.com (403/401) and eudl.eu (403) refused fetching; applied.gamesystem.design is outside this session's allowed network. Anything from them is marked "search summary only". nature.com and link.springer.com returned 503 in pass 1. Apple's search API returned 403 intermittently. Apple's US top-free all-games chart was not obtained. No full paywalled data (AppMagic, Sensor Tower) was seen.

---

## 1. Family tree

### Dates (US App Store release date from IT unless noted)

| Date | Game (developer) | What it added [Inf unless cited] |
|---|---|---|
| 8 Feb 2020 | Parking Jam 3D (Popcore) | free-the-blocked-object "jam" ordering |
| 21 May 2021 | Tap Away 3D (Popcore) | rotate a 3D block object and peel it by tapping |
| 26 Jun 2023 | Bus Jam (Rollic) | colour queue into a few waiting slots; full slots lose |
| 8 Dec 2023 | Screw Jam (Rollic) | slot tray plus layered occlusion |
| (undated) | Screwdom (iKame) | Screw Jam on 3D objects (DOF-CL) |
| 29 Jan 2024 | Sort Land (Rotatelab) | Rotatelab's auto-sort game |
| 28 Jun 2024 | Color Block Jam (Rollic) | hybrid-casual colour puzzle at scale |
| 20 Nov 2024 | This Is Blast! (Voodoo) | the direct core: queue of numbered colour shooters auto-clearing a colour block board |
| 17 Aug 2025 | Pixel Flow! (Loom Games, Istanbul) | pixel-art target, conveyor, 5 waiting slots, shooters return with leftover ammo (IT description) |
| 16-18 Jan 2026 | Cube Land (Rotatelab) | 3D voxel object, manual and auto rotation, outside-in layers, no conveyor (DOF-CL, FGD) |
| 20 Jan 2026 | Voxel Blast Jam (Unico Studio) | 3D voxel shooter puzzle, "block puzzle + shooter" (IT) |
| 26 Jan 2026 | Jelly Busters (Moon Active) | jelly-cube presentation |
| 13 Jun 2026 | Colony Flow! (ABI) | ants carry the picture away (MOBI-Q3) |
| 13 Jul 2026 | Cube Smash (Combo/Spyke) | same 3D mechanic, stronger "work of art" models, more colours (GAM-CS); Android 9 Nov 2026 |
| 22-23 Jul 2026 | Cube Hit (Ladaneta); Voxel Shooter - Cube Smash 3D (Legendary Labs) | followers |
| 17 Aug 2026 | Twist Colors: Cubescape (Nova) | rotate a cube and tap connected colour groups; **not a shooter queue** |
| 28 Aug 2026 | Voxel Flow 3D (Lihuhu) | follower |
| 8 Sep 2026 | Blastdom 3D (Pixon) | 3D pixel-art objects, numbered blasters, waiting slots, royal theme |
| 22 Nov 2026 | BlockVerse: ColorBlast (Easy Play) | stacked 3D cube block, exposed-only rule |

- "Pixel Shot 3D" (Rollic, 11 Jan 2019) exists, but its description is "swipe and shoot to drop blocks" with bosses. I found **no evidence it is an ancestor** of the queue puzzle. [Fact/Inf]
- [Fact] Jelly Cube Shooter (Unico Studio, id 6804125055, released 17 Sep 2026, 1,871 US ratings; IT, 26 Dec): aim and shoot colour cubes off 3D models. Pass 1 missed it.
- [Claim] Gamigion: Pixel Flow found a more marketable version of This Is Blast; Cube Land combined Pixel Flow with the layer mechanic of Screwdom / yarn games (GAM-CL, 6 Aug 2026). DOF-CL places Cube Land closer to This Is Blast than to Pixel Flow. FGD agrees on the lineage.

### Scale

US rating counts, 26 Dec 2026 (IT), a rough popularity proxy only: Pixel Flow 185,003; Cube Land ~61,850; Colony Flow 54,737; Jelly Busters 26,957; Cube Smash 13,323; Voxel Blast Jam 9,572; This Is Blast 9,055; BlockVerse 1,732; Blastdom 847.

- [Est: AppMagic] Q3 2026 hybrid-casual puzzle IAP: Pixel Flow $31.3M (down 26.6% on Q2), Block Out! $20.7M, Magic Sort! $20.4M, Screwdom $20.3M, Color Block Jam $19.2M, Yarn Loop $17.0M, Colony Flow $13.7M, Marble Sort $13.2M, Jelly Busters $12.4M, Cube Land $9.9M (10th, up 1,225%). Six of the ten used flow or conveyor mechanics. Colony Flow passed Pixel Flow in October. (MOBI-Q3)
- [Est: AppMagic] Pixel Flow: $198.4M gross IAP in first 365 days, 34M installs, US = 66% of spend and 32% of installs; month 8 peak $28.3M (PGB, 24 Aug 2026).
- [Est] This Is Blast plateaued near $40K/day (DOF-PF); Gamigion cites $30K/day.
- [Fact/Claim] Scopely bought a majority of Loom in February 2026 at a valuation above $1B (InMobi case study, https://advertising.inmobi.com ; PGB). Staged: 51% then 4 x 12.25% (Dmitrii Filatov, 14 Sep 2026, Substack).
- [Est: AppMagic] More than 570 games with "pixel", "flow" or "loop" in the title released in 2026; peak 115 in March (MOBI-Q3).

### Lawsuits and look-alike removals

This is a record of claims, **not legal advice**. No merits ruling was found in any of these as of 26 Dec 2026.
All dockets are N.D. California (federal). "SS" = seen only as a search summary.

| Case, number | Filed | What is said to be copied | State and source |
|---|---|---|---|
| Loom Games v. Amobear & Funfinity, 4:26-cv-01033 (also cited as 3:26; Judge Donato) | 2 Feb 2026 | Color Blaze Shooter and Color Cube Breaker as reskins of Pixel Flow: shooter character (colour, silhouette, face), sky and floating-cube background, visual design, level structure, gameplay logic, booster effects (SS; Chinese report https://m.sohu.com/a/1009790233_121846689 fetched) | Open. Docket confirmed: schedule of 17 Jul gives fact discovery to 14 Dec 2026, trial 30 Aug 2027; last entry seen 23 Jul (https://unicourt.com/case/pc-db5-caseguf08658c4f26b-2349244) |
| Amobear v. Loom, 3:26-cv-15419 | 4 Dec 2026 | Counter-suit: Loom copied 7 Amobear pixel-art pictures (registered 18 Nov), with shooter arrangements, numbers, backgrounds, layouts | SS only (Justia, Gamigion). Treat as unverified |
| Loom Games v. Grand Games, 4:26-cv-02664 | 26 Mar 2026 | **Which game and what was copied: not found** | Open. Docket confirmed: motion to dismiss filed 23 Jul, hearing of 10 Sep vacated (decided on papers); no ruling shown; status conference 5 Oct (https://www.pacermonitor.com/public/case/63846281/) |
| Rotatelab v. Spyke, 3:26-cv-13868 | 16 Nov 2026 | Cube Smash copies Cube Land; US registration PA 2-600-635 (effective 25 Aug); the 9 Nov Android launch pleaded as infringement after registration | SS only (https://dockets.justia.com/docket/california/candce/3:2026cv13868/483876 ; Gamigion) |
| Rotatelab v. Brave HK, 3:26-cv-11553 | 7 Oct 2026 | "Shoot a Cube Puzzle!": store description copied, including the name "Cube Land"; same registration | SS only (https://dockets.justia.com/docket/california/candce/3:2026cv11553/480662) |
| Zynga and Peak v. Flow Games | Aug 2026 | Smash Fest! | One report (GM) |

- Removals: Color Blaze Shooter left the stores about 1 Mar 2026 (sohu; https://appbird.ai); Color Cube Breaker early April (sohu only). Cube Smash reported removed from Google Play (GAM-CS) but still on the US App Store 26 Dec (RSS). Removal is not a court finding.
- [Inf] Correction of pass 1: the two February games are both in the Amobear suit; Grand Games is a separate March suit.

**What such cases usually turn on** (general US position, not legal advice):
- Not protected: ideas, game mechanics and rules (17 U.S.C. 102(b)); elements forced by the idea (merger) or stock to the genre. Protected: code, characters, graphic art, audiovisual presentation, text, music and sound. Test: substantial similarity of the protected parts, judged by overall look to a player. Source: Pillar Legal survey, 23 May 2023, https://www.pillarlegalpc.com/wp-content/uploads/2024/07/Pillar-Legal-Clone-Games-on-Trial-2023-5-23-1.pdf
- Tetris Holding v. Xio, 863 F. Supp. 2d 394 (D.N.J. 2012; http://business.cch.com/ipld/TetrisHoldingVXio.pdf): the falling-block idea was free to use, but the specific shapes, colours, playfield size, ghost piece, next-piece view and end screen together infringed. So "only the rules are similar" fails if the expression is copied around them.
- Spry Fox v. Lolapps (W.D. Wash. 2012): a re-themed clone survived a motion to dismiss on object hierarchy and setting; it then settled (Pillar).
- Names are trademark, not copyright; some mechanics can be patented (https://en.wikipedia.org/wiki/Intellectual_property_protection_of_video_games). Apple's guideline 4.1(c) (Nov 2025) bars using another developer's icon, brand or name (AppBird).
- US copyright registration is needed to sue; statutory damages need registration before the infringement or within 3 months of publication (Pillar).

**Where a design should stay different** [Inf]: its own shooter character (shape, face); its own background, palette and object look; its own screen layout, popups and booster icons and effects; its own models, level order, queue layouts and ammo numbers (never traced from screenshots or wikis); its own name and store text with no competitor names; its own artwork ownership records (including for AI-made art, which may not be protectable).

---

## 2. Rotatelab

- [Fact, company] Based at Gaziantep University Technopark, Turkey; founded 2020 by Abdurrahman Kocak (CEO) and Salih Kocak (COO), with co-founder/angel Yunus Becit; the team has made games together since 2016; 21 people in 15 cities (MOBI-SEED, 13 Aug 2026).
- [Fact, company] Seed round co-led by Laton Ventures and Arcadia Gaming Partners, angel Mert Gur; **amount undisclosed** (MOBI-SEED; https://rotatelab.com).
- [Fact] **No outside publisher**: self-publishing since 2024. Earlier about 2.5 years of hyper-casual with Rollic (DOF-CL). Earlier titles: more than 17M lifetime installs, one reached No. 1 US free (MOBI-SEED). About 20 games launched (DOF-CL).
- Other games: Sort Land (29 Jan 2024, over 2.5M downloads, company figure; 3,843 US ratings). Prototypes Disc Sort and Donut Land (GAM-CL). The developer page on IT lists only Cube Land and Sort Land.
- [Claim] Timeline: idea Nov 2025, build from late Dec, marketability test Jan 2026, retention test end of March (DOF-CL, 25G). Company says it built its own AI tools for prototyping, production and ad creative (MOBI-SEED).

### Downloads and revenue (IAP is gross store spend and excludes ads)

| Figure | Date | Estimator | Source |
|---|---|---|---|
| over 2M installs | 13 Aug 2026 | company | MOBI-SEED |
| 2.3M downloads, over $2.5M IAP | ~6 Aug 2026 | AppMagic | GAM-CL |
| over $100K IAP/day | 28 Aug 2026 | AppMagic | FGD |
| ~$90K IAP/day visible; hosts guess ~$150K true, ~$300K with ads; DAU spike ~700K | 30 Jul 2026 | Sensor Tower + hosts' guess | 25G |
| Q3 IAP $9.9M | Q3 2026 | AppMagic | MOBI-Q3 |
| last 30 days: 1.3M downloads, $5.2M IAP, ~$173K/day, avg DAU 308K, 46.7 min/day | 9 Nov 2026 | (Sensor Tower implied) | DOF-CL |
| October: IAP $5.5M, ad revenue ~$980K | 9 Nov 2026 | Sensor Tower | DOF-CL |
| 8.55M downloads, $19.35M IAP lifetime | late Nov 2026 | AppMagic | GM |
| Last 30 days $4.22M IAP, 1.78M installs, 654K DAU, 6.7M MAU | ~Dec 2026 | unclear | Gamigion via search summary |
| October 505.5K downloads / $983.1K revenue; November 1.2M downloads | Dec 2026 | SocialPeta (Google Play only) | https://socialpeta.com/en/google-play/com.rotatelab.cubeblast |

Conflicts:
- A Gamigion headline pairs "$19M IAP" with "2.1M downloads"; 8.55M (GM, same $19M) is consistent with the other data, so 2.1M looks stale.
- DOF-CL says global launch 2 July 2026; App Store says 18 January. [Inf] January was the test release, July the scaled launch.
- DOF's page title says "Cube Land Made $170M in a Year"; nothing in the article or elsewhere supports that. Do not use it.
- DAU ranges 308K to ~700K (different days and estimators).

### Chart ranks, US, 26 Dec 2026 (RSS)

| Game | Puzzle free | Puzzle grossing | All games grossing |
|---|---|---|---|
| Cube Land | 71 | 39 | 87 |
| Cube Smash | 24 | 29 | 64 |
| Pixel Flow | 32 | 15 | 31 |
| Colony Flow | 48 | 14 | 30 |
| Jelly Busters | 56 | 13 | 26 |

Cube Land had been top 50 free and top 80 grossing overall in the US by 13 Aug 2026 (MOBI-SEED). [Inf] Cube Smash now ranks above it on both puzzle charts.

---

## 3. Money and ads

### Purchase list (US App Store top 10 shown, 26 Dec 2026, AS) [Fact]

Starter Bundle $0.99; Minimum Pack $0.99; 1000 Coins $1.99; Fail-Proof Offer $4.99; Essential Bundle $6.99; 5000 Coins $7.99; Cube Pass $9.99; 10000 Coins $14.99; Deluxe Bundle $14.99; Premium Bundle $29.99.

Apple lists only 10; no ad-removal product appears among them, but FGD reports ad-removal offers and a player review on AS mentions paying to go ad-free. Player reports put it at about $6.99 (game_and_players.md). The continue costs 900 coins (same file).

Comparison (same method):
- Pixel Flow: 1K gold $1.99, fail offer $5.99, 5K $7.99, small bundle $9.99, Golden Pass $9.99, 10K $14.99, medium bundle $19.99, 25K $29.99.
- Colony Flow: fail offer $5.99, coins $1.99/$7.99, No ADS $7.99, pass $9.99, bundles $9.99/$19.99/$39.99.
- Voxel Blast Jam: welcome $2.99, fail offers $4.99/$5.99, 1000/5000 coins $1.99/$7.99, No Ads $9.99, bundles $6.99-$24.99.
- [Inf] Genre template: coins at $1.99 per 1,000, a fail offer $5-6, a pass $10, remove-ads $8-10.

### Ads

- Interstitials from level 20 (FGD, 28 Aug); "after nearly every level" in the early stretch, with a cooldown so quick fails do not each trigger one, and different start levels that suggest segmentation (DOF-CL). [Claim]
- Rewarded video: end-of-level coin multiplier, life refills, some booster purchases; stronger boosters cost coins only; the fail offer pushes coin spend; endless offers, pass, bundles (FGD).
- Continue price: 900 coins (player reports, game_and_players.md).
- Pixel Flow: interstitials on fail and win, optional rewarded, nothing on app open (25G, 15 Jan 2026); aggressive after about level 20, rewarded limited to extra lives, no rewarded shortcut past difficulty (DOF-PF).

### Ad vs purchase split (contradictory)

- Cube Land: DOF-CL guesses ads are "close to half" (about $350K/day total) but its own Sensor Tower figures, $980K ads vs $5.5M IAP in October, give **about 15%**. [Inf from DOF-CL numbers]
- Pixel Flow: ads 15-20% (25G, 15 Jan 2026) vs 30-40% of ~$550K/day (December 2025 figures, DOF-PF / AppBird).
- Color Blaze Shooter clone: 50/50 of an estimated $20M (AppBird). AppMagic's H1 2026 report instead gives $8M IAP over four months.
- Sector: hybrid-casual lifestyle and puzzle 59% IAP / 41% ads (Sensor Tower State of Gaming 2026, seen only via a secondary blog).

### Retention and engagement

- Cube Land: **no D1/D7/D30 found**. Playtime 46.7 min/day; IAP per daily user ~$0.56 (DOF-CL; [Inf] that is $173K / 308K, a per-day figure).
- Pixel Flow: D1 46% held from launch level (Filatov, AppMagic data, 14 Sep 2026), but DOF-PF calls early retention modest for the category. D30 33% above category benchmark for InMobi-acquired users (ad network's own case study). 51.4 min/day, 9.4 sessions, $4.33 revenue per download (PGB-3, Sensor Tower).
- Note: a search summary gave Pixel Flow ARPDAU $0.16; the article actually gives that for Magic Sort.
- Generic puzzle benchmarks in SEO blogs run D1 30-48%, D7 11-25%, D30 4-12%. Weak; do not rely on them.

### Ad creatives

- [Claim] Cube Land: about 200-250 creatives in 30 days while scaling; internal playables; ~90% of spend on AppLovin; strong Japan traffic (25G, DOF-CL).
- Common winning structure for this genre: open on real gameplay, several satisfying clears, optionally a preview of more levels, "Play now"; sells relaxation, simple ASMR-like sound (MOBI-AD).
- What tests well: recognisable silhouettes (cat, face, planet); a dynamic multi-level opening with "push the limits"; ending on a plausible mistake (fail state). Story or character wrappers scored poorly (HookRadar "Signal" scores, which are not spend or return data) (MOBI-AD).
- Pixel Flow: one playable took ~2.30B US impressions in 30 days, 78% of its top-15 impressions (AdMapix, pulled 19 Aug 2026, https://www.admapix.com/blog/ad-intelligence/pixel-flow-ad-strategy-2026).
- DOF-PF: artwork targets make varied, honest creatives, and moving parts (conveyor) look alive. [Inf] A rotating 3D object does the same job.
- [Fact] UK ASA ruling on Scopely, 4 Nov 2026, "upheld in part" (A26-1341414, one complaint; https://www.asa.org.uk/rulings/scopely-inc.html): a Pixel Flow Facebook ad opening with a hand-turned path puzzle not in the game was misleading (CAP 3.1, 3.7); a second, cinematic toy-pig intro was not upheld.

---

## 4. Why it feels good

Strength scale: **Strong** = replicated, controlled; **Moderate** = some controlled evidence, different setting; **Weak** = little or indirect; **Practice** = industry craft, untested.

| Idea | Evidence | Strength for this game |
|---|---|---|
| Amplified feedback ("juice") | Kao, Ballou, Gerling, Breitsohl, Deterding, CHI 2024, large online experiment (planned N=1,700), https://doi.org/10.1145/3613904.3642656 : feedback that depends on **success** raised motivation; extra **amplification lowered** competence and effectance, probably by hiding cause and effect. An earlier Kao study found medium and high beat both none and extreme (cited in Pichlmair & Johansen) | Moderate. Make each cube pop clearly caused by the shot; do not bury it |
| Game-feel techniques (particles, shake, sound, tweening) | Pichlmair & Johansen survey, https://arxiv.org/abs/2011.09201 | Practice catalogue, not proof |
| Haptics | Singhal & Schneider, CHI 2021, 38 players, Breakout: any haptics beat none on player experience; high barely differed from low (University of Waterloo Haptic Experience Lab) | Moderate, small sample |
| Rising pitch per consecutive hit | No study of combo pitch in games confirmed. Hald & Knoche (a stroke-rehab tapping game, pitch up 10% per quick hit; https://doi.org/10.1007/978-3-319-49655-9_13) reportedly found feedback type and pitch size affected speed: **unverified, search summary only, page refused**. Pass 1 wrongly attached this to Scientific Reports s41598-022-06210-x, which is about pitch and body feelings during an arm raise (Ley-Flores et al. 2022, abstract read) | Practice |
| Staggered timing (cubes popping one after another) | No study found. [Inf] It makes one tap readable as many successes | Practice |
| Completion / clearing | No direct study found for clearing an object | Weak |
| Goal gradient | Kivetz, Urminsky, Zheng, J. Marketing Research 2006: cafe buyers sped up near the free coffee (gaps ~20% shorter); illusory head start also sped them up | Strong for reward programmes; **Moderate by analogy** to a shrinking object and progress bar |
| Zeigarnik (unfinished tasks remembered) | Ghibellini & Meier 2025 meta-analysis, https://doi.org/10.1057/s41599-025-05000-w : **no reliable memory advantage**; people do show a general tendency to resume interrupted tasks (Ovsiankina). Abstract confirmed via Semantic Scholar; the ~67% figure is from a search summary only | Do not cite Zeigarnik; the resumption tendency is Moderate |
| Near miss | Candy Crush, 60 players: near-misses were the most frustrating outcome **and** gave the strongest urge to continue (Larche et al. 2017, PMC5445157, abstract read). Preregistered online-slot replications (n about 150-170 each) also found more motivation and faster next spins (Palmer et al. 2024, https://doi.org/10.1037/adb0000999). Against: Pisklak et al. 2020 (PMC7214505) found no effect on persistence in pigeons or people | Moderate for felt urge, mixed for actual play. Pass 1 said no puzzle-game evidence; that was wrong |
| Low-effort planning (no timer, one tap, think ahead) | No study found. DOF-PF: slot tray as active planning makes failure feel owned and continues feel fair | Practice / Claim |
| Satisfying videos, ASMR | No controlled study of "oddly satisfying" videos found. ASMR responders showed lower heart rate and higher skin conductance (Poerio et al., PLOS ONE 2018, https://doi.org/10.1371/journal.pone.0196645); only applies to people who experience ASMR | Weak for this use |

### Reveal, surprise, and choosing versus aiming (pass 2)

- No study found on peeling or digging away layers of an object as a pleasure. What follows is by analogy. Abstracts read unless noted.
- Curiosity can make people **prefer the slow reveal**: watching a line drawing take shape, more curious viewers were more likely to keep watching than skip to the answer (Hsiung, Poh, Huettel, Adcock, PNAS 2023, https://doi.org/10.1073/pnas.2301974120 ; authors' account in Scientific American, over 2,000 participants).
- People will pay a cost just to resolve uncertainty (Hsee & Ruan 2016, https://doi.org/10.1177/0956797616631733). A sudden recognition of a shape raises liking ("aesthetic aha": Muth et al. 2015, PMC4379740, evolving art films).
- Subjects preferred gradual to one-shot resolution when steps brought partial good news or decisive bad news (Gul, Natenzon, Ozbay, Pesendorfer, working paper, March 2024, https://pnatenzon.wustl.edu/files/2024/03/2024-03-19-Thrill-Manuscript-27c9d41a9de5e26b.pdf ; money lotteries, not games).
- [Inf] Design use: hide inner colours, make the outer shell hint at the object, let something recognisable appear part way. Strength: Moderate that curiosity holds attention; Weak that it applies to voxel peeling.
- Choosing versus aiming: **no study found**. Casual puzzle play lowered stress or mood measures in small trials (Russoniello et al. 2009 Bejeweled II, abstract read), but none isolates choice from aim. Candy Crush players felt most flow near their own level and least on too-easy levels (Larche & Dixon 2020, PMC8943660), which argues against making levels trivial in the name of relaxation.

[Inf] Most likely drivers, in order: visible irreversible progress; reveal of a hidden colour layer (Gamigion singles this out); chain clears from one well-timed choice; recognisable object; no time pressure.

---

## 5. Level design

### Where the tension comes from
- Loss rule (DOF-CL): the level ends only when the bench is full **and** no shooter can reach a visible cube of its colour; before that the object rotates itself to find a shot. So a cube on the far side never loses the game.
- Losses mostly come from **hidden shooters deeper in the queue**, not from rotation (DOF-CL; GAM-CL says the same and names it the main weakness: players lose for lack of information).
- Designers therefore have three dials: what is visible in the queue, column order, and layer order of colours on the model. Blockers (hidden and linked shooters) are standard (DOF-CL, 25G). Cube Land also has a quadruple link (GAM-CS).
- DOF-PF: the failure should read as "I messed up, I would rather continue". Boosters and extra slots feel like help at that moment.
- A player review on AS (17 May) reports colour counts not matching shooter ammo on level 86. [Inf] Ammo must be validated automatically.

### Difficulty data (Pixel Flow, GAM-PF, 3 Feb 2026, levels 1-100 unless noted)
| Tier | Share | Avg time | Avg colours | Queue columns |
|---|---|---|---|---|
| Normal | 74% | 71 s | 5.4 | mostly 3-4 |
| Hard | 14% | 143 s | 6.4 | mostly 4-5 |
| Very hard | 12% | 180 s | 7.2 | mostly 4-5 |
Levels 201-300: normal 172 s, 6.9 colours. Hidden ("surprise") shooters appear in 32% of normal and 92% of very hard early levels; linked pairs rise from 24% to 75%. Winning all 300 without a loss takes 13 h 22 m.
Cube Land used 20 colours across its first 100 levels (August build) vs Cube Smash 39 (GAM-CS). About 650 levels existed in July 2026 (25G).

### Waves
- Labelled tiers with bigger rewards set expectations (FGD). In 500 catalogued Cube Land levels: 355 Normal, 97 Hard, 48 Super Hard. A guide gives Hard on levels ending 3 and 6 and Super Hard on 9 (from 29); video checks **only partly confirm** it (game_and_players.md). Pixel Flow: about 1 level in 4 hard or very hard [Inf from GAM-PF].
- Early levels are deliberately easy; paying puzzle players tend to pay in the first hours (DOF-CL claim).

### How levels are made in practice (pass 2)

- [Claim] No Rotatelab or Loom level-design talk, interview or method was found. Store text says "handcrafted"; layouts are fixed but change between versions (game_and_players.md).
- Job adverts: Loom (Istanbul) asks for difficulty balancing, level analytics on live data and reworking weak levels, with Unity a plus (https://apply.workable.com/loomgames/j/2443DE680F/ ; seen by search summary only). Rollic asks for tuning from fail rates, retries, completion times and funnels (https://app.qureos.com/jobs/level-designer-1766580844012 ; search summary).
- Open-source hobby examples (not the commercial games):
  - Loop Blast (MIT, Unity 6; README read, https://github.com/inanakmugan/loop-blast): paint picture, generate the queue from each colour's cube count in chunks of 10-50, add special shooters by hand, validate counts, solver must win, then hand play-test. Difficulty = "mistake-loss rate": how often a look-ahead bot loses when 30% of its decisions are random, over 50 seeds; bands Normal 5-20%, Hard 20-40%, Very Hard 40-65%.
  - PixelPop (code read, https://github.com/Platonovv/unity-code-samples): picture to queue by playing backwards, a bot checks it, "careless" bots measure win rate, and ammo per shooter is rescaled until the win rate lands in the band.
  - Two-bot scoring (https://dev.to/safak_avci_40a85e276c10b5/how-we-score-puzzle-level-difficulty-with-two-simple-bots-dart-4k1l): a casual bot (40% random taps) scores difficulty; a careful bot rejects levels that depend on luck.
  - Sort-puzzle lab with BFS/A* solvability proof: https://github.com/beratinal/sort-puzzle-level-lab (search summary).
- Papers: procedural puzzle levels with difficulty from state counts (inbento, ICCS 2021, https://doi.org/10.1007/978-3-030-77977-1_9 ; search summary). No paper on generating numbered-shooter queues was found.

### Level recipe [Inf; numbers from game_and_players.md unless noted]

**Inputs:** voxel model (cell + colour); 5 slots; tier; column count; ammo range; one targeting rule.

1. Build the model. Make each colour total a multiple of 10 where possible (80% of observed ammo values are).
2. Fix the targeting rule: which exposed cube a shooter takes (for example lowest layer first, then a stable index). It must not depend on camera angle or frame timing. Ammo is interchangeable but cubes are not: a different removal order exposes different cubes, and the certificate stops being true.
3. Peel the model in the simulator: take a colour with enough exposed or soon-exposed cubes, emit one shooter (colour, ammo), remove its cubes, repeat until empty. This list is the intended solution and needs only one slot.
4. Deal the list into the columns in order (each column keeps its relative order). The intended tap order then always finds the next shooter at the front of some column, so it stays winnable.
5. Add pressure by moving some shooters earlier in the intended order than their cubes open up, so they wait in slots. Keep the peak at 4 or fewer of 5 for Normal.
6. **Win check:** replay the intended taps in the same code the game runs; it must reach zero cubes with slots never deadlocked. Rerun after any edit, including hidden or linked shooters. Also check ammo = cubes per colour.
7. Measure: run greedy and random bots that see only what a player sees (50 seeds). Accept if the loss rate is in the tier band; reject if a careful look-ahead bot also loses often.
8. Hand play-test on a phone, then replace bot estimates with real fail rates.

| Dial (measurable) | Start: first levels | Normal | Hard | Super Hard |
|---|---|---|---|---|
| Cubes (= total ammo) | 180 (L1), 812 (L2), median 1,068 (L1-10) | 2,466 | 3,504 | 4,331 |
| Shooters / columns | 8/2 (L1), 18/3 (L1-10) | 42/4 | 55/4 | 68/5 |
| Colours | 3 (L1), 4 (L1-10) | 7-8 (L11-100), then 8-10 | +1 | +2 |
| Ammo per shooter | 20-30 (L1) | median 60, range 20-90 | same | same |
| Mistake-loss rate (bot) | about 0% | 5-20% | 20-40% | 40-65% |

The "+1/+2 colours" steps are my guess. The bot bands are Loop Blast's, **not Cube Land data**; real queue order and voxel positions are not published, so slot pressure in Cube Land cannot be measured. Cube medians are the real game's and are long (46.7 min/day play); a small web game could start at a third to a half of them. Secondary dial: share of levels with hidden shooters (Pixel Flow early levels: 32% Normal, 92% Very Hard).

### Solvability and building backwards [all Inf unless cited]
1. Invariant: for each colour, total ammo = number of cubes of that colour.
2. Equal counts are **not enough**: order, layers and slot count can still deadlock.
3. Build from a solution: simulate peeling the model (only exposed cubes), record the colour sequence that opens up, cut it into shooters with ammo, then deal those into columns so that intended order stays playable with N slots. The recorded sequence is a certificate of solvability.
4. Then raise difficulty by moving needed shooters deeper, interleaving columns, hiding or linking them, and re-run a solver.
5. A solver with full knowledge proves solvability; a bot that sees only what the player sees measures difficulty.
- Related theory: ball and water sort puzzles are NP-complete (Ito et al., https://arxiv.org/abs/2202.09495). Not proven for this game. Small levels should still be searchable.

### Bot testing
- King (Gudmundsson et al.): a CNN trained on player moves predicted Candy Crush level pass rates with 4.0% mean absolute error vs 5.4% for tree search, using ten times the attempts (1,000 vs 100) but less computation ("Human-Like Playtesting with Deep Learning", King AI R&D; local copy read, publication URL not recorded).
- Rovio/Aalto (Roohi et al. 2021, https://arxiv.org/abs/2107.12061): reinforcement-learning plus tree search predicted pass and churn rates in Angry Birds Dream Blast; an agent's best runs correlated better than its average.
- [Inf] For a small project: many random and greedy playouts per level, using win rate as the difficulty score, then tune by moves in the queue. Studios also track attempts per level (Room 8, https://room8studio.com).

---

## 5b. Evidence against the main story (pass 2)

- [Est: AppMagic] Pixel Flow Q3 IAP down 26.6% on Q2; Colony Flow passed it monthly in October (MOBI-Q3).
- [Est: Sensor Tower public buckets, 26 Dec, https://app.sensortower.com/api/ios/apps/6751056652?country=US] Pixel Flow "last month" 100k-500k iOS-listing downloads, far below the 4.8M January peak reported by AppMagic (different estimator and possibly different store scope, so direction only). Cube Land: 500k-1m downloads, $1m-10m revenue (too coarse to show a trend against 1.3M in DOF-CL's 30 days to 9 Nov).
- [Est: AppMagic] New sort and screw releases are "cooling" and big publishers are taking over (H1 2026 report, https://appmagic.rocks/research/casual-report-H12026).
- Sibling fads move fast: two leading arrow puzzles fell from 25.3M and 23.2M installs in June to 11.4M and 11.9M in July 2026 (AppMagic via https://gamedevreports.substack.com/p/weekly-gaming-reports-recap-august-c7e). Another genre, but the same kind of audience.
- Players: written reviews are far angrier than the store average (mean 2.77 vs 4.67); 101 English reviews say they quit, 48 naming ads, 37 pay walls or "impossible", 5 repetition (game_and_players.md; a biased sample).
- Ads versus design: Cube Land bought about 90% of traffic on one network with 200-250 creatives a month (25G), and a single Pixel Flow playable took about 2.3B impressions (AdMapix). No source separates paid growth from the design's own pull. A blog figure of "about $200M" Pixel Flow ad spend against $53.3M revenue (https://whygamespay.substack.com/p/scopely-paid-1b-for-a-mechanic-not, 14 Sep 2026) is hard to reconcile with its own payback claim; do not use it.
- Weighing against: puzzle IAP up 15% and downloads up 3% in Jan-Nov 2026 while mobile overall fell 4.9% and 10%; sort reached $868M (Fomina, https://www.pocketgamer.biz/the-mobile-games-market-in-2026-why-puzzle-is-growing-while-the-market-declines/, 8 Dec). Pixel Flow D1 held at 46% (Filatov).
- [Inf] The genre is not collapsing; individual hits are peaking within months, and growth is bought. A small web game cannot assume the store numbers carry over without ad spend.

---

## 6. Feasibility of a later browser version (notes only)

- **Models:** MagicaVoxel `.vox` is a simple chunk format (SIZE, XYZI as x,y,z,colour bytes, RGBA palette; z is up; palette index offset by 1): https://github.com/ephtracy/voxel-model/blob/master/MagicaVoxel-file-format-vox.txt . Three.js ships a VOXLoader. Alternative: voxelise a mesh in Blender (Remesh, Blocks mode: https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/remesh.html) then clamp to a few palette colours. Flat PNG layer slices also work.
- **Exposed cubes:** [Inf] keep cells in a 3D array; a cube is exposed if any of 6 neighbours is empty; on removal only recheck those 6. Flood-fill from outside if sealed cavities must not count. "Reachable by the shooter right now" also depends on the facing side and needs its own test.
- **Rendering:** [Inf] one `THREE.InstancedMesh` = one draw call with per-instance colour (https://threejs.org/docs/#api/en/objects/InstancedMesh). Remove by swapping with the last instance and lowering `count`; set `needsUpdate`; recompute the bounding sphere if raycasting. 1,000-5,000 cubes is at most ~60K triangles even with all drawn; drawing only exposed cubes is far fewer. Ambient-occlusion tricks: https://0fps.net/2013/07/03/ambient-occlusion-for-minecraft-like-worlds/ .
- **Performance risk:** WebKit bug 218949 (2020) reported slow instanced draws on iPhone 12 Pro, not reproduced on later hardware (https://bugs.webkit.org/show_bug.cgi?id=218949). No current iPhone benchmark found; test on the target phone.
- **Haptics:** Safari has no `navigator.vibrate` (MDN: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate). The `<input type="checkbox" switch>` workaround gives one tick on iOS 17.4-26.4; third-party reports say iOS 26.5 (May 2026) stopped script-triggered ticks, leaving only real taps on a switch (ios-haptics README, https://unpkg.com/ios-haptics@3.1.1/README.md). No Apple statement found. **Plan for no per-cube haptics in a browser.**
- **Sound:** create or resume the AudioContext inside a tap (MDN Web Audio best practices). Web Audio is silenced by the ring/silent switch by default; since iOS 17 `navigator.audioSession.type = "playback"` overrides it (WebKit comment, 25 Sep 2024, https://bugs.webkit.org/show_bug.cgi?id=237322). Overriding mute may annoy players. [Inf] Cap simultaneous pops and use one short buffer with rising playbackRate.

---

## Still unknown (for later passes)
- Cube Land D1/D7/D30, ad network mix beyond AppLovin, interstitial cooldown length, country split, Google Play band.
- Seed round size.
- Whether anything before This Is Blast (Nov 2024) had the numbered-shooter queue core.
- Real queue order, voxel layouts, level tool and tuning targets of Cube Land.
- Outcome of every lawsuit; what Loom claims against Grand Games; the Justia-only filings unread.
- Whether peeling itself, or choosing rather than aiming, adds enjoyment (no study).

## Pass 2 changes
- Fixed: Jelly Cube Shooter exists; ad removal about $6.99 and continue 900 coins (player reports); difficulty rhythm added, marked partly confirmed.
- Fixed two errors of mine: the rising-pitch citation was the wrong paper; "no puzzle-game near-miss evidence" was false (Candy Crush study).
- Fixed: Loom's two suits are Amobear (two games) and Grand Games.
- Added: lawsuit table and where to stay different; level-making practice and a level recipe; reveal evidence; counter-evidence.
- Confirmed from the page: ASA ruling; two court dockets; Zeigarnik meta-analysis abstract. Still only search summaries: Gamigion figures, Justia dockets, Hald & Knoche, job adverts.

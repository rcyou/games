# Maze game build journal

Raw material for blog and social posts about building a browser game with my 6-year-old, using Claude Code.
First written December 3, 2026.

## The starting brief
- A 2D bird's-eye maze: a hero avoids things to find the way out.
- Easy and friendly for a 6-year-old. Getting caught means a cheerful "try again".
- Arrow keys on a laptop now, maybe a phone as a touch controller later.
- Plain HTML, CSS and JavaScript, no build step, to be hosted on Cloudflare Pages.
- No characters or theme decided in advance. Those come from him.
- Process: short plan first, one question at a time, and how to test after each change.

## How it evolved

### 1. Placeholder shapes
Choices: the hero **glides while a key is held** (not one square per press). The thing to avoid goes **back and forth** (not random, not chasing).
Result: blue circle, red square, green exit.
![First version](images/01-first-version.jpg)

### 2. His first ideas
Ghosts you can touch only when they're blue, zombies that make you start over, start on the middle left, and "warp pipes" between areas. One level, ending in "Congratulations".
- Ghosts turn blue on a timer (picked as a default).
- A touched blue ghost goes back to where it came from.
- Testing found that two-sided holes let you skip most enemies, so each hole got one way in.

![Three boxes](images/02-three-boxes-with-warp-holes.jpg)
![One-way holes](images/03-one-way-holes.jpg)

### 3. A hero
"Just make it a little boy with brown hair."
![The boy](images/04-boy-hero.jpg)

### 4. His first drawing
![Drawing of the maze](images/drawing-1-maze.jpg)

The circles turned out to be floor decorations. The drawn maze didn't really work as a maze, so we kept it simple and only loosely like his.

### 5. A miscommunication
I asked for more "organic" rooms. Claude made wobbly walls. I had meant rooms that aren't identical.
![Wobbly rooms](images/05-wobbly-rooms.jpg)
![Angular rooms](images/06-angular-rooms.jpg)

### 6. "This is too easy"
Six rooms filling the screen, and monsters that roam freely and use the pipes. Then it felt too hard with all of them warping, so he chose only **one ghost and one zombie** may use pipes.
To keep it fair: a short head start, and a moment of safety after warping.
![Six rooms](images/07-six-rooms.jpg)

### 7. Level 2: inside a volcano
![Drawing of the volcano](images/drawing-2-volcano.jpg)

His rules, roughly as said: touch the lava and you start over, but with the ice crystals you can swim in it. The little red people are fire zombies. Fireballs were floated, then saved for a harder future version.

The first version drew the lava as flat pink and lava as a solid wall. Later it burned, but it still looked like a wall, and I thought there was no lava at all.
![Pink version](images/08-volcano-pink.jpg)
![Bubbling lava](images/09-volcano-lava.jpg)

Ice crystals now let him swim for 3 seconds **and** protect against fire zombies.
Also added: a secret **Shift + L** shortcut so I can jump to the volcano to test.

### 8. Ghosts only, and monsters that wait
Level 1 has only ghosts. All monsters move only while he is moving. A find-and-replace slip during this change blanked the screen; it was caught in testing and fixed.
![Level 1 now](images/10-level-1-ghosts-only.jpg)

## Where the game stands
| | Level 1 | Level 2 (volcano) |
|---|---|---|
| Monsters | 13 ghosts, one uses pipes | 9 fire zombies |
| Safe to touch | Ghosts while blue | Zombies while you have ice |
| Hazard | Monsters | Monsters and lava |
| Warp pipe pairs | 5 | 2 |
| When caught | Restart level 1 | Restart the volcano |
| Goal | Gold square leads to level 2 | Gold square shows "Congratulations" |

## Open ideas and questions
- Should ghosts keep changing color while he stands still?
- Fire zombies that throw fireballs (harder version).
- Phone as a touch controller.
- A secret lava shortcut exists in the volcano. Keep it or block it?
- Not done yet: a full hand-played check noted here, a git commit, deploying to Cloudflare Pages.

## Possible post angles
- A kid's paper drawing next to the playable level.
- "Organic" rooms: what I said and what got built.
- A 6-year-old tuning difficulty: too easy, then too hard.
- His rules changing the design: ice crystals, monsters that wait.
- What testing caught that looking at it didn't.

## Reactions to capture (fill in)
- What he said the first time he played:
- His favorite part:
- What made him laugh or get frustrated:
- Photos or screen recordings of him playing:

## Before posting
- The drawing photos show hands, part of him and our home. Crop them, and check for location data in the files.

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
Also added: a secret **Shift + L** shortcut so I can jump to the volcano to test (later, **Shift + K** for level 3).

### 8. Ghosts only, and monsters that wait
Level 1 has only ghosts. All monsters move only while he is moving. A find-and-replace slip during this change blanked the screen; it was caught in testing and fixed.
![Level 1 now](images/10-level-1-ghosts-only.jpg)

### 9. His drawing for level 3
![Drawing of level 3](images/drawing-3-level.jpg)

Ideas as he explained them: things freeze when you stop, punching through something, boulders, a turtle shell to kick at the zombie so it starts over, a football you can kick, ghosts, zombies, warp pipes, small lasers, two ways through, and a heavy spiky ball that can't go up. The end is past the lasers on the right, at a warp pipe. Details are still being worked out.

Choices so far: punching works on **boulders only**, and he starts on the **middle left**. Built first, one piece at a time: the map, two ways through, warp pipes, ghosts, zombies and a gold end pipe. Still to come: boulders and punching, lasers, the kickable shell, the football and the spiky ball.

![Level 3, first piece](images/11-level-3-first-piece.jpg)

Next piece: **boulders**. He chose "walk into it" to punch (not a punch button). A boulder shakes, then breaks. They block monsters too, and come back if he starts over.

![Level 3 boulders](images/12-level-3-boulders.jpg)

Then **lasers**. He chose "stay on" (not blinking), so the skinny hallway has gaps to zigzag through.

![Level 3 lasers](images/13-level-3-lasers.jpg)

Then the **turtle shell**. He chose "walk into it" to kick, like the boulders. It slides until something is in the way and sends any zombie it hits back to its start.

![Level 3 shell](images/14-level-3-shell.jpg)

Then the **football**, which turned out to be an enemy: it flies off its tee when he gets close, beeps, and vanishes if it hits a wall. We also added a **warp pipe that goes around the lasers**.

![Level 3 football and bypass](images/15-level-3-football-and-bypass.jpg)

Last, the **spiky ball**: touching it means starting over. "It can't go up because it's too heavy," so it first rolled side to side (later changed to sit still). That completes everything in his level 3 explanation, as we understood it.

![Level 3 spiky ball](images/16-level-3-spiky-ball.jpg)

### 10. Feedback from playing
He couldn't tell where he was after going through a warp pipe, and it frustrated him. Now the boy stops when he comes out, with pulsing rings, a bouncing "YOU" arrow and a dotted trail from the pipe he entered. The spiky ball also changed: it now sits still.

![Warp arrival marker](images/17-warp-arrival-marker.jpg)

### 11. Pick your maze
He was excited about his new cave and frustrated that he had to beat two mazes to reach it. So levels in a row were replaced with a picker: choose any maze, finish it, see "Congrats!", and come back to choose again. (This also replaced the secret Shift shortcuts.)

![Maze picker](images/18-maze-picker.jpg)

Then the picker became three rows, usable with mouse, Tab or arrows, with a gold marker that starts on the first maze.

![Picker in rows](images/19-maze-picker-rows.jpg)

## Where the game stands
| | Level 1 | Level 2 (volcano) |
|---|---|---|
| Monsters | 13 ghosts, one uses pipes | 9 fire zombies |
| Safe to touch | Ghosts while blue | Zombies while you have ice |
| Hazard | Monsters | Monsters and lava |
| Warp pipe pairs | 5 | 2 |
| When caught | Restart level 1 | Restart the volcano |
| Goal | Gold square, then "Congrats" and the picker | Gold square, then "Congrats" and the picker |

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

## Level 3 at a glance
Ghosts and zombies, plus a spiky ball and a football; punchable boulders, a kickable shell, always-on lasers with a bypass pipe, two routes, and a gold end pipe that shows "Congratulations".

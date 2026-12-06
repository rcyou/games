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

### 12. His fourth drawing: the grass level (not built yet)
![Drawing of the grass level](images/drawing-4-grass-level.jpg)

A big courtyard maze. Ideas as explained: spiky balls roll by themselves and go into warp pipes; turtle shells can hit anything; two footballs; a fire guy who is a monster but does no fire; an ice gem; a regular-sized jellyfish next to the exit; something that gives armor (still unclear).

Two ideas for **all** levels: ice gems protect you, and a shell is picked up first, then kicked up, down, left or right with an arrow.

Built first: **ice gems in every maze**, protecting from "everything" (his answer): monsters, spiky ball, football, lasers and lava.

![Ice gems everywhere](images/20-ice-gems-everywhere.jpg)

Then the **new shell move**, his idea after playing: instead of the shell going wherever you bump it, you pick it up and choose which way to kick it. Arrows around him show the choices.

![Choosing where to kick](images/21-shell-pick-up-and-kick.jpg)

He also decided that holding the shell protects him from monsters.

Then the **grass courtyard map**, the fourth maze in the picker, with pipes, monsters, two shells, an ice gem, a gold exit pipe and the jellyfish. Rolling spiky balls and footballs come next.

![Grass courtyard](images/22-grass-courtyard-map.jpg)

Then a **rolling spiky ball** that goes into warp pipes ("they just touch the warp pipe and then they'll go in") and **two footballs** beside the jellyfish. The "armor" idea is still to be worked out.

![Rolling ball and footballs](images/23-grass-rolling-ball-footballs.jpg)

We skipped the armor idea for now. With four mazes, the picker became one row of four.

![Four across](images/24-picker-four-across.jpg)

### 13. Monsters can change sides
Asked whether a hit monster should go "poof", he said instead that it joins his team. Shells now travel through warp pipes, and a ghost or zombie hit by one won't hurt him. A purple ghost that isn't on the team can turn it bad again; a blue one can't.

![Teammates](images/25-teammates.jpg)

Then he asked to **carry the shell around**, including through warp pipes. Space now gets ready to kick, and an arrow chooses the direction. We also centered the maze picker.

![Carrying the shell](images/26-carrying-the-shell.jpg)
![Centered picker](images/27-picker-centered.jpg)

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

## A second game: sight words
He wanted another game: a 5 by 5 grid of simple words, where you move with the arrows and eat words with space. Each letter (C, D, M, B) is a round, and finishing all four wins. The hero went through a few versions before landing on a big, round, smooth purple alien with a huge jaw, so you can tell it is made for eating words.

The first build used a smooth hand-drawn style, which was not the simple pixel style asked for. It was redone with blocky letters, square tiles, a pixel alien and a starry sky.

![Sight words in pixel style](images/28-sight-words-pixel.jpg)

Next round of feedback: center the words, let him pick the letters in any order and mark each one won, and change the alien's outline so you can tell it eats. The alien is now a wide open mouth with big fangs, and the word sits inside it until the jaws snap shut.

![Open jaw alien](images/29-sight-words-open-jaw.jpg)

The separate top and bottom jaws didn't read as a character. The alien is now one round body with antennae, eyes, legs and a huge open mouth that holds the word.

![Whole alien](images/30-sight-words-whole-alien.jpg)

Then: turn him to a three-quarter view so the shape of his body shows, with shading, a shine on his head and his jaw jutting forward.

![Three-quarter alien](images/31-sight-words-three-quarter.jpg)

The words were hard to read inside the mouth. The grid became 6 across by 4 down with bigger squares, the teeth came off, and the inside of the mouth turned pale so the word is dark on light like every other square. (A white card was tried first, but it hid the mouth.)

![Bigger grid, no teeth](images/32-sight-words-6x4.jpg)

Next: he should stay inside his square, and his mouth should not have a painted inside. His jaws now wrap around the word, ready to bite, with the square showing through.

![Jaws around the word](images/33-sight-words-jaws-around-word.jpg)

Then: part of the mouth looked disconnected, the jaw got fixed, the eyes moved up onto the antennae, and big teeth appear when he eats something.

![Eyes on antennae and chomping teeth](images/34-sight-words-eyestalks-teeth.jpg)

"I dig this." Small polish: squares closer together, eyes closer, four quick chomps when eating, and he turns to look left when he moves left.

![Facing left](images/35-sight-words-facing-left.jpg)

The dark inside of the chomping mouth looked like gums and was too real. Now it is just white teeth on purple.

![Teeth without gums](images/36-sight-words-no-gums.jpg)

The plain teeth looked even weirder, so we designed before coding: four closed mouths side by side, large and at game size. The pick was D, the zig-zag grin, with no light purple.

![Four mouth options](images/37-sight-words-mouth-options.jpg)
![Zig-zag grin in the game](images/38-sight-words-zigzag-grin.jpg)

His jaws needed to move like he is eating. From two animated mockups the pick was teeth on both jaws: open, half closed, then the zig-zag grin. The instructions also moved under the title.

![Jaw options](images/39-sight-words-jaw-options.jpg)
![Moving jaws in the game](images/40-sight-words-moving-jaws.jpg)

"That is on point." Last fit fix: words should be centered in the square and also in his mouth. The squares and the alien both got a bit taller.

![Word centered in the mouth](images/41-sight-words-centered-mouth.jpg)

The letters in the side buttons are now centered, and the grid grew to 7 across by 4 down.

![Seven by four](images/42-sight-words-7x4.jpg)

"This is awesome." Added a computer-made chomp sound, plus a shooting star now and then and an occasional flying saucer or rocket behind the grid.

![Saucer, rocket and shooting star](images/43-sight-words-sky.jpg)

The sound changed to something like eating chips. Rockets are out (UFOs picked), and both UFOs and long-tailed comets now cross the whole screen at an angle.

![Comets and a UFO](images/44-sight-words-comets-ufo.jpg)

The chip crunch alone was not it: the sound is now in between the first chomp and the crunch.

New rule: three strikes. A wrong word still gets eaten but costs a strike; three strikes and the letter starts over with a friendly message. Testing also showed grid words poking through the pop-up messages, now fixed.

![Strikes](images/45-sight-words-strikes.jpg)

Strike boxes now fill red with a white X. Next question: what should a bad bite sound like? Three samples were made to listen to before choosing.

The wobbly "spit it out" boing was the pick for wrong words. That prompted a new idea: a happy version for right words, so more samples to listen to.

The pick for right words was three quick rising blips, which replaced the chomp-crunch sound. A wrong word now has no chomp noise, only the boing.

The boing came too late (after all the chomping). It now starts almost as soon as he bites.

A new round: **heart words**, the words you have to know "by heart" because they don't sound the way they look. The idea (and the explanation) came from the child, talked through out loud. It got its own red heart button next to the letters.

![Heart words](images/46-sight-words-heart-words.jpg)

The heart button became a bigger black outline of a heart, and the heart word list grew: the, a, I, you, your, they, who, is, was, are, have, do, to, said, says, and, of (plus he and me from before). Each game picks seven of them.

![Outline heart](images/47-sight-words-outline-heart.jpg)

Next wish: different letters every new game, with the heart words always there. P, G, H and S joined C, D, M and B; each new game now picks four of the eight, at least two of them new since last time. "see" joined the heart words.

![New letters each game](images/48-sight-words-new-letters.jpg)

## Back to the maze: "Ghost in the Middle"

A fifth drawing, named by the child, full of new ideas: bricks that hide any power-up you like, apples that give armor, a Christmas tree that lets you throw ornaments, a rainbow ghost, and ghosts that turn into zigzagging eyeballs. As before, it gets built a piece at a time, starting with the map: walls, warp pipes, start in the middle left and the exit by the apple.

![Ghost in the Middle map](images/49-ghost-in-the-middle-map.jpg)

Then the ghosts and shells. Blue ghosts here stay blue and are safe; purple ones never turn blue. A blue ghost you touch, or any ghost a shell hits, becomes a pair of eyes that zigzags home and turns back into a ghost, just as the child described it ("they're not my best friends").

![Ghosts, shells and a pair of eyes](images/50-ghost-middle-ghosts-shells.jpg)

Next: two zombies (the blue one is safe to touch, the green one is not) and the big yellow "sun", which turns out to be a spiky ball.

![Zombies and the yellow spiky ball](images/51-ghost-middle-zombies-spiky.jpg)

Armor finally got its meaning: one free bump. A golden apple near the exit gives it, and so can the new blue-green bricks, which are punched like boulders and hold a random surprise (armor or ice power for now). Random beat letting the player choose.

![Bricks, apple and armor](images/52-ghost-middle-bricks-armor.jpg)

Christmas powers: touch the tree and you get three ornaments to throw (space, then an arrow, the same as kicking a shell). Bricks can now hide ornaments too.

![Christmas tree and ornaments](images/53-ghost-middle-christmas-tree.jpg)

Last pieces: the rainbow ghost, which takes turns shooting fire, glass and water (a hit means start over), and an invisibility pickup so the shots "go right past me, because I'm a ghost."

![Rainbow ghost, its shots and the invisibility pickup](images/54-ghost-middle-rainbow-ghost.jpg)

A big change from the child: the hero is no longer a boy but a yellow circle with a mouth, "that way he can eat the blue ghosts." In every maze, an eaten blue ghost now becomes a pair of eyes and runs home. (Worth remembering before publishing: this looks a lot like a famous arcade character.)

![The yellow chomper](images/55-yellow-chomper.jpg)

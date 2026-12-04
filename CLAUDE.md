# Games repo

A place for small browser games built by a parent and their 6-year-old together.
Each game lives in its own folder (e.g. `/maze`). Hosted on Cloudflare Pages as a static site.

## Tech rules
- Plain HTML, CSS and JavaScript only. No frameworks, no npm, no build step.
- Each game folder is self-contained: `index.html`, `style.css`, `game.js` (split further only if it helps).
- Must work by opening the files from a simple local server (`python3 -m http.server`) and on Cloudflare Pages with no config.
- Keep code short, readable and well-commented so a parent can tweak it. Put tunable values (speeds, colors, sizes, maze layout) in one obvious settings block at the top of `game.js`.

## Design rules (for a 6-year-old)
- Friendly and forgiving. Nothing scary, no harsh failure.
- Getting caught = cheerful "try again", quick restart, no lives/game-over screens.
- Big, clear shapes and readable text. Slow enemies by default.
- Controls: arrow keys on a laptop. Phone-as-touch-controller comes later; keep input handling in one place so it's easy to add.

## Working style
- The kid's ideas drive changes. Don't invent characters, monsters or a theme until the family picks them; use plain placeholder shapes.
- Make small changes, one at a time. Ask questions one at a time.
- After every change, explain how to test it in simple steps.

## Games
- `/maze` — 2D top-down maze. The hero is a little boy with brown hair. Hero glides while an arrow key is held and finds the exit while avoiding slow roaming enemies. Family ideas so far: ghosts are safe to touch only while blue (currently on a timer, not yet confirmed); touching a blue ghost sends it back to where it started; touching a zombie or non-blue ghost means start over; separate areas joined by warp pipes in the walls; start at middle-left; the player picks any maze from a menu.
- `/maze` design source: the child's paper drawing (kept by the family). Keep the layout simple and only loosely like it; angular, straight-walled rooms that differ from each other (some big and open, some long and narrow, some a mix); floor circles are decoration only; warp pipes are bracket shapes; wavy-bottomed ghosts; tall square-headed frowning zombie.
- `/maze` difficulty: the child found patrolling enemies too easy. Ghosts and zombies now roam freely, but only one ghost and one zombie use warp pipes (all of them doing it felt too hard); keep many rooms and fill the screen. Short head start and post-warp safety keep it fair.
- `/maze` level 2 is inside a volcano, from the child's second drawing: touching lava means start over; ice crystals (blue-green clumps) let the hero swim in lava for a short time and protect from fire zombies (a touched one goes back to its start); lava must clearly look like lava; red stick "fire zombies" catch by touch. Idea for a future harder version: fire zombies throw fireballs (not now). Getting caught restarts the current level.
- `/maze` latest rules: level 1 has only ghosts (fire zombies stay in level 2); on every level monsters move only while the hero is moving.
- Keep `notes/maze-build-journal.md` updated after changes (ideas, choices, mishaps, screenshots in `notes/images`); it is source material for blog and social posts. Do not add names or personal details.
- `/maze` level 3 (boulder cave), built in pieces. Done: map with two routes, ghosts, zombies, gold end pipe. Boulders done (walk into one to punch it; punching works on boulders only). Lasers done (always on, zigzag gaps, touching means start over). Turtle shell done (walk into it to kick; slides and sends zombies back). Football done (an enemy that flies off its tee when approached, beeps, vanishes on hitting a wall). A warp pipe in level 3 bypasses the lasers. Spiky ball done (touching means start over; it is heavy and never moves).
- `/maze` warp pipes: after warping, the hero stops until a new key press and a big marker shows where he is (the child lost track of himself and got frustrated).
- `/maze` structure: a "Pick your maze" menu (Ghost Rooms, Volcano, Boulder Cave). Finishing shows "Congrats!" then returns to the menu; Esc returns any time. Do not force mazes to be played in order.

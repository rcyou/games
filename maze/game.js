// ===== SETTINGS: change these when someone has a new idea =====
const SETTINGS = {
  // # wall (lava in level 2)    L fire zombie    space = path    H hero start    E exit
  // B boulder (the hero can punch it)    X laser (always on)    S turtle shell    F football on a tee    O spiky ball (o = rolls and uses pipes)    J jellyfish (just for looks)
  // C = a ghost that is always blue (only in levels with eyeGhosts)
  // K = a blue-green brick: punch it for a surprise power
  // R = a rainbow ghost that shoots fire, glass and water
  // N = a blue zombie, safe to touch
  // G ghost   Z zombie   (small g or z = this one can use warp pipes)
  //        1 to 5 = warp pipes (matching numbers connect)
  // The player picks a maze from the menu. Every maze must be the same size.
  levels: [
    {
      name: "Ghost Rooms",
      title: "Find the gold exit!",
      help: "Pipes warp you. Eat the blue ghosts! Ice gems protect you.",
      lava: false,
      colors: { wall: "#5b6b8c", edge: "#2f3a55", path: "#fffaf0", floorCircle: "#e3d5b8" },
      crystals: [[5, 13], [14, 2], [15, 17], [29, 11]],      // ice gems: [across, down]
      maze: [
        "#################################",
        "#     ##           ##    ##    E#",
        "#     ##  g        2#    #5     #",
        "#           ##  G  #4    ## G   #",
        "#           ##     ##    ##     #",
        "###1#################    ##  ####",
        "##############2########  ##  ####",
        "#        ## G      ##    ##  ####",
        "#  ## G  ##        ##    ##  ####",
        "#  ##    #####   #### G  ##     #",
        "#H       1####   ####    ## G   #",
        "#  ##    #####   ####  ####     #",
        "#  ##  G ##      G ##    #####  #",
        "#        ##        ##    #####  #",
        "##############3######    #####  #",
        "###3###################  ##     #",
        "#            ##  G ##  G ##  G  #",
        "#            ##    ##    ##     #",
        "#      ## G        4#    5#     #",
        "#      ##          ##    ##     #",
        "#################################",
      ],
    },
    {
      name: "Volcano",
      title: "Escape the volcano!",
      help: "Orange lava is hot! Ice gems protect you and let you swim in it.",
      lava: true, // walls burn unless you have ice power
      colors: { wall: "#f2541b", edge: "#4a1d10", path: "#cbb8a9", floorCircle: "#b8a393" },
      // ice crystals from the drawing: [across, down]
      crystals: [[6, 4], [21, 1], [31, 9], [12, 7], [2, 19]],
      maze: [
        "#################################",
        "#########1      L               #",
        "##1   ####                      #",
        "###   ######    ###  L ####     #",
        "###       #########    ####     #",
        "###     L #################     #",
        "###           #############     #",
        "######        #############  L  #",
        "###### L      #############     #",
        "######   ##   #########         #",
        "######   ##   ######### L       #",
        "#             #########         #",
        "#H         L  #############     #",
        "#             #############     #",
        "###########################     #",
        "###########################     #",
        "#    ##       ####     ###      #",
        "#    ##       ####     ###      #",
        "#E     L ##   2##2         L    #",
        "#        ##   ####              #",
        "#################################",
      ],
    },
    {
      name: "Boulder Cave",
      title: "The boulder cave!",
      help: "Punch boulders! With a shell, press space then an arrow to kick it.",
      lava: false,
      exitPipe: true, // the end is a gold pipe instead of a gold square
      colors: { wall: "#7a4a2b", edge: "#3d2313", path: "#f7f0e2", floorCircle: "#e5d6bd" },
      crystals: [[7, 13], [13, 5], [6, 18], [25, 15]],      // ice gems: [across, down]
      maze: [
        "#################################",
        "#          ##        ##         #",
        "#        Z ##        ##         E",
        "#    ####BB   G      3#         #",
        "#    ####      ###   ####5#   ###",
        "#          S   ###   ###### XX###",
        "#                    ######BBB###",
        "###1########  BBB  ########   ###",
        "####1#######       ####5###XX ###",
        "#   B     ##       ####       ###",
        "#         ####     ###3       ###",
        "#H        ####     ####         #",
        "#         ##    G  ####  ## Z   #",
        "#       Z ##       ####  ##     #",
        "#     B   ##       ####  ##     #",
        "######2################      O  #",
        "###2##################4         #",
        "#            ##      ##   G     #",
        "#         G F   Z    4#         #",
        "#       ##           ##         #",
        "#################################",
      ],
    },
    {
      name: "Grass Courtyard",
      title: "The grass courtyard!",
      help: "Carry a shell! Press space, then an arrow, to kick it.",
      lava: false,
      exitPipe: true,
      colors: { wall: "#4e8f3a", edge: "#2c5a20", path: "#eef7e4", floorCircle: "#cfe5bd" },
      crystals: [[22, 8]],      // ice gems: [across, down]
      maze: [
        "#################################",
        "#            ##########      ####",
        "#    o    G  2#########      ####",
        "#            ########        ####",
        "#            ######   S        ##",
        "######1###########2       G    ##",
        "###1###############            ##",
        "#         #########             #",
        "#         ##    ###             #",
        "#   ##    ##  G 4##             #",
        "#   ## Z  ##    ##4    ####     #",
        "#   ##    ##3######    #### L   #",
        "#H        ####3####    ####     #",
        "#       S              ####     #",
        "#                               #",
        "###################          ####",
        "#        ##           ##     ####",
        "#        ##           ##        #",
        "E    J   F    Z                 #",
        "#        F                      #",
        "#################################",
      ],
    },
    {
      name: "Ghost in the Middle",
      title: "Ghost in the Middle!",
      help: "Eat blue ghosts! Space, then an arrow, to throw.",
      eyeGhosts: true, // ghosts never change color; a beaten one floats home as eyes
      spikyColor: "#f2c313", // the yellow "sun" spiky ball
      lava: false,
      exitPipe: true,
      colors: { wall: "#8b5e3c", edge: "#523420", path: "#fdf8ff", floorCircle: "#e6dcef" },
      crystals: [],      // ice gems: [across, down]
      apples: [[3, 2]],  // golden apples give armor: [across, down]
      trees: [[28, 2]],  // Christmas trees give ornaments to throw
      cloaks: [[21, 7]], // makes him invisible: rainbow shots miss
      maze: [
        "#################################",
        "#           ########            #",
        "E           ###  4##            #",
        "#     G     ###   ##            #",
        "#           ###   ##   ##       #",
        "########          ## N ##   R   #",
        "####################   ##       #",
        "#         C      3##   ##       #",
        "#                 ##3  ######   #",
        "#  ###  ############### 5 ###   #",
        "#  ###2         G         ###g  #",
        "######      O       Z    ####   #",
        "#H   ########################  4#",
        "#    #  5     #             #####",
        "###KK#  ### C # S           ##  #",
        "###KK#  ###   # S  #### ######  #",
        "### C#  1 #   # S  #    #   ##  #",
        "###  ######   # S  #  C #   ##  #",
        "###      G    #    ######   ##  #",
        "###           #1               2#",
        "#################################",
      ],
    },
  ],
  tileSize: 36,             // pixels per square
  heroSpeed: 3.5,           // squares per second
  ghostSpeed: 1.8,
  zombieSpeed: 1.2,
  lavaPersonSpeed: 1.2,
  headStartSeconds: 1.5,    // enemies wait this long at the start
  iceSeconds: 3,            // how long you can swim in lava
  crystalReturnSeconds: 8,  // a used crystal grows back after this
  shellSpeed: 7,            // how fast a kicked shell slides
  footballSpeed: 2.5,       // slower than the hero, so he can dodge it
  footballDistance: 4,      // it takes off when the hero is this many squares away
  spikyBallSpeed: 1.5,      // for the rolling kind
  // what can be inside a brick: "armor", "ice" or "ornaments" (list one twice to make it likelier)
  surprises: ["armor", "ice", "ornaments"],
  surpriseWords: { armor: "Armor!", ice: "Ice power!", ornaments: "Ornaments!" },
  ornamentCount: 3,         // throws you get from a Christmas tree or brick
  ornamentSpeed: 8,         // squares per second
  armorSafeSeconds: 1.5,    // time to get away after the armor takes a bump
  rainbowSpeed: 1,          // the rainbow ghost drifts slowly
  shotSpeed: 3,             // slower than the hero, so he can dodge
  shotEverySeconds: 2.5,
  shotRange: 7,             // squares away before it starts shooting
  invisibleSeconds: 8,
  eyesSpeed: 3,             // beaten ghosts floating home
  eyesZigzag: 0.25,         // how wide their zigzag is, in squares
  punchSeconds: 0.3,        // walk into a boulder this long to break it
  lavaBumpSeconds: 0.35,    // push against lava this long before it burns
  pipeSafeSeconds: 1.5,     // hero can't be caught just after a warp
  ghostNormalSeconds: 4,    // how long ghosts are NOT safe to touch
  ghostBlueSeconds: 4,      // how long ghosts are blue and safe to touch
  colors: {
    hero: "#ffd62e",
    heroEdge: "#8a6a00",
    ghost: "#bb6bd9",
    ghostFriend: "#35b86b",
    heart: "#e8335b",
    ghostBlue: "#2f80ed",
    zombie: "#6a8f3c",
    lavaPerson: "#d6204e",
    ice: "#13706a",
    iceShine: "#8fe3ee",
    exit: "#f2c94c",
    boulder: "#8a5a36",
    football: "#9c4a1a",
    shell: "#3f9b57",
    laser: "#ff1f3d",
    holes: { 1: "#eb5757", 2: "#219653", 3: "#f2994a", 4: "#17a2b8", 5: "#e0559b" }, // color of each warp pipe pair
  },
  caughtMessage: "Oops! Try again! 😄",
  laserMessage: "Zap! Try again! ⚡",
  lavaMessage: "Ouch, hot lava! Try again! 🔥",
  winMessage: "Congrats! 🎉",
};

// ===== SETUP =====
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const messageBox = document.getElementById("message");
const T = SETTINGS.tileSize;

canvas.width = SETTINGS.levels[0].maze[0].length * T;
canvas.height = SETTINGS.levels[0].maze.length * T;
// Fill as much of the window as possible without stretching.
canvas.style.width = `min(98vw, calc((100vh - 100px) * ${canvas.width / canvas.height}))`;

let levelNumber = 0; // 0 is the first level
let level, exit, holes;

function findAll(letter) {
  const found = [];
  level.maze.forEach((row, y) => {
    [...row].forEach((c, x) => { if (c === letter) found.push({ x, y }); });
  });
  return found;
}

const isWall = (x, y) => (level.maze[y]?.[x] ?? "#") === "#";

function loadLevel(number) {
  levelNumber = number;
  level = SETTINGS.levels[number];
  exit = findAll("E")[0];
  holes = Object.keys(SETTINGS.colors.holes).flatMap((n) =>
    findAll(n).map((square) => ({ ...square, pair: n }))
  );
  document.querySelector("h1").textContent = level.title;
  document.querySelector("p").textContent = level.help;
  reset();
}

// A mover slides from its current square (x, y) in direction dir.
// "progress" goes from 0 to 1 on the way to the next square.
function makeMover(square) {
  return { ...square, dir: null, progress: 0 };
}

function position(m) {
  return {
    x: m.x + (m.dir ? m.dir.x * m.progress : 0),
    y: m.y + (m.dir ? m.dir.y * m.progress : 0),
  };
}

// Move a distance, calling chooseDirection each time we sit on a square.
function advance(m, distance, chooseDirection, onArrive, blocked = isWall) {
  while (distance > 0) {
    if (!m.dir) {
      const dir = chooseDirection(m);
      if (!dir || blocked(m.x + dir.x, m.y + dir.y)) return;
      m.dir = dir;
    }
    const step = Math.min(distance, 1 - m.progress);
    m.progress += step;
    distance -= step;
    if (m.progress >= 1) {
      m.x += m.dir.x;
      m.y += m.dir.y;
      m.dir = null;
      m.progress = 0;
      onArrive?.(m);
    }
  }
}

// ===== INPUT (a phone controller can call press/release later) =====
const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
const KEYS = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };

let held = [];     // directions held down, newest last
let tapped = null; // remembers a very quick tap
let mustRelease = false; // after a warp, a still-held key can't burn you

const carriedShell = () => shells.find((shell) => shell.carried);

function press(name) {
  mustRelease = false;
  // Ready to kick? Then this arrow chooses where the shell goes.
  const carried = carriedShell();
  if (carried?.aiming) {
    carried.aim = name;
    return;
  }
  if (throwing) {
    throwOrnament(DIRECTIONS[name]);
    return;
  }
  release(name);
  held.push(name);
  tapped = name;
}

function release(name) {
  held = held.filter((n) => n !== name);
}

window.addEventListener("keydown", (e) => {
  if (!KEYS[e.key]) return;
  e.preventDefault(); // stop the page scrolling
  if (!e.repeat && !inMenu) press(KEYS[e.key]);
});
// While carrying a shell, space gets ready to kick (press again to cancel).
function readyToKick() {
  const carried = carriedShell();
  if (carried) { // a shell goes first if he has both
    carried.aiming = !carried.aiming;
    carried.aim = null;
  } else if (ornaments > 0) {
    throwing = !throwing;
  } else return;
  held = [];
  tapped = null;
}

window.addEventListener("keydown", (e) => {
  if (e.code !== "Space" || inMenu) return;
  e.preventDefault();
  if (!e.repeat) readyToKick();
});
window.addEventListener("keyup", (e) => {
  if (KEYS[e.key]) release(KEYS[e.key]);
});
window.addEventListener("blur", () => { held = []; });

const boulderAt = (x, y) => boulders.find((b) => b.x === x && b.y === y);

// With ice power in a lava level, the hero can go anywhere on the screen.
function heroBlocked(x, y) {
  if (level.lava && ice > 0) {
    return y < 0 || y >= level.maze.length || x < 0 || x >= level.maze[0].length;
  }
  return isWall(x, y) || Boolean(boulderAt(x, y));
}

// Newest held direction that isn't blocked, so turning corners is easy.
function heroDirection(m) {
  const wanted = [...held].reverse();
  if (tapped) wanted.unshift(tapped);
  tapped = null;
  const name = wanted.find((n) => !heroBlocked(m.x + DIRECTIONS[n].x, m.y + DIRECTIONS[n].y));
  return name ? DIRECTIONS[name] : null;
}

// ===== GAME =====
let hero, enemies, pause, won, clock, safe;
let inMenu = true; // true while choosing a maze
let ice, bump, crystals;
let armor, apples, surprise; // armor takes one bump
let trees, ornaments, flying, throwing; // ornaments = throws left
let cloaks, invisible, shots, shotIn, shotKind;
let boulders, punch, shells, footballs;
let arrived; // set after a warp, until the hero moves again

function reset() {
  hero = makeMover(findAll("H")[0]);
  enemies = ["G", "C", "R", "Z", "N", "L", "O", "g", "c", "z", "n", "l", "o"].flatMap((letter) =>
    findAll(letter).map((square) => ({
      ...makeMover(square),
      kind: { C: "G", N: "Z" }[letter.toUpperCase()] ?? letter.toUpperCase(),
      blue: "CN".includes(letter.toUpperCase()),
      usesPipes: letter === letter.toLowerCase(),
      heading: DIRECTIONS.right,
      home: square,
    }))
  );
  pause = 0;
  won = false;
  clock = 0;
  safe = 0;
  ice = 0;
  bump = 0;
  punch = 0;
  arrived = null;
  boulders = [...findAll("B"), ...findAll("K").map((k) => ({ ...k, brick: true }))];
  armor = false;
  surprise = null;
  trees = (level.trees ?? []).map(([x, y]) => ({ x, y, backAt: 0 }));
  ornaments = 0;
  flying = [];
  throwing = false; // true while choosing which way to throw
  cloaks = (level.cloaks ?? []).map(([x, y]) => ({ x, y, backAt: 0 }));
  invisible = 0;
  shots = [];
  shotIn = 1;
  shotKind = 0;
  apples = (level.apples ?? []).map(([x, y]) => ({ x, y, backAt: 0 }));
  shells = findAll("S").map(makeMover);
  footballs = findAll("F").map((f) => ({ ...f, tee: f, aim: null, beepIn: 0, gone: false }));
  mustRelease = false;
  crystals = level.crystals.map(([x, y]) => ({ x, y, backAt: 0 }));
  tapped = null;
  messageBox.hidden = true;
}

const ghostsAreBlue = () =>
  clock % (SETTINGS.ghostNormalSeconds + SETTINGS.ghostBlueSeconds) >= SETTINGS.ghostNormalSeconds;

// In most levels every ghost turns blue on a timer. With eyeGhosts,
// each ghost keeps its own color.
const isBlue = (e) => (level.eyeGhosts ? Boolean(e.blue) : ghostsAreBlue());
const isGhost = (e) => e.kind === "G" || e.kind === "R";
const isFriendly = (e) => (e.kind === "G" && isBlue(e)) || (e.kind === "Z" && e.blue);

// A beaten ghost becomes a pair of eyes that floats home.
function turnIntoEyes(e) {
  const p = position(e);
  Object.assign(e, makeMover({ x: Math.round(p.x), y: Math.round(p.y) }), { eyes: true, float: 0 });
}

// The first step of the shortest way home, going through pipes if that helps.
function wayHome(m) {
  const seen = new Set([`${m.x},${m.y}`]);
  const queue = [{ x: m.x, y: m.y, first: null }];
  for (const from of queue) {
    for (const d of Object.values(DIRECTIONS)) {
      let x = from.x + d.x;
      let y = from.y + d.y;
      if (isWall(x, y)) continue;
      const hole = holes.find((o) => o.x === x && o.y === y);
      if (hole) ({ x, y } = holes.find((o) => o !== hole && o.pair === hole.pair));
      if (seen.has(`${x},${y}`)) continue;
      seen.add(`${x},${y}`);
      const first = from.first ?? d;
      if (x === m.home.x && y === m.home.y) return first;
      queue.push({ x, y, first });
    }
  }
  return null;
}

// Home again: the eyes turn back into a ghost.
function floatHome(e, seconds) {
  const atHome = () => !e.dir && e.x === e.home.x && e.y === e.home.y;
  e.float += seconds;
  advance(e, SETTINGS.eyesSpeed * seconds, (m) => (atHome() ? null : wayHome(m)), useHole);
  if (atHome()) e.eyes = false;
}

// Enemies roam: at each square pick a random way, only turning back at dead ends.
function enemyDirection(m) {
  const open = Object.values(DIRECTIONS).filter((d) => {
    const x = m.x + d.x;
    const y = m.y + d.y;
    if (isWall(x, y) || boulderAt(x, y) || level.maze[y][x] === "X") return false;
    return m.usesPipes || !holes.some((o) => o.x === x && o.y === y);
  });
  const forward = open.filter((d) => d.x !== -m.heading.x || d.y !== -m.heading.y);
  const choices = forward.length ? forward : open;
  if (!choices.length) return null; // boxed in
  // Usually carry straight on, so they travel instead of jittering around.
  if (choices.includes(m.heading) && Math.random() < 0.65) return m.heading;
  m.heading = choices[Math.floor(Math.random() * choices.length)];
  return m.heading;
}

// Stepping into a pipe pops anyone out of the matching one.
function useHole(m) {
  const here = holes.find((o) => o.x === m.x && o.y === m.y);
  if (!here) return;
  const other = holes.find((o) => o !== here && o.pair === here.pair);
  m.x = other.x;
  m.y = other.y;
  if (m === hero) {
    safe = SETTINGS.pipeSafeSeconds;
    mustRelease = true;
    // Stop here until an arrow is pressed again, so he can find himself.
    held = [];
    tapped = null;
    arrived = { from: here, to: other, at: performance.now() };
  }
}

function sendHome(e) {
  Object.assign(e, makeMover(e.home), { heading: DIRECTIONS.right });
}

function showMessage(text) {
  messageBox.textContent = text;
  messageBox.hidden = false;
}

function startOver(message) {
  showMessage(message);
  pause = 1.8; // seconds before starting again
}

// Returns true if the lava got the hero.
function burnedByLava(seconds) {
  if (!level.lava || ice > 0) return false;

  const h = position(hero);
  if (isWall(Math.round(h.x), Math.round(h.y))) return true; // ice ran out mid-swim

  // Standing still while pushing toward lava?
  const pushing = !hero.dir && held.length > 0 && !mustRelease &&
    held.every((n) => isWall(hero.x + DIRECTIONS[n].x, hero.y + DIRECTIONS[n].y));
  bump = pushing ? bump + seconds : 0;
  return bump >= SETTINGS.lavaBumpSeconds;
}

function throwOrnament(way) {
  const p = position(hero);
  flying.push({ x: p.x, y: p.y, way });
  ornaments -= 1;
  throwing = false;
}

// Ornaments fly straight until they hit a ghost, a zombie or something solid.
function updateOrnaments(seconds) {
  for (const o of flying) {
    o.x += o.way.x * SETTINGS.ornamentSpeed * seconds;
    o.y += o.way.y * SETTINGS.ornamentSpeed * seconds;
    const hit = enemies.find((e) => {
      const p = position(e);
      return e.kind !== "O" && !e.eyes && Math.hypot(o.x - p.x, o.y - p.y) < 0.7;
    });
    if (hit) {
      if (level.eyeGhosts && isGhost(hit)) turnIntoEyes(hit);
      else sendHome(hit);
    }
    o.done = Boolean(hit) || shellBlocked(Math.round(o.x), Math.round(o.y));
  }
  flying = flying.filter((o) => !o.done);
}

// The rainbow ghost takes turns shooting fire, glass and water. Like all
// monsters it only acts while the hero moves. Returns true if he was hit.
function updateShots(seconds, heroMoved) {
  if (!heroMoved || clock <= SETTINGS.headStartSeconds) return false;
  const h = position(hero);

  shotIn -= seconds;
  for (const e of shotIn <= 0 && safe <= 0 ? enemies : []) {
    if (e.kind !== "R" || e.eyes) continue;
    const p = position(e);
    const distance = Math.hypot(h.x - p.x, h.y - p.y);
    if (distance < 1 || distance > SETTINGS.shotRange || !clearPath(p, h)) continue;
    shots.push({
      x: p.x, y: p.y,
      aim: { x: (h.x - p.x) / distance, y: (h.y - p.y) / distance },
      kind: ["fire", "glass", "water"][shotKind++ % 3],
    });
    shotIn = SETTINGS.shotEverySeconds;
  }

  let hit = false;
  for (const shot of shots) {
    shot.x += shot.aim.x * SETTINGS.shotSpeed * seconds;
    shot.y += shot.aim.y * SETTINGS.shotSpeed * seconds;
    const x = Math.round(shot.x);
    const y = Math.round(shot.y);
    shot.done = isWall(x, y) || Boolean(boulderAt(x, y));
    // invisible: the shot goes right past him
    if (shot.done || invisible > 0 || Math.hypot(h.x - shot.x, h.y - shot.y) >= 0.5) continue;
    shot.done = true;
    if (ice > 0 || carriedShell() || safe > 0) continue; // protected
    if (armor) {
      armor = false;
      safe = SETTINGS.armorSafeSeconds;
      surprise = { words: "Bonk! Armor gone", until: clock + 1.5 };
    } else hit = true;
  }
  shots = shots.filter((shot) => !shot.done);
  return hit;
}

// A smashed brick gives a random power.
function openSurprise() {
  const list = SETTINGS.surprises;
  const got = list[Math.floor(Math.random() * list.length)];
  if (got === "armor") armor = true;
  else if (got === "ornaments") ornaments = SETTINGS.ornamentCount;
  else ice = SETTINGS.iceSeconds;
  surprise = { words: SETTINGS.surpriseWords[got], until: clock + 1.5 };
}

// Standing still while walking into a boulder or brick punches it to bits.
function punchBoulders(seconds) {
  const newest = held[held.length - 1];
  const target = !hero.dir && newest &&
    boulderAt(hero.x + DIRECTIONS[newest].x, hero.y + DIRECTIONS[newest].y);
  punch = target ? punch + seconds : 0;
  if (punch >= SETTINGS.punchSeconds) {
    boulders = boulders.filter((b) => b !== target);
    if (target.brick) openSurprise();
    punch = 0;
  }
}

// A beam is thin, so only its own square zaps.
function zappedByLaser() {
  if (ice > 0) return false;
  const h = position(hero);
  return findAll("X").some((l) => Math.abs(h.x - l.x) < 0.55 && Math.abs(h.y - l.y) < 0.4);
}

function shellBlocked(x, y) {
  return isWall(x, y) || boulderAt(x, y) || level.maze[y][x] === "X" ||
    (exit.x === x && exit.y === y);
}

// A shell kicked into a pipe pops out of the other one and keeps going.
function shellUsesPipe(shell) {
  const { x, y } = shell;
  useHole(shell);
  if (shell.x === x && shell.y === y) return; // not on a pipe
  // Slide out of the pipe's mouth. Give up after a few trips so it can't loop forever.
  shell.warps += 1;
  shell.kick = shell.warps > 6 ? null :
    Object.values(DIRECTIONS).find((d) => !shellBlocked(shell.x + d.x, shell.y + d.y));
}

// A shell hit puts a monster on the hero's team.
function shellHits(shell) {
  const s = position(shell);
  const touching = (p) => Math.hypot(s.x - p.x, s.y - p.y) < 0.7;
  for (const e of enemies) {
    if (e.kind === "O" || e.eyes || !touching(position(e))) continue;
    if (level.eyeGhosts && isGhost(e)) turnIntoEyes(e);
    else if (level.eyeGhosts) sendHome(e); // no teammates in this kind of maze
    else e.friend = true;
  }
  enemies = enemies.filter((e) => !(e.kind === "O" && touching(e))); // spiky balls break
  for (const f of footballs) {
    if (touching(f)) f.gone = true;
  }
}

// Walk onto a shell to pick it up and carry it around. Press space, then an
// arrow, to kick it. It slides until something solid is in the way.
function updateShells(seconds, heroMoved) {
  for (const shell of shells) {
    if (shell.carried) {
      const way = DIRECTIONS[shell.aim];
      if (!way || hero.dir) continue; // wait for an arrow, and to finish the step
      shell.aim = null;
      if (shellBlocked(hero.x + way.x, hero.y + way.y)) continue; // try another arrow
      Object.assign(shell, makeMover({ x: hero.x, y: hero.y }), { carried: false, aiming: false, kick: way, warps: 0 });
    }

    if (shell.kick) {
      advance(shell, SETTINGS.shellSpeed * seconds, () => shell.kick, shellUsesPipe, shellBlocked);
      shellHits(shell);
      if (shell.kick && !shell.dir && shellBlocked(shell.x + shell.kick.x, shell.y + shell.kick.y)) {
        shell.kick = null; // it came to rest
      }
    } else if (heroMoved && !carriedShell()) {
      const h = position(hero);
      if (Math.hypot(h.x - shell.x, h.y - shell.y) < 0.6) {
        shell.carried = true;
        shell.aiming = false;
        shell.aim = null;
      }
    }
  }
}

let audio;
function beep() {
  try {
    audio ??= new AudioContext();
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = 880;
    volume.gain.value = 0.06; // quiet
    tone.connect(volume).connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 0.09);
  } catch {
    // no sound available, the game carries on
  }
}

// Is there open floor all the way from the football to the hero?
function clearPath(from, to) {
  for (let i = 0; i <= 20; i++) {
    const x = Math.round(from.x + ((to.x - from.x) * i) / 20);
    const y = Math.round(from.y + ((to.y - from.y) * i) / 20);
    if (isWall(x, y) || boulderAt(x, y)) return false;
  }
  return true;
}

// A football flies off its tee at the hero, and disappears if it hits a wall.
// Like the monsters, it only moves while the hero moves.
// Returns true if it hit the hero.
function updateFootballs(seconds, heroMoved) {
  const h = position(hero);
  let hit = false;
  for (const f of footballs) {
    if (f.gone) continue;
    const distance = Math.hypot(h.x - f.x, h.y - f.y);

    if (!f.aim && distance < SETTINGS.footballDistance && distance > 0 && clearPath(f, h)) {
      f.aim = { x: (h.x - f.x) / distance, y: (h.y - f.y) / distance };
    }
    if (f.aim && heroMoved) {
      f.x += f.aim.x * SETTINGS.footballSpeed * seconds;
      f.y += f.aim.y * SETTINGS.footballSpeed * seconds;
      f.beepIn -= seconds;
      if (f.beepIn <= 0) {
        beep();
        f.beepIn = 0.35;
      }
      const x = Math.round(f.x);
      const y = Math.round(f.y);
      if (isWall(x, y) || boulderAt(x, y)) f.gone = true;
    }
    if (!f.gone && Math.hypot(h.x - f.x, h.y - f.y) < 0.55) {
      if (ice > 0 || carriedShell()) f.gone = true; // bounces off
      else if (safe <= 0) hit = true;
    }
  }
  return hit;
}

// An unfriendly purple ghost turns a teammate bad again. Blue ghosts don't.
function ghostsTurnTeammatesBack() {
  if (ghostsAreBlue()) return;
  const badGhosts = enemies.filter((e) => e.kind === "G" && !e.friend && !e.eyes).map(position);
  for (const e of enemies) {
    if (!e.friend) continue;
    const p = position(e);
    if (badGhosts.some((g) => Math.hypot(g.x - p.x, g.y - p.y) < 0.7)) e.friend = false;
  }
}

function update(seconds) {
  if (inMenu) return;
  if (pause > 0) {
    pause -= seconds;
    if (pause <= 0) {
      if (won) showMenu(); // finished: go pick another maze
      else reset(); // caught: try this maze again
    }
    return;
  }
  clock += seconds;
  if (arrived && hero.dir) arrived = null;
  if (!arrived) safe -= seconds; // stays safe while he is finding himself
  ice -= seconds;

  // Let the hero turn straight back without finishing the step first.
  const newest = held[held.length - 1];
  if (hero.dir && newest) {
    const d = DIRECTIONS[newest];
    if (d.x === -hero.dir.x && d.y === -hero.dir.y) {
      hero.x += hero.dir.x;
      hero.y += hero.dir.y;
      hero.progress = 1 - hero.progress;
      hero.dir = d;
    }
  }
  if (hero.dir) tapped = null;

  const before = position(hero);
  advance(hero, SETTINGS.heroSpeed * seconds, heroDirection, useHole, heroBlocked);
  const after = position(hero);
  const heroMoved = before.x !== after.x || before.y !== after.y;
  punchBoulders(seconds);
  updateShells(seconds, heroMoved);

  for (const c of crystals) {
    const here = position(hero);
    if (clock >= c.backAt && Math.hypot(here.x - c.x, here.y - c.y) < 0.6) {
      ice = SETTINGS.iceSeconds;
      c.backAt = clock + SETTINGS.crystalReturnSeconds;
    }
  }
  for (const a of apples) {
    const here = position(hero);
    if (!armor && clock >= a.backAt && Math.hypot(here.x - a.x, here.y - a.y) < 0.6) {
      armor = true;
      a.backAt = clock + SETTINGS.crystalReturnSeconds;
    }
  }
  for (const t of trees) {
    const here = position(hero);
    if (ornaments === 0 && clock >= t.backAt && Math.hypot(here.x - t.x, here.y - t.y) < 0.6) {
      ornaments = SETTINGS.ornamentCount;
      t.backAt = clock + SETTINGS.crystalReturnSeconds;
      surprise = { words: SETTINGS.surpriseWords.ornaments, until: clock + 1.5 };
    }
  }
  updateOrnaments(seconds);
  invisible -= seconds;
  for (const c of cloaks) {
    const here = position(hero);
    if (clock >= c.backAt && Math.hypot(here.x - c.x, here.y - c.y) < 0.6) {
      invisible = SETTINGS.invisibleSeconds;
      c.backAt = clock + SETTINGS.invisibleSeconds + SETTINGS.crystalReturnSeconds;
      surprise = { words: "Invisible!", until: clock + 1.5 };
    }
  }
  // Monsters only move while the hero is moving.
  for (const e of heroMoved && clock > SETTINGS.headStartSeconds ? enemies : []) {
    if (e.kind === "O" && !e.usesPipes) continue; // a heavy spiky ball stays put
    if (e.eyes) {
      floatHome(e, seconds);
      continue;
    }
    const speed = {
      G: SETTINGS.ghostSpeed,
      R: SETTINGS.rainbowSpeed,
      Z: SETTINGS.zombieSpeed,
      L: SETTINGS.lavaPersonSpeed,
      O: SETTINGS.spikyBallSpeed,
    }[e.kind];
    advance(e, speed * seconds, enemyDirection, e.usesPipes ? useHole : undefined);
  }

  if (heroMoved) ghostsTurnTeammatesBack();

  const h = position(hero);
  let caught = false;
  for (const e of enemies) {
    if (e.friend || e.eyes) continue; // teammates and eyes never hurt him
    const p = position(e);
    if (Math.hypot(h.x - p.x, h.y - p.y) >= 0.65) continue; // not touching

    // Ice power or a held shell protects him, and blue ghosts are friendly.
    if (ice > 0 || carriedShell() || isFriendly(e)) {
      // the hero is fine, they go back where they started
      // An eaten blue ghost runs home as a pair of eyes, in every maze.
      if (e.kind === "G" && isBlue(e)) turnIntoEyes(e);
      else if (level.eyeGhosts && isGhost(e)) turnIntoEyes(e);
      else sendHome(e);
    } else if (safe <= 0 && armor) {
      armor = false; // the armor takes the bump and breaks off
      safe = SETTINGS.armorSafeSeconds;
      surprise = { words: "Bonk! Armor gone", until: clock + 1.5 };
      if (e.kind !== "O") level.eyeGhosts && isGhost(e) ? turnIntoEyes(e) : sendHome(e);
    } else if (safe <= 0) {
      caught = true;
    }
  }

  if (updateFootballs(seconds, heroMoved)) caught = true;
  if (updateShots(seconds, heroMoved)) caught = true;

  if (caught) {
    startOver(SETTINGS.caughtMessage);
  } else if (zappedByLaser()) {
    startOver(SETTINGS.laserMessage);
  } else if (burnedByLava(seconds)) {
    startOver(SETTINGS.lavaMessage);
  } else if (Math.hypot(h.x - exit.x, h.y - exit.y) < 0.3) {
    won = true;
    showMessage(SETTINGS.winMessage);
    pause = 3; // seconds before going back to the menu
  }
}

// ===== MENU =====
const menu = document.getElementById("menu");
const game = document.getElementById("play");

function showMenu() {
  inMenu = true;
  held = [];
  game.hidden = true;
  menu.hidden = false;
  document.querySelector("h1").textContent = "Pick your maze!";
  select(0); // always start on the first maze
}

function playLevel(number) {
  inMenu = false;
  held = [];
  menu.hidden = true;
  game.hidden = false;
  loadLevel(number);
}

let selected = 0; // which maze has the marker

function select(number) {
  selected = number;
  [...menu.children].forEach((button, i) => button.classList.toggle("selected", i === number));
  menu.children[number].focus();
}

// One big button per maze, with a little picture of it.
function buildMenu() {
  SETTINGS.levels.forEach((info, number) => {
    loadLevel(number);
    draw();
    const picture = new Image();
    picture.src = canvas.toDataURL();
    picture.alt = "";

    const button = document.createElement("button");
    button.append(picture, info.name);
    button.addEventListener("click", () => playLevel(number));
    // Tab and the mouse move the same marker as the arrows.
    button.addEventListener("focus", () => select(number));
    button.addEventListener("mouseenter", () => select(number));
    menu.append(button);
  });
  levelNumber = 0;
}

// In the menu, arrows choose a maze and Enter or space starts it.
// While playing, Escape goes back to the menu.
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") return showMenu();
  if (!inMenu || e.repeat) return;

  // Enter and space still work after clicking on an empty part of the page.
  if ((e.key === "Enter" || e.key === " ") && !menu.contains(document.activeElement)) {
    e.preventDefault();
    return playLevel(selected);
  }

  if (!KEYS[e.key]) return;
  const step = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1;
  const count = menu.children.length;
  select((selected + step + count) % count);
});

function circle(x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

// The hero: a yellow circle with a mouth, centered on (x, y).
// He faces the way he is going and chomps while he moves.
function drawHero(x, y) {
  if (hero.dir) hero.facing = Math.atan2(hero.dir.y, hero.dir.x);
  const facing = hero.facing ?? 0; // 0 is to the right
  const p = position(hero);
  // how wide the mouth is, from the middle to each lip
  const gape = Math.PI * (0.04 + 0.2 * Math.abs(Math.cos((p.x + p.y) * Math.PI)));

  ctx.fillStyle = SETTINGS.colors.hero;
  ctx.strokeStyle = SETTINGS.colors.heroEdge;
  ctx.lineWidth = T * 0.06;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.arc(x, y, T * 0.38, facing + gape, facing - gape + Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

// A number from 0 to 1 that is always the same for the same square,
// so the floor circles don't jiggle around.
const noise = (x, y, n) => {
  const v = Math.sin(x * 127.1 + y * 311.7 + n * 74.7) * 43758.5453;
  return v - Math.floor(v);
};

// Draw a straight line wherever a floor square touches a wall.
function drawWallEdges() {
  ctx.strokeStyle = level.colors.edge;
  ctx.lineWidth = 3;
  ctx.lineCap = "square";
  ctx.beginPath();
  const line = (x1, y1, x2, y2) => {
    ctx.moveTo(x1 * T, y1 * T);
    ctx.lineTo(x2 * T, y2 * T);
  };
  level.maze.forEach((row, y) => {
    [...row].forEach((_, x) => {
      if (isWall(x, y)) return;
      if (isWall(x, y - 1)) line(x, y, x + 1, y);
      if (isWall(x + 1, y)) line(x + 1, y, x + 1, y + 1);
      if (isWall(x, y + 1)) line(x, y + 1, x + 1, y + 1);
      if (isWall(x - 1, y)) line(x, y, x, y + 1);
    });
  });
  ctx.stroke();
}

function oval(x, y, rx, ry, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// Glowing blobs and popping bubbles that slowly move, so lava looks hot.
function drawLava() {
  const time = performance.now() / 1000;
  level.maze.forEach((row, y) => {
    [...row].forEach((_, x) => {
      if (!isWall(x, y)) return;
      const wave = Math.sin(time * 1.5 + noise(x, y, 7) * 6.3);
      circle(
        (x + noise(x, y, 8)) * T,
        (y + noise(x, y, 9)) * T,
        T * (0.3 + 0.12 * wave),
        "rgba(255, 170, 20, 0.55)"
      );
      if (noise(x, y, 10) < 0.3) {
        const grow = (time * 0.5 + noise(x, y, 11)) % 1; // 0 to 1, then pop
        circle((x + 0.5) * T, (y + 0.5) * T, T * 0.2 * grow, "#ffe14d");
      }
    });
  });
}

function drawFloor() {
  ctx.fillStyle = level.colors.wall;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (level.lava) drawLava(); // the floor is painted on top of this
  ctx.fillStyle = level.colors.path;
  level.maze.forEach((row, y) => {
    [...row].forEach((_, x) => {
      if (!isWall(x, y)) ctx.fillRect(x * T, y * T, T, T);
    });
  });
  drawWallEdges();

  level.maze.forEach((row, y) => {
    [...row].forEach((_, x) => {
      if (isWall(x, y)) return;
      oval(
        (x + 0.35 + noise(x, y, 3) * 0.3) * T,
        (y + 0.35 + noise(x, y, 4) * 0.3) * T,
        T * (0.08 + noise(x, y, 5) * 0.07),
        T * (0.11 + noise(x, y, 6) * 0.1),
        level.colors.floorCircle
      );
    });
  });
}

// A warp pipe: a bracket shape with its mouth facing the open square.
function drawPipe(o, color = SETTINGS.colors.holes[o.pair]) {
  const open = Object.values(DIRECTIONS).find((d) => !isWall(o.x + d.x, o.y + d.y));
  ctx.save();
  ctx.translate((o.x + 0.5) * T, (o.y + 0.5) * T);
  ctx.rotate(Math.atan2(open.y, open.x)); // drawn facing right, then turned
  ctx.fillStyle = color;
  ctx.fillRect(-T * 0.4, -T * 0.45, T * 0.35, T * 0.9);
  ctx.fillRect(-T * 0.05, -T * 0.34, T * 0.5, T * 0.12);
  ctx.fillRect(-T * 0.05, T * 0.22, T * 0.5, T * 0.12);
  ctx.fillStyle = "#1b1b1b";
  ctx.fillRect(-T * 0.05, -T * 0.22, T * 0.2, T * 0.44);
  ctx.restore();
}

function eyes(x, y) {
  for (const side of [-1, 1]) {
    circle(x + side * T * 0.13, y, T * 0.11, "#555");
    circle(x + side * T * 0.13, y, T * 0.09, "white");
    circle(x + side * T * 0.13, y, T * 0.045, "#222");
  }
}

// A ghost with a round top and wavy bottom, like in the drawing.
function drawGhost(x, y, friend, blue, fill) {
  ctx.fillStyle = fill ?? (friend ? SETTINGS.colors.ghostFriend :
    blue ? SETTINGS.colors.ghostBlue : SETTINGS.colors.ghost);
  ctx.beginPath();
  ctx.arc(x, y - T * 0.05, T * 0.36, Math.PI, 0);
  ctx.lineTo(x + T * 0.36, y + T * 0.42);
  for (let i = 0; i < 3; i++) {
    const right = x + T * (0.36 - i * 0.24);
    ctx.quadraticCurveTo(right - T * 0.06, y + T * 0.44, right - T * 0.12, y + T * 0.2);
    ctx.quadraticCurveTo(right - T * 0.18, y + T * 0.44, right - T * 0.24, y + T * 0.42);
  }
  ctx.closePath();
  ctx.fill();
  eyes(x, y - T * 0.1);
}

// A tall stick zombie with a square head and a frown.
function drawZombie(x, y, blue) {
  ctx.strokeStyle = blue ? "#1b4f9c" : "#2f3a22";
  ctx.lineWidth = T * 0.08;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y + T * 0.3);                // body
  ctx.moveTo(x - T * 0.22, y + T * 0.52);
  ctx.lineTo(x, y + T * 0.3);                // legs
  ctx.lineTo(x + T * 0.22, y + T * 0.52);
  ctx.moveTo(x - T * 0.25, y + T * 0.3);
  ctx.lineTo(x, y + T * 0.08);               // arms
  ctx.lineTo(x + T * 0.25, y + T * 0.3);
  ctx.stroke();

  ctx.fillStyle = blue ? SETTINGS.colors.ghostBlue : SETTINGS.colors.zombie;
  ctx.fillRect(x - T * 0.3, y - T * 0.55, T * 0.6, T * 0.56);
  eyes(x, y - T * 0.35);
  ctx.lineWidth = T * 0.05;
  ctx.beginPath();
  ctx.arc(x, y - T * 0.04, T * 0.13, Math.PI * 1.2, Math.PI * 1.8); // frown
  ctx.stroke();
}

// A red stick person made of lava.
function drawLavaPerson(x, y) {
  ctx.strokeStyle = SETTINGS.colors.lavaPerson;
  ctx.lineWidth = T * 0.11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y - T * 0.12);
  ctx.lineTo(x, y + T * 0.15);
  ctx.moveTo(x - T * 0.2, y + T * 0.42);
  ctx.lineTo(x, y + T * 0.15);
  ctx.lineTo(x + T * 0.2, y + T * 0.42);
  ctx.moveTo(x - T * 0.28, y - T * 0.14);
  ctx.lineTo(x, y);
  ctx.lineTo(x + T * 0.28, y - T * 0.14);
  ctx.stroke();
  circle(x, y - T * 0.25, T * 0.18, SETTINGS.colors.lavaPerson);
}

// A clump of pointy ice crystals.
function drawCrystal(c) {
  if (clock < c.backAt) return; // still growing back
  const x = (c.x + 0.5) * T;
  const y = (c.y + 0.5) * T;
  for (const [dx, height] of [[-0.24, 0.5], [0.24, 0.55], [0, 0.78]]) {
    ctx.fillStyle = SETTINGS.colors.ice;
    ctx.strokeStyle = SETTINGS.colors.iceShine;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + (dx - 0.17) * T, y + T * 0.38);
    ctx.lineTo(x + dx * T, y + (0.38 - height) * T);
    ctx.lineTo(x + (dx + 0.17) * T, y + T * 0.38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

// A lumpy rock. It shakes while being punched.
function drawBoulder(b) {
  const newest = held[held.length - 1];
  const hit = punch > 0 && newest &&
    b.x === hero.x + DIRECTIONS[newest].x && b.y === hero.y + DIRECTIONS[newest].y;
  const x = (b.x + 0.5) * T + (hit ? Math.sin(punch * 90) * 3 : 0);
  const y = (b.y + 0.5) * T;
  circle(x, y, T * 0.47, "#3d2313");
  circle(x, y, T * 0.42, SETTINGS.colors.boulder);
  circle(x - T * 0.13, y - T * 0.12, T * 0.14, "#a8754c");
  circle(x + T * 0.14, y + T * 0.13, T * 0.09, "#6b4226");
}

// A thin glowing beam between two little posts.
function drawLaser(l) {
  const x = l.x * T;
  const y = (l.y + 0.5) * T;
  const glow = 0.25 + 0.15 * Math.sin(performance.now() / 120);
  ctx.fillStyle = `rgba(255, 31, 61, ${glow})`;
  ctx.fillRect(x, y - T * 0.14, T, T * 0.28);
  ctx.fillStyle = SETTINGS.colors.laser;
  ctx.fillRect(x, y - T * 0.04, T, T * 0.08);
  ctx.fillStyle = "#333";
  ctx.fillRect(x, y - T * 0.2, T * 0.1, T * 0.4);
  ctx.fillRect(x + T * 0.9, y - T * 0.2, T * 0.1, T * 0.4);
}

// A turtle shell with a pale rim and curved lines.
function drawShell(shell) {
  const p = position(shell.carried ? hero : shell);
  const x = (p.x + 0.5) * T;
  const y = (p.y + (shell.carried ? -0.05 : 0.5)) * T; // carried above his head
  circle(x, y, T * 0.4, "#f3e3a0");
  circle(x, y, T * 0.32, SETTINGS.colors.shell);
  ctx.strokeStyle = "#1f5a31";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - T * 0.32);
  ctx.lineTo(x, y + T * 0.32);
  for (const side of [-1, 1]) {
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + side * T * 0.2, y - T * 0.04, x + side * T * 0.3, y - T * 0.12);
  }
  ctx.stroke();
}

// A football with white laces. It sits on a little tee until it takes off.
function drawFootball(f) {
  if (f.gone) return;
  const x = (f.x + 0.5) * T;
  const y = (f.y + 0.5) * T;
  const teeX = (f.tee.x + 0.5) * T;
  const teeY = (f.tee.y + 0.5) * T;

  ctx.fillStyle = "#e0559b";
  ctx.fillRect(teeX - T * 0.2, teeY + T * 0.24, T * 0.4, T * 0.14);

  ctx.fillStyle = SETTINGS.colors.football;
  ctx.beginPath();
  ctx.ellipse(x, y, T * 0.38, T * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "white";
  ctx.fillRect(x - T * 0.16, y - T * 0.02, T * 0.32, T * 0.04);
  for (const dx of [-0.1, 0, 0.1]) {
    ctx.fillRect(x + dx * T - T * 0.02, y - T * 0.08, T * 0.04, T * 0.16);
  }
}

// A big ball with spikes all around. A rolling one spins as it goes.
function drawSpikyBall(x, y, rolling) {
  const turn = rolling ? (x + y) / (T * 0.4) : 0;
  ctx.fillStyle = level.spikyColor ?? "#4a4a55";
  ctx.beginPath();
  for (let i = 0; i < 24; i++) {
    const radius = i % 2 ? T * 0.34 : T * 0.55;
    const angle = turn + (i / 24) * Math.PI * 2;
    ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
  }
  ctx.fill();
  circle(x, y, T * 0.22, level.spikyColor ? "#ffe27a" : "#8b8b99");
}

// After a warp: a dotted trail from the old pipe, then pulsing rings
// and a bouncing "YOU" arrow until the hero moves.
function drawArrival() {
  if (!arrived) return;
  const seconds = (performance.now() - arrived.at) / 1000;
  const color = SETTINGS.colors.holes[arrived.to.pair];
  const x = (hero.x + 0.5) * T;
  const y = (hero.y + 0.5) * T;

  ctx.strokeStyle = color;
  if (seconds < 1.5) {
    ctx.lineWidth = 6;
    ctx.setLineDash([4, 14]);
    ctx.beginPath();
    ctx.moveTo((arrived.from.x + 0.5) * T, (arrived.from.y + 0.5) * T);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.lineWidth = 5;
  for (const offset of [0, 0.5]) {
    const grow = (seconds + offset) % 1;
    ctx.beginPath();
    ctx.arc(x, y, T * (1.8 - 1.2 * grow), 0, Math.PI * 2); // closes in on him
    ctx.stroke();
  }

  // The arrow sits above him, or below if he is near the top.
  const side = hero.y < 3 ? 1 : -1;
  const tip = y + side * T * (0.65 + 0.2 * Math.abs(Math.sin(seconds * 6)));
  ctx.fillStyle = color;
  ctx.strokeStyle = "white";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, tip);
  ctx.lineTo(x - T * 0.35, tip + side * T * 0.45);
  ctx.lineTo(x + T * 0.35, tip + side * T * 0.45);
  ctx.closePath();
  ctx.stroke();
  ctx.fill();
  ctx.font = `bold ${T * 0.55}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const textY = tip + side * T * 0.8;
  ctx.lineWidth = 5;
  ctx.strokeText("YOU", x, textY);
  ctx.fillStyle = "#222";
  ctx.fillText("YOU", x, textY);
}

// While he holds a shell: a "SPACE" hint, then arrows showing where it can go.
function drawAimArrows() {
  const carried = carriedShell();
  if (!carried && ornaments === 0) return;
  if (!(carried ? carried.aiming : throwing)) {
    const h = position(hero);
    const x = (h.x + 0.5) * T;
    const y = (h.y + (h.y < 2 ? 1.25 : -0.45)) * T;
    ctx.font = `bold ${T * 0.4}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "white";
    ctx.strokeText("SPACE", x, y);
    ctx.fillStyle = "#222";
    ctx.fillText("SPACE", x, y);
    return;
  }
  if (hero.dir) return;
  for (const d of Object.values(DIRECTIONS)) {
    if (shellBlocked(hero.x + d.x, hero.y + d.y)) continue;
    ctx.save();
    ctx.translate((hero.x + 0.5 + d.x) * T, (hero.y + 0.5 + d.y) * T);
    ctx.rotate(Math.atan2(d.y, d.x));
    ctx.fillStyle = "#f2a900";
    ctx.beginPath();
    ctx.moveTo(T * 0.3, 0);
    ctx.lineTo(-T * 0.15, -T * 0.3);
    ctx.lineTo(-T * 0.15, T * 0.3);
    ctx.fill();
    ctx.restore();
  }
}

// A friendly jellyfish. It is only decoration.
function drawJellyfish(j) {
  const x = (j.x + 0.5) * T;
  const y = (j.y + 0.5) * T;
  const sway = Math.sin(performance.now() / 400);
  ctx.strokeStyle = "#d76fb4";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (const dx of [-0.35, 0, 0.35]) {
    ctx.moveTo(x + dx * T, y);
    ctx.quadraticCurveTo(x + (dx + 0.2 * sway) * T, y + T * 0.35, x + dx * T, y + T * 0.7);
  }
  ctx.stroke();
  ctx.fillStyle = "#f29bd1";
  ctx.beginPath();
  ctx.arc(x, y, T * 0.55, Math.PI, 0);
  ctx.fill();
  eyes(x, y - T * 0.2);
}

// A little heart shows who is on the hero's team.
function drawHeart(x, y) {
  const r = T * 0.12;
  circle(x - r * 0.85, y, r, SETTINGS.colors.heart);
  circle(x + r * 0.85, y, r, SETTINGS.colors.heart);
  ctx.beginPath();
  ctx.moveTo(x - r * 1.8, y + r * 0.35);
  ctx.lineTo(x, y + r * 2.1);
  ctx.lineTo(x + r * 1.8, y + r * 0.35);
  ctx.fill();
}

function drawEnemy(e) {
  const p = position(e);
  const x = (p.x + 0.5) * T;
  const y = (p.y + 0.5) * T;
  if (e.eyes) {
    // zigzag from side to side across the way they are heading
    const wave = (2 / Math.PI) * Math.asin(Math.sin(e.float * 14));
    const sway = wave * SETTINGS.eyesZigzag * T;
    const vertical = e.dir && e.dir.y !== 0;
    eyes(x + (vertical ? sway : 0), y + (vertical ? 0 : sway));
    return;
  }
  if (e.kind === "O") drawSpikyBall(x, y, e.usesPipes);
  else if (e.kind === "G") drawGhost(x, y, e.friend, isBlue(e));
  else if (e.kind === "R") drawGhost(x, y, false, false, rainbow(x));
  else if (e.kind === "Z") drawZombie(x, y, e.blue);
  else drawLavaPerson(x, y);
  if (e.friend) drawHeart(x, y - T * 0.65);
}

// A blue-green brick block, like the tower in the drawing.
function drawBrick(b) {
  const x = b.x * T;
  const y = b.y * T;
  ctx.fillStyle = "#2f80c9";
  ctx.fillRect(x, y, T, T);
  ctx.strokeStyle = "#8fd14f";
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 1.5, y + 1.5, T - 3, T - 3);
  ctx.beginPath();
  ctx.moveTo(x, y + T / 2);
  ctx.lineTo(x + T, y + T / 2);
  ctx.moveTo(x + T / 2, y);
  ctx.lineTo(x + T / 2, y + T / 2);
  ctx.moveTo(x + T / 4, y + T / 2);
  ctx.lineTo(x + T / 4, y + T);
  ctx.moveTo(x + T * 0.75, y + T / 2);
  ctx.lineTo(x + T * 0.75, y + T);
  ctx.stroke();
}

// The golden apple, with its round stalk like in the drawing.
function drawApple(a) {
  const x = (a.x + 0.5) * T;
  const y = (a.y + 0.5) * T;
  circle(x - T * 0.15, y + T * 0.08, T * 0.32, "#f2c313");
  circle(x + T * 0.15, y + T * 0.08, T * 0.32, "#f2c313");
  circle(x + T * 0.05, y - T * 0.34, T * 0.13, "#f2c313");
  circle(x - T * 0.2, y - T * 0.02, T * 0.08, "#fff3a8"); // shine
}

// A silver ring of armor around the hero.
function drawArmor(x, y) {
  ctx.strokeStyle = "#8fa0b5";
  ctx.lineWidth = T * 0.12;
  ctx.beginPath();
  ctx.arc(x, y, T * 0.5, 0, Math.PI * 2);
  ctx.stroke();
}

// A green Christmas tree with a brown trunk.
function drawTree(t) {
  const x = (t.x + 0.5) * T;
  const y = (t.y + 0.5) * T;
  ctx.fillStyle = "#7a4a24";
  ctx.fillRect(x - T * 0.08, y + T * 0.25, T * 0.16, T * 0.3);
  ctx.fillStyle = "#4cbb3a";
  for (const [top, half] of [[-0.65, 0.25], [-0.4, 0.34], [-0.15, 0.44]]) {
    ctx.beginPath();
    ctx.moveTo(x, y + T * top);
    ctx.lineTo(x + T * half, y + T * (top + 0.45));
    ctx.lineTo(x - T * half, y + T * (top + 0.45));
    ctx.fill();
  }
}

// A red bauble with a little gold cap.
function drawOrnament(x, y, size = 1) {
  ctx.fillStyle = "#f2c313";
  ctx.fillRect(x - T * 0.06 * size, y - T * 0.28 * size, T * 0.12 * size, T * 0.1 * size);
  circle(x, y, T * 0.2 * size, "#d62828");
  circle(x - T * 0.06 * size, y - T * 0.06 * size, T * 0.05 * size, "#ffb3b3");
}

// Red to blue stripes across the rainbow ghost.
function rainbow(x) {
  const stripes = ctx.createLinearGradient(x - T * 0.36, 0, x + T * 0.36, 0);
  ["#e02424", "#f28a1b", "#f2d013", "#33a852", "#2f80ed", "#8e44ad"]
    .forEach((color, i) => stripes.addColorStop(i / 5, color));
  return stripes;
}

// Fire is an orange flame, glass a pale sharp shard, water a blue drop.
function drawShot(shot) {
  const x = (shot.x + 0.5) * T;
  const y = (shot.y + 0.5) * T;
  if (shot.kind === "glass") {
    ctx.fillStyle = "#c9f1f5";
    ctx.strokeStyle = "#3b7f8c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y - T * 0.26);
    ctx.lineTo(x + T * 0.14, y);
    ctx.lineTo(x - T * 0.04, y + T * 0.26);
    ctx.lineTo(x - T * 0.16, y - T * 0.04);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    return;
  }
  const fire = shot.kind === "fire";
  circle(x, y, T * 0.2, fire ? "#f2541b" : "#2f80ed");
  circle(x, y, T * 0.09, fire ? "#ffd23f" : "#bfe0ff");
}

// The invisibility pickup: a faint little ghost in a dashed ring.
function drawCloak(c) {
  const x = (c.x + 0.5) * T;
  const y = (c.y + 0.5) * T;
  ctx.globalAlpha = 0.35;
  drawGhost(x, y, false, false, "#6b7a99");
  ctx.globalAlpha = 1;
  ctx.strokeStyle = "#6b7a99";
  ctx.lineWidth = 3;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.arc(x, y, T * 0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
}

// A few words over his head saying what just happened.
function drawSurprise(x, y) {
  ctx.font = `bold ${T * 0.5}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.lineWidth = 5;
  ctx.strokeStyle = "white";
  const across = Math.max(T * 3, Math.min(canvas.width - T * 3, x));
  const down = y > T * 2 ? y - T * 0.8 : y + T * 1.2;
  ctx.strokeText(surprise.words, across, down);
  ctx.fillStyle = "#333";
  ctx.fillText(surprise.words, across, down);
}

function draw() {
  drawFloor();
  findAll("J").forEach(drawJellyfish);
  crystals.forEach(drawCrystal);
  boulders.forEach((b) => (b.brick ? drawBrick(b) : drawBoulder(b)));
  apples.filter((a) => clock >= a.backAt).forEach(drawApple);
  trees.filter((t) => clock >= t.backAt).forEach(drawTree);
  cloaks.filter((c) => clock >= c.backAt).forEach(drawCloak);
  findAll("X").forEach(drawLaser);
  shells.filter((shell) => !shell.carried).forEach(drawShell);
  footballs.forEach(drawFootball);

  if (level.exitPipe) {
    drawPipe(exit, SETTINGS.colors.exit);
  } else {
    ctx.fillStyle = SETTINGS.colors.exit;
    ctx.fillRect(exit.x * T + 4, exit.y * T + 4, T - 8, T - 8);
  }

  holes.forEach((o) => drawPipe(o));
  enemies.forEach(drawEnemy);

  const h = position(hero);
  drawArrival();
  if (safe > 0 && !arrived) ctx.globalAlpha = 0.5; // see-through while safe after a warp
  // nearly gone while invisible; he flickers back just before it wears off
  if (invisible > 2 || (invisible > 0 && Math.floor(invisible * 8) % 2 === 0)) ctx.globalAlpha = 0.25;
  drawHero((h.x + 0.5) * T, (h.y + 0.5) * T);
  ctx.globalAlpha = 1;
  if (armor) drawArmor((h.x + 0.5) * T, (h.y + 0.5) * T);
  shells.filter((shell) => shell.carried).forEach(drawShell);
  drawAimArrows();
  shots.forEach(drawShot);
  flying.forEach((o) => drawOrnament((o.x + 0.5) * T, (o.y + 0.5) * T));
  // the ornaments he still has, lined up under him
  for (let i = 0; i < ornaments; i++) {
    drawOrnament((h.x + 0.5 + (i - (ornaments - 1) / 2) * 0.3) * T, (h.y + 1.16) * T, 0.55);
  }
  if (surprise && clock < surprise.until) drawSurprise((h.x + 0.5) * T, (h.y + 0.5) * T);

  // Ice bubble around the hero; it blinks when it is about to run out.
  if (ice > 1 || (ice > 0 && Math.floor(ice * 8) % 2 === 0)) {
    circle((h.x + 0.5) * T, (h.y + 0.5) * T, T * 0.55, "rgba(143, 227, 238, 0.55)");
  }
}

let lastTime = performance.now();
function loop(now) {
  // Cap the time step so nothing jumps after switching tabs.
  const seconds = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;
  update(seconds);
  if (!inMenu) draw();
  requestAnimationFrame(loop);
}

buildMenu();
showMenu();
requestAnimationFrame(loop);

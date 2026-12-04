// ===== SETTINGS: change these when someone has a new idea =====
const SETTINGS = {
  // # wall (lava in level 2)    L fire zombie    space = path    H hero start    E exit
  // B boulder (the hero can punch it)    X laser (always on)    S turtle shell    F football on a tee    O spiky ball
  // G ghost   Z zombie   (small g or z = this one can use warp pipes)
  //        1 to 5 = warp pipes (matching numbers connect)
  // The player picks a maze from the menu. Every maze must be the same size.
  levels: [
    {
      name: "Ghost Rooms",
      title: "Find the gold exit!",
      help: "Hold the arrow keys to move. Pipes warp you. Blue ghosts are safe!",
      lava: false,
      colors: { wall: "#5b6b8c", edge: "#2f3a55", path: "#fffaf0", floorCircle: "#e3d5b8" },
      crystals: [],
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
      help: "Orange lava is hot! Ice crystals let you swim in it and stop fire zombies.",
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
      help: "Walk into a boulder to punch it! Find the gold pipe.",
      lava: false,
      exitPipe: true, // the end is a gold pipe instead of a gold square
      colors: { wall: "#7a4a2b", edge: "#3d2313", path: "#f7f0e2", floorCircle: "#e5d6bd" },
      crystals: [],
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
  punchSeconds: 0.3,        // walk into a boulder this long to break it
  lavaBumpSeconds: 0.35,    // push against lava this long before it burns
  pipeSafeSeconds: 1.5,     // hero can't be caught just after a warp
  ghostNormalSeconds: 4,    // how long ghosts are NOT safe to touch
  ghostBlueSeconds: 4,      // how long ghosts are blue and safe to touch
  colors: {
    skin: "#f4c7a1",
    hair: "#7a4a24",
    shirt: "#f2994a",
    ghost: "#bb6bd9",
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

function press(name) {
  mustRelease = false;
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
let boulders, punch, shells, footballs;
let arrived; // set after a warp, until the hero moves again

function reset() {
  hero = makeMover(findAll("H")[0]);
  enemies = ["G", "Z", "L", "O", "g", "z", "l"].flatMap((letter) =>
    findAll(letter).map((square) => ({
      ...makeMover(square),
      kind: letter.toUpperCase(),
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
  boulders = findAll("B");
  shells = findAll("S").map(makeMover);
  footballs = findAll("F").map((f) => ({ ...f, tee: f, aim: null, beepIn: 0, gone: false }));
  mustRelease = false;
  crystals = level.crystals.map(([x, y]) => ({ x, y, backAt: 0 }));
  tapped = null;
  messageBox.hidden = true;
}

const ghostsAreBlue = () =>
  clock % (SETTINGS.ghostNormalSeconds + SETTINGS.ghostBlueSeconds) >= SETTINGS.ghostNormalSeconds;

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

// Standing still while walking into a boulder punches it to bits.
function punchBoulders(seconds) {
  const newest = held[held.length - 1];
  const target = !hero.dir && newest &&
    boulderAt(hero.x + DIRECTIONS[newest].x, hero.y + DIRECTIONS[newest].y);
  punch = target ? punch + seconds : 0;
  if (punch >= SETTINGS.punchSeconds) {
    boulders = boulders.filter((b) => b !== target);
    punch = 0;
  }
}

// A beam is thin, so only its own square zaps.
function zappedByLaser() {
  const h = position(hero);
  return findAll("X").some((l) => Math.abs(h.x - l.x) < 0.55 && Math.abs(h.y - l.y) < 0.4);
}

// Walking into a shell kicks it. It slides until something is in the way,
// and any zombie it hits has to go back to where it started.
function updateShells(seconds) {
  const shellBlocked = (x, y) =>
    isWall(x, y) || boulderAt(x, y) || level.maze[y][x] === "X" ||
    holes.some((o) => o.x === x && o.y === y) || (exit.x === x && exit.y === y);

  for (const shell of shells) {
    const h = position(hero);
    const s = position(shell);
    if (!shell.kick && hero.dir && Math.hypot(h.x - s.x, h.y - s.y) < 0.6 &&
        !shellBlocked(shell.x + hero.dir.x, shell.y + hero.dir.y)) {
      shell.kick = hero.dir;
    }
    if (!shell.kick) continue;

    advance(shell, SETTINGS.shellSpeed * seconds, () => shell.kick, undefined, shellBlocked);
    const now = position(shell);
    for (const e of enemies) {
      const p = position(e);
      if (e.kind === "Z" && Math.hypot(now.x - p.x, now.y - p.y) < 0.7) sendHome(e);
    }
    if (!shell.dir && shellBlocked(shell.x + shell.kick.x, shell.y + shell.kick.y)) {
      shell.kick = null; // it came to rest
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
    if (!f.gone && safe <= 0 && Math.hypot(h.x - f.x, h.y - f.y) < 0.55) hit = true;
  }
  return hit;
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
  updateShells(seconds);

  for (const c of crystals) {
    const here = position(hero);
    if (clock >= c.backAt && Math.hypot(here.x - c.x, here.y - c.y) < 0.6) {
      ice = SETTINGS.iceSeconds;
      c.backAt = clock + SETTINGS.crystalReturnSeconds;
    }
  }
  // Monsters only move while the hero is moving.
  for (const e of heroMoved && clock > SETTINGS.headStartSeconds ? enemies : []) {
    if (e.kind === "O") continue; // the spiky ball is too heavy to move
    const speed = {
      G: SETTINGS.ghostSpeed,
      Z: SETTINGS.zombieSpeed,
      L: SETTINGS.lavaPersonSpeed,
    }[e.kind];
    advance(e, speed * seconds, enemyDirection, e.usesPipes ? useHole : undefined);
  }

  const h = position(hero);
  let caught = false;
  for (const e of enemies) {
    const p = position(e);
    if (Math.hypot(h.x - p.x, h.y - p.y) >= 0.65) continue; // not touching

    // Blue ghosts are friendly, and ice power stops fire zombies.
    if ((e.kind === "G" && ghostsAreBlue()) || (e.kind === "L" && ice > 0)) {
      sendHome(e); // the hero is fine, they go back where they started
    } else if (safe <= 0) {
      caught = true;
    }
  }

  if (updateFootballs(seconds, heroMoved)) caught = true;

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

// A little boy with brown hair, centered on (x, y).
function drawHero(x, y) {
  const { skin, hair, shirt } = SETTINGS.colors;

  // shirt (the top half of a circle makes shoulders)
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.arc(x, y + T * 0.45, T * 0.27, Math.PI, 0);
  ctx.fill();

  circle(x, y - T * 0.06, T * 0.31, skin); // head

  // hair: covers the top of the head, with a slanted fringe
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(x, y - T * 0.08, T * 0.33, Math.PI * 0.97, Math.PI * 2.03);
  ctx.quadraticCurveTo(x + T * 0.05, y - T * 0.12, x - T * 0.33, y - T * 0.05);
  ctx.fill();

  circle(x - T * 0.11, y - T * 0.02, T * 0.045, "#222"); // eyes
  circle(x + T * 0.11, y - T * 0.02, T * 0.045, "#222");

  ctx.strokeStyle = "#222"; // smile
  ctx.lineWidth = T * 0.035;
  ctx.beginPath();
  ctx.arc(x, y + T * 0.07, T * 0.09, Math.PI * 0.15, Math.PI * 0.85);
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
    circle(x + side * T * 0.13, y, T * 0.09, "white");
    circle(x + side * T * 0.13, y, T * 0.045, "#222");
  }
}

// A ghost with a round top and wavy bottom, like in the drawing.
function drawGhost(x, y) {
  ctx.fillStyle = ghostsAreBlue() ? SETTINGS.colors.ghostBlue : SETTINGS.colors.ghost;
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
function drawZombie(x, y) {
  ctx.strokeStyle = "#2f3a22";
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

  ctx.fillStyle = SETTINGS.colors.zombie;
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
  const p = position(shell);
  const x = (p.x + 0.5) * T;
  const y = (p.y + 0.5) * T;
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

// A big heavy ball with spikes all around. It never moves.
function drawSpikyBall(x, y) {
  ctx.fillStyle = "#4a4a55";
  ctx.beginPath();
  for (let i = 0; i < 24; i++) {
    const radius = i % 2 ? T * 0.34 : T * 0.55;
    const angle = (i / 24) * Math.PI * 2;
    ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
  }
  ctx.fill();
  circle(x, y, T * 0.22, "#8b8b99");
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

function drawEnemy(e) {
  const p = position(e);
  const x = (p.x + 0.5) * T;
  const y = (p.y + 0.5) * T;
  if (e.kind === "O") drawSpikyBall(x, y);
  else if (e.kind === "G") drawGhost(x, y);
  else if (e.kind === "Z") drawZombie(x, y);
  else drawLavaPerson(x, y);
}

function draw() {
  drawFloor();
  crystals.forEach(drawCrystal);
  boulders.forEach(drawBoulder);
  findAll("X").forEach(drawLaser);
  shells.forEach(drawShell);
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
  drawHero((h.x + 0.5) * T, (h.y + 0.5) * T);
  ctx.globalAlpha = 1;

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

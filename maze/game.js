// ===== SETTINGS: change these when someone has a new idea =====
const SETTINGS = {
  // # wall (lava in level 2)    L fire zombie    space = path    H hero start    E exit
  // G ghost   Z zombie   (small g or z = this one can use warp pipes)
  //        1 to 5 = warp pipes (matching numbers connect)
  // Levels are played in order. Every maze must be the same size.
  levels: [
    {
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
  ],
  tileSize: 36,             // pixels per square
  heroSpeed: 3.5,           // squares per second
  ghostSpeed: 1.8,
  zombieSpeed: 1.2,
  lavaPersonSpeed: 1.2,
  headStartSeconds: 1.5,    // enemies wait this long at the start
  iceSeconds: 3,            // how long you can swim in lava
  crystalReturnSeconds: 8,  // a used crystal grows back after this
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
    holes: { 1: "#eb5757", 2: "#219653", 3: "#f2994a", 4: "#17a2b8", 5: "#e0559b" }, // color of each warp pipe pair
  },
  caughtMessage: "Oops! Try again! 😄",
  lavaMessage: "Ouch, hot lava! Try again! 🔥",
  winMessage: "Congratulations! 🎉",
  nextLevelMessage: "Next level: the volcano! 🌋",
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
  if (!e.repeat) press(KEYS[e.key]);
});
window.addEventListener("keyup", (e) => {
  if (KEYS[e.key]) release(KEYS[e.key]);
});
window.addEventListener("blur", () => { held = []; });

// With ice power in a lava level, the hero can go anywhere on the screen.
function heroBlocked(x, y) {
  if (level.lava && ice > 0) {
    return y < 0 || y >= level.maze.length || x < 0 || x >= level.maze[0].length;
  }
  return isWall(x, y);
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
let hero, enemies, pause, won, clock, safe, levelDone;
let ice, bump, crystals;

function reset() {
  hero = makeMover(findAll("H")[0]);
  enemies = ["G", "Z", "L", "g", "z", "l"].flatMap((letter) =>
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
  levelDone = false;
  clock = 0;
  safe = 0;
  ice = 0;
  bump = 0;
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
    if (isWall(x, y)) return false;
    return m.usesPipes || !holes.some((o) => o.x === x && o.y === y);
  });
  const forward = open.filter((d) => d.x !== -m.heading.x || d.y !== -m.heading.y);
  const choices = forward.length ? forward : open;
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

function update(seconds) {
  if (won) return;
  if (pause > 0) {
    pause -= seconds;
    if (pause <= 0) {
      if (levelDone) loadLevel(levelNumber + 1);
      else reset(); // caught: try this level again
    }
    return;
  }
  clock += seconds;
  safe -= seconds;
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

  for (const c of crystals) {
    const here = position(hero);
    if (clock >= c.backAt && Math.hypot(here.x - c.x, here.y - c.y) < 0.6) {
      ice = SETTINGS.iceSeconds;
      c.backAt = clock + SETTINGS.crystalReturnSeconds;
    }
  }
  // Monsters only move while the hero is moving.
  for (const e of heroMoved && clock > SETTINGS.headStartSeconds ? enemies : []) {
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

  if (caught) {
    startOver(SETTINGS.caughtMessage);
  } else if (burnedByLava(seconds)) {
    startOver(SETTINGS.lavaMessage);
  } else if (Math.hypot(h.x - exit.x, h.y - exit.y) < 0.3) {
    if (levelNumber < SETTINGS.levels.length - 1) {
      levelDone = true;
      showMessage(SETTINGS.nextLevelMessage);
      pause = 2.5;
    } else {
      won = true;
      showMessage(SETTINGS.winMessage + " (space = play again)");
    }
  }
}

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" && won) {
    e.preventDefault();
    held = [];
    loadLevel(0);
  }
});

// Secret grown-up shortcut for testing: Shift + L jumps to the volcano.
window.addEventListener("keydown", (e) => {
  if (e.shiftKey && e.code === "KeyL") {
    held = [];
    loadLevel(1);
  }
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
function drawPipe(o) {
  const open = Object.values(DIRECTIONS).find((d) => !isWall(o.x + d.x, o.y + d.y));
  ctx.save();
  ctx.translate((o.x + 0.5) * T, (o.y + 0.5) * T);
  ctx.rotate(Math.atan2(open.y, open.x)); // drawn facing right, then turned
  ctx.fillStyle = SETTINGS.colors.holes[o.pair];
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

function drawEnemy(e) {
  const p = position(e);
  const x = (p.x + 0.5) * T;
  const y = (p.y + 0.5) * T;
  if (e.kind === "G") drawGhost(x, y);
  else if (e.kind === "Z") drawZombie(x, y);
  else drawLavaPerson(x, y);
}

function draw() {
  drawFloor();
  crystals.forEach(drawCrystal);

  ctx.fillStyle = SETTINGS.colors.exit;
  ctx.fillRect(exit.x * T + 4, exit.y * T + 4, T - 8, T - 8);

  holes.forEach(drawPipe);
  enemies.forEach(drawEnemy);

  const h = position(hero);
  if (safe > 0) ctx.globalAlpha = 0.5; // see-through while safe after a warp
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
  draw();
  requestAnimationFrame(loop);
}

loadLevel(0);
requestAnimationFrame(loop);

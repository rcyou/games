// Things that fly past now and then, behind the game: comets and UFOs.
const SKY = {
  cometEvery: [5, 11], // seconds between comets (shortest, longest)
  cometSeconds: 3,     // how long a comet takes to cross the whole screen
  ufoEvery: [9, 18],   // seconds between UFOs
  ufoSeconds: 8,       // how long a UFO takes to cross
  pixel: 4,            // size of one picture dot on screen
};

// Pixel pictures: each letter is a color, "." is empty
const SKY_COLORS = { g: "#9fb4c7", c: "#7ff0ff", y: "#ffe27a", w: "#ffffff", o: "#ffa53b", b: "#3d6f9e" };
const UFO = [
  ".....cccc.....",
  "....cwcccc....",
  "...cccccccc...",
  ".gggggggggggg.",
  "ggyggyggyggygg",
  ".gggggggggggg.",
  "...b......b...",
];
const COMET = [ // flying to the right: long tail, bright head
  "......................oo...",
  "........bbbbccccyyyyywwww..",
  "bbbbbccccccyyyyyyyywwwwwww.",
  "........bbbbccccyyyyywwwww.",
  "..................ooyywww..",
];

const between = ([low, high]) => low + Math.random() * (high - low);

function skyPicture(rows) {
  const dots = rows.flatMap((row, y) => [...row].map((c, x) =>
    c === "." ? "" : `<rect x="${x}" y="${y}" width="1" height="1" fill="${SKY_COLORS[c]}"/>`));
  const box = document.createElement("div");
  box.className = "flyer";
  box.innerHTML = `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" width="${rows[0].length * SKY.pixel}" shape-rendering="crispEdges">${dots.join("")}</svg>`;
  document.body.append(box);
  return box;
}

// Fly from just off one side to just off the other, climbing or dropping on the
// way. "turn" points the picture along its path (comets) or just tips it (UFOs).
function crossScreen(rows, seconds, turn) {
  const margin = rows[0].length * SKY.pixel;
  const leftward = Math.random() < 0.5;
  const downward = Math.random() < 0.5;
  const high = between([0, 0.2]) * innerHeight;
  const low = between([0.75, 0.95]) * innerHeight;
  const from = [leftward ? innerWidth + margin : -margin, downward ? high : low];
  const to = [leftward ? -margin : innerWidth + margin, downward ? low : high];
  const angle = turn(Math.atan2(to[1] - from[1], to[0] - from[0]) * 180 / Math.PI, leftward);
  const box = skyPicture(rows);
  const at = ([x, y]) => ({ transform: `translate(${x}px, ${y}px) rotate(${angle}deg)` });
  box.animate([at(from), at(to)], { duration: seconds * 1000, fill: "both" })
    .onfinish = () => box.remove();
}

const comet = () => crossScreen(COMET, SKY.cometSeconds, (path) => path);
const ufo = () => crossScreen(UFO, SKY.ufoSeconds, (path, leftward) => (leftward ? -15 : 15));

// keep sending them, waiting a random while between each
function every(range, send) {
  setTimeout(() => {
    if (!document.hidden) send();
    every(range, send);
  }, between(range) * 1000);
}

every(SKY.cometEvery, comet);
every(SKY.ufoEvery, ufo);
// one of each early, so they get noticed
setTimeout(ufo, 1500);
setTimeout(comet, 3000);

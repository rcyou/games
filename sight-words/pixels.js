// Pixel drawing: a tiny blocky alphabet and the alien. "#" is a lit pixel.
// Each letter is 5 pixels wide. Rows are separated by spaces.
// Capitals and numbers use rows 1-7. Small letters can hang into rows 8-9.
const FONT = (() => {
  const tall = { // rows 1-7
    A: ".###. #...# #...# ##### #...# #...# #...#",
    B: "####. #...# #...# ####. #...# #...# ####.",
    C: ".###. #...# #.... #.... #.... #...# .###.",
    D: "####. #...# #...# #...# #...# #...# ####.",
    E: "##### #.... #.... ####. #.... #.... #####",
    F: "##### #.... #.... ####. #.... #.... #....",
    G: ".###. #...# #.... #.### #...# #...# .###.",
    H: "#...# #...# #...# ##### #...# #...# #...#",
    I: ".###. ..#.. ..#.. ..#.. ..#.. ..#.. .###.",
    J: "..### ...#. ...#. ...#. ...#. #..#. .##..",
    K: "#...# #..#. #.#.. ##... #.#.. #..#. #...#",
    L: "#.... #.... #.... #.... #.... #.... #####",
    M: "#...# ##.## #.#.# #.#.# #...# #...# #...#",
    N: "#...# ##..# #.#.# #..## #...# #...# #...#",
    O: ".###. #...# #...# #...# #...# #...# .###.",
    P: "####. #...# #...# ####. #.... #.... #....",
    Q: ".###. #...# #...# #...# #.#.# #..#. .##.#",
    R: "####. #...# #...# ####. #.#.. #..#. #...#",
    S: ".#### #.... #.... .###. ....# ....# ####.",
    T: "##### ..#.. ..#.. ..#.. ..#.. ..#.. ..#..",
    U: "#...# #...# #...# #...# #...# #...# .###.",
    V: "#...# #...# #...# #...# #...# .#.#. ..#..",
    W: "#...# #...# #...# #.#.# #.#.# #.#.# .#.#.",
    X: "#...# #...# .#.#. ..#.. .#.#. #...# #...#",
    Y: "#...# #...# .#.#. ..#.. ..#.. ..#.. ..#..",
    Z: "##### ....# ...#. ..#.. .#... #.... #####",
    b: "#.... #.... ####. #...# #...# #...# ####.",
    d: "....# ....# .#### #...# #...# #...# .####",
    f: "..##. .#... ####. .#... .#... .#... .#...",
    h: "#.... #.... ####. #...# #...# #...# #...#",
    i: "..#.. ..... .##.. ..#.. ..#.. ..#.. .###.",
    k: "#.... #.... #..#. #.#.. ##... #.#.. #..#.",
    l: ".##.. ..#.. ..#.. ..#.. ..#.. ..#.. .###.",
    t: ".#... .#... ####. .#... .#... .#... ..##.",
    0: ".###. #...# #..## #.#.# ##..# #...# .###.",
    1: "..#.. .##.. ..#.. ..#.. ..#.. ..#.. .###.",
    2: ".###. #...# ....# ..##. .#... #.... #####",
    3: "####. ....# ....# .###. ....# ....# ####.",
    4: "...#. ..##. .#.#. #..#. ##### ...#. ...#.",
    5: "##### #.... ####. ....# ....# #...# .###.",
    6: ".###. #.... #.... ####. #...# #...# .###.",
    7: "##### ....# ...#. ..#.. .#... .#... .#...",
    8: ".###. #...# #...# .###. #...# #...# .###.",
    9: ".###. #...# #...# .#### ....# ....# .###.",
    "♥": ".#.#. #.#.# #...# #...# .#.#. ..#.. .....",
    "*": "..... ....# ...## #.##. ###.. .#... .....",
    "!": "..#.. ..#.. ..#.. ..#.. ..#.. ..... ..#..",
    ":": "..... ..#.. ..... ..... ..... ..#.. .....",
    "'": "..#.. ..#.. ..... ..... ..... ..... .....",
    ".": "..... ..... ..... ..... ..... ..... ..#..",
    ",": "..... ..... ..... ..... ..... ..#.. .#...",
    "(": "...#. ..#.. .#... .#... .#... ..#.. ...#.",
    ")": ".#... ..#.. ...#. ...#. ...#. ..#.. .#...",
  };
  const small = { // start on row 3
    a: ".###. ....# .#### #...# .####",
    c: ".###. #.... #.... #...# .###.",
    e: ".###. #...# ##### #.... .###.",
    g: ".#### #...# #...# .#### ....# .###.",
    j: "...#. ..... ...#. ...#. ...#. #..#. .##..",
    m: "##.#. #.#.# #.#.# #.#.# #.#.#",
    n: "####. #...# #...# #...# #...#",
    o: ".###. #...# #...# #...# .###.",
    p: "####. #...# #...# ####. #.... #....",
    q: ".#### #...# #...# .#### ....# ....#",
    r: "#.##. ##... #.... #.... #....",
    s: ".#### #.... .###. ....# ####.",
    u: "#...# #...# #...# #...# .####",
    v: "#...# #...# #...# .#.#. ..#..",
    w: "#...# #...# #.#.# #.#.# .#.#.",
    x: "#...# .#.#. ..#.. .#.#. #...#",
    y: "#...# #...# #...# .#### ....# .###.",
    z: "##### ...#. ..#.. .#... #####",
  };
  const font = {};
  for (const [c, rows] of Object.entries(tall)) font[c] = { top: 0, rows: rows.split(" ") };
  for (const [c, rows] of Object.entries(small)) {
    font[c] = { top: c === "j" ? 0 : 2, rows: rows.split(" ") };
  }
  return font;
})();

const square = (x, y) => `M${x} ${y}h1v1h-1z`;

// Words as pixels. The CSS font-size sets how big they are.
// the big outline heart on the heart-words button
const HEART_ICON = (() => {
  const rows = [
    "..###...###..",
    ".#...#.#...#.",
    "#.....#.....#",
    "#...........#",
    "#...........#",
    ".#.........#.",
    "..#.......#..",
    "...#.....#...",
    "....#...#....",
    ".....#.#.....",
    "......#......",
  ];
  const path = rows.flatMap((row, y) =>
    [...row].map((dot, x) => (dot === "#" ? `M${x} ${y}h1v1h-1z` : ""))).join("");
  return `<svg class="heart-icon" viewBox="0 0 13 11" role="img" aria-label="heart words"
    shape-rendering="crispEdges"><path d="${path}" fill="#000"/></svg>`;
})();

function pixelText(text) {
  if (!text) return ""; // an eaten square has nothing to draw
  let path = "";
  [...text].forEach((c, i) => {
    FONT[c]?.rows.forEach((row, y) => {
      [...row].forEach((dot, x) => {
        if (dot === "#") path += square(i * 6 + x, FONT[c].top + y);
      });
    });
  });
  const width = text.length * 6 - 1;
  return `<svg class="px" viewBox="0 0 ${width} 9" role="img" aria-label="${text}"
    style="width:${width / 9}em" shape-rendering="crispEdges"><path d="${path}" fill="currentColor"/></svg>`;
}

// The alien. p purple, d dark purple, m mouth edge, w white, k black.
// Three pictures of him: mouth open, half closed and shut.
// One round body with a huge jaw. His jaws wrap around the square's word, ready to bite.
const ALIEN_PIXELS = {
  open: [
    ".........ddddd....dddd......",
    "........dwwwwwd..dwwwwd.....",
    "........dwwwkkd..dwwkkd.....",
    "........dwwwkkd..dwwkkd.....",
    "........dwwwwwd..dwwwwd.....",
    "........dwwwwwd...dddd......",
    ".........ddddd....dd........",
    "........ddppddpppddp........",
    ".....ddpppppppppppppppp.....",
    "...ddppppppppppppppppppppp..",
    "..ddppmmmmmmmmmmmmmmmmmmmmmm",
    ".dddmwww.www.www.www.www.www",
    "dddm..w...w...w...w...w...w.",
    "ddm.........................",
    "ddm.........................",
    "ddm.........................",
    "dddm........................",
    "dddm........................",
    "dddm........................",
    "dddm........................",
    "dddpm.....................mm",
    "dddppm..w...w...w...w...w.mp",
    "dddpppmwww.www.www.www.wwwpp",
    ".dddpppppmmmmmmmmmmmmmmmpppp",
    ".ddppppppppppppppppppppppppp",
    "..ddppppppppppppppppppppppp.",
    "...dddddddddddddddddddddd...",
    ".....dddddddddddddddddd.....",
    "........dddddddddddd........",
    ".........dd........m........",
    ".........ddddd.....mmm......",
  ],
  half: [
    "............................",
    "............................",
    ".........ddddd....dddd......",
    "........dwwwwwd..dwwwwd.....",
    "........dwwwkkd..dwwkkd.....",
    "........dwwwkkd..dwwkkd.....",
    "........dwwwwwd..dwwwwd.....",
    "........dwwwwwd...dddd......",
    ".........ddddd....dd........",
    "........ddppddpppddp........",
    ".....ddpppppppppppppppp.....",
    "...ddppppppppppppppppppppp..",
    "..ddppmmmmmmmmmmmmmmmmmmmmmm",
    "ddddmwww.www.www.www.www.www",
    "dddm..w...w...w...w...w...w.",
    "dddpm.....................mm",
    "dddpm.....................mm",
    "dddpm.....................mm",
    "dddpm.....................mm",
    "dddppm..w...w...w...w...w.mp",
    "dddpppmwww.www.www.www.wwwpp",
    "ddddpppppmmmmmmmmmmmmmmmpppp",
    "dddppppppppppppppppppppppppp",
    ".dddpppppppppppppppppppppppp",
    ".ddppppppppppppppppppppppppp",
    "..ddppppppppppppppppppppppp.",
    "...dddddddddddddddddddddd...",
    ".....dddddddddddddddddd.....",
    "........dddddddddddd........",
    ".........dd........m........",
    ".........ddddd.....mmm......",
  ],
  shut: [
    ".........ddddd....dddd......",
    "........dwwwwwd..dwwwwd.....",
    "........dwwwkkd..dwwkkd.....",
    "........dwwwkkd..dwwkkd.....",
    "........dwwwwwd..dwwwwd.....",
    "........dwwwwwd...dddd......",
    ".........ddddd....dd........",
    "........ddppddpppddp........",
    ".....ddpppppppppppppppp.....",
    "...ddppppppppppppppppppppp..",
    "..ddpppppppppppppppppppppppp",
    ".dddpppppppppppppppppppppppp",
    "dddwwwwwwwwwwwwwwwwwwwwwwwww",
    "ddmkwwwkwwwkwwwkwwwkwwwkwwwk",
    "ddmpkwkpkwkpkwkpkwkpkwkpkwkp",
    "ddmppkpppkpppkpppkpppkpppkpp",
    "dddppppppppppppppppppppppppp",
    "dddppppppppppppppppppppppppp",
    "dddppppppppppppppppppppppppp",
    "dddppppppppppppppppppppppppp",
    "dddppppppppppppppppppppppppp",
    "dddppppppppppppppppppppppppp",
    "dddppppppppppppppppppppppppp",
    ".dddpppppppppppppppppppppppp",
    ".ddppppppppppppppppppppppppp",
    "..ddppppppppppppppppppppppp.",
    "...dddddddddddddddddddddd...",
    ".....dddddddddddddddddd.....",
    "........dddddddddddd........",
    ".........dd........m........",
    ".........ddddd.....mmm......",
  ],
};
const ALIEN_COLORS = { p: "#a35cf0", d: "#5b21a8", m: "#2a0a4a", w: "#ffffff", k: "#111111" };

function pixelPart(rows, top, name) {
  const paths = Object.entries(ALIEN_COLORS).map(([key, color]) => {
    let path = "";
    rows.forEach((row, y) => {
      [...row].forEach((dot, x) => { if (dot === key) path += square(x, top + y); });
    });
    return path && `<path d="${path}" fill="${color}"/>`;
  }).join("");
  return `<g class="${name}">${paths}</g>`;
}

// The viewBox leaves space around him, and its middle is the middle of his
// mouth, so a word centered in the square is also centered in the mouth.
const ALIEN = `<svg class="alien" viewBox="-1 -1 33 36" aria-label="purple alien" shape-rendering="crispEdges">
  ${pixelPart(ALIEN_PIXELS.open, 0, "open")}
  ${pixelPart(ALIEN_PIXELS.half, 0, "half")}
  ${pixelPart(ALIEN_PIXELS.shut, 0, "shut")}
</svg>`;

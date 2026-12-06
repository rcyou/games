// ===== SETTINGS: change these when someone has a new idea =====
const SETTINGS = {
  cols: 7,              // squares across
  rows: 4,              // squares down
  matchesPerRound: 7,   // how many words to eat in each round

  lettersPerGame: 4,    // each new game picks this many letters

  // One round for each letter, plus heart words ("♥"): words you have
  // to know by heart. He picks which round to play next.
  rounds: {
    c: ["cat", "can", "cup", "cap", "car", "cow", "cut", "cub"],
    d: ["dog", "dad", "dig", "dot", "doll", "duck", "desk", "drum"],
    m: ["mom", "map", "mud", "man", "mop", "milk", "moon", "mug"],
    b: ["bat", "bed", "bus", "bug", "box", "ball", "bell", "bird"],
    p: ["pig", "pan", "pen", "pot", "pup", "park", "pie", "pin"],
    g: ["gum", "gas", "got", "goat", "gate", "girl", "game", "gift"],
    h: ["hat", "hen", "hop", "hut", "ham", "hand", "hill", "hog"],
    s: ["sun", "sit", "sad", "sip", "sock", "star", "sled", "soap"],
    "♥": [
      "the", "a", "I", "you", "your", "they", "who", "he", "me",
      "is", "was", "are", "have", "do", "to", "said", "says",
      "and", "of", "see",
    ],
  },

  // Extra words to leave alone. Ones that start with a letter being
  // played are skipped automatically.
  otherWords: [
    "sun", "hat", "pig", "fox", "red", "top", "net", "pen", "fish", "frog",
    "jet", "leg", "nut", "web", "tree", "star", "ship", "run", "sit", "hop",
    "ten", "yes", "wet", "lip", "kite", "jam", "fan", "log", "hen", "ant",
    "van", "zip", "rat", "win", "nest", "wig",
  ],

  chompTime: 800,       // how long eating takes, in thousandths of a second
  chomps: 3,            // how many bites in that time
  sound: true,          // false turns the sounds off
  soundVolume: 0.2,     // 0 is silent, 0.5 is loud
  yuckDelay: 0.1,       // seconds after biting before the "boing"
  yumNotes: [392, 523, 784], // pitches of the happy blips, low to high
  maxStrikes: 3,        // wrong words allowed before the round starts over
  oopsMessage: "Oops! That's a strike.",
  loseMessage: "Oh no, 3 strikes!\nLet's try again!",
  pickMessage: "Pick a letter!",
  roundMessage: "Yum! You did it!",
  winMessage: "You win!",
};

// ===== GAME =====
const gridBox = document.getElementById("grid");
const lettersBox = document.getElementById("letters");
const goal = document.getElementById("goal");
const messageBox = document.getElementById("message");
let letters = []; // this game's rounds: some letters, then the heart
gridBox.style.setProperty("--cols", SETTINGS.cols);
gridBox.style.setProperty("--chomps", SETTINGS.chomps);
gridBox.style.setProperty("--bite", `${SETTINGS.chompTime / SETTINGS.chomps}ms`);

// round is the letter being played (null while picking one);
// pick is the letter block the marker is on; done holds the finished rounds
let round, pick, words, here, busy, won, timer;
const done = new Set();
let strikes = 0;      // wrong words eaten this round
let facingLeft = false; // he looks the way he last moved sideways

const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const matches = (word) => round !== null && SETTINGS.rounds[letters[round]].includes(word);

// New letters each game: half are ones he did not get last time.
// The browser remembers them, so reloading changes them too.
function pickLetters() {
  const all = Object.keys(SETTINGS.rounds).filter((key) => key !== "♥");
  let last = [];
  try { last = JSON.parse(localStorage.getItem("lastLetters")) ?? []; } catch {}
  const fresh = shuffle(all.filter((l) => !last.includes(l)));
  const old = shuffle(all.filter((l) => last.includes(l)));
  const count = SETTINGS.lettersPerGame;
  const half = Math.ceil(count / 2);
  const picked = [...fresh.slice(0, half), ...old, ...fresh.slice(half)].slice(0, count);
  try { localStorage.setItem("lastLetters", JSON.stringify(picked)); } catch {}
  return [...shuffle(picked), "♥"];
}

function startGame() {
  letters = pickLetters();
  done.clear();
  won = false;
  pick = 0;
  choose();
}

// the screen for picking a letter
function choose() {
  clearTimeout(timer);
  round = null;
  busy = false;
  words = Array(SETTINGS.cols * SETTINGS.rows).fill("");
  // put the marker on a letter that still needs doing
  while (done.has(pick) && done.size < letters.length) pick = (pick + 1) % letters.length;
  draw();
  showMessage(SETTINGS.pickMessage + "\nArrows, then space");
}

function startRound(number) {
  clearTimeout(timer);
  round = number;
  strikes = 0;
  pick = number;
  won = false;
  busy = false;
  const good = shuffle(SETTINGS.rounds[letters[round]]).slice(0, SETTINGS.matchesPerRound);
  const others = shuffle(SETTINGS.otherWords
    .filter((word) => !letters.includes(word[0]))).slice(0, SETTINGS.cols * SETTINGS.rows - good.length);
  words = shuffle([...good, ...others]);
  // start near the middle
  here = Math.floor((SETTINGS.rows - 1) / 2) * SETTINGS.cols + Math.floor((SETTINGS.cols - 1) / 2);
  messageBox.hidden = true;
  draw();
}

function drawStrikes() {
  const box = document.getElementById("strikes");
  box.style.visibility = round === null ? "hidden" : "visible";
  box.innerHTML = pixelText("Strikes") + Array.from({ length: SETTINGS.maxStrikes },
    (_, i) => `<span class="strike">${i < strikes ? pixelText("X") : ""}</span>`).join("");
}

function draw() {
  drawStrikes();
  goal.innerHTML = pixelText(round === null
    ? "Sight Words"
    : `${letters[round] === "♥" ? "Eat the ♥ words" : "Eat words that start with " + letters[round].toUpperCase()} (${words.filter(matches).length} left)`);

  lettersBox.replaceChildren(...letters.map((letter, i) => {
    const block = document.createElement("li");
    block.innerHTML = letter === "♥" ? HEART_ICON : pixelText(letter.toUpperCase());
    if (done.has(i)) {
      block.className = "done";
      block.insertAdjacentHTML("beforeend", `<span class="check">${pixelText("*")}</span>`);
    }
    if (i === (round ?? pick)) block.classList.add("now");
    block.addEventListener("click", () => (won ? startGame() : startRound(i)));
    return block;
  }));

  gridBox.replaceChildren(...words.map((word, i) => {
    const cell = document.createElement("div");
    const isHere = round !== null && i === here;
    cell.className = isHere ? "cell here" : "cell";
    cell.innerHTML = pixelText(word);
    if (isHere && facingLeft) cell.classList.add("left");
    if (isHere) cell.insertAdjacentHTML("beforeend", ALIEN);
    return cell;
  }));
}

function showMessage(text, seconds, then) {
  clearTimeout(timer);
  // each line of the message is drawn separately
  messageBox.innerHTML = text.split("\n").map(pixelText).join("<br>");
  messageBox.hidden = false;
  if (seconds) {
    timer = setTimeout(() => {
      messageBox.hidden = true;
      then?.();
    }, seconds * 1000);
  }
}

// ===== INPUT (a phone controller can call move/eat later) =====
function move(dx, dy) {
  if (round === null) { // picking a letter: any arrow steps through the blocks
    pick = (pick + dx + dy + letters.length) % letters.length;
    draw();
    return;
  }
  if (busy) return;
  if (dx) facingLeft = dx < 0;
  const { cols, rows } = SETTINGS;
  const x = (here % cols) + dx;
  const y = Math.floor(here / cols) + dy;
  if (x < 0 || y < 0 || x >= cols || y >= rows) return;
  here = y * cols + x;
  messageBox.hidden = true;
  draw();
}

function eat() {
  if (won) return startGame();
  if (round === null) return startRound(pick);
  if (busy || words[here] === "") return;
  // right or wrong, he eats it; a wrong word also costs a strike
  const wrong = !matches(words[here]);
  busy = true;
  words[here] = ""; // gulp: the word goes as the jaws snap shut
  if (wrong) strikes++;
  messageBox.hidden = true;
  draw();
  gridBox.children[here].classList.add("chomp");
  if (wrong) yuckSound(SETTINGS.yuckDelay);
  else yumSound();
  const playing = round;
  timer = setTimeout(() => {
    busy = false;

    if (strikes >= SETTINGS.maxStrikes) {
      busy = true;
      showMessage(SETTINGS.loseMessage, 2.5, () => startRound(playing));
      return;
    }
    if (words.some(matches)) {
      if (wrong) showMessage(SETTINGS.oopsMessage, 1.2);
      return;
    }

    done.add(playing);
    draw();
    if (done.size < letters.length) {
      busy = true;
      showMessage(SETTINGS.roundMessage, 2, choose);
    } else {
      won = true;
      showMessage(SETTINGS.winMessage + "\nSpace to play again");
    }
  }, SETTINGS.chompTime);
}

const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

window.addEventListener("keydown", (e) => {
  if (!ARROWS[e.key] && e.code !== "Space") return;
  e.preventDefault(); // stop the page scrolling
  if (e.repeat) return;
  if (e.code === "Space") eat();
  else if (!won) move(...ARROWS[e.key]);
});

// Esc goes back to picking a letter
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !won) choose();
});

document.getElementById("help").innerHTML = pixelText("Arrows move. Space eats. Esc: letters.");
startGame();

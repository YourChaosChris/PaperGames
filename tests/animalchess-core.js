// tests/animalchess-core.js - rules of Animal Chess (animalchess-core.js) and
// its computer opponent (animalchess-ai.js). AI_GAMES sets the number of
// computer games (default 100).
const path = require("path");
const C = require(path.join(__dirname, "..", "animalchess-core.js"));
const AI = require(path.join(__dirname, "..", "animalchess-ai.js"));

let failures = 0;
function check(name, ok) {
  console.log((ok ? "ok   " : "FAIL ") + name);
  if (!ok) failures++;
}

const R = C.RAT, CAT = 2, DOG = 3, WOLF = 4, LEO = 5, TIG = C.TIGER, LION = C.LION, ELE = C.ELEPHANT;
const at = C.at;

function state(pieces, turn) {
  const board = new Array(C.CELLS).fill(0);
  pieces.forEach(([r, c, v]) => { board[at(r, c)] = v; });
  return { board, turn: turn || "w", quiet: 0, seen: {}, over: false, result: null };
}
const has = (s, from, to) => C.legalMoves(s).some((m) => m.from === from && m.to === to);

// Setup
const start = C.createInitialState();
check("eight animals a side", C.count(start.board, "w") === 8 && C.count(start.board, "b") === 8);
check("white moves first", start.turn === "w");
check("board is point symmetric", start.board.every((v, i) => v === -start.board[C.CELLS - 1 - i] || (v === 0 && start.board[C.CELLS - 1 - i] === 0)));
check("twelve water squares", C.WATER.filter(Boolean).length === 12);
check("opening move count", C.legalMoves(start).length === 24);

// Captures by rank
for (let a = 1; a <= 8; a++) {
  for (let d = 1; d <= 8; d++) {
    const s = state([[2, 0, a], [1, 0, -d]]);
    const want = (a >= d) || (a === R && d === ELE);
    if (has(s, at(2, 0), at(1, 0)) !== want) check("rank " + a + " against " + d + " should be " + want, false);
  }
}
check("all 64 rank pairs checked", true);
check("own animal blocks", !has(state([[2, 0, DOG], [1, 0, CAT]]), at(2, 0), at(1, 0)));

// Water
check("rat enters water", has(state([[2, 1, R], [0, 0, -CAT]]), at(2, 1), at(3, 1)));
check("cat does not enter water", !has(state([[2, 1, CAT], [0, 0, -CAT]]), at(2, 1), at(3, 1)));
check("elephant does not enter water", !has(state([[2, 1, ELE], [0, 0, -CAT]]), at(2, 1), at(3, 1)));
check("water rat cannot take land elephant", !has(state([[3, 1, R], [2, 1, -ELE]]), at(3, 1), at(2, 1)));
check("land rat takes elephant", has(state([[1, 1, R], [2, 1, -ELE]]), at(1, 1), at(2, 1)));
check("land rat cannot take water rat", !has(state([[2, 1, R], [3, 1, -R]]), at(2, 1), at(3, 1)));
check("water rat cannot take land rat", !has(state([[3, 1, R], [2, 1, -R]]), at(3, 1), at(2, 1)));
check("water rat takes water rat", has(state([[3, 1, R], [4, 1, -R]]), at(3, 1), at(4, 1)));
check("rat steps out to an empty square", has(state([[3, 1, R], [0, 0, -CAT]]), at(3, 1), at(2, 1)));

// Jumps
[LION, TIG].forEach((a) => {
  const n = C.NAMES[a];
  check(n + " jumps down the river", has(state([[2, 1, a], [0, 0, -CAT]]), at(2, 1), at(6, 1)));
  check(n + " jumps across the river", has(state([[3, 0, a], [0, 0, -CAT]]), at(3, 0), at(3, 3)));
  check(n + " jump blocked by enemy rat", !has(state([[2, 1, a], [4, 1, -R]]), at(2, 1), at(6, 1)));
  check(n + " jump blocked by own rat", !has(state([[3, 0, a], [3, 2, R]]), at(3, 0), at(3, 3)));
  check(n + " jump captures lower rank", has(state([[2, 1, a], [6, 1, -LEO]]), at(2, 1), at(6, 1)));
  check(n + " jump cannot capture elephant", !has(state([[2, 1, a], [6, 1, -ELE]]), at(2, 1), at(6, 1)));
});
check("leopard does not jump", !has(state([[2, 1, LEO], [0, 0, -CAT]]), at(2, 1), at(6, 1)));
check("no diagonal step", !has(state([[2, 0, DOG], [0, 0, -CAT]]), at(2, 0), at(1, 1)));

// Traps and dens
check("any animal takes an enemy in its trap", has(state([[6, 3, CAT], [7, 3, -ELE]]), at(6, 3), at(7, 3)));
check("black takes white in a black trap", has(state([[2, 3, -R], [1, 3, LION]], "b"), at(2, 3), at(1, 3)));
check("own trap does not weaken", !has(state([[2, 3, CAT], [1, 3, -ELE]]), at(2, 3), at(1, 3)));
check("animal in enemy trap still captures higher only by rank", !has(state([[7, 3, -CAT], [6, 3, DOG]], "b"), at(7, 3), at(6, 3)));
check("no entering the own den", !has(state([[7, 3, DOG], [0, 0, -CAT]]), at(7, 3), C.DEN.w));
{
  const s = state([[0, 2, DOG], [5, 0, -CAT]]);
  const after = C.applyMove(s, { from: at(0, 2), to: C.DEN.b });
  check("entering the enemy den wins", after.over && after.result.winner === "w" && after.result.reason === "den");
}
{
  const after = C.applyMove(state([[2, 0, DOG], [1, 0, -CAT]]), { from: at(2, 0), to: at(1, 0) });
  check("taking the last animal wins", after.over && after.result.winner === "w" && after.result.reason === "all-captured");
}

// Draws
{
  let s = state([[8, 0, DOG], [0, 0, -DOG]]);
  const loop = [[at(8, 0), at(8, 1)], [at(0, 0), at(0, 1)], [at(8, 1), at(8, 0)], [at(0, 1), at(0, 0)]];
  let n = 0;
  while (!s.over && n < 40) { const [from, to] = loop[n % 4]; s = C.applyMove(s, { from, to }); n++; }
  check("third repetition is a draw", s.over && s.result.winner === null && s.result.reason === "repetition" && n === 9);
}
{
  const s = state([[8, 0, DOG], [0, 0, -DOG]]);
  s.quiet = C.QUIET_LIMIT - 1;
  const after = C.applyMove(s, { from: at(8, 0), to: at(8, 1) });
  check("50 moves each without capture is a draw", after.over && after.result.reason === "quiet");
}
{
  // Black's only animal, a cat in the corner, is shut in by two elephants.
  const after = C.applyMove(state([[0, 0, -CAT], [0, 1, ELE], [2, 0, ELE]]), { from: at(2, 0), to: at(1, 0) });
  check("no legal move is a draw", after.over && after.result.winner === null && after.result.reason === "no-moves");
}

// Computer: many games, every move legal, hard clearly beats easy.
let seed = 12345;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const GAMES = parseInt(process.env.AI_GAMES || "100", 10);
const tally = {};
let illegal = 0, slowest = 0, plies = 0;
const times = { 1: [], 2: [], 3: [] };

function play(whiteLevel, blackLevel) {
  let s = C.createInitialState();
  let n = 0;
  while (!s.over && n < 600) {
    const level = s.turn === "w" ? whiteLevel : blackLevel;
    const t = Date.now();
    const m = AI.chooseMove(s, level, rnd);
    const ms = Date.now() - t;
    times[level].push(ms);
    if (ms > slowest) slowest = ms;
    if (!m || !has(s, m.from, m.to)) { illegal++; return s; }
    s = C.applyMove(s, m);
    n++;
  }
  plies += n;
  return s;
}

// Most games are quick (easy and medium); a share is hard against easy.
const HARD_GAMES = Math.min(GAMES, 20);
let hardWins = 0, hardLosses = 0;
for (let g = 0; g < GAMES; g++) {
  const hardGame = g < HARD_GAMES;
  const strong = hardGame ? 3 : g % 2 ? 2 : 1;
  const weak = 1;
  const strongColor = g % 4 < 2 ? "w" : "b";
  const s = strongColor === "w" ? play(strong, weak) : play(weak, strong);
  if (!s.over) { check("game " + g + " ends", false); continue; }
  tally[s.result.reason] = (tally[s.result.reason] || 0) + 1;
  if (hardGame) {
    if (s.result.winner === strongColor) hardWins++;
    else if (s.result.winner !== null) hardLosses++;
  }
}
check(GAMES + " computer games without an illegal move", illegal === 0);
check("hard beats easy clearly (" + hardWins + " of " + HARD_GAMES + ", " + hardLosses + " lost)", hardWins >= Math.ceil(HARD_GAMES * 0.9));
const avg = (a) => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0;
console.log("game ends: " + JSON.stringify(tally) + ", half moves per game: " + Math.round(plies / GAMES));
console.log("time per move (ms): easy " + avg(times[1]) + ", medium " + avg(times[2]) + ", hard " + avg(times[3]) + ", slowest " + slowest);
check("no move takes longer than 5 s", slowest < 5000);

console.log(failures + " failures");
process.exit(failures ? 1 : 0);

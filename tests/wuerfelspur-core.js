#!/usr/bin/env node
// Dice Drift (wuerfelspur-core.js): the direction table, edges, used dots,
// crossing diagonals, a lost blocked step, win on the bottom row, stuck player,
// resign, and a simulation: every game ends and neither side wins clearly more
// often. 2000 games by default, SIM=20000 for the long run. No server or browser needed.
const path = require("path");
const Core = require(path.join(__dirname, "..", "wuerfelspur-core.js"));
const failures = [];
let checks = 0;
function check(ok, message) { checks++; if (!ok) failures.push(message); }

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// Table: mirror-symmetric, never up.
const T = Core.TABLE;
check(Object.keys(T).length === 6, "six faces");
check([1, 2, 3, 4, 5, 6].every((n) => T[n][1] >= 0), "no face goes up");
check([1, 2, 3, 4, 5, 6].filter((n) => T[n][0] === -1).length === [1, 2, 3, 4, 5, 6].filter((n) => T[n][0] === 1).length, "left and right equally often");
check(T[1].join() !== "0,1" || T[6].join() === "0,1", "table is our own, not the video's order");

// Start.
let s = Core.createInitialState();
check(s.cols === 7 && s.rows === 9 && s.turn === 0 && !s.result, "start 7 x 9, first player to roll");
check(s.pos[0].y === 0 && s.pos[1].y === 0 && s.pos[0].x !== s.pos[1].x, "different start dots, both on the top row");

// A normal step draws a line and passes the turn.
let t = Core.applyRoll(s, 3);
check(t.pos[0].x === 1 && t.pos[0].y === 1 && t.lines.length === 1 && t.turn === 1 && !t.last.blocked, "face 3 steps down");
check(s.lines.length === 0, "applyRoll does not change the old state");

// Edge: stay, turn passes, no line.
s = Core.createInitialState();
s.pos[0] = { x: 0, y: 3 };
t = Core.applyRoll(s, 1);
check(t.last.blocked && t.pos[0].x === 0 && t.lines.length === 0 && t.turn === 1, "step over the left edge is lost");
s.pos[0] = { x: 6, y: 3 };
t = Core.applyRoll(s, 5);
check(t.last.blocked, "step over the right edge is lost");

// A dot with a line (or a start) cannot be entered.
s = Core.createInitialState();
s.lines.push({ p: 1, x1: 2, y1: 2, x2: 2, y2: 3 });
s.pos[0] = { x: 1, y: 2 };
check(Core.applyRoll(s, 5).last.blocked, "cannot end on a dot that has a line");
s = Core.createInitialState();
s.pos[0] = { x: 4, y: 0 };
check(Core.applyRoll(s, 5).last.blocked, "cannot end on the other player's start dot");

// Crossing diagonals.
s = Core.createInitialState();
s.pos[0] = { x: 2, y: 2 };
s.lines.push({ p: 1, x1: 3, y1: 2, x2: 2, y2: 3 });   // the other diagonal of the cell
check(Core.applyRoll(s, 2).last.blocked === true, "a diagonal may not cross another diagonal");
s.lines = [];
check(Core.applyRoll(s, 2).last.blocked === false, "without it the diagonal is fine");

// Bottom row wins.
s = Core.createInitialState();
s.pos[0] = { x: 3, y: 7 };
t = Core.applyRoll(s, 3);
check(!t.result && t.turn === 1, "first player on the bottom row: the second still has a last roll");
let u = Core.applyRoll(t, 3);
check(u.result && u.result.winner === 0 && u.result.reason === "bottom", "the second misses the bottom row: the first wins");
check(Core.applyRoll(u, 3) === u, "no roll after the end");
t.pos[1] = { x: 5, y: 7 };
u = Core.applyRoll(t, 3);
check(u.result && u.result.winner === null && u.result.reason === "draw", "both reach the bottom row in the same round: draw");
s = Core.createInitialState();
s.turn = 1; s.pos[1] = { x: 5, y: 7 };
u = Core.applyRoll(s, 6);
check(u.result && u.result.winner === 1, "the second player can win too");

// Stuck: the next player has no free direction -> the one who rolled wins.
s = Core.createInitialState();
s.pos[1] = { x: 0, y: 3 };
s.lines.push({ p: 0, x1: 0, y1: 2, x2: 0, y2: 4 });        // a dummy line that marks (0,4)
s.lines.push({ p: 0, x1: 1, y1: 3, x2: 1, y2: 4 });        // marks (1,3) and (1,4)
check(Core.freeFaces(s, 1).length === 0, "pocket: no free face");
s.pos[0] = { x: 3, y: 3 };
t = Core.applyRoll(s, 3);
check(t.result && t.result.winner === 0 && t.result.reason === "stuck", "next player stuck: the roller wins");

// Resign.
check(Core.resign(Core.createInitialState(), 0).result.winner === 1, "resign: the other wins");

// Simulation.
const N = parseInt(process.env.SIM || "2000", 10);
const r = rng(12345);
let wins = [0, 0], draws = 0, over = 0, totalTurns = 0, stuck = 0;
for (let i = 0; i < N; i++) {
  let g = Core.createInitialState();
  let guard = 0;
  while (!g.result && guard++ < 500) g = Core.applyRoll(g, 1 + Math.floor(r() * 6));
  if (g.result) { over++; if (g.result.winner === null) draws++; else wins[g.result.winner]++; totalTurns += g.turns; if (g.result.reason === "stuck") stuck++; }
}
check(over === N, "every simulated game ends, " + over + "/" + N);
const share = wins[0] / (N - draws);
check(share > 0.46 && share < 0.54, "first player wins " + (share * 100).toFixed(1) + " % of the decided games (should be 46-54 %)");
check(draws / N < 0.2, "draws " + (draws / N * 100).toFixed(1) + " % (should be under 20 %)");
console.log("simulation " + N + " games: first player " + (share * 100).toFixed(1) + " %, mean rolls " + (totalTurns / N).toFixed(1) + ", stuck " + (stuck / N * 100).toFixed(1) + " %");

if (failures.length) failures.slice(0, 20).forEach((f) => console.log("FAIL " + f));
console.log(`=== WUERFELSPUR CORE: table, edges, used dots, crossing, bottom row, stuck, resign, simulation, ${checks} checks, ${failures.length} failures ===`);
process.exit(failures.length ? 1 : 0);

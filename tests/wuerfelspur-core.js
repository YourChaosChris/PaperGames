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

// Task 260: settings. Start points, size, side.
s = Core.createInitialState({ start: "inner" });
check(s.pos[0].x === 2 && s.pos[1].x === 4 && s.cols === 7 && s.rows === 9, "inner start points: columns 2 and 4");
s = Core.createInitialState({ size: "large" });
check(s.cols === 9 && s.rows === 13 && s.pos[0].x === 1 && s.pos[1].x === 7, "large board 9 x 13, outer starts 1 and 7");
s = Core.createInitialState({ size: "large", start: "inner", side: "right" });
check(s.pos[0].x === 5 && s.pos[1].x === 3 && s.turn === 0, "large inner, person on the right: solid line starts right and still begins");
for (const size of ["small", "large"]) for (const start of ["outer", "inner"]) {
  const c = Core.createInitialState({ size, start });
  check(c.pos[0].x + c.pos[1].x === c.cols - 1 && c.pos[0].x !== c.pos[1].x, size + " " + start + ": starts lie symmetrically");
}
check(Core.createInitialState({ start: "bogus", size: 5, moves: null }).cols === 7, "unknown settings fall back to the original game");

// Crossing diagonals allowed.
s = Core.createInitialState({ cross: true });
s.pos[0] = { x: 2, y: 2 };
s.lines.push({ p: 1, x1: 3, y1: 2, x2: 2, y2: 3 });
check(Core.applyRoll(s, 2).last.blocked === false, "crossing allowed: the diagonal may cross");
s.lines.push({ p: 1, x1: 3, y1: 3, x2: 3, y2: 4 });
check(Core.applyRoll(s, 2).last.blocked === true, "crossing allowed: a used dot is still blocked");

// An old saved state (no opts, no starts) plays as before.
s = Core.createInitialState();
delete s.opts; delete s.starts;
t = Core.applyRoll(s, 3);
check(t.pos[0].y === 1 && !t.last.blocked, "state without opts and starts still plays");
s.pos[0] = { x: 4, y: 0 };
check(Core.applyRoll(s, 5).last.blocked, "old state: the start dot of the other player stays blocked");

// Moves "choice".
s = Core.createInitialState({ moves: "choice" });
s.pos[0] = { x: 3, y: 3 };
t = Core.applyRoll(s, 2, 0);
check(t.pos[0].x === 2 && t.pos[0].y === 4 && t.last.step.join() === "-1,1", "choice, number 2, first step: down-left");
t = Core.applyRoll(s, 2, 1);
check(t.pos[0].x === 4 && t.pos[0].y === 4, "choice, number 2, second step: down-right");
t = Core.applyRoll(s, 3);
check(t.pos[0].x === 3 && t.pos[0].y === 2, "choice table: the 3 goes up");
t = Core.applyRoll(s, 5, 1);
check(t.pos[0].x === 4 && t.pos[0].y === 2, "choice, number 5: up-right");
t = Core.applyRoll(s, 4, 0);
check(t.pos[0].x === 2 && t.pos[0].y === 3, "choice, number 4: left (sideways)");
t = Core.applyRoll(s, 4, 1);
check(t.pos[0].x === 4 && t.pos[0].y === 3, "choice, number 4: right (sideways)");
const labels = [1, 2, 3, 4, 5, 6].map((n) => JSON.stringify(Core.CHOICE_TABLE[n]));
check(new Set(labels).size === 6 || labels.filter((l, i) => labels.indexOf(l) !== i).every((l) => l === JSON.stringify([[0, 1]])), "choice table: no two numbers show the same arrows (only the single down step repeats)");
s.lines.push({ p: 1, x1: 2, y1: 4, x2: 1, y2: 5 });
check(Core.choices(s, 0, 2).length === 1 && Core.choices(s, 0, 2)[0].i === 1, "one free step: only that one is offered");
t = Core.applyRoll(s, 2, 0);
check(t.pos[0].x === 4 && t.pos[0].y === 4, "a pick that is not free is replaced by the free step");
s.lines.push({ p: 1, x1: 4, y1: 4, x2: 5, y2: 5 });
check(Core.applyRoll(s, 2, 0).last.blocked, "no free step: the roll is lost");
s = Core.createInitialState({ moves: "choice" });
s.pos[0] = { x: 3, y: 3 };
check(Core.applyRoll(s, 2).pos[0].y === 4 && Core.aiPick(s, 0, Core.choices(s, 0, 5)).to.y === 2, "the computer's pick without a choice is legal and deterministic");
check(Core.aiPick(s, 0, Core.choices(s, 0, 2)).i === 0, "equal steps: the left one");
check(Core.freeFaces(Core.createInitialState({ moves: "choice" }), 0).length >= 4, "choice: free faces at the start");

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

// Every setting: the game ends and neither side wins clearly more often.
// SIM_EACH games per setting (default 2000, the same as SIM).
const EACH = parseInt(process.env.SIM_EACH || String(N), 10);
let configs = 0;
for (const size of ["small", "large"]) for (const start of ["outer", "inner"]) for (const cross of [false, true]) for (const moves of ["fixed", "choice"]) {
  configs++;
  const rr = rng(777 + configs);
  const w = [0, 0]; let dr = 0, ov = 0;
  for (let i = 0; i < EACH; i++) {
    let g = Core.createInitialState({ size, start, cross, moves });
    let guard = 0;
    while (!g.result && guard++ < 2000) g = Core.applyRoll(g, 1 + Math.floor(rr() * 6));
    if (g.result) { ov++; if (g.result.winner === null) dr++; else w[g.result.winner]++; }
  }
  const name = size + "/" + start + "/" + (cross ? "cross" : "nocross") + "/" + moves;
  check(ov === EACH, name + ": every game ends, " + ov + "/" + EACH);
  const dec = EACH - dr;
  const sh = w[0] / dec;
  // The first player's dots block the second one a little more often, so with
  // the fixed table and inner starts the first player wins up to about 57 %.
  const band = Math.max(0.08, 4 * Math.sqrt(0.25 / dec));
  check(Math.abs(sh - 0.5) < band, name + ": first player wins " + (sh * 100).toFixed(1) + " % of " + dec + " decided games");
  if (process.env.SIM_VERBOSE) console.log(name + " first " + (sh * 100).toFixed(1) + " % draws " + (dr / EACH * 100).toFixed(1) + " %");
}

if (failures.length) failures.slice(0, 20).forEach((f) => console.log("FAIL " + f));
console.log(`=== WUERFELSPUR CORE: table, edges, used dots, crossing, bottom row, stuck, resign, simulation, ${checks} checks, ${failures.length} failures ===`);
process.exit(failures.length ? 1 : 0);

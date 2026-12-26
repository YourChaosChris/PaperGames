#!/usr/bin/env node
// Zahlenfaden (task 284), no server or browser: 100 puzzles per level, each
// from a seed, the same seed gives the same puzzle, exactly one solution
// (checked with a much larger work limit than the generator uses), 1 at the
// start and the highest number at the end of the line; a wrong order, a
// skipped cell and a gap are not solved; taps draw, cut back and refuse.
const Z = require("../zahlenfaden-core.js");
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };
const COUNT = Number(process.env.COUNT) || 100;

check("four sizes, the old three unchanged", JSON.stringify(Z.SIZES) === JSON.stringify({ easy: 5, medium: 6, hard: 7, expert: 8 }));
for (const level of Z.LEVELS) {
  let marks = 0, slowest = 0;
  for (let seed = 1; seed <= COUNT; seed++) {
    const t0 = Date.now();
    const p = Z.generate(level, seed);
    slowest = Math.max(slowest, Date.now() - t0);
    marks += p.marks.length;
    const size = p.n * p.n;
    const r = Z.solve(p.n, p.marks, 2, 3000000);
    check(level + " " + seed + ": exactly one solution " + JSON.stringify([r.count, r.complete]), r.complete && r.count === 1);
    check(level + " " + seed + ": it is the drawn line", JSON.stringify(r.solution) === JSON.stringify(p.solution));
    check(level + " " + seed + ": 1 at the start, highest at the end", p.marks[0] === p.solution[0] && p.marks[p.marks.length - 1] === p.solution[size - 1]);
    check(level + " " + seed + ": every cell once", new Set(p.solution).size === size);
    const s = Z.newGame(level, seed);
    check(level + " " + seed + ": same seed, same puzzle", JSON.stringify(s.marks) === JSON.stringify(p.marks) && Z.valid(s));
    // Solve it by taps only.
    let g = s;
    for (let i = 1; i < size; i++) g = Z.tap(g, p.solution[i]).state;
    check(level + " " + seed + ": solved by taps", g.solved && Z.isSolved(g, g.path));
    check(level + " " + seed + ": a skipped cell is not solved", !Z.isSolved(g, g.path.slice(0, -1)));
    check(level + " " + seed + ": the line backwards is not solved", !Z.isSolved(g, g.path.slice().reverse()));
    const holed = g.path.slice(); holed[3] = holed[2];
    check(level + " " + seed + ": a cell twice is not solved", !Z.isSolved(g, holed));
  }
  console.log(level + ": " + COUNT + " puzzles " + Z.SIZES[level] + " x " + Z.SIZES[level] + ", " + (marks / COUNT).toFixed(1) + " numbers on average, slowest " + slowest + " ms");
}

// Order: with 2 and 3 swapped the drawn line is no solution.
{
  const p = Z.newGame("easy", 7);
  const swapped = Object.assign({}, p, { marks: p.marks.slice() });
  const a = swapped.marks[1]; swapped.marks[1] = swapped.marks[2]; swapped.marks[2] = a;
  check("numbers out of order are not solved", !Z.isSolved(swapped, p.solution));
}

// Taps: neighbour draws, a cell on the line cuts back, the rest is refused.
{
  const s = Z.newGame("medium", 3);
  let g = Z.tap(s, s.solution[1]).state;
  g = Z.tap(g, g.solution[2]).state;
  check("two taps, three cells", g.path.length === 3);
  const cut = Z.tap(g, g.path[0]);
  check("tap on the first cell cuts back", cut.ok && cut.state.path.length === 1);
  check("tap on the end changes nothing", !Z.tap(g, g.path[2]).ok);
  const far = Z.neighbours(g.n).map((_, i) => i).filter((c) => g.path.indexOf(c) < 0 && !Z.adjacent(g.n, g.path[2], c))[0];
  check("a far cell is refused", Z.tap(g, far).reason === "far");
  const h = Z.hint(g);
  check("hint names the next cell", h.keep === 3 && h.cell === g.solution[3]);
  const off = Object.assign({}, g, { path: [g.solution[0], Z.neighbours(g.n)[g.solution[0]].filter((c) => c !== g.solution[1])[0]] });
  check("hint points back to the last right cell", off.path[1] === undefined || (Z.hint(off).keep === 1 && Z.hint(off).cell === g.solution[0]));
  check("broken saves are refused", !Z.valid(Object.assign({}, s, { path: [99] })) && !Z.valid(Object.assign({}, s, { marks: [] })) && !Z.valid(null));
}

console.log("=== ZAHLENFADEN CORE: " + COUNT + " puzzles per level with one solution, taps, order, hint, saves, " + fails.length + " failure(s) ===");
process.exit(fails.length ? 1 : 0);

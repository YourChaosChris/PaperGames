#!/usr/bin/env node
// Line Guards (linienwaechter-core.js): placement counts, rule checks, and for
// each size at least 100 generated puzzles: connected areas, one solution, the
// stored solution is valid. No server or browser needed.
const path = require("path");
const Core = require(path.join(__dirname, "..", "linienwaechter-core.js"));
const failures = [];
let checks = 0;
function check(ok, message) { checks++; if (!ok) failures.push(message); }

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// Known counts of queen placements: 4, 92, 724.
check(Core.allPlacements(6).length === 4, "6 x 6 has 4 placements");
check(Core.allPlacements(8).length === 92, "8 x 8 has 92 placements");
check(Core.allPlacements(10).length === 724, "10 x 10 has 724 placements");

// Rules on a 4 x 4 board with 4 areas (rows as areas).
const rows4 = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15]];
const g = new Array(16).fill(0);
g[1] = 1; g[7] = 1;
check(Core.findConflicts(4, 4, rows4, g).size === 0, "knight apart is fine");
g[7] = 0; g[6] = 1;
check(Core.findConflicts(4, 4, rows4, g).has(1), "touching diagonal conflicts");
g[6] = 0; g[11] = 1;
check(Core.findConflicts(4, 4, rows4, g).has(11), "diagonal at distance 2 conflicts");
g[11] = 0; g[13] = 1;
check(Core.findConflicts(4, 4, rows4, g).has(13), "same column conflicts");
const sol4 = new Array(16).fill(0);
[1, 7, 8, 14].forEach((i) => { sol4[i] = 1; });
check(Core.isComplete(4, 4, rows4, sol4), "4 x 4 solution is complete");
sol4[14] = 0;
check(!Core.isComplete(4, 4, rows4, sol4), "three guards are not complete");

const PER_LEVEL = parseInt(process.env.PUZZLES || "100", 10);
for (const level of ["easy", "medium", "hard"]) {
  const n = Core.SIZES[level];
  const placements = Core.allPlacements(n);
  const r = rng(12345 + n);
  for (let k = 0; k < PER_LEVEL; k++) {
    const p = Core.generatePuzzle(level, r);
    if (!p) { check(false, level + " puzzle " + k + " not generated"); continue; }
    check(p.rows === n && p.cols === n && p.regions.length === n, level + " shape");
    const area = new Array(n * n).fill(-1);
    p.regions.forEach((cells, a) => cells.forEach((i) => { area[i] = a; }));
    check(area.every((a) => a >= 0), level + " every cell in an area");
    // Connected areas.
    const connected = p.regions.every((cells) => {
      const set = new Set(cells), seen = new Set([cells[0]]), stack = [cells[0]];
      while (stack.length) {
        const i = stack.pop(), c = i % n;
        [i - n, i + n, c > 0 ? i - 1 : -1, c < n - 1 ? i + 1 : -1].forEach((j) => {
          if (j >= 0 && j < n * n && set.has(j) && !seen.has(j)) { seen.add(j); stack.push(j); }
        });
      }
      return seen.size === cells.length;
    });
    check(connected, level + " areas connected");
    check(Core.countSolutions(n, placements, area) === 1, level + " exactly one solution");
    check(Core.isComplete(n, n, p.regions, p.solution), level + " stored solution valid");
  }
}

if (failures.length) {
  console.error("FAIL (" + failures.length + " of " + checks + " checks):\n" + failures.slice(0, 20).join("\n"));
  process.exit(1);
}
console.log("linienwaechter-core: " + checks + " checks passed");

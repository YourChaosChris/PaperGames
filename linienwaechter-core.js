// linienwaechter-core.js
// Line Guards: an N x N board is cut into N connected colour areas. Put
// exactly one guard in every area so that no two guards stand in the same
// row, column or diagonal (at any distance). Every puzzle has one solution.
// Grid values: 0 empty, 1 guard.

const LinienwaechterCore = (function () {
  const SIZES = { easy: 6, medium: 8, hard: 10 };

  function shuffled(list, rng) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Every placement of n guards, one per row and column, none on a shared
  // diagonal: perm[r] = column of the guard in row r.
  function allPlacements(n) {
    const out = [];
    const perm = [];
    const cols = new Array(n).fill(false);
    const d1 = new Array(2 * n).fill(false);
    const d2 = new Array(2 * n).fill(false);
    (function place(r) {
      if (r === n) { out.push(perm.slice()); return; }
      for (let c = 0; c < n; c++) {
        if (cols[c] || d1[r + c] || d2[r - c + n]) continue;
        cols[c] = d1[r + c] = d2[r - c + n] = true;
        perm[r] = c;
        place(r + 1);
        cols[c] = d1[r + c] = d2[r - c + n] = false;
      }
    })(0);
    return out;
  }

  // Grow n connected areas, each from one guard cell of the given placement.
  function growAreas(n, perm, rng) {
    const area = new Array(n * n).fill(-1);
    const frontier = [];
    for (let r = 0; r < n; r++) {
      area[r * n + perm[r]] = r;
      frontier.push(r * n + perm[r]);
    }
    let left = n * n - n;
    while (left > 0) {
      const k = Math.floor(rng() * frontier.length);
      const i = frontier[k];
      const r = Math.floor(i / n), c = i % n;
      const open = [];
      if (r > 0 && area[i - n] < 0) open.push(i - n);
      if (r < n - 1 && area[i + n] < 0) open.push(i + n);
      if (c > 0 && area[i - 1] < 0) open.push(i - 1);
      if (c < n - 1 && area[i + 1] < 0) open.push(i + 1);
      if (!open.length) { frontier.splice(k, 1); continue; }
      const j = open[Math.floor(rng() * open.length)];
      area[j] = area[i];
      frontier.push(j);
      left--;
    }
    const regions = [];
    for (let a = 0; a < n; a++) regions.push([]);
    area.forEach((a, i) => regions[a].push(i));
    return { area, regions };
  }

  // How many placements put exactly one guard in every area (stops at 2).
  function countSolutions(n, placements, area) {
    let found = 0;
    for (const perm of placements) {
      const seen = new Array(n).fill(false);
      let ok = true;
      for (let r = 0; r < n && ok; r++) {
        const a = area[r * n + perm[r]];
        if (seen[a]) ok = false; else seen[a] = true;
      }
      if (ok && ++found > 1) return found;
    }
    return found;
  }

  const placementCache = {};
  function placementsFor(n) {
    if (!placementCache[n]) placementCache[n] = allPlacements(n);
    return placementCache[n];
  }

  function generatePuzzle(difficulty, rng) {
    const random = rng || Math.random;
    const n = SIZES[difficulty] || SIZES.medium;
    const placements = placementsFor(n);
    for (let attempt = 0; attempt < 20000; attempt++) {
      const perm = placements[Math.floor(random() * placements.length)];
      const { area, regions } = growAreas(n, perm, random);
      if (countSolutions(n, placements, area) === 1) {
        const solution = new Array(n * n).fill(0);
        perm.forEach((c, r) => { solution[r * n + c] = 1; });
        return { rows: n, cols: n, regions: shuffled(regions, random), solution };
      }
    }
    return null;
  }

  // Cells that break a rule: two guards sharing a row, column, diagonal or
  // area. `regions` is a list of cell-index lists.
  function findConflicts(rows, cols, regions, grid) {
    const bad = new Set();
    const guards = [];
    grid.forEach((v, i) => { if (v) guards.push(i); });
    const areaOf = new Array(grid.length).fill(-1);
    regions.forEach((cells, a) => cells.forEach((i) => { areaOf[i] = a; }));
    for (let x = 0; x < guards.length; x++) {
      for (let y = x + 1; y < guards.length; y++) {
        const a = guards[x], b = guards[y];
        const ra = Math.floor(a / cols), ca = a % cols;
        const rb = Math.floor(b / cols), cb = b % cols;
        if (ra === rb || ca === cb || Math.abs(ra - rb) === Math.abs(ca - cb) || areaOf[a] === areaOf[b]) {
          bad.add(a); bad.add(b);
        }
      }
    }
    return bad;
  }

  function isComplete(rows, cols, regions, grid) {
    const total = grid.reduce((s, v) => s + (v ? 1 : 0), 0);
    return total === regions.length && findConflicts(rows, cols, regions, grid).size === 0;
  }

  return { SIZES, allPlacements, generatePuzzle, countSolutions, findConflicts, isComplete };
})();

if (typeof module !== "undefined") module.exports = LinienwaechterCore;

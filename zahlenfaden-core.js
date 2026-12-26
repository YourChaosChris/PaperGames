// zahlenfaden-core.js
// Rules of "Zahlenfaden" (en "Number Thread"), without any DOM.
//
// A square grid with some numbered cells. One line starts in cell 1, goes
// from cell to neighbouring cell (up, down, left, right), meets the numbers
// in rising order, ends in the highest number and goes through every cell
// exactly once. The generator (task 284) builds a random line from a seed,
// numbers cells along it and takes numbers away while there is still only
// one solution. No walls: a puzzle that needs more help gets more numbers.

const ZahlenfadenCore = (() => {
  const SIZES = { easy: 5, medium: 6, hard: 7, expert: 8 };
  const LEVELS = ["easy", "medium", "hard", "expert"];
  // Fewest numbers left on the board (more numbers, easier).
  const MIN_MARKS = { easy: 9, medium: 9, hard: 10, expert: 12 };
  // Work limit of one uniqueness test: a test that runs into it counts as
  // "not unique", so the number stays (keeps slow devices fast).
  const NODE_LIMIT = 20000;

  function random(seed) {
    let a = (seed >>> 0) || 1;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const cache = {};
  function neighbours(n) {
    if (cache[n]) return cache[n];
    const out = [];
    for (let i = 0; i < n * n; i++) {
      const r = Math.floor(i / n), c = i % n;
      const list = [];
      if (r > 0) list.push(i - n);
      if (c > 0) list.push(i - 1);
      if (c < n - 1) list.push(i + 1);
      if (r < n - 1) list.push(i + n);
      out.push(list);
    }
    return (cache[n] = out);
  }

  function adjacent(n, a, b) {
    return neighbours(n)[a].indexOf(b) >= 0;
  }

  // A random line through every cell: start with a snake and "backbite"
  // many times (join an end to a neighbour, turn the loose piece round).
  function randomPath(n, rng) {
    const nb = neighbours(n);
    let path = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) path.push(r * n + (r % 2 ? n - 1 - c : c));
    }
    for (let k = 0; k < n * n * 30; k++) {
      if (rng() < 0.5) path.reverse();
      const end = path[path.length - 1];
      const to = nb[end][Math.floor(rng() * nb[end].length)];
      const at = path.indexOf(to);
      if (at >= path.length - 2) continue;
      path = path.slice(0, at + 1).concat(path.slice(at + 1).reverse());
    }
    return path;
  }

  // Counts the solutions of a numbered grid, up to `max`.
  // { count, complete, solution }: complete is false when the work limit hit.
  function solve(n, marks, max, limit) {
    const size = n * n;
    const nb = neighbours(n);
    const number = new Array(size).fill(0);
    marks.forEach((cell, i) => { number[cell] = i + 1; });
    const last = marks[marks.length - 1];
    const used = new Uint8Array(size);
    const path = [marks[0]];
    used[marks[0]] = 1;
    const seen = new Int32Array(size);
    const stack = new Int32Array(size);
    let stamp = 0, nodes = 0, count = 0, complete = true, solution = null;

    // Every free cell must still be reachable, and no free cell but the
    // last one may become a dead end.
    function viable(at) {
      let free = size - path.length;
      let first = -1, ends = 0;
      for (let i = 0; i < size; i++) {
        if (used[i]) continue;
        first = i;
        let deg = 0;
        const list = nb[i];
        for (let k = 0; k < list.length; k++) {
          if (!used[list[k]] || list[k] === at) deg++;
        }
        if (deg === 0) return false;
        if (deg === 1 && i !== last && ++ends > 0) return false;
      }
      if (first < 0) return true;
      stamp++;
      let top = 0, reached = 0;
      stack[top++] = first;
      seen[first] = stamp;
      while (top) {
        const i = stack[--top];
        reached++;
        const list = nb[i];
        for (let k = 0; k < list.length; k++) {
          const j = list[k];
          if (!used[j] && seen[j] !== stamp) { seen[j] = stamp; stack[top++] = j; }
        }
      }
      return reached === free;
    }

    function walk(at, next) {
      if (count >= max || !complete) return;
      if (path.length === size) {
        if (at === last) { count++; if (!solution) solution = path.slice(); }
        return;
      }
      if (++nodes > limit) { complete = false; return; }
      const list = nb[at];
      for (let k = 0; k < list.length; k++) {
        const to = list[k];
        if (used[to]) continue;
        const num = number[to];
        if (num && num !== next) continue;
        if (to === last && path.length !== size - 1) continue;
        used[to] = 1;
        path.push(to);
        if (path.length === size || viable(to)) walk(to, num ? next + 1 : next);
        path.pop();
        used[to] = 0;
      }
    }

    walk(marks[0], 2);
    return { count: count, complete: complete, solution: solution, nodes: nodes };
  }

  function unique(n, marks) {
    const r = solve(n, marks, 2, NODE_LIMIT);
    return r.complete && r.count === 1;
  }

  function marksAt(path, positions) {
    return positions.slice().sort((a, b) => a - b).map((p) => path[p]);
  }

  // The numbered cells for a line: start dense, then take numbers away in a
  // random order while the solution stays the only one.
  function thin(n, path, rng, min) {
    const size = n * n;
    let step = 3;
    let positions = [];
    while (step >= 1) {
      positions = [];
      for (let p = 0; p < size - 1; p += step) positions.push(p);
      positions.push(size - 1);
      if (unique(n, marksAt(path, positions))) break;
      step--;
    }
    const order = positions.slice(1, -1);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
    for (let i = 0; i < order.length && positions.length > min; i++) {
      const rest = positions.filter((p) => p !== order[i]);
      if (unique(n, marksAt(path, rest))) positions = rest;
    }
    return marksAt(path, positions);
  }

  function generate(level, seed) {
    const lv = LEVELS.indexOf(level) >= 0 ? level : "easy";
    const n = SIZES[lv];
    const rng = random(seed);
    const path = randomPath(n, rng);
    return { level: lv, seed: seed >>> 0, n: n, marks: thin(n, path, rng, MIN_MARKS[lv]), solution: path };
  }

  function newGame(level, seed) {
    const p = generate(level, seed);
    return { game: "zahlenfaden", level: p.level, seed: p.seed, n: p.n, marks: p.marks, solution: p.solution, path: [p.marks[0]], solved: false };
  }

  // The number printed on a cell, 0 for none.
  function numberAt(s, cell) {
    return s.marks.indexOf(cell) + 1;
  }

  // The next number the line has to reach.
  function nextNumber(s) {
    let next = 1;
    while (next <= s.marks.length && s.path.indexOf(s.marks[next - 1]) >= 0) next++;
    return next;
  }

  // Why the line cannot go on to this neighbour: "" (it can), "far",
  // "order" (a number out of turn) or "end" (the last number too early).
  function blocked(s, cell) {
    const end = s.path[s.path.length - 1];
    if (!adjacent(s.n, end, cell)) return "far";
    const num = numberAt(s, cell);
    if (num && num !== nextNumber(s)) return "order";
    if (num === s.marks.length && s.path.length !== s.n * s.n - 1) return "end";
    return "";
  }

  // A tap on a cell: on the line it cuts the line back to that cell, next to
  // the end it draws on. Returns { state, ok, reason }.
  function tap(s, cell) {
    if (s.solved) return { state: s, ok: false, reason: "solved" };
    const at = s.path.indexOf(cell);
    if (at >= 0) {
      if (at === s.path.length - 1) return { state: s, ok: false, reason: "here" };
      return { state: Object.assign({}, s, { path: s.path.slice(0, at + 1) }), ok: true, reason: "" };
    }
    const why = blocked(s, cell);
    if (why) return { state: s, ok: false, reason: why };
    const path = s.path.concat(cell);
    return { state: Object.assign({}, s, { path: path, solved: isSolved(s, path) }), ok: true, reason: "" };
  }

  // Every cell once, neighbour to neighbour, numbers in order, from 1 to the
  // highest number.
  function isSolved(s, path) {
    const size = s.n * s.n;
    if (path.length !== size || new Set(path).size !== size) return false;
    if (path[0] !== s.marks[0] || path[size - 1] !== s.marks[s.marks.length - 1]) return false;
    for (let i = 1; i < size; i++) if (!adjacent(s.n, path[i - 1], path[i])) return false;
    let at = -1;
    return s.marks.every((cell) => { const p = path.indexOf(cell); const ok = p > at; at = p; return ok; });
  }

  // { keep, cell }: how much of the line is right, and the cell that comes
  // after that part. keep < path.length means the line went wrong there.
  function hint(s) {
    let keep = 0;
    while (keep < s.path.length && s.path[keep] === s.solution[keep]) keep++;
    return { keep: keep, cell: keep < s.path.length ? s.solution[keep - 1] : s.solution[keep] };
  }

  function valid(s) {
    if (!s || s.game !== "zahlenfaden" || LEVELS.indexOf(s.level) < 0 || s.n !== SIZES[s.level]) return false;
    const size = s.n * s.n;
    const cells = (list) => Array.isArray(list) && list.length > 0 && list.every((c) => Number.isInteger(c) && c >= 0 && c < size) && new Set(list).size === list.length;
    return cells(s.marks) && cells(s.path) && cells(s.solution) && s.solution.length === size && s.path[0] === s.marks[0];
  }

  return { SIZES, LEVELS, random, neighbours, adjacent, randomPath, solve, generate, newGame, numberAt, nextNumber, blocked, tap, isSolved, hint, valid };
})();

if (typeof module !== "undefined") module.exports = ZahlenfadenCore;

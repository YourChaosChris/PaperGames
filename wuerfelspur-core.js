// wuerfelspur-core.js
// Rules engine for Dice Drift (Wuerfelspur), no DOM.
// A grid of dots, COLS wide and ROWS high. Two players start on the top row
// and take turns: roll the die, draw one line from your last dot one step in
// the direction the table gives for that number. Whoever first reaches the
// bottom row wins. Own rules: the table is mirror-symmetric (left and right
// equally likely); a line may not end on a dot that already has a line (or a
// start) and may not cross another diagonal; a blocked step is lost (you
// stay). A player with no free direction at all is stuck and loses, so every
// game ends. The first player to reach the bottom row does not win at once:
// the second player gets one last roll, so both have rolled equally often
// (both on the bottom row = draw; see tests/wuerfelspur-core.js for the simulation).
// Settings (task 260, all optional, a missing one means the original game):
// start points outer/inner, diagonals may cross, board size small 7 x 9 or
// large 9 x 13, the side the person plays, and moves "choice" (some numbers
// let the roller pick between two steps).

const WuerfelspurCore = (function () {
  const COLS = 7;
  const ROWS = 9;
  // die face -> step (dx, dy), y grows downwards.
  const TABLE = {
    1: [-1, 0],  // left
    2: [1, 1],   // down-right
    3: [0, 1],   // down
    4: [-1, 1],  // down-left
    5: [1, 0],   // right
    6: [0, 1]    // down
  };
  const STARTS = [{ x: 1, y: 0 }, { x: 5, y: 0 }];
  // Moves "choice": a number may offer two steps (the roller picks a free one).
  const CHOICE_TABLE = {
    1: [[0, 1]],
    2: [[-1, 1], [1, 1]],
    3: [[0, -1]],
    4: [[-1, 0], [1, 0]],
    5: [[-1, -1], [1, -1]],
    6: [[0, 1]]
  };
  const SIZES = {
    small: { cols: 7, rows: 9, outer: [1, 5], inner: [2, 4] },
    large: { cols: 9, rows: 13, outer: [1, 7], inner: [3, 5] }
  };
  const DEFAULTS = { start: "outer", cross: false, size: "small", side: "left", moves: "fixed" };

  function normOpts(o) {
    const r = Object.assign({}, DEFAULTS, o || {});
    return {
      start: r.start === "inner" ? "inner" : "outer",
      cross: !!r.cross,
      size: r.size === "large" ? "large" : "small",
      side: r.side === "right" ? "right" : "left",
      moves: r.moves === "choice" ? "choice" : "fixed"
    };
  }

  const key = (x, y) => x + "," + y;
  const segKey = (a, b) => {
    const p = key(a.x, a.y);
    const q = key(b.x, b.y);
    return p < q ? p + ">" + q : q + ">" + p;
  };

  function createInitialState(options) {
    const o = normOpts(options);
    const sz = SIZES[o.size];
    const pair = sz[o.start];
    const cs = o.side === "right" ? [pair[1], pair[0]] : [pair[0], pair[1]];
    const starts = [{ x: cs[0], y: 0 }, { x: cs[1], y: 0 }];
    return {
      cols: sz.cols,
      rows: sz.rows,
      opts: o,
      starts: starts,
      pos: [{ x: starts[0].x, y: starts[0].y }, { x: starts[1].x, y: starts[1].y }],
      lines: [],        // { p: 0|1, x1, y1, x2, y2 }
      turn: 0,
      turns: 0,         // rolls so far
      roll: null,       // last die value
      last: null,       // { p, roll, from, to, blocked, step }
      result: null      // null | { winner: 0|1, reason: "bottom" | "stuck" | "resign" }
    };
  }

  function copy(state) {
    return JSON.parse(JSON.stringify(state));
  }

  // A state saved before the settings existed has neither field.
  const startsOf = (state) => state.starts || STARTS;
  const optsOf = (state) => normOpts(state.opts);

  function used(state, x, y) {
    const st = startsOf(state);
    return state.pos.some((q, i) => (q.x === x && q.y === y) || (st[i].x === x && st[i].y === y)) ||
      state.lines.some((l) => (l.x1 === x && l.y1 === y) || (l.x2 === x && l.y2 === y));
  }

  // Can `p` step in direction (dx, dy) from its dot? Returns the target or null.
  function target(state, p, dx, dy) {
    const from = state.pos[p];
    const x = from.x + dx;
    const y = from.y + dy;
    if (x < 0 || x >= state.cols || y < 0 || y >= state.rows) return null;
    if (used(state, x, y)) return null;
    if (dx !== 0 && dy !== 0 && !optsOf(state).cross) {
      const k = segKey({ x: x, y: from.y }, { x: from.x, y: y });
      if (state.lines.some((l) => segKey({ x: l.x1, y: l.y1 }, { x: l.x2, y: l.y2 }) === k)) return null;
    }
    return { x: x, y: y };
  }

  // The steps a number offers: one in the original game, one or two with choice.
  function stepsFor(state, n) {
    return optsOf(state).moves === "choice" ? CHOICE_TABLE[n] : [TABLE[n]];
  }

  // The steps of number n that are free for `p` now: [{ i, step, to }], i = index in stepsFor.
  function choices(state, p, n) {
    const out = [];
    stepsFor(state, n).forEach((st, i) => {
      const to = target(state, p, st[0], st[1]);
      if (to) out.push({ i: i, step: st, to: to });
    });
    return out;
  }

  // The die values `p` could use right now.
  function freeFaces(state, p) {
    return [1, 2, 3, 4, 5, 6].filter((n) => choices(state, p, n).length);
  }

  // The computer's pick between free steps: the one nearer the finish, then
  // the one with more free dots around it, then the left one.
  function aiPick(state, p, free) {
    const room = (c) => {
      let k = 0;
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const x = c.to.x + dx;
          const y = c.to.y + dy;
          if ((dx || dy) && x >= 0 && x < state.cols && y >= 0 && y < state.rows && !used(state, x, y)) k++;
        }
      }
      return k;
    };
    const mid = (state.cols - 1) / 2;
    return free.slice().sort((a, b) => (room(b) - room(a)) || (Math.abs(a.to.x - mid) - Math.abs(b.to.x - mid)) || (a.i - b.i))[0];
  }

  // Computer levels (only matter with two free steps): "beginner" picks at
  // random, "medium" does so half of the time, "normal" keeps aiPick's rule.
  // Returns the pick for applyRoll, or undefined for the rule.
  function computerPick(state, n, level, rnd) {
    const random = rnd || Math.random;
    if (level !== "beginner" && !(level === "medium" && random() < 0.5)) return undefined;
    const free = choices(state, state.turn, n);
    const c = free[Math.floor(random() * free.length)];
    return c ? c.i : undefined;
  }

  // The die decides the step. `pick` is the index (in the number's steps) the
  // roller chose; with two free steps and no pick the computer's rule decides.
  // Returns the new state.
  function applyRoll(state, n, pick) {
    if (state.result || !TABLE[n]) return state;
    const s = copy(state);
    const p = s.turn;
    const from = { x: s.pos[p].x, y: s.pos[p].y };
    const free = choices(s, p, n);
    let chosen = free.length === 1 ? free[0] : null;
    if (free.length > 1) chosen = free.find((c) => c.i === pick) || aiPick(s, p, free);
    const to = chosen ? chosen.to : null;
    s.roll = n;
    s.turns++;
    if (to) {
      s.lines.push({ p: p, x1: from.x, y1: from.y, x2: to.x, y2: to.y });
      s.pos[p] = to;
    }
    s.last = { p: p, roll: n, from: from, to: to || from, blocked: !to, step: chosen ? chosen.step : null };
    const atBottom = (q) => s.pos[q].y === s.rows - 1;
    if (p === 1 && (atBottom(0) || atBottom(1))) {
      // Both have had the same number of rolls: both on the bottom row is a draw.
      s.result = atBottom(0) && atBottom(1) ? { winner: null, reason: "draw" } : { winner: atBottom(1) ? 1 : 0, reason: "bottom" };
      return s;
    }
    if (p === 0 && atBottom(0)) {
      // The second player gets one last roll to catch up.
      s.turn = 1;
      if (!freeFaces(s, 1).length) s.result = { winner: 0, reason: "bottom" };
      return s;
    }
    s.turn = 1 - p;
    if (!freeFaces(s, s.turn).length) s.result = { winner: p, reason: "stuck" };
    return s;
  }

  function resign(state, p) {
    const s = copy(state);
    s.result = { winner: 1 - p, reason: "resign" };
    return s;
  }

  return { COLS, ROWS, TABLE, CHOICE_TABLE, STARTS, SIZES, DEFAULTS, normOpts, createInitialState, applyRoll, resign, freeFaces, choices, stepsFor, aiPick, computerPick, target, copy };
})();

if (typeof module !== "undefined") module.exports = WuerfelspurCore;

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

  const key = (x, y) => x + "," + y;
  const segKey = (a, b) => {
    const p = key(a.x, a.y);
    const q = key(b.x, b.y);
    return p < q ? p + ">" + q : q + ">" + p;
  };

  function createInitialState() {
    return {
      cols: COLS,
      rows: ROWS,
      pos: [{ x: STARTS[0].x, y: STARTS[0].y }, { x: STARTS[1].x, y: STARTS[1].y }],
      lines: [],        // { p: 0|1, x1, y1, x2, y2 }
      turn: 0,
      turns: 0,         // rolls so far
      roll: null,       // last die value
      last: null,       // { p, roll, from, to, blocked }
      result: null      // null | { winner: 0|1, reason: "bottom" | "stuck" | "resign" }
    };
  }

  function copy(state) {
    return JSON.parse(JSON.stringify(state));
  }

  function used(state, x, y) {
    return state.pos.some((q, i) => (q.x === x && q.y === y) || (STARTS[i].x === x && STARTS[i].y === y)) ||
      state.lines.some((l) => (l.x1 === x && l.y1 === y) || (l.x2 === x && l.y2 === y));
  }

  // Can `p` step in direction (dx, dy) from its dot? Returns the target or null.
  function target(state, p, dx, dy) {
    const from = state.pos[p];
    const x = from.x + dx;
    const y = from.y + dy;
    if (x < 0 || x >= state.cols || y < 0 || y >= state.rows) return null;
    if (used(state, x, y)) return null;
    if (dx !== 0 && dy !== 0) {
      const k = segKey({ x: x, y: from.y }, { x: from.x, y: y });
      if (state.lines.some((l) => segKey({ x: l.x1, y: l.y1 }, { x: l.x2, y: l.y2 }) === k)) return null;
    }
    return { x: x, y: y };
  }

  // The die values `p` could use right now.
  function freeFaces(state, p) {
    return [1, 2, 3, 4, 5, 6].filter((n) => target(state, p, TABLE[n][0], TABLE[n][1]));
  }

  // The die decides the step. Returns the new state.
  function applyRoll(state, n) {
    if (state.result || !TABLE[n]) return state;
    const s = copy(state);
    const p = s.turn;
    const from = { x: s.pos[p].x, y: s.pos[p].y };
    const to = target(s, p, TABLE[n][0], TABLE[n][1]);
    s.roll = n;
    s.turns++;
    if (to) {
      s.lines.push({ p: p, x1: from.x, y1: from.y, x2: to.x, y2: to.y });
      s.pos[p] = to;
    }
    s.last = { p: p, roll: n, from: from, to: to || from, blocked: !to };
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

  return { COLS, ROWS, TABLE, STARTS, createInitialState, applyRoll, resign, freeFaces, target, copy };
})();

if (typeof module !== "undefined") module.exports = WuerfelspurCore;

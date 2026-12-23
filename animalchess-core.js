// animalchess-core.js
// Rules of Animal Chess (Dou Shou Qi), a traditional board game from China.
//
// Board: 7 columns x 9 rows, square = row * 7 + column, row 0 at the top
// (Black's home side), row 8 at the bottom (White's). Two rivers of 2 x 3
// squares, one den per side in the middle of its back row, three traps
// around each den.
//
// Board values: 0 empty, +rank a White animal, -rank a Black animal.
// Ranks: 1 rat, 2 cat, 3 dog, 4 wolf, 5 leopard, 6 tiger, 7 lion, 8 elephant.
//
// One move = one animal, one square across or down. Only the rat goes into
// the water; lion and tiger jump straight over a river unless a rat (of
// either side) swims in the way. An animal captures one of the same or a
// lower rank; the rat also captures the elephant. Between water and land
// nothing is captured. An animal in an enemy trap can be captured by any
// animal. Nobody enters the own den. Entering the enemy den wins, as does
// capturing every enemy animal. Draws: a player cannot move, the same
// position with the same side to move for the third time, or 50 moves each
// without a capture.

const AnimalChessCore = (function () {
  const W = 7, H = 9, CELLS = W * H;
  const RAT = 1, TIGER = 6, LION = 7, ELEPHANT = 8;
  const NAMES = [null, "rat", "cat", "dog", "wolf", "leopard", "tiger", "lion", "elephant"];
  const QUIET_LIMIT = 100; // half moves without a capture

  const at = (r, c) => r * W + c;
  const rowOf = (i) => Math.floor(i / W);
  const colOf = (i) => i % W;

  const WATER = new Array(CELLS).fill(false);
  [3, 4, 5].forEach((r) => [1, 2, 4, 5].forEach((c) => { WATER[at(r, c)] = true; }));

  const DEN = { w: at(8, 3), b: at(0, 3) };
  const TRAPS = { w: [at(8, 2), at(8, 4), at(7, 3)], b: [at(0, 2), at(0, 4), at(1, 3)] };

  // For every square the plain steps, and for lion and tiger the river
  // jumps with the water squares they cross.
  const STEPS = [], JUMPS = [];
  for (let i = 0; i < CELLS; i++) {
    STEPS.push([]);
    JUMPS.push([]);
    [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => {
      let r = rowOf(i) + dr, c = colOf(i) + dc;
      if (r < 0 || r >= H || c < 0 || c >= W) return;
      STEPS[i].push(at(r, c));
      if (WATER[i] || !WATER[at(r, c)]) return;
      const over = [];
      while (r >= 0 && r < H && c >= 0 && c < W && WATER[at(r, c)]) {
        over.push(at(r, c));
        r += dr;
        c += dc;
      }
      JUMPS[i].push({ to: at(r, c), over });
    });
  }

  function otherColor(color) { return color === "w" ? "b" : "w"; }
  function colorOf(v) { return v > 0 ? "w" : v < 0 ? "b" : null; }

  function startBoard() {
    const b = new Array(CELLS).fill(0);
    // White's side, seen from White: lion left, tiger right.
    const home = [[8, 0, LION], [8, 6, TIGER], [7, 1, 3], [7, 5, 2], [6, 0, 1], [6, 2, 5], [6, 4, 4], [6, 6, ELEPHANT]];
    home.forEach(([r, c, a]) => {
      b[at(r, c)] = a;
      b[CELLS - 1 - at(r, c)] = -a; // Black: the same, turned by 180 degrees
    });
    return b;
  }

  function positionKey(board, turn) {
    let s = turn;
    for (let i = 0; i < CELLS; i++) s += String.fromCharCode(74 + board[i]);
    return s;
  }

  function createInitialState() {
    const board = startBoard();
    return { board, turn: "w", quiet: 0, seen: { [positionKey(board, "w")]: 1 }, over: false, result: null };
  }

  function cloneState(s) {
    return {
      board: s.board.slice(), turn: s.turn, quiet: s.quiet, seen: Object.assign({}, s.seen), over: s.over,
      result: s.result ? Object.assign({}, s.result) : null
    };
  }

  // May the animal on `from` capture the one on `to`?
  function canCapture(board, from, to) {
    const a = board[from], d = board[to];
    if (!a || !d || (a > 0) === (d > 0)) return false;
    if (WATER[from] !== WATER[to]) return false;
    const attacker = Math.abs(a), defender = Math.abs(d);
    const mine = a > 0 ? "w" : "b";
    if (TRAPS[mine].indexOf(to) !== -1) return true; // the enemy sits in my trap
    if (attacker === RAT && defender === ELEPHANT) return true;
    return attacker >= defender;
  }

  // Legal moves of `color` on `board`, as {from, to}.
  function movesFor(board, color) {
    const sign = color === "w" ? 1 : -1;
    const own = DEN[color];
    const out = [];
    for (let from = 0; from < CELLS; from++) {
      const v = board[from] * sign;
      if (v <= 0) continue;
      const steps = STEPS[from];
      for (let k = 0; k < steps.length; k++) {
        const to = steps[k];
        if (to === own || (WATER[to] && v !== RAT)) continue;
        if (board[to] && !canCapture(board, from, to)) continue;
        out.push({ from, to });
      }
      if (v !== TIGER && v !== LION) continue;
      const jumps = JUMPS[from];
      for (let k = 0; k < jumps.length; k++) {
        const { to, over } = jumps[k];
        if (to === own || over.some((q) => board[q] !== 0)) continue;
        if (board[to] && !canCapture(board, from, to)) continue;
        out.push({ from, to });
      }
    }
    return out;
  }

  function legalMoves(state) {
    return state.over ? [] : movesFor(state.board, state.turn);
  }

  function count(board, color) {
    const sign = color === "w" ? 1 : -1;
    let n = 0;
    for (let i = 0; i < CELLS; i++) if (board[i] * sign > 0) n++;
    return n;
  }

  // The new state after a legal move; the move gains .captured (rank or 0).
  function applyMove(state, move) {
    const s = cloneState(state);
    const mover = s.turn;
    const captured = Math.abs(s.board[move.to]);
    s.board[move.to] = s.board[move.from];
    s.board[move.from] = 0;
    s.turn = otherColor(mover);
    if (captured) {
      s.quiet = 0;
      s.seen = {}; // no earlier position can return
    } else {
      s.quiet++;
    }
    move.captured = captured;
    const key = positionKey(s.board, s.turn);
    s.seen[key] = (s.seen[key] || 0) + 1;

    let result = null;
    if (move.to === DEN[s.turn]) result = { winner: mover, reason: "den" };
    else if (!count(s.board, s.turn)) result = { winner: mover, reason: "all-captured" };
    else if (s.seen[key] >= 3) result = { winner: null, reason: "repetition" };
    else if (s.quiet >= QUIET_LIMIT) result = { winner: null, reason: "quiet" };
    else if (!movesFor(s.board, s.turn).length) result = { winner: null, reason: "no-moves" };
    if (result) {
      s.over = true;
      s.result = result;
    }
    return s;
  }

  return {
    W, H, CELLS, RAT, TIGER, LION, ELEPHANT, NAMES, QUIET_LIMIT, WATER, DEN, TRAPS, STEPS, JUMPS,
    at, rowOf, colOf, otherColor, colorOf, startBoard, positionKey, createInitialState, cloneState,
    canCapture, movesFor, legalMoves, count, applyMove
  };
})();

if (typeof module !== "undefined" && module.exports) module.exports = AnimalChessCore;
if (typeof window !== "undefined") window.AnimalChessCore = AnimalChessCore;

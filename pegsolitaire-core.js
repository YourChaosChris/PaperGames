// pegsolitaire-core.js
// Dependency-free rules engine for Peg Solitaire on three square-grid
// boards. Solitaire, like Sudoku - no opponent, no AI, just the puzzle
// itself - so this is simpler than the two-player cores: no color, no
// turn order, just pegs and jumps.
//
// Boards (BOARDS), all played with the same orthogonal jumps (task 239
// added square25, cross20, rect24, octagon24, heart27, castle30, rect32,
// see shaped() below):
//   english   - 7x7 without the four 2x2 corners, 33 holes (the default)
//   european  - 7x7 without a three-hole corner at each corner, 37 holes
//   wiegleb   - 9x9 without the four 3x3 corners, 45 holes (J. C.
//               Wiegleb, 1779)
//   square36  - the full 6x6 grid, 36 holes
//   diamond41 - a diamond on a 9x9 grid, |r-4| + |c-4| <= 4, 41 holes
//   triangle15 - five rows of 1 to 5 holes, row r holding c = 0..r,
//               15 holes; the only board with diagonal jumps (below)
// The 13-hole diamond (5x5) is missing on purpose: no starting hole on
// it can be solved down to one peg with orthogonal jumps (5 is the best).
// Each board's starting hole was checked with a depth-first search to
// be solvable down to a single peg. The European board is not solvable
// from its centre, so it starts with the hole directly above the centre.
//
// A board is a size x size grid (rows x size when `rows` is set); a cell is null when it's off the board,
// otherwise a boolean - true for a peg, false for an empty hole. Every
// function reads the grid size from the board it is given. A peg jumps
// over an adjacent peg into an empty hole two cells further in the same
// direction, and the jumped-over peg is removed. The directions belong
// to the board (BOARDS[v].dirs): the square-grid boards use the four
// orthogonal ones only, never diagonals; the triangle uses its six
// edge directions - along a row, and both slants up and down. Every
// move function takes the variant, defaulting to English (orthogonal).

const PegSolitaireCore = (function () {
  const ORTHOGONAL = [{ dr: -1, dc: 0 }, { dr: 1, dc: 0 }, { dr: 0, dc: -1 }, { dr: 0, dc: 1 }];
  // Two holes of the triangle are neighbours when they share an edge:
  // (r, c +- 1) in the row, (r - 1, c - 1) and (r - 1, c) above,
  // (r + 1, c) and (r + 1, c + 1) below.
  const TRIANGULAR = [
    { dr: 0, dc: -1 }, { dr: 0, dc: 1 },
    { dr: -1, dc: -1 }, { dr: -1, dc: 0 },
    { dr: 1, dc: 0 }, { dr: 1, dc: 1 }
  ];
  const DEFAULT_VARIANT = "english";

  // A board drawn as lines ("o" a hole, "_" none); `size` is the width,
  // `rows` the height when it differs (task 239).
  function shaped(lines, start) {
    return {
      size: lines[0].length,
      rows: lines.length,
      dirs: ORTHOGONAL,
      holes: lines.join("").split("o").length - 1,
      contains: (r, c) => lines[r][c] === "o",
      start: start
    };
  }

  const BOARDS = {
    english: {
      size: 7,
      dirs: ORTHOGONAL,
      holes: 33,
      contains: (r, c) => (r >= 2 && r <= 4) || (c >= 2 && c <= 4),
      start: [3, 3]
    },
    european: {
      size: 7,
      dirs: ORTHOGONAL,
      holes: 37,
      // A corner cell and its two neighbours along the edges are cut off.
      contains: (r, c) => Math.min(r, 6 - r) + Math.min(c, 6 - c) >= 2,
      start: [2, 3]
    },
    wiegleb: {
      size: 9,
      dirs: ORTHOGONAL,
      holes: 45,
      contains: (r, c) => (r >= 3 && r <= 5) || (c >= 3 && c <= 5),
      start: [4, 4]
    },
    square36: {
      size: 6,
      dirs: ORTHOGONAL,
      holes: 36,
      contains: () => true,
      start: [2, 2] // upper left of the four middle holes
    },
    diamond41: {
      size: 9,
      dirs: ORTHOGONAL,
      holes: 41,
      contains: (r, c) => Math.abs(r - 4) + Math.abs(c - 4) <= 4,
      // Only two starting holes (up to symmetry) can be solved down to a
      // single peg on this board; this is the one nearer the centre.
      start: [2, 4]
    },
    triangle15: {
      size: 5,
      dirs: TRIANGULAR,
      // Drawn with each row shifted by half a hole, so it looks like a
      // triangle (see pegsolitaire-app.js).
      offsetRows: true,
      holes: 15,
      contains: (r, c) => r < 5 && c <= r,
      // Every hole of this board can be solved; of the three holes
      // nearest the middle this is the upper left one.
      start: [2, 1]
    },
    triangle21: {
      size: 6,
      dirs: TRIANGULAR,
      offsetRows: true,
      holes: 21,
      contains: (r, c) => r < 6 && c <= r,
      // Every hole of this board can be solved (checked by search); the
      // second hole of the third row is near the middle.
      start: [2, 1]
    },
    // Task 239: smaller and other shapes, all orthogonal. Each start is the
    // hole nearest the middle that a search solved down to one peg
    // (tests/pegsolitaire-solve.js plays the solution again).
    square25: shaped(["ooooo", "ooooo", "ooooo", "ooooo", "ooooo"], [1, 2]),
    cross20: shaped(["__oo__", "__oo__", "oooooo", "oooooo", "__oo__", "__oo__"], [1, 2]),
    rect24: shaped(["oooooo", "oooooo", "oooooo", "oooooo"], [1, 2]),
    octagon24: shaped(["__oo__", "_oooo_", "oooooo", "oooooo", "_oooo_", "__oo__"], [1, 2]),
    heart27: shaped(["_oo_oo_", "ooooooo", "ooooooo", "_ooooo_", "__ooo__", "___o___"], [1, 3]),
    castle30: shaped(["___o___", "__ooo__", "_ooooo_", "ooooooo", "ooooooo", "ooooooo"], [2, 3]),
    rect32: shaped(["oooo", "oooo", "oooo", "oooo", "oooo", "oooo", "oooo", "oooo"], [2, 1])
  };
  const VARIANTS = Object.keys(BOARDS);

  // A saved game from before the board choice existed has no variant and
  // is the English board.
  function variantOf(value) {
    return BOARDS[value] ? value : DEFAULT_VARIANT;
  }

  function isOnBoard(r, c, variant) {
    const b = BOARDS[variantOf(variant)];
    if (r < 0 || r >= (b.rows || b.size) || c < 0 || c >= b.size) return false;
    return b.contains(r, c);
  }

  function createInitialBoard(variant) {
    const v = variantOf(variant);
    const b = BOARDS[v];
    const board = [];
    for (let r = 0; r < (b.rows || b.size); r++) {
      const row = [];
      for (let c = 0; c < b.size; c++) {
        row.push(isOnBoard(r, c, v) ? true : null);
      }
      board.push(row);
    }
    board[b.start[0]][b.start[1]] = false; // the starting hole
    return board;
  }

  function cloneBoard(board) {
    return board.map((row) => row.slice());
  }

  function cellAt(board, r, c) {
    if (r < 0 || r >= board.length || c < 0 || c >= board[r].length) return null;
    return board[r][c];
  }

  function directionsOf(variant) {
    return BOARDS[variantOf(variant)].dirs;
  }

  function isLegalMove(board, fr, fc, tr, tc, variant) {
    if (cellAt(board, fr, fc) !== true) return false;
    if (cellAt(board, tr, tc) !== false) return false;
    const dr = tr - fr, dc = tc - fc;
    const isJump = directionsOf(variant).some((d) => d.dr * 2 === dr && d.dc * 2 === dc);
    if (!isJump) return false;
    return cellAt(board, fr + dr / 2, fc + dc / 2) === true;
  }

  // Every legal move for the current board - {from:[r,c], to:[r,c], over:[r,c]}.
  function getLegalMoves(board, variant) {
    const dirs = directionsOf(variant);
    const moves = [];
    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board[r].length; c++) {
        if (board[r][c] !== true) continue;
        dirs.forEach(({ dr, dc }) => {
          const tr = r + dr * 2, tc = c + dc * 2;
          if (isLegalMove(board, r, c, tr, tc, variant)) {
            moves.push({ from: [r, c], to: [tr, tc], over: [r + dr, c + dc] });
          }
        });
      }
    }
    return moves;
  }

  function applyMove(board, move) {
    const next = cloneBoard(board);
    const [fr, fc] = move.from;
    const [tr, tc] = move.to;
    const [or_, oc] = move.over;
    next[fr][fc] = false;
    next[or_][oc] = false;
    next[tr][tc] = true;
    return next;
  }

  function countPegs(board) {
    let count = 0;
    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board[r].length; c++) {
        if (board[r][c] === true) count++;
      }
    }
    return count;
  }

  function countHoles(board) {
    let count = 0;
    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board[r].length; c++) {
        if (board[r][c] !== null) count++;
      }
    }
    return count;
  }

  // { over: boolean, won: boolean, pegs: number }. `won` means the
  // puzzle is solved down to the traditional single peg; `over` means
  // no legal move remains, win or not.
  function evaluateBoard(board, variant) {
    const pegs = countPegs(board);
    const hasMove = getLegalMoves(board, variant).length > 0;
    return {
      over: !hasMove,
      won: !hasMove && pegs === 1,
      pegs
    };
  }

  // Hint (task 181): the first jump of a way that ends with one peg, found
  // by depth-first search that remembers dead positions. When the search
  // budget (50000 positions, well under a second on a PC) runs out or
  // no way exists, any jump that keeps the most jumps
  // open is given (sure: false). null when no jump is left.
  function hintMove(board, variant, budget) {
    const moves = getLegalMoves(board, variant);
    if (!moves.length) return null;
    const dead = new Set();
    let nodes = 0;
    const limit = budget || 50000;
    // One board changed in place (jump, then take back): same search order
    // and result as before, without copying the board at every step.
    const b = cloneBoard(board);
    let pegs = countPegs(b);
    const key = () => {
      let k = "";
      for (let r = 0; r < b.length; r++) {
        const row = b[r];
        for (let c = 0; c < row.length; c++) k += row[c] === true ? "1" : row[c] === false ? "0" : "x";
        k += "|";
      }
      return k;
    };
    const jump = (m, on) => {
      b[m.from[0]][m.from[1]] = !on;
      b[m.over[0]][m.over[1]] = !on;
      b[m.to[0]][m.to[1]] = on;
      pegs += on ? -1 : 1;
    };
    function solve() {
      if (pegs === 1) return true;
      const k = key();
      if (dead.has(k)) return false;
      if (++nodes > limit) throw new Error("budget");
      const next = getLegalMoves(b, variant);
      for (let i = 0; i < next.length; i++) {
        jump(next[i], true);
        const ok = solve();
        jump(next[i], false);
        if (ok) return true;
      }
      dead.add(k);
      return false;
    }
    try {
      for (let i = 0; i < moves.length; i++) {
        jump(moves[i], true);
        const ok = solve();
        jump(moves[i], false);
        if (ok) return { move: moves[i], sure: true };
      }
    } catch (e) { /* budget used up */ }
    let best = moves[0];
    let bestOpen = -1;
    moves.forEach((m) => {
      const open = getLegalMoves(applyMove(board, m), variant).length;
      if (open > bestOpen) { best = m; bestOpen = open; }
    });
    return { move: best, sure: false };
  }

  return {
    BOARDS,
    hintMove,
    VARIANTS,
    DEFAULT_VARIANT,
    variantOf,
    isOnBoard,
    createInitialBoard,
    cloneBoard,
    isLegalMove,
    getLegalMoves,
    applyMove,
    countPegs,
    countHoles,
    evaluateBoard
  };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = PegSolitaireCore;
}
if (typeof window !== "undefined") {
  window.PegSolitaireCore = PegSolitaireCore;
}

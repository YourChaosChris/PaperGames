// hex-core.js
// Dependency-free rules engine for Hex: a 9x9 rhombus of hexagonal
// cells, two players alternately placing a stone on any empty cell,
// each trying to build an unbroken chain of their own stones linking
// their own pair of opposite sides. There are no captures and no
// draws are possible - once the board is full, exactly one player's
// chain must exist, a real topological property of the game.
//
// Cells are (row, col) in 0..N-1. "r" (red) connects row 0 to row
// N-1 (top to bottom); "b" (blue) connects column 0 to column N-1
// (left to right). Board rows are conceptually staggered rightward
// as row increases (the classic Hex rhombus), which is why each
// cell's six neighbors are NOT simply the four orthogonal cells plus
// two corners - see NEIGHBOR_OFFSETS below.
//
// Swap rule (state.swapRule, the usual Hex rule): right after Red's
// first stone, Blue may swap sides instead of moving. The board stays
// as it is; the two players change colours, so the one who was Blue now
// plays Red and owns that first stone, and Blue (now the first player)
// is to move. applySwap only marks the swap; who plays which colour is
// the app's business. Old saved games have no swapRule: off.

const HexCore = (function () {
  // Task 282: 11 x 11 can be chosen too; every function takes the size from
  // the board itself.
  const SIZE = 9;

  // For cell (r, c): the up-neighbors are (r-1, c) and (r-1, c+1),
  // the down-neighbors are (r+1, c-1) and (r+1, c), and the
  // same-row neighbors are (r, c-1) and (r, c+1) - the standard
  // adjacency for a rightward-staggered Hex grid.
  const NEIGHBOR_OFFSETS = [
    [-1, 0], [-1, 1],
    [0, -1], [0, 1],
    [1, -1], [1, 0]
  ];

  function otherPlayer(player) {
    return player === "r" ? "b" : "r";
  }

  function inBounds(r, c, n = SIZE) {
    return r >= 0 && r < n && c >= 0 && c < n;
  }

  function neighborsOf(r, c, n = SIZE) {
    const result = [];
    NEIGHBOR_OFFSETS.forEach(([dr, dc]) => {
      const nr = r + dr, nc = c + dc;
      if (inBounds(nr, nc, n)) result.push([nr, nc]);
    });
    return result;
  }

  function createInitialBoard(size) {
    const n = size === 11 ? 11 : SIZE;
    const board = [];
    for (let r = 0; r < n; r++) board.push(new Array(n).fill(null));
    return board;
  }

  function createInitialState(opts) {
    return {
      board: createInitialBoard(opts && opts.size),
      currentPlayer: "r",
      gameOver: false,
      winner: null,
      swapRule: !!(opts && opts.swapRule),
      swapped: false
    };
  }

  function cloneState(state) {
    return {
      board: state.board.map((row) => row.slice()),
      currentPlayer: state.currentPlayer,
      gameOver: state.gameOver,
      winner: state.winner,
      swapRule: !!state.swapRule,
      swapped: !!state.swapped
    };
  }

  function stoneCount(state) {
    const N = state.board.length;
    let n = 0;
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) if (state.board[r][c]) n++;
    }
    return n;
  }

  // Blue may swap only right after Red's first stone, and only once.
  function canSwap(state) {
    return !!state.swapRule && !state.swapped && !state.gameOver &&
      state.currentPlayer === "b" && stoneCount(state) === 1;
  }

  function applySwap(state) {
    if (!canSwap(state)) return null;
    const next = cloneState(state);
    next.swapped = true;
    return next;
  }

  // The computer's fixed swap rule: swap when the first stone lies in
  // the middle half of the board (rows and columns 2 to 6 on 9x9).
  function firstStoneCentral(state) {
    const N = state.board.length;
    const lo = Math.floor(N / 4), hi = N - 1 - lo;
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (state.board[r][c]) return r >= lo && r <= hi && c >= lo && c <= hi;
      }
    }
    return false;
  }

  function getLegalMoves(state) {
    const N = state.board.length;
    const moves = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (!state.board[r][c]) moves.push([r, c]);
      }
    }
    return moves;
  }

  // Flood-fill from every one of `player`'s stones on their starting
  // edge, following only `player`'s own stones, to see whether any
  // reach the opposite edge.
  function checkWin(board, player) {
    const N = board.length;
    const visited = new Array(N * N).fill(false);
    const key = (r, c) => r * N + c;
    const stack = [];
    if (player === "r") {
      for (let c = 0; c < N; c++) {
        if (board[0][c] === "r") { stack.push([0, c]); visited[key(0, c)] = true; }
      }
    } else {
      for (let r = 0; r < N; r++) {
        if (board[r][0] === "b") { stack.push([r, 0]); visited[key(r, 0)] = true; }
      }
    }
    while (stack.length) {
      const [r, c] = stack.pop();
      if (player === "r" && r === N - 1) return true;
      if (player === "b" && c === N - 1) return true;
      neighborsOf(r, c, N).forEach(([nr, nc]) => {
        if (visited[key(nr, nc)]) return;
        if (board[nr][nc] !== player) return;
        visited[key(nr, nc)] = true;
        stack.push([nr, nc]);
      });
    }
    return false;
  }

  function applyMove(state, player, move) {
    const next = cloneState(state);
    const [r, c] = move;
    next.board[r][c] = player;
    if (checkWin(next.board, player)) {
      next.gameOver = true;
      next.winner = player;
    }
    next.currentPlayer = otherPlayer(player);
    return next;
  }

  return {
    SIZE,
    NEIGHBOR_OFFSETS,
    otherPlayer,
    inBounds,
    neighborsOf,
    createInitialBoard,
    createInitialState,
    cloneState,
    getLegalMoves,
    checkWin,
    applyMove,
    stoneCount,
    canSwap,
    applySwap,
    firstStoneCentral
  };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = HexCore;
}
if (typeof window !== "undefined") {
  window.HexCore = HexCore;
}

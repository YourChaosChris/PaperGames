// reversi-core.js
// Dependency-free rules engine for Reversi. Mirrors the
// separation of concerns in the other <game>-core.js modules: rules
// only, no DOM/UI.
//
// Board: a square grid (8x8 as standard, also 6x6 and 10x10), board[row][col] is "b", "w", or null. Black
// always moves first. A move places a disc on an empty square that
// "flanks" - in at least one of the 8 directions - an unbroken line of
// one or more opponent discs terminated by one of the mover's own
// discs; every flanked disc in every such direction flips to the
// mover's color. If a player has no legal move, their turn is skipped
// entirely (there is no voluntary pass); if NEITHER player has a legal
// move, the game ends and whoever holds more discs wins.

const ReversiCore = (function () {
  const SIZE = 8; // the standard; the board's own length counts
  const SIZES = [6, 8, 10];
  const DIRECTIONS = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1], [0, 1],
    [1, -1], [1, 0], [1, 1]
  ];

  function otherColor(color) {
    return color === "b" ? "w" : "b";
  }

  function createInitialBoard(size) {
    const n = SIZES.indexOf(size) === -1 ? SIZE : size, m = n / 2;
    const board = Array.from({ length: n }, () => new Array(n).fill(null));
    board[m - 1][m - 1] = "w";
    board[m - 1][m] = "b";
    board[m][m - 1] = "b";
    board[m][m] = "w";
    return board;
  }

  function inBounds(board, r, c) {
    return r >= 0 && r < board.length && c >= 0 && c < board.length;
  }

  // The squares that would flip if `color` played at (row, col), across
  // every direction - empty if the square is occupied or the move
  // wouldn't flank anything.
  function flipsForMove(board, color, row, col) {
    if (board[row][col]) return [];
    const opp = otherColor(color);
    const allFlips = [];
    for (const [dr, dc] of DIRECTIONS) {
      const lineFlips = [];
      let r = row + dr;
      let c = col + dc;
      while (inBounds(board, r, c) && board[r][c] === opp) {
        lineFlips.push([r, c]);
        r += dr;
        c += dc;
      }
      if (lineFlips.length && inBounds(board, r, c) && board[r][c] === color) {
        allFlips.push.apply(allFlips, lineFlips);
      }
    }
    return allFlips;
  }

  function getLegalMoves(board, color) {
    const moves = [];
    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board.length; c++) {
        if (board[r][c]) continue;
        const flips = flipsForMove(board, color, r, c);
        if (flips.length) moves.push({ row: r, col: c, flips });
      }
    }
    return moves;
  }

  function applyMove(board, color, move) {
    const newBoard = board.map((row) => row.slice());
    newBoard[move.row][move.col] = color;
    move.flips.forEach(([r, c]) => { newBoard[r][c] = color; });
    return newBoard;
  }

  function countDiscs(board, color) {
    let n = 0;
    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board.length; c++) {
        if (board[r][c] === color) n++;
      }
    }
    return n;
  }

  // null means a draw (equal disc counts) - only meaningful once
  // neither side has a legal move left.
  function getWinner(board) {
    const b = countDiscs(board, "b");
    const w = countDiscs(board, "w");
    if (b > w) return "b";
    if (w > b) return "w";
    return null;
  }

  return {
    SIZE,
    SIZES,
    otherColor,
    createInitialBoard,
    flipsForMove,
    getLegalMoves,
    applyMove,
    countDiscs,
    getWinner
  };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = ReversiCore;
}
if (typeof window !== "undefined") {
  window.ReversiCore = ReversiCore;
}

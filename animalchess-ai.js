// animalchess-ai.js
// Offline opponent for Animal Chess, three levels:
//   1 = easy   - takes a winning move, often a capture, otherwise at random
//   2 = medium - alpha-beta search, 3 half moves deep
//   3 = hard   - alpha-beta search, deeper while the node budget lasts
// The budgets are counted in positions, not seconds, so the computer plays
// the same on a slow e-ink reader; a time limit guards the slowest ones.

const AnimalChessAi = (function () {
  const C = typeof AnimalChessCore !== "undefined" ? AnimalChessCore : require("./animalchess-core.js");

  const VALUE = [0, 450, 200, 300, 400, 550, 800, 900, 1000];
  const WIN = 100000;
  const LEVELS = { 2: { depth: 3, nodes: 40000, ms: 1500 }, 3: { depth: 12, nodes: 60000, ms: 2500 } };

  const DIST = { w: [], b: [] }; // distance of each square to the den that colour attacks
  ["w", "b"].forEach((color) => {
    const goal = C.DEN[C.otherColor(color)];
    for (let i = 0; i < C.CELLS; i++) {
      DIST[color].push(Math.abs(C.rowOf(i) - C.rowOf(goal)) + Math.abs(C.colOf(i) - C.colOf(goal)));
    }
  });

  // Score from White's point of view: material, the way to the enemy den,
  // and standing helpless in an enemy trap.
  function evaluate(board) {
    let score = 0;
    for (let i = 0; i < C.CELLS; i++) {
      const v = board[i];
      if (!v) continue;
      const color = v > 0 ? "w" : "b";
      const a = v > 0 ? v : -v;
      const d = DIST[color][i];
      let s = VALUE[a] + (12 - d) * (a === C.LION || a === C.TIGER ? 9 : 7);
      if (d <= 2) s += (3 - d) * 60;
      if (C.TRAPS[C.otherColor(color)].indexOf(i) !== -1) s -= 40;
      score += v > 0 ? s : -s;
    }
    return score;
  }

  function order(board, moves, color) {
    const goal = C.DEN[C.otherColor(color)];
    moves.forEach((m) => {
      m.k = m.to === goal ? 1e6
        : (board[m.to] ? VALUE[Math.abs(board[m.to])] * 10 - VALUE[Math.abs(board[m.from])] / 10 : DIST[color][m.from] - DIST[color][m.to]);
    });
    return moves.sort((a, b) => b.k - a.k);
  }

  function search(board, color, depth, alpha, beta, ply, ctx) {
    if (depth <= 0) return quiesce(board, color, alpha, beta, ply, ctx, 4);
    if (++ctx.nodes > ctx.maxNodes || (ctx.nodes & 1023) === 0 && Date.now() > ctx.deadline) ctx.stop = true;
    if (ctx.stop) return 0;
    const moves = C.movesFor(board, color);
    if (!moves.length) return 0; // no move: draw
    const next = color === "w" ? "b" : "w";
    for (const m of order(board, moves, color)) {
      if (m.to === C.DEN[next]) return WIN - ply;
      const captured = board[m.to], piece = board[m.from];
      board[m.to] = piece;
      board[m.from] = 0;
      const s = captured && !C.count(board, next) ? WIN - ply : -search(board, next, depth - 1, -beta, -alpha, ply + 1, ctx);
      board[m.from] = piece;
      board[m.to] = captured;
      if (s > alpha) alpha = s;
      if (alpha >= beta || ctx.stop) break;
    }
    return alpha;
  }

  // Captures and den entries only, so the search does not stop in the middle
  // of an exchange.
  function quiesce(board, color, alpha, beta, ply, ctx, left) {
    ctx.nodes++;
    const stand = color === "w" ? evaluate(board) : -evaluate(board);
    const next = color === "w" ? "b" : "w";
    const moves = C.movesFor(board, color).filter((m) => board[m.to] || m.to === C.DEN[next]);
    if (moves.some((m) => m.to === C.DEN[next])) return WIN - ply;
    if (stand >= beta || left <= 0 || ctx.stop) return stand;
    if (stand > alpha) alpha = stand;
    for (const m of order(board, moves, color)) {
      const captured = board[m.to], piece = board[m.from];
      board[m.to] = piece;
      board[m.from] = 0;
      const s = -quiesce(board, next, -beta, -alpha, ply + 1, ctx, left - 1);
      board[m.from] = piece;
      board[m.to] = captured;
      if (s > alpha) alpha = s;
      if (alpha >= beta) break;
    }
    return alpha;
  }

  function pick(list, rnd) { return list[Math.floor(rnd() * list.length)]; }

  // A move for the side to move in `state`, or null. `rnd` (Math.random)
  // breaks ties and makes the easy level wander.
  function chooseMove(state, level, rnd) {
    rnd = rnd || Math.random;
    const moves = C.legalMoves(state);
    if (!moves.length) return null;
    const color = state.turn, next = C.otherColor(color);
    const win = moves.find((m) => m.to === C.DEN[next]);
    if (win) return { from: win.from, to: win.to };
    if (level === 1 || !LEVELS[level]) {
      const captures = moves.filter((m) => state.board[m.to]);
      const m = captures.length && rnd() < 0.7 ? pick(captures, rnd) : pick(moves, rnd);
      return { from: m.from, to: m.to };
    }
    const cfg = LEVELS[level];
    const board = state.board.slice();
    const ctx = { nodes: 0, maxNodes: cfg.nodes, deadline: Date.now() + cfg.ms, stop: false };
    // Root moves in random order first, then best first from the last depth.
    let root = moves.map((m) => ({ from: m.from, to: m.to, r: rnd() })).sort((a, b) => a.r - b.r);
    root = order(board, root, color);
    let best = root[0];
    for (let depth = 1; depth <= cfg.depth && !ctx.stop; depth++) {
      let top = -Infinity, topMove = null;
      for (const m of root) {
        const captured = board[m.to], piece = board[m.from];
        board[m.to] = piece;
        board[m.from] = 0;
        let s = captured && !C.count(board, next) ? WIN
          : -search(board, next, depth - 1, -Infinity, -top + 1, 1, ctx);
        // A position seen before leads towards a draw by repetition.
        const seen = state.seen[C.positionKey(board, next)] || 0;
        if (seen >= 2) s = 0;
        else if (seen === 1) s -= 30;
        board[m.from] = piece;
        board[m.to] = captured;
        if (ctx.stop) break;
        m.k = s;
        if (s > top) { top = s; topMove = m; }
      }
      if (topMove && !ctx.stop) {
        best = topMove;
        root.sort((a, b) => b.k - a.k);
        if (top >= WIN - 100) break;
      }
    }
    return { from: best.from, to: best.to };
  }

  return { chooseMove, evaluate, LEVELS };
})();

if (typeof module !== "undefined" && module.exports) module.exports = AnimalChessAi;
if (typeof window !== "undefined") window.AnimalChessAi = AnimalChessAi;

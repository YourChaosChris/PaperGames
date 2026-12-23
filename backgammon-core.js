// backgammon-core.js
// Dependency-free rules engine for standard backgammon. The doubling
// cube is a stakes multiplier tracked at the app layer (see
// backgammon-app.js) since it doesn't affect move legality. Mirrors the
// separation of concerns in checkers-core.js/go-core.js: rules only, no
// DOM/UI.
//
// Board: 24 points, numbered 1-24. White ("w") moves from 24 toward 1
// and bears off past 1; Black ("b") moves from 1 toward 24 and bears
// off past 24 - the standard mirrored setup. A point holds checkers of
// at most one color at a time; landing on a single opposing checker (a
// "blot") hits it to the bar, where it must re-enter before that
// player can make any other move.
//
// Each turn's two (or, on doubles, four) die values are played one at a
// time: call getPlayableMovesForDie for whichever die the player wants
// to use next, apply one of the returned moves, then move on to the next
// die. It enforces the rule that as many dice as possible must be
// played, and that the larger die must be played if only one of two can
// be: a move that would leave a playable die unplayable is not offered.

const BackgammonCore = (function () {
  const POINTS = 24;
  const CHECKERS_PER_PLAYER = 15;

  function otherColor(color) {
    return color === "b" ? "w" : "b";
  }

  function direction(color) {
    return color === "w" ? -1 : 1;
  }

  // The two points range that make up each color's home board.
  function homeRange(color) {
    return color === "w" ? [1, 6] : [19, 24];
  }

  function isInHome(color, point) {
    const [lo, hi] = homeRange(color);
    return point >= lo && point <= hi;
  }

  // Pip-distance from a point to bearing off, used to compare "how far
  // from home exit" two points are regardless of color.
  function exitDistance(color, point) {
    return color === "w" ? point : 25 - point;
  }

  function entryPoint(color, die) {
    return color === "w" ? 25 - die : die;
  }

  // Task 267/268: variant "tawla31" (all 15 checkers stacked on the farthest
  // point, no hitting, a point of the other side is closed) and "mahbousa"
  // (same start; a single opposing checker is pinned instead of hit). No
  // variant = standard backgammon. A pinned checker sits under the pinner's
  // stack: the point has the pinner's color and `held: 1`.
  const VARIANTS = ["tawla31", "mahbousa"];

  function createInitialState(variant) {
    const points = new Array(25).fill(null).map(() => ({ color: null, count: 0 }));
    const set = (p, color, count) => { points[p] = { color, count }; };
    if (VARIANTS.indexOf(variant) !== -1) {
      set(24, "w", CHECKERS_PER_PLAYER); set(1, "b", CHECKERS_PER_PLAYER);
      return { points, bar: { b: 0, w: 0 }, off: { b: 0, w: 0 }, variant };
    }
    set(24, "w", 2); set(13, "w", 5); set(8, "w", 3); set(6, "w", 5);
    set(1, "b", 2); set(12, "b", 5); set(17, "b", 3); set(19, "b", 5);
    return {
      points,
      bar: { b: 0, w: 0 },
      off: { b: 0, w: 0 }
    };
  }

  function cloneState(state) {
    const c = {
      points: state.points.map((p) => (p.held ? { color: p.color, count: p.count, held: p.held } : { color: p.color, count: p.count })),
      bar: { b: state.bar.b, w: state.bar.w },
      off: { b: state.off.b, w: state.off.w }
    };
    if (state.variant) c.variant = state.variant;
    return c;
  }

  // Checkers of `color` on `point`, a pinned one under the opposing stack included.
  function checkersOn(state, color, point) {
    const pt = state.points[point];
    if (pt.color === color) return pt.count;
    return pt.held ? 1 : 0; // held: the other color's stack stands on one of ours
  }

  function allCheckersHome(state, color) {
    if (state.bar[color] > 0) return false;
    for (let p = 1; p <= POINTS; p++) {
      if (checkersOn(state, color, p) > 0 && !isInHome(color, p)) return false;
    }
    return true;
  }

  function hasCheckerFurtherFromExit(state, color, point) {
    const pDist = exitDistance(color, point);
    const [lo, hi] = homeRange(color);
    for (let q = lo; q <= hi; q++) {
      if (checkersOn(state, color, q) > 0 && exitDistance(color, q) > pDist) return true;
    }
    return false;
  }

  function pointIsOpenFor(state, color, point) {
    const target = state.points[point];
    if (!target.color || target.color === color) return true;
    if (state.variant === "tawla31") return false;
    return target.count <= 1 && !target.held;
  }

  // Legal moves using a single die value: { from: 'bar'|point, to: point|'off' }
  function getLegalMovesForDie(state, color, die) {
    const moves = [];
    const dir = direction(color);

    if (state.bar[color] > 0) {
      const entry = entryPoint(color, die);
      if (pointIsOpenFor(state, color, entry)) moves.push({ from: "bar", to: entry });
      return moves; // must enter from the bar before any other move
    }

    const canBearOff = allCheckersHome(state, color);
    for (let p = 1; p <= POINTS; p++) {
      if (state.points[p].color !== color || state.points[p].count === 0) continue;
      const to = p + dir * die;
      if (to >= 1 && to <= POINTS) {
        if (pointIsOpenFor(state, color, to)) moves.push({ from: p, to });
      } else if (canBearOff) {
        const exact = color === "w" ? p === die : p === 25 - die;
        if (exact || !hasCheckerFurtherFromExit(state, color, p)) {
          moves.push({ from: p, to: "off" });
        }
      }
    }
    return moves;
  }

  function applyMove(state, color, move) {
    const newState = cloneState(state);
    const opp = otherColor(color);

    if (move.from === "bar") {
      newState.bar[color] -= 1;
    } else {
      const src = newState.points[move.from];
      src.count -= 1;
      if (src.count === 0) {
        if (src.held) { src.color = opp; src.count = 1; delete src.held; } // the pinned checker is free again
        else src.color = null;
      }
    }

    if (move.to === "off") {
      newState.off[color] += 1;
    } else {
      const dst = newState.points[move.to];
      if (dst.color === opp && dst.count === 1 && newState.variant === "mahbousa") {
        dst.held = 1; // pinned under the mover's checker
        dst.color = color;
        dst.count = 0;
      } else if (dst.color === opp && dst.count === 1) {
        dst.color = null;
        dst.count = 0;
        newState.bar[opp] += 1;
      }
      if (dst.color === color) {
        dst.count += 1;
      } else {
        dst.color = color;
        dst.count = 1;
      }
    }
    return newState;
  }

  // The most dice from `dice` that can still be played, in any order.
  // Stops searching as soon as every die can be used (the normal case),
  // so it stays cheap even for doubles.
  function maxDiceUsable(state, color, dice) {
    if (!dice.length) return 0;
    let best = 0;
    const tried = new Set();
    for (let i = 0; i < dice.length; i++) {
      const die = dice[i];
      if (tried.has(die)) continue;
      tried.add(die);
      const rest = dice.slice(0, i).concat(dice.slice(i + 1));
      const moves = getLegalMovesForDie(state, color, die);
      for (const m of moves) {
        const used = 1 + maxDiceUsable(applyMove(state, color, m), color, rest);
        if (used > best) best = used;
        if (best === dice.length) return best;
      }
    }
    return best;
  }

  // Legal moves with `die` that keep the most dice playable: a move after
  // which fewer of the remaining dice could be played than otherwise is
  // left out. With two different dice of which only one can be played,
  // only the larger one may be used (if it can be).
  function getPlayableMovesForDie(state, color, dice, die) {
    const idx = dice.indexOf(die);
    if (idx === -1) return [];
    const moves = getLegalMovesForDie(state, color, die);
    if (!moves.length) return moves;
    const target = maxDiceUsable(state, color, dice);
    if (target <= 1) {
      if (dice.length === 2 && dice[0] !== dice[1]) {
        const other = dice[1 - idx];
        if (other > die && getLegalMovesForDie(state, color, other).length) return [];
      }
      return moves;
    }
    const rest = dice.slice(0, idx).concat(dice.slice(idx + 1));
    return moves.filter((m) => 1 + maxDiceUsable(applyMove(state, color, m), color, rest) === target);
  }

  function rollDice(rng) {
    const random = rng || Math.random;
    const d1 = 1 + Math.floor(random() * 6);
    const d2 = 1 + Math.floor(random() * 6);
    return d1 === d2 ? [d1, d1, d1, d1] : [d1, d2];
  }

  function hasAnyLegalMove(state, color, dice) {
    return dice.some((d) => getLegalMovesForDie(state, color, d).length > 0);
  }

  function hasWon(state, color) {
    return state.off[color] === CHECKERS_PER_PLAYER;
  }

  // "Gammon" (opponent bore off none) and "backgammon" (opponent still
  // has a checker in the winner's home board or on the bar) scoring, for
  // display purposes only - this app doesn't use a doubling cube/stakes.
  function scoreMultiplier(state, winner) {
    const loser = otherColor(winner);
    if (state.off[loser] > 0) return 1;
    const [lo, hi] = homeRange(winner);
    if (state.bar[loser] > 0) return 3;
    for (let p = lo; p <= hi; p++) {
      if (state.points[p].color === loser) return 3;
    }
    return 2;
  }

  // Variants: points a round is worth and the points that win the set.
  // "tawla31": as many points as the loser has checkers left, set to 31.
  // "mahbousa": 1 point, 2 if the loser has not borne off a checker, set to 3.
  const VARIANT_TARGET = { tawla31: 31, mahbousa: 3 };

  function variantScore(state, winner) {
    const loser = otherColor(winner);
    if (state.variant === "tawla31") return CHECKERS_PER_PLAYER - state.off[loser];
    return state.off[loser] > 0 ? 1 : 2;
  }

  // Neither side can move with any die (a wall in a variant): the round ends.
  function isDeadlocked(state) {
    for (const color of ["b", "w"]) {
      for (let die = 1; die <= 6; die++) if (getLegalMovesForDie(state, color, die).length) return false;
    }
    return true;
  }

  // The side with more checkers borne off wins a deadlocked round; null = level.
  function deadlockWinner(state) {
    if (state.off.b === state.off.w) return null;
    return state.off.b > state.off.w ? "b" : "w";
  }

  return {
    VARIANTS,
    VARIANT_TARGET,
    variantScore,
    isDeadlocked,
    deadlockWinner,
    checkersOn,
    POINTS,
    CHECKERS_PER_PLAYER,
    otherColor,
    direction,
    homeRange,
    isInHome,
    entryPoint,
    createInitialState,
    cloneState,
    allCheckersHome,
    getLegalMovesForDie,
    getPlayableMovesForDie,
    maxDiceUsable,
    applyMove,
    rollDice,
    hasAnyLegalMove,
    hasWon,
    scoreMultiplier
  };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = BackgammonCore;
}
if (typeof window !== "undefined") {
  window.BackgammonCore = BackgammonCore;
}

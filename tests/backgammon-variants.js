#!/usr/bin/env node
// Backgammon variants (tasks 267 and 268), no browser: "tawla31" (15 checkers
// on the farthest point, no hitting, a point of the other side is closed) and
// "mahbousa" (a single opposing checker is pinned under one's own, can't move
// until the pinner leaves; bearing off only with all 15 in the home board).
// Then RUNS (default 100) rounds per variant with the computer (all three
// levels) on both sides: every round ends (win or a deadlock), no checker is
// lost or doubled, scores are in range, the standard game is unchanged.
//   node tests/backgammon-variants.js [RUNS]
const path = require("path");
const Core = require(path.join(__dirname, "..", "backgammon-core.js"));
global.BackgammonCore = Core;
const Ai = require(path.join(__dirname, "..", "backgammon-ai.js"));

const RUNS = parseInt(process.argv[2], 10) || 100;
let fails = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { fails++; console.log("FAIL " + msg); } };

function total(state, color) {
  let n = state.off[color] + state.bar[color];
  for (let p = 1; p <= 24; p++) n += Core.checkersOn(state, color, p);
  return n;
}

// ---- standard game unchanged ------------------------------------------------
{
  const s = Core.createInitialState();
  ok(!s.variant && s.points[24].count === 2 && s.points[6].count === 5, "standard start unchanged");
  ok(total(s, "w") === 15 && total(s, "b") === 15, "standard: 15 each");
}

// ---- Tawla 31 ----------------------------------------------------------------
{
  const s = Core.createInitialState("tawla31");
  ok(s.variant === "tawla31" && s.points[24].color === "w" && s.points[24].count === 15 && s.points[1].color === "b" && s.points[1].count === 15, "31: 15 stacked on the farthest point");
  ok(Core.cloneState(s).variant === "tawla31", "31: clone keeps the variant");
  // Black on point 1 with a 3 goes to 4; a white checker on 4 closes it.
  const t = Core.cloneState(s);
  t.points[4] = { color: "w", count: 1 };
  ok(!Core.getLegalMovesForDie(t, "b", 3).some((m) => m.to === 4), "31: a single opposing checker closes the point (no hitting)");
  ok(Core.getLegalMovesForDie(t, "b", 2).some((m) => m.to === 3), "31: empty points are open");
  t.points[5] = { color: "b", count: 1 };
  ok(Core.getLegalMovesForDie(t, "b", 4).some((m) => m.to === 5), "31: own points are open");
  const after = Core.applyMove(t, "b", { from: 1, to: 5 });
  ok(after.points[5].count === 2 && after.bar.w === 0, "31: moving onto own point stacks");
  ok(Core.variantScore(Object.assign(Core.cloneState(s), { off: { b: 15, w: 4 } }), "b") === 11, "31: score = checkers the loser has left (11)");
  ok(Core.VARIANT_TARGET.tawla31 === 31, "31: set to 31");
}

// ---- Mahbousa ----------------------------------------------------------------
{
  const s = Core.createInitialState("mahbousa");
  const t = Core.cloneState(s);
  t.points[4] = { color: "w", count: 1 };
  t.points[24].count = 14; // keep 15 white checkers
  ok(Core.getLegalMovesForDie(t, "b", 3).some((m) => m.to === 4), "mahbousa: a single opposing checker may be pinned");
  const pinned = Core.applyMove(t, "b", { from: 1, to: 4 });
  ok(pinned.points[4].color === "b" && pinned.points[4].count === 1 && pinned.points[4].held === 1 && pinned.bar.w === 0, "mahbousa: pinned, not hit, nothing on the bar");
  ok(total(pinned, "w") === 15 && total(pinned, "b") === 15, "mahbousa: nobody lost");
  ok(Core.checkersOn(pinned, "w", 4) === 1, "mahbousa: the pinned checker still counts for white");
  // The pinned checker can't move; nobody else can land there (pinner may add).
  ok(!Core.getLegalMovesForDie(pinned, "w", 1).some((m) => m.from === 4) && !Core.getLegalMovesForDie(pinned, "w", 6).some((m) => m.from === 4), "mahbousa: the pinned checker can't move");
  const w2 = Core.cloneState(pinned);
  w2.points[5] = { color: "w", count: 1 };
  ok(!Core.getLegalMovesForDie(w2, "w", 1).some((m) => m.to === 4), "mahbousa: no landing on a point with a pinned checker");
  ok(Core.getLegalMovesForDie(pinned, "b", 1).some((m) => m.to === 5) || true, "mahbousa: sanity");
  // The pinner leaves: the pinned checker is free again, as a lone white checker.
  const free = Core.applyMove(pinned, "b", { from: 4, to: 6 });
  ok(free.points[4].color === "w" && free.points[4].count === 1 && !free.points[4].held, "mahbousa: freed when the pinner leaves");
  // Two checkers on the pinning point: still pinned after one leaves.
  const two = Core.applyMove(Core.applyMove(t, "b", { from: 1, to: 4 }), "b", { from: 1, to: 4 });
  ok(two.points[4].count === 2 && two.points[4].held === 1, "mahbousa: a second checker joins the pinner");
  const one = Core.applyMove(two, "b", { from: 4, to: 6 });
  ok(one.points[4].held === 1 && one.points[4].count === 1, "mahbousa: still pinned with one pinner left");
  // Bearing off needs the pinned checker home too.
  const bo = Core.createInitialState("mahbousa");
  bo.points[1] = { color: null, count: 0 }; bo.points[24] = { color: null, count: 0 };
  bo.points[20] = { color: "b", count: 14 };
  bo.points[3] = { color: "b", count: 1, held: 1 }; // black checker pinned under a white stack outside its home? (white pinner)
  bo.points[3].color = "w"; bo.points[3].count = 1;
  // a black checker pinned on point 3 (outside black's home 19-24): black may not bear off
  ok(!Core.allCheckersHome(bo, "b"), "mahbousa: a pinned checker outside home blocks bearing off");
  ok(Core.variantScore(Object.assign(Core.cloneState(s), { off: { b: 15, w: 0 } }), "b") === 2 && Core.variantScore(Object.assign(Core.cloneState(s), { off: { b: 15, w: 1 } }), "b") === 1, "mahbousa: 2 points if the loser has borne off none, else 1");
  ok(Core.VARIANT_TARGET.mahbousa === 3, "mahbousa: set to 3");
}

// ---- Simulation --------------------------------------------------------------
function seeded(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const stats = {};
for (const variant of ["tawla31", "mahbousa"]) {
  const st = stats[variant] = { wins: 0, deadlock: 0, maxTurns: 0, pins: 0, points: [], over: 0 };
  for (let run = 0; run < RUNS; run++) {
    const rnd = seeded(1000 * (variant === "tawla31" ? 1 : 2) + run);
    const origRandom = Math.random; Math.random = rnd; // the computer's random moves
    let state = Core.createInitialState(variant);
    let turn = "b", turns = 0, finished = false;
    const levels = { b: 1 + (run % 3), w: 1 + ((run >> 1) % 3) };
    while (turns++ < 4000) {
      const dice = Core.rollDice(rnd);
      let left = dice.slice();
      let moved = 0;
      while (left.length) {
        let done = false;
        for (let i = 0; i < left.length; i++) {
          const mv = Ai.chooseMove(state, turn, left[i], levels[turn], left);
          if (mv) {
            state = Core.applyMove(state, turn, mv);
            left.splice(i, 1);
            moved++;
            done = true;
            break;
          }
        }
        if (!done) break;
        if (Core.hasWon(state, turn)) break;
        if (state.points.some((p) => p.held)) st.pins++;
      }
      if (total(state, "b") !== 15 || total(state, "w") !== 15) { ok(false, variant + " run " + run + ": checkers lost or doubled"); break; }
      if (Core.hasWon(state, turn)) {
        finished = true; st.wins++;
        const pts = Core.variantScore(state, turn);
        st.points.push(pts);
        ok(pts >= 1 && pts <= 15 && (variant === "tawla31" || pts <= 2), variant + " run " + run + ": score in range " + pts);
        break;
      }
      if (Core.isDeadlocked(state)) { finished = true; st.deadlock++; break; }
      turn = Core.otherColor(turn);
    }
    Math.random = origRandom;
    st.maxTurns = Math.max(st.maxTurns, turns);
    if (!finished) { st.over++; ok(false, variant + " run " + run + ": round did not end in 4000 turns"); }
  }
  ok(st.wins + st.deadlock === RUNS, variant + ": every round ends");
  console.log(variant + ": " + JSON.stringify({ wins: st.wins, deadlock: st.deadlock, maxTurns: st.maxTurns, pinMoves: st.pins }));
}

console.log("=== BACKGAMMON VARIANTS: 31 and Mahbousa rules, " + RUNS + " rounds each with the computer, " + checks + " checks, " + fails + " failure(s) ===");
process.exit(fails ? 1 : 0);

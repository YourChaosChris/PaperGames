#!/usr/bin/env node
// Task 289: every example picture on a rules page agrees with the game's code.
global.Howto = { card: (n) => n };
const P = require("../rule-pictures.js");
const T = require("../tablut-core.js");
const R = require("../romme-core.js");
const S = require("../skyscrapers-core.js");
let fails = 0;
const ok = (c, m) => { if (!c) { console.log("FAIL " + m); fails++; } };

for (const name of Object.keys(P.TABLUT)) {
  const p = P.TABLUT[name], [or, oc] = p.at;
  const state = T.createInitialState();
  state.board = state.board.map((row) => row.map(() => null));
  state.currentPlayer = p.player;
  const side = { A: "attacker", D: "defender", K: "defender" };
  p.before.forEach((line, r) => line.split("").forEach((ch, c) => { if (side[ch]) state.board[r + or][c + oc] = { side: side[ch], king: ch === "K" }; }));
  // A king somewhere, out of the way, so the position is a game position.
  if (!p.before.join("").includes("K")) state.board[7][7] = { side: "defender", king: true };
  const move = { from: [p.move[0][0] + or, p.move[0][1] + oc], to: [p.move[1][0] + or, p.move[1][1] + oc] };
  ok(T.getLegalMoves(state, p.player).some((m) => String([m.from, m.to]) === String([move.from, move.to])), name + ": the drawn move is legal");
  const next = T.applyMove(state, p.player, move);
  p.after.forEach((line, r) => line.split("").forEach((ch, c) => {
    const cell = next.board[r + or][c + oc];
    const got = !cell ? "." : cell.king ? "K" : cell.side === "attacker" ? "A" : "D";
    ok(got === (ch === "#" ? "." : ch), name + ": after the move, " + r + "," + c + " is " + got);
  }));
  if (name === "escape") ok(next.gameOver && next.winner === "defender", "escape wins for the king");
  if (name === "surround") ok(next.gameOver && next.winner === "attacker", "surround wins for the attackers");
}

let id = 1;
const card = (n) => ({ id: id++, rank: { A: 1, J: 11, Q: 12, K: 13 }[n.slice(0, -1)] || Number(n.slice(0, -1)), suit: { "♠": "S", "♥": "H", "♦": "D", "♣": "C" }[n.slice(-1)] });
const meld = (names) => R.buildMeld(names.map(card));
const M = P.ROMME;
ok(meld(M.set) && meld(M.run), "romme: set and run are melds");
ok(!meld(M.twice), "romme: a suit twice is no set");
const worth = (melds) => melds.reduce((t, m) => t + R.pendingValue({ pending: [meld(m)] }), 0);
ok(worth(M.first) === 42 && worth(M.short) === 30, "romme: 42 and 30 points: " + worth(M.first) + ", " + worth(M.short));
ok(M.all.every((m) => meld(m)), "romme: the whole hand is melds");

// The pictures show a first meld: play them through the game with its
// default minimum.
function firstMeld(groups, last) {
  const hand = groups.map((g) => g.map(card));
  const rest = card(last);
  let s = R.createInitialState({ n: 2 });
  s.turn = 0; s.phase = "play";
  s.players[0].hand = [].concat(...hand, [rest]);
  s.players[0].opened = false;
  s.pending = []; s.melds = [];
  for (const g of hand) s = R.applyMove(s, { type: "meld", ids: g.map((c) => c.id) }).state;
  return { res: R.applyMove(s, { type: "confirmOpen" }), rest };
}
ok(firstMeld(M.first, "2♦").res.ok, "romme: the shown first meld may be laid out");
ok(!firstMeld(M.short, "2♦").res.ok, "romme: the refused first meld is refused");
const all = firstMeld(M.all, M.last);
ok(all.res.ok, "romme: the whole hand reaches the minimum: " + worth(M.all));
const end = all.res.ok && R.applyMove(all.res.state, { type: "discard", id: all.rest.id });
ok(end && end.ok && end.state.doubled === true, "romme: going out like this counts double");

const count = (l) => S.countVisible(l);
ok(count(P.ROW) === 2, "skyscrapers: two houses seen in the example row");
const lines = P.SOLVED.concat(P.SOLVED[0].map((_, c) => P.SOLVED.map((r) => r[c])));
ok(lines.every((l) => l.slice().sort().join("") === "1234"), "skyscrapers: the solved grid is valid");
ok(count([4, 1, 2, 3]) === 1 && count([1, 2, 3, 4]) === 4, "skyscrapers: the two safe starts");

console.log("rule-pictures: " + fails + " failures");
process.exit(fails ? 1 : 0);

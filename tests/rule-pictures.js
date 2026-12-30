#!/usr/bin/env node
// Task 289: every example picture on a rules page agrees with the game's code.
global.GermanCards = require("../german-cards.js");
global.CardFaces = new Function(require("fs").readFileSync(__dirname + "/../card-faces.js", "utf8") + "\nreturn CardFaces;")();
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

// ---- task 289, group 1: puzzles and Hnefatafl ----------------------------
for (const f of require("fs").readdirSync(__dirname + "/../rule-pics")) require("../rule-pics/" + f);
for (const name of Object.keys(P.PICTURES)) if (!name.startsWith("romme")) ok(P.PICTURES[name]().includes("<svg") && !/NaN|undefined/.test(P.PICTURES[name]()), name + ": draws");

{
  const H = require("../hashi-core.js"), h = P.HASHI;
  const b = H.buildBoard(h.rows, h.cols, h.islands.map((i) => ({ row: i[0], col: i[1], need: i[2] })));
  const counts = new Array(b.edges.length).fill(0);
  for (const [x, y, k] of h.bridges) {
    const e = b.edges.findIndex((d) => (d.a === x && d.b === y) || (d.a === y && d.b === x));
    ok(e >= 0, "hashi: the two islands may be joined");
    for (let i = 0; i < k; i++) ok(H.addBridge(b, counts, e), "hashi: bridge allowed");
  }
  ok(H.isComplete(b, counts), "hashi: the drawn bridges solve it");
  ok(H.countSolutions(b, 2) === 1, "hashi: there is only one solution");
}
{
  const S = require("../slitherlink-core.js"), d = P.SLITHERLINK;
  const edges = (rows, cols, on) => { const e = S.createEmptyEdges(rows, cols); on.forEach(([t, r, c]) => S.setEdge(e, { type: t, r, c }, S.ON)); return e; };
  const step = edges(1, 2, d.STEP.on);
  ok(S.onCountAroundCell(step, 0, 0) === 0 && S.onCountAroundCell(step, 0, 1) === 3, "slitherlink: 0 and 3 counted");
  ok(S.checkWin(edges(2, 2, d.LOOP.on), d.LOOP.clues, 2, 2), "slitherlink: the loop solves its clues");
}
{
  const d = P.KAKURO.DONE;
  ok(d[1][1] + d[1][2] === d[1][0][1] && d[1][1] + d[2][1] === d[0][1][0], "kakuro: both sums fit");
}
{
  const F = require("../futoshiki-core.js");
  for (const key of ["CHAIN", "SOLVED"]) {
    const p = P.FUTOSHIKI[key];
    ok(p.signs.every(([a, b]) => p.values[a] < p.values[b]), "futoshiki " + key + ": every sign holds");
  }
  const s = P.FUTOSHIKI.SOLVED;
  ok(F.isComplete({ size: 4, ineq: s.signs.map(([a, b]) => ({ a, b })) }, s.values), "futoshiki: the grid is complete for the game");
}
{
  const N = require("../nonogram-core.js"), d = P.NONOGRAM;
  const fits = (len, clue) => N.lineCandidates(clue, len);
  ok(String(N.computeClues([d.FULL]).rows[0]) === "3,1" && fits(5, [3, 1]).length === 1, "nonogram: 3 1 in five has one place");
  const all = fits(5, [4]).map((c) => Array.from(c, Number));
  ok(all.length === 2 && d.SURE.every((v, i) => v === (all.every((c) => c[i]) ? 1 : 0)), "nonogram: the shared cells of 4");
  const clues = N.computeClues(d.PICTURE);
  ok(N.countSolutions(clues.rows, clues.cols) === 1, "nonogram: the picture is the only solution");
}
{
  const N = require("../hnefatafl-core.js");
  for (const name of Object.keys(P.HNEFATAFL)) {
    const p = P.HNEFATAFL[name], [or, oc] = p.at;
    const state = N.createInitialState();
    state.board = state.board.map((row) => row.map(() => null));
    state.currentPlayer = p.player;
    const side = { A: "attacker", D: "defender", K: "defender" };
    p.before.forEach((l, r) => l.split("").forEach((ch, c) => { if (side[ch]) state.board[r + or][c + oc] = { side: side[ch], king: ch === "K" }; }));
    if (!p.before.join("").includes("K")) state.board[5][5] = { side: "defender", king: true };
    const move = { from: [p.move[0][0] + or, p.move[0][1] + oc], to: [p.move[1][0] + or, p.move[1][1] + oc] };
    ok(N.getLegalMoves(state, p.player).some((m) => String([m.from, m.to]) === String([move.from, move.to])), "hnefatafl " + name + ": legal move");
    const next = N.applyMove(state, p.player, move);
    p.after.forEach((l, r) => l.split("").forEach((ch, c) => {
      const cell = next.board[r + or][c + oc];
      const got = !cell ? "." : cell.king ? "K" : cell.side === "attacker" ? "A" : "D";
      ok(got === (ch === "#" ? "." : ch), "hnefatafl " + name + ": " + r + "," + c + " is " + got);
    }));
    if (name === "escape") ok(next.gameOver && next.winner === "defender", "hnefatafl: the king escapes");
    if (name === "surround") ok(next.gameOver && next.winner === "attacker", "hnefatafl: the king is caught at the edge");
  }
}

// ---- task 289, group 1: board and card games ------------------------------
{
  const G = require("../go-core.js"), d = P.GO;
  const read = (rows) => rows.map((r) => r.split("").map((c) => (c === "B" ? "b" : c === "W" ? "w" : null)));
  ok(G.countLiberties(read(d.liberties), 5, 2, 2) === 4, "go: four liberties");
  const res = G.tryMove(read(d.before), 5, d.move[0], d.move[1], "b", null, null);
  ok(res.legal && String(res.board) === String(read(d.after)), "go: the capture");
  const a = G.scoreArea(read(d.end), 5, 7.5);
  ok(a.blackScore === 10 && a.whiteScore === 17.5, "go: 10 against 17.5, " + JSON.stringify(a));
}
{
  const S = require("../shogi-core.js"), d = P.SHOGI;
  ok(S.inPromotionZone("b", 2) && !S.inPromotionZone("b", 3), "shogi: the zone is the far three rows");
  const state = S.createInitialState();
  state.board = state.board.map((r) => r.map(() => null));
  state.board[8][4] = { color: "b", type: "K" }; state.board[0][0] = { color: "w", type: "K" };
  state.board[1][4] = { color: "b", type: "R" }; state.board[0][4] = { color: "w", type: "S" };
  const took = S.applyMove(state, { from: [1, 4], to: [0, 4], promote: false });
  ok(took.hands.b.S === 1, "shogi: the captured silver goes to the hand");
  ok(S.isLegalDrop(took, "b", "S", 4, 4), "shogi: it may be dropped on an empty square");
  ok(S.canPromote("b", 3, 2) && !S.canPromote("b", 4, 3), "shogi: a pawn entering the zone may promote");
}
{
  const B = require("../bridge-core.js"), d = P.BRIDGE;
  const win = B.trickWinner(d.trump, d.trick.map((n, i) => ({ seat: i, card: P.french(n) })));
  ok((win.seat !== undefined ? win.seat : win) === d.winner, "bridge: the small trump wins");
  ok(B.contractPoints({ level: 4, strain: "H", doubled: 0 }) === 120, "bridge: four hearts 120");
}
{
  const S = require("../skat-core.js"), d = P.SKAT, game = { type: "C" };
  const ladder = S.trumpLadder(game);
  ok(String(ladder.map((c) => c.rank + c.suit)) === String(d.trumps.map(P.french).map((c) => c.rank + c.suit)), "skat: trump order");
  ok(S.gameValue(game, d.hand.map(P.french), {}).value === 36 || S.gameValue(game, d.hand.map(P.french), {}) === 36, "skat: value 36 " + JSON.stringify(S.gameValue(game, d.hand.map(P.french), {})));
}
{
  const S = require("../schafkopf-core.js"), d = P.SCHAFKOPF;
  const pics = d.obers.concat(d.unters, d.hearts).map((c) => c[0] + c[1]);
  ok(String(S.trumpLadder({ type: "sau", suit: "S" }).map((c) => c.rank + c.suit)) === String(pics), "schafkopf: trump order");
  ok(S.canCall(d.call.map((c) => ({ rank: c[0], suit: c[1] })), "S"), "schafkopf: may call grass");
}
{
  const D = require("../doppelkopf-core.js"), d = P.DOPPELKOPF;
  const list = [].concat(...d.trumps).map(P.french);
  ok(list.every(D.isTrump) && list.length * 2 === D.createDeck().filter(D.isTrump).length, "doppelkopf: all 26 trumps");
  ok(list.every((c, i) => !i || D.trumpStrength(c) < D.trumpStrength(list[i - 1])), "doppelkopf: in order");
}
{
  const C = require("../canasta-core.js"), d = P.CANASTA;
  const card = (n) => (n === "★" ? { joker: true, rank: 0 } : P.french(n));
  ok(C.validMeld(13, d.good.map(card)) && !C.validMeld(13, d.bad.map(card)), "canasta: two natural cards needed");
  ok(C.validMeld(13, d.canasta.map(card)) && C.isCanasta({ rank: 13, cards: d.canasta.map(card) }) && !C.isNaturalCanasta({ rank: 13, cards: d.canasta.map(card) }), "canasta: a mixed canasta");
}
{
  const V = require("../villains-core.js"), d = P.VILLAINS;
  const ids = V.spellDeck(), used = [];
  const hand = d.pay.map(([sign, value]) => ids.find((id) => !used.includes(id) && V.card(id).sign === sign && V.card(id).value === value && used.push(id)));
  const paid = V.payment(hand, d.sign, d.price + d.hero);
  ok(paid && paid.length === 4, "villains: all four cards pay 8: " + JSON.stringify(paid));
}
{
  const F = require("../forestvillage-core.js"), d = P.FOREST;
  for (const [rows, from] of [[d.rows, 4], [d.corner, 0]]) {
    const state = F.createGame(1, Math.random);
    state.players[0].pos = from;
    const want = [].concat(...rows).map((c, i) => (c === "x" ? i : -1)).filter((i) => i >= 0);
    ok(String(F.reachable(state, 0)) === String(want), "forestvillage: reachable from " + from + ": " + F.reachable(state, 0));
  }
}

// ---- group 2 ----
global.PieceIcons = require("../pieces.js");
global.XQ_SYMBOL_SVG = require("../xiangqi-pieces.js");
global.CakeIcons = require("../cake-icons.js");
for (const s of "chess xiangqi backgammon cardtactics cardduel adventurebook poker poch concan trix rings linienwaechter cake calcudoku killersudoku".split(" ")) {
  require("../rule-pics/" + s + ".js");
  const names = Object.keys(P.PICTURES).filter((n) => n.startsWith(s + "-"));
  ok(names.length > 0, s + ": has pictures");
  for (const n of names) ok(!/undefined|NaN/.test(P.PICTURES[n]()), n + ": draws cleanly");
}
{
  const X = require("../xiangqi-core.js");
  const put = (cut) => {
    const b = X.createInitialBoard().map((row) => row.map(() => null));
    cut.rows.forEach((line, r) => line.split("").forEach((ch, c) => {
      if (ch !== "." && ch !== "x") b[r + cut.at[0]][c + cut.at[1]] = { color: ch === ch.toLowerCase() ? "b" : "r", type: ch.toUpperCase() };
    }));
    return b;
  };
  const h = P.XIANGQI.horse, moves = X.pieceMoves(put(h), h.at[0] + 2, h.at[1] + 2).map((m) => String(m.to)).sort();
  const marked = [];
  h.rows.forEach((l, r) => l.split("").forEach((ch, c) => { if (ch === "x") marked.push((r + h.at[0]) + "," + (c + h.at[1])); }));
  ok(String(moves) === String(marked.sort()), "xiangqi: the horse reaches the marked points: " + moves);
  const can = P.XIANGQI.cannon, shots = X.pieceMoves(put(can), can.at[0], can.at[1]).filter((m) => m.captured);
  ok(shots.length === 1 && String(shots[0].to) === "3,5", "xiangqi: the cannon captures over the screen");
  const kept = X.getLegalMoves(put(P.XIANGQI.generals), "r").filter((m) => String(m.from) === "3,4");
  ok(kept.length > 0 && kept.every((m) => m.to[1] === 4), "xiangqi: the piece between the generals may not leave the file");
}
{
  const B = require("../backgammon-core.js"), d = P.BACKGAMMON;
  const state = () => { const s = B.createInitialState(); s.points = s.points.map(() => ({ color: null, count: 0 })); return s; };
  let s = state(); s.points[8] = { color: "w", count: 1 };
  for (let i = 0; i < 2; i++) {
    const m = B.getLegalMovesForDie(s, "w", d.move.dice[i]);
    ok(m.length === 1, "backgammon: one move for the " + d.move.dice[i]);
    s = B.applyMove(s, "w", m[0]).state || B.applyMove(s, "w", m[0]);
  }
  ok(s.points[d.move.path[2]].color === "w", "backgammon: the checker ends on point " + d.move.path[2]);
  s = state(); s.points[6] = { color: "w", count: 1 }; s.points[4] = { color: "b", count: 1 }; s.points[5] = { color: "b", count: 2 };
  ok(B.getLegalMovesForDie(s, "w", 1).length === 0, "backgammon: two checkers block");
  const hit = B.getLegalMovesForDie(s, "w", 2)[0], after = B.applyMove(s, "w", hit).state || B.applyMove(s, "w", hit);
  ok(after.bar.b === 1, "backgammon: a single checker is hit");
  s = state(); for (const k in d.off.w) s.points[k] = { color: "w", count: d.off.w[k] };
  ok(B.getLegalMovesForDie(s, "w", d.off.die).length > 0 && B.allCheckersHome(s, "w"), "backgammon: bearing off with a " + d.off.die);
}
{
  const C = require("../cardtactics-core.js");
  for (const id of P.CARDTACTICS.cards) ok(C.CARDS[id].moves.length === 2, "cardtactics: card " + id);
  ok(String(C.CARDS.arrow.moves) === "-1,0,-2,0" && String(C.CARDS.fork.moves) === "-1,-1,-1,1", "cardtactics: the drawn arrows are the cards");
}
{
  const D = require("../cardduel-core.js"), f = P.CARDDUEL.fight;
  const s = D.createGame(["forest", "stone"], 0, D.makeRng(1));
  const mk = (m, uid) => ({ id: "x", uid, atk: m.atk, hp: m.hp, max: m.hp, abil: [], ready: true });
  s.players[s.current].board = [mk(f.before[0], 901)]; s.players[1 - s.current].board = [mk(f.before[1], 902)];
  const me = s.current, act = D.legalActions(s).find((x) => x.type === "attack");
  D.apply(s, act);
  ok(s.players[me].board[0].hp === f.after[0].hp && s.players[1 - me].board[0].hp === f.after[1].hp, "cardduel: both creatures strike at once");
}
{
  const K = require("../poker-core.js");
  const card = (n) => P.french(n);
  const cats = P.POKER.hands.map((h) => K.evaluate(h.map(card)));
  for (let i = 1; i < cats.length; i++) ok(cats[i - 1] > cats[i], "poker: hand " + i + " beats hand " + (i + 1));
}
{
  const R2 = require("../rings-core.js"), d = P.RINGS;
  const after = R2.turn(d, d.before, 1, 1);
  ok(String(after) === String(d.after) && !R2.isSolved(d, d.before) && R2.isSolved(d, after), "rings: one turn solves the picture");
}
{
  const L = require("../linienwaechter-core.js"), d = P.GUARDS;
  const regions = "ABCDEF".split("").map((a) => [].concat(...d.areas.map((l, r) => l.split("").map((ch, c) => (ch === a ? r * 6 + c : -1)))).filter((i) => i >= 0));
  const grid = [].concat(...d.solved.map((l) => l.split("").map((ch) => (ch === "G" ? 1 : 0))));
  ok(L.findConflicts(6, 6, regions, grid).size === 0 && grid.filter(Boolean).length === 6, "linienwaechter: the solved board is solved");
}
for (const [core, d, name] of [["calcudoku", P.CALCUDOKU, "calcudoku"], ["killersudoku", P.KILLERSUDOKU, "killersudoku"]]) {
  const p = d.solved, sum = {};
  p.rows.forEach((l, r) => l.split("").forEach((ch, c) => { (sum[p.areas[r][c]] = sum[p.areas[r][c]] || []).push(Number(ch)); }));
  for (const a in p.labels) {
    const v = sum[a], label = p.labels[a], n = parseInt(label, 10), op = label.replace(/^\d+/, "");
    const got = op === "×" ? v.reduce((x, y) => x * y, 1) : op === "−" ? Math.abs(v[0] - v[1]) : v.reduce((x, y) => x + y, 0);
    ok(got === n, name + ": cage " + a + " " + label + " holds " + v);
    if (core === "killersudoku") ok(new Set(v).size === v.length, name + ": no digit twice in cage " + a);
  }
  const lines = p.rows.concat(p.rows[0].split("").map((_, c) => p.rows.map((r) => r[c]).join("")));
  if (core === "calcudoku") for (const l of lines) ok(new Set(l).size === l.length, name + ": no digit twice in a line");
  else ok(new Set(p.rows.join("")).size === 9, name + ": the box holds 1 to 9");
}
{
  const c = P.CONCAN, C = require("../concan-core.js"), f = (n) => P.french(n), ace = (x) => (x.rank === 14 ? { rank: 1, suit: x.suit } : x);
  for (const m of c.good) ok(C.meldOf(m.map(f).map(ace)), "concan: meld " + m);
  ok(!C.meldOf(c.bad.map(f).map(ace)), "concan: no meld " + c.bad);
  ok(C.meldOf(c.take.meld.concat(c.take.card).map(f)), "concan: the taken card fits");
}

// ---- group 3: line boards and others, each step replayed by the game's core ----
{
  const names = ["alquerque", "seega", "surakarta", "konane", "baghchal", "fanorona", "amazons", "animalchess", "maeusekreis", "dreitafeln"];
  for (const n of names) require("../rule-pics/" + n + ".js");
  for (const k in P.PICTURES) if (names.indexOf(k.split("-")[0]) >= 0) {
    const html = P.PICTURES[k]();
    ok(html && !/undefined|NaN/.test(html), k + " draws cleanly");
  }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  // Puts a cut-out into an otherwise empty board (flat array or 2D).
  const flat = (rows, W, at, map, empty, size) => {
    const b = new Array(size).fill(empty);
    rows.forEach((l, r) => l.split("").forEach((ch, c) => { if (ch in map) b[(r + at[0]) * W + c + at[1]] = map[ch]; }));
    return b;
  };
  const square = (rows, n, map) => {
    const b = Array.from({ length: n }, () => new Array(n).fill(null));
    rows.forEach((l, r) => l.split("").forEach((ch, c) => { if (ch in map) b[r][c] = map[ch]; }));
    return b;
  };
  const wb = { w: "w", b: "b" };

  const A = require("../alquerque-core.js"), a = P.ALQUERQUE;
  ok(same(flat(a.setup, 5, [0, 0], wb, null, 25), A.createInitialBoard()), "alquerque: setup is the game's");
  for (const [s, at] of [[a.jump, [1, 0]], [a.double, [0, 0]]]) {
    const before = flat(s.before, 5, at, wb, null, 25);
    ok(A.getLegalMoves(before, "w").some((m) => same(A.applyMove(before, m), flat(s.after, 5, at, wb, null, 25)) && m.captured.length === s.gone.length), "alquerque: jump");
  }

  const E = require("../seega-core.js"), e = P.SEEGA.take, ad = { A: "b", D: "w" };
  {
    const b = flat(e.before, 5, [0, 0], ad, null, 25), to = e.move[1][0] * 5 + e.move[1][1];
    b[e.move[0][0] * 5 + e.move[0][1]] = null; b[to] = "w";
    ok(same(E.capturesFor(b, to, "w"), [e.gone[0] * 5 + e.gone[1]]), "seega: the stone is trapped");
    ok(E.createInitialState("w").board.length === 25 && E.CENTER === 12, "seega: centre");
  }

  const S = require("../surakarta-core.js"), su = P.SURAKARTA.loop;
  {
    const b = new Array(36).fill(null), w = S.idx(su.white[0], su.white[1]), bl = S.idx(su.black[0], su.black[1]);
    b[w] = "w"; b[bl] = "b";
    ok(S.getCaptureMovesForPiece(b, w, "w").some((m) => m.to === bl && m.loopsUsed === 1), "surakarta: the loop capture");
  }

  const K = require("../konane-core.js"), k = P.KONANE, kad = { A: "b", D: "w" };
  {
    ok(same(K.openingRemovalOptions(K.createInitialBoard(6), "b").sort(), k.open.gone.slice().sort()), "konane: opening stones");
    const jb = square(k.jump.before, 3, kad);
    ok(K.getLegalMoves(jb, "b").some((m) => same(m.to, k.jump.move[1])), "konane: jump");
    const cb = square(k.chain.before, 3, kad);
    ok(K.enumerateFullMoves(cb, "b").some((m) => m.captured.length === 2 && same(m.to, [2, 2])), "konane: two jumps");
    const st = square(k.stuck, 4, kad);
    ok(!K.getLegalMoves(st, "b").length && !K.getLegalMoves(st, "w").length, "konane: nobody can jump");
  }

  const B = require("../baghchal-core.js"), bg = P.BAGHCHAL, tg = { T: "tiger", g: "goat" };
  {
    const st = B.createInitialState();
    st.board[12] = "goat";
    ok(same(flat(bg.start, 5, [0, 0], tg, null, 25), st.board), "baghchal: start");
    const j = B.createInitialState(); j.board = flat(bg.jump.before, 5, [0, 0], tg, null, 25);
    ok(B.getLegalMoves(j, "tiger").some((m) => m.type === "capture" && m.from === 0 && m.to === 2), "baghchal: jump");
    const z = B.createInitialState(); z.board = flat(bg.blocked, 5, [0, 0], tg, null, 25);
    ok(z.board.filter((v) => v === "goat").length <= 20 && !B.getLegalMoves(z, "tiger").length, "baghchal: tigers shut in");
  }

  const F = require("../fanorona-core.js"), fa = P.FANORONA;
  for (const s of [fa.approach, fa.withdraw]) {
    const b = flat(s.before, 9, s.at, wb, null, 45);
    ok(F.getLegalMoves(b, "w").some((m) => same(F.applyStep(b, m.from, m.to, m.captured), flat(s.after, 9, s.at, wb, null, 45)) && m.captured.length === 2), "fanorona: capture");
  }

  const Z = require("../amazons-core.js"), z = P.AMAZONS;
  {
    const big = (rows) => square(rows, 10, { D: "p1", A: "p2", "#": "burned" });
    const st = Z.createInitialState(); st.board = big(z.move.before);
    const m = Z.getLegalMoves(st, "p1").find((x) => same(x.from, z.move.move[0]) && same(x.to, z.move.move[1]) && same(x.arrow, z.shoot.move[1]));
    ok(m, "amazons: move and arrow are legal");
    const shut = Array.from({ length: 10 }, () => new Array(10).fill(null));
    z.stuck.forEach((l, r) => l.split("").forEach((ch, c) => { shut[r][c] = ch === "#" ? "burned" : ch === "A" ? "p2" : null; }));
    ok(!Z.playerHasAnyMove(shut, "p2"), "amazons: shut in");
  }

  const C = require("../animalchess-core.js"), an = P.ANIMALCHESS;
  {
    const st = C.createInitialState(), at = (p) => p[0] * 7 + p[1];
    st.board.fill(0); st.board[at(an.jump.lion)] = 7; st.board[at(an.jump.wolf)] = -4;
    ok(C.movesFor(st.board, "w").some((m) => m.from === at(an.jump.lion) && m.to === at(an.jump.wolf)), "animalchess: lion jumps and captures");
    ok(C.DEN.b === at(an.den.to), "animalchess: den");
  }

  const M = require("../maeusekreis-core.js"), ma = P.MAEUSEKREIS;
  ok(same(M.neighbours(1, "cat", ma.moves.cat).sort(), [1, 2, 7]), "maeusekreis: the cat's points");
  ok(M.neighbours(1, "cat", ma.caught.cat).indexOf(ma.caught.mouse) >= 0 && M.neighbours(1, "mouse", ma.caught.cat).indexOf(ma.caught.mouse) < 0, "maeusekreis: caught over the line");

  const D = require("../dreitafeln-core.js"), dr = P.DREITAFELN;
  {
    const lines = dr.won.map((b) => D.lineOf(b, 1) ? 1 : D.lineOf(b, 2) ? 2 : 0);
    ok(same(lines, [1, 0, 1]), "dreitafeln: two boards won");
    ok(dr.after[1][dr.card - 1] === 1, "dreitafeln: the card's field");
  }
}

// ---- group 4: the last hard games, checked against their cores ----
{
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const load = (g) => { require("../rule-pics/" + g + ".js"); return P[g.toUpperCase()]; };
  global.RulePictures = P;

  const L = require("../loosen-core.js"), lo = load("loosen");
  {
    const pz = { cells: lo.cells, gaps: lo.gaps }, st = L.startState(pz);
    ok(L.isFree(pz, st, 0) && !L.isFree(pz, st, 1), "loosen: ring 1 free, ring 2 not");
    ok(same(L.turn(pz, st, 1, 1).gaps, lo.turned), "loosen: the turn");
    const out = L.remove(st, 0);
    ok(L.isFree(pz, out, 1), "loosen: ring 2 hangs free");
  }

  const W = require("../wuerfelspur-core.js"), wu = load("wuerfelspur");
  {
    ok(same(W.TABLE, wu.table), "wuerfelspur: the table");
    ok(same(W.STARTS.map((q) => q.x), [wu.solid[0], wu.dashed[0]]), "wuerfelspur: the starts");
    let st = W.createInitialState();
    for (let i = 0; i < 3; i++) for (const [t, p] of [[wu.solid, 0], [wu.dashed, 1]]) {
      const n = t[1][i];
      ok(W.freeFaces(st, st.turn).indexOf(n) >= 0, "wuerfelspur: roll " + n + " of line " + p + " is possible");
      st = W.applyRoll(st, n);
    }
  }

  const Li = require("../lightswitch-core.js"), li = load("lightswitch");
  {
    const rows = (g) => g.map((r) => r.map((v) => (v ? "L" : ".")).join(""));
    const press = (r, c) => { const g = Li.createEmptyGrid(5), n = Li.pressCell(g, r, c); return rows(n || g); };
    ok(same(press(2, 2), li.cross), "lightswitch: the cross");
    ok(same(press(0, 0), li.corner), "lightswitch: the corner");
  }

  const K = require("../cratepusher-core.js"), cr = load("cratepusher");
  {
    const read = (rows) => {
      const all = rows.join("");
      const where = (set) => all.split("").map((ch, i) => (set.indexOf(ch) >= 0 ? i : -1)).filter((i) => i >= 0);
      return { level: { width: rows[0].length, height: rows.length, walls: all.split("").map((ch) => ch === "#"), targets: where("o*") }, pos: { pusher: where("@")[0], crates: where("$*") } };
    };
    const a = read(cr.push.before), b = read(cr.push.after), m = K.move(a.level, a.pos, "right");
    ok(m.ok && m.pusher === b.pos.pusher && same(m.crates, b.pos.crates), "cratepusher: the push");
    const done = K.move(b.level, b.pos, "right");
    ok(done.ok && K.isSolved(a.level, done.crates), "cratepusher: solved");
    const c = read(cr.stuck);
    ok(!!K.cornerStuck(c.level, c.pos.crates), "cratepusher: stuck in a corner");
  }

  const F = require("../zahlenfaden-core.js"), fa = load("zahlenfaden");
  {
    const cells = Object.keys(fa.marks).map(Number).sort((a, b) => fa.marks[a] - fa.marks[b]);
    const r = F.solve(fa.n, cells, 2, 100000);
    ok(r.count === 1 && same(r.solution, fa.path), "zahlenfaden: exactly this one line");
  }

  const I = require("../irrgarten-core.js"), ir = load("irrgarten");
  {
    const m = I.maze(ir.level, ir.k, "one"), r = I.route(m, m.start, m.goal);
    ok(r.length > 3 && r[0] === m.start && r[r.length - 1] === m.goal, "irrgarten: a way to the flag");
  }

  const Z = require("../zahlenschloss-core.js"), zs = load("zahlenschloss");
  ok(same(Z.feedback(zs.code, zs.guess), { right: 1, wrong: 1 }), "zahlenschloss: the clue");

  const T2 = require("../zahlenschritt-core.js"), zr = load("zahlenschritt");
  {
    let st = T2.createInitialState(1, () => 0.5);
    ok(st.max === zr.max, "zahlenschritt: the highest number");
    st.rows = 3;
    for (const m of zr.mids.concat(zr.mids)) st = T2.addMid(st, m);
    for (const card of zr.card) {
      st.phase = "place"; st.turn = "b"; st.card = card;
      const f = T2.fits(st);
      ok(f.some((x) => x.row === 0), "zahlenschritt: the card " + card + " fits the first row");
      const g = f.find((x) => x.row === 0); st = T2.place(st, g.row, g.col);
    }
  }

  const G = require("../gipfelwurf-core.js"), gi = load("gipfelwurf");
  {
    let st = G.roll(G.newGame({}, () => 0.1), null, gi.dice);
    const opts = G.options(st);
    ok(opts.length === gi.picks.length, "gipfelwurf: three choices");
    for (const [die, sum, up] of gi.picks) ok(opts.some((o) => G.SUMS[o.ridge].indexOf(sum) >= 0 && o.steps === up), "gipfelwurf: die " + die + " gives ridge " + sum + " up " + up);
    const i = G.ridgeOf(gi.ridge.sum);
    ok(G.LENGTHS[i] === gi.ridge.length && G.HUTS[i] === gi.ridge.hut && G.CREVASSES[i] === gi.ridge.crevasse, "gipfelwurf: ridge 7");
  }
}

// ---- group 5: board games, checked against their cores ----
{
  const load = (g) => { require("../rule-pics/" + g + ".js"); return P[g.toUpperCase()]; };
  global.RulePictures = P;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const empty = (n, m) => Array.from({ length: n }, () => Array(m || n).fill(null));

  const Ch = require("../checkers-core.js"), ch = load("checkers");
  for (const [k, dr] of [["step", 4], ["jump", 4], ["king", 0]]) {
    const p = ch[k], b = empty(8);
    p.before.forEach((row, r) => row.split("").forEach((v, c) => { if (v !== ".") b[r + dr][c] = v; }));
    const m = Ch.getLegalMoves(b, "w").find((x) => same([x.from[0] - dr, x.from[1]], p.from) && same([x.to[0] - dr, x.to[1]], p.to));
    ok(!!m, "checkers: " + k + " is legal");
    if (!m) continue;
    const a = Ch.applyMove(b, m), v = (a.board || a)[p.to[0] + dr][p.to[1]];
    ok(Ch.colorOf(v) === "w" && Ch.isKing(v) === (k === "king"), "checkers: " + k + " result");
  }

  const Rv = require("../reversi-core.js"), rv = load("reversi");
  {
    const b = empty(8);
    rv.row.split("").forEach((v, c) => { if (v !== ".") b[0][c] = v; });
    ok(Rv.flipsForMove(b, "b", 0, rv.move).length === 2, "reversi: two discs turn");
  }

  const Hx = require("../hex-core.js"), hx = load("hex");
  {
    const b = empty(hx.size);
    hx.win.forEach(([r, c, p]) => { b[r][c] = p; });
    ok(Hx.checkWin(b, "r") && !Hx.checkWin(b, "b"), "hex: black has won");
  }

  const Mo = require("../morris-core.js"), mo = load("morris");
  {
    const st = Mo.createInitialState();
    mo.before.b.forEach((i) => { st.board[i] = "b"; });
    mo.before.w.forEach((i) => { st.board[i] = "w"; });
    st.toPlace = { b: 7, w: 7 };
    ok(Mo.getLegalMoves(st, "b").some((m) => m.to === mo.place && m.remove === mo.remove), "morris: mill takes the stone");
  }

  const Wm = require("../wallmaze-core.js"), wm = load("wallmaze");
  {
    const st = Wm.createInitialState();
    ok(same([st.pawns.p1, st.pawns.p2], [wm.pawns.p1, wm.pawns.p2]), "wallmaze: start");
    ok(Wm.canPlaceWallShape(st, wm.wall.o, wm.wall.r, wm.wall.c), "wallmaze: the wall fits");
    st.pawns = { p1: wm.jump.p1, p2: wm.jump.p2 };
    ok(Wm.getLegalMoves(st, "p1").some((m) => same(m.to, wm.jump.to)), "wallmaze: the jump");
  }

  const Hm = require("../halma-core.js"), hm = load("halma");
  {
    const st = Hm.createInitialState(), j = hm.jump;
    st.board = empty(10);
    st.board[j.from[0]][j.from[1]] = "p1";
    j.over.forEach(([r, c]) => { st.board[r][c] = "p2"; });
    ok(Hm.getLegalMoves(st, "p1").some((m) => same(m.from, j.from) && same(m.to, j.to)), "halma: two jumps");
  }

  const St = require("../sternhalma-core.js"), sh = load("sternhalma");
  {
    const st = St.createInitialState(), l = sh.line;
    st.board = {};
    st.board[St.key(...l.own)] = "p1";
    st.board[St.key(...l.other)] = "p2";
    ok(St.getLegalMoves(st, "p1").some((m) => same([].concat(m.to).slice(0, 2), l.to.slice(0, 2))), "sternhalma: the jump");
  }

  const Ur = require("../ur-core.js"), ur = load("ur");
  {
    ok(ur.rosettes.every((n) => Ur.isRosette(n)) && !Ur.isRosette(1), "ur: the stars");
    const st = Ur.createInitialState();
    st.positions.b[0] = ur.hit.from;
    st.positions.w[0] = ur.hit.to;
    const q = createMove(Ur, st, ur);
    ok(q === false, "ur: the middle star is safe");
    st.positions.w[0] = 7; st.positions.b[0] = 5;
    ok(Ur.getLegalMoves(st, "b", 2).some((m) => m.to === 7 && m.captured), "ur: hitting");
  }
  function createMove(U, st, d) { return U.getLegalMoves(st, "b", d.hit.roll).some((m) => m.from === d.hit.from && m.captured); }

  const Se = require("../senet-core.js"), se = load("senet");
  {
    const st = Se.createInitialState();
    st.board = st.board.map(() => ({ owner: null, count: 0 }));
    st.board[0] = { owner: "a", count: 1 };
    st.board[2] = { owner: "b", count: 1 };
    ok(Se.isLegalMove(st, "a", 0, 2), "senet: the hit is legal");
    const a = Se.applyMove(st, "a", 0, 2).state.board;
    ok(a[2].owner === "a" && a[0].owner === "b", "senet: the pieces swap");
    ok(se.special[0] === Se.HOUSE_OF_REBIRTH + 1 && se.special[1] === Se.HOUSE_OF_BEAUTY + 1, "senet: special squares");
    ok(Se.rollSticks(() => 0.9).value === 6, "senet: no side counts six");
  }

  const Ma = require("../mancala-core.js"), ma = load("mancala");
  for (const k of ["sow", "take"]) {
    const st = Ma.createInitialState();
    st.board = ma[k].before.slice();
    const r = Ma.applyMove(st, "a", ma[k].from);
    const after = (r.state || r).board;
    ok(same(after, ma[k].after), "mancala: " + k + " " + JSON.stringify(after));
  }
}

// ---- group 6: medium games, checked against their cores ----
{
  const load = (g) => { require("../rule-pics/" + g + ".js"); return P[g.toUpperCase()]; };
  global.RulePictures = P;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const R = { A: 1, J: 11, Q: 12, K: 13 };
  const card = (n) => ({ rank: R[n.slice(0, -1)] || Number(n.slice(0, -1)), suit: n.slice(-1), faceUp: true });

  const Su = require("../sudoku-core.js"), su = load("sudoku");
  {
    const v = su.solved();
    const g = Array.from({ length: 9 }, (_, r) => v.slice(r * 9, r * 9 + 9));
    ok(Su.findConflicts(g).size === 0 && su.holes.length > 0, "sudoku: the grid is valid");
  }

  const Pg = require("../pegsolitaire-core.js"), pg = load("pegsolitaire");
  {
    const b = Pg.createInitialBoard();
    b[3][1] = true; b[3][2] = true; b[3][3] = false;
    ok(Pg.isLegalMove(b, 3, 1, 3, 3) && pg.jump.after === "..p", "pegsolitaire: the jump");
  }

  const Bc = require("../bullsandcows-core.js"), bc = load("bullsandcows");
  ok(same(Bc.computeFeedback(bc.secret, bc.guess), bc.pegs), "bullsandcows: the pegs");

  const Kl = require("../klondike-core.js"), kl = load("klondike");
  {
    const s = { "♠": Kl.SUITS.find((x) => /spade|^s$/i.test(x)) || Kl.SUITS[0] };
    const red = (n) => Object.assign(card(n), { suit: Kl.createDeck().find((c) => Kl.isRed(c)).suit });
    const black = (n) => Object.assign(card(n), { suit: Kl.createDeck().find((c) => !Kl.isRed(c)).suit });
    ok(s && Kl.canPlaceOnColumn(red(kl.card), [black(kl.column[0])]), "klondike: red on black");
    ok(Kl.canPlaceOnFoundation(black(kl.next), { [black(kl.next).suit]: kl.base.length }), "klondike: the foundation");
  }

  const Sp = require("../spidersolitaire-core.js"), sp = load("spidersolitaire");
  {
    ok(Sp.canPlaceOnColumn(card(sp.run[0]), sp.onto.map(card)), "spider: run onto the ten");
    ok(Sp.movableSequenceLength(sp.run.map(card)) === sp.run.length, "spider: the run moves together");
    ok(sp.full.length === Sp.SEQUENCE_LENGTH && !!Sp.completedSequenceSuit(sp.full.map(card)), "spider: a full run");
  }

  const Mb = require("../marblepush-core.js"), mb = load("marblepush");
  {
    // Row 4 is the long middle row; the line's right end is the board edge.
    const row = Mb.BY_ROW_COL[4], n = row.length;
    const put = (t) => { const b = new Array(Mb.TOTAL_CELLS).fill(null); t.split("").forEach((ch, i) => { if (ch !== ".") b[row[n - t.length + i]] = ch; }); return b; };
    for (const k of ["step", "push"]) {
      const from = put(mb[k].before), want = JSON.stringify(put(mb[k].after));
      ok(Mb.getLegalMoves(from, "b").some((m) => JSON.stringify(Mb.applyMove(from, "b", m).board || Mb.applyMove(from, "b", m)) === want), "marblepush: " + k);
    }
  }

  const Py = require("../pyramidsolitaire-core.js"), py = load("pyramidsolitaire");
  ok(card(py.pair[0]).rank + card(py.pair[1]).rank === Py.TARGET_SUM && same(py.rows[2].slice(0, 2), py.pair), "pyramid: the pair");

  const Ad = require("../admiralsgrid-core.js"), ad = load("admiralsgrid");
  {
    const fleet = Ad.addShip(Ad.createEmptyFleet(), "cruiser", 3, ad.ship);
    ok(Ad.fireShot(fleet, Ad.createShots(), ad.hit[0], ad.hit[1]).hit, "admiralsgrid: hit");
    ok(!Ad.fireShot(fleet, Ad.createShots(), ad.miss[0], ad.miss[1]).hit, "admiralsgrid: miss");
  }

  const Do = require("../domino-core.js"), dm = load("domino");
  {
    const st = Do.createInitialState(2, () => 0.3);
    st.chain = [];
    ok(dm.chain[dm.chain.length - 1][1] === dm.tile[0], "domino: the halves match");
  }

  const Nn = require("../noneighbors-core.js"), nn = load("noneighbors");
  {
    ok(Nn.findConflicts(nn.rows, nn.cols, nn.blocks, nn.solved).size === 0 && nn.solved.every((v) => v > 0), "noneighbors: solved");
    ok(nn.givens.every((v, i) => !v || v === nn.solved[i]), "noneighbors: givens fit");
  }
}

// ---- group 7: medium games, checked against their cores ----
{
  const load = (g) => { require("../rule-pics/" + g + ".js"); return P[g.toUpperCase()]; };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const R = { A: 1, J: 11, Q: 12, K: 13 };
  const card = (n) => ({ rank: R[n.slice(0, -1)] || Number(n.slice(0, -1)), suit: n.slice(-1) });
  const S = { "♠": "S", "♥": "H", "♦": "D", "♣": "C" };

  const Sw = require("../schwimmen-core.js"), sw = load("schwimmen");
  {
    const cv = (list) => list.map(card).map((c) => ({ rank: c.rank, suit: Sw.SUITS[["♠", "♥", "♦", "♣"].indexOf(c.suit)] }));
    ok(Sw.handScore(cv(sw.hand)) === 31, "schwimmen: 31");
    ok(Sw.handScore(cv(sw.before.slice(1).concat(sw.middle[0]))) > Sw.handScore(cv(sw.before)), "schwimmen: the swap helps");
  }

  const Du = require("../durak-core.js"), du = load("durak");
  ok(Du.beats(card(du.higher[1]), card(du.higher[0]), du.trumpSuit), "durak: higher");
  ok(Du.beats(card(du.trump[1]), card(du.trump[0]), du.trumpSuit), "durak: trump");

  const Fg = require("../foxandgeese-core.js"), fg = load("foxandgeese");
  {
    const b = Fg.createInitialBoard().map((v) => (v === null ? null : ""));
    b[Fg.idx(3, 2)] = "F"; b[Fg.idx(3, 3)] = "G";
    const goose = Fg.createInitialBoard().find((v) => v && v !== "F");
    b[Fg.idx(3, 3)] = goose;
    const m = Fg.getLegalMoves(b, "fox").find((x) => x.to === Fg.idx(3, 4));
    ok(!!m && m.captured.length === 1 && fg.jump.after === "..F", "foxandgeese: the jump");
    const start = Fg.createInitialBoard();
    ok(Fg.countGeese(start) === 13 && start[Fg.CENTER] === "F" && start[Fg.idx(4, 0)] === goose && start[Fg.idx(3, 0)] === "", "foxandgeese: the start");
  }

  const Lu = require("../ludo-core.js"), al = load("arrowludo");
  ok(Lu.ARROW_SQUARES.length === 4 && Math.abs(Lu.ARROW_SQUARES[2] - Lu.ARROW_SQUARES[0]) === al.flight, "arrowludo: opposite arrows");

  const Yu = require("../yut-core.js"), yu = load("yut");
  {
    let i = 0;
    const t = Yu.throwSticks(() => (i++ < yu.flat ? 0 : 0.9));
    ok((t.steps || t) === yu.flat, "yut: two flat sides are two steps");
  }

  load("blockers");
  load("blackjack");
  const Bj = require("../blackjack-core.js");
  {
    const cv = (list) => list.map(card).map((c) => ({ rank: c.rank, suit: c.suit }));
    const val = (l) => { const v = Bj.handValue("blackjack", cv(l)); return v.total || v; };
    ok(val(P.BLACKJACK.hand) === 19 && val(P.BLACKJACK.best) === 21, "blackjack: 19 and 21");
  }

  const Tp = require("../tenpairs-core.js"), tp = load("tenpairs");
  {
    const st = (t) => ({ cells: t.split("").map((ch) => ({ d: ch === "x" ? 0 : Number(ch), x: ch === "x" })) });
    ok(Tp.check(st(tp.next), 0, 1) === Tp.check(st("19"), 0, 1), "tenpairs: neighbours");
    ok(Tp.check(st(tp.across), 0, 2) === Tp.check(st("19"), 0, 1), "tenpairs: across a crossed field");
  }

  const Rg = require("../rechengitter-core.js"), rg = load("rechengitter");
  {
    const n = rg.nums;
    ok(new Set(n).size === 9, "rechengitter: 1 to 9 once");
    for (let k = 0; k < 3; k++) {
      ok(Rg.evalLine(n[k * 3], rg.rows[k][0], n[k * 3 + 1], rg.rows[k][1], n[k * 3 + 2]) === rg.line(n.slice(k * 3, k * 3 + 3), rg.rows[k]), "rechengitter: row " + k);
      ok(Rg.evalLine(n[k], rg.cols[k][0], n[k + 3], rg.cols[k][1], n[k + 6]) === rg.line([n[k], n[k + 3], n[k + 6]], rg.cols[k]), "rechengitter: column " + k);
    }
  }

  const Pm = require("../pentomino-core.js"), pm = load("pentomino");
  {
    const cells = {};
    pm.full.forEach((row, r) => row.split("").forEach((ch, c) => { (cells[ch] = cells[ch] || []).push([r, c]); }));
    const norm = (l) => { const r = Math.min(...l.map((p) => p[0])), c = Math.min(...l.map((p) => p[1])); return JSON.stringify(l.map((p) => [p[0] - r, p[1] - c]).sort((a, b) => a[0] - b[0] || a[1] - b[1])); };
    ok(Object.keys(cells).length === 5 && Object.keys(cells).every((k) => Pm.ORIENTS[k].some((o) => norm(o) === norm(cells[k]))), "pentomino: five real pieces");
  }
}

// ---- group 8: medium games, checked against their cores ----
{
  const load = (g) => { require("../rule-pics/" + g + ".js"); return P[g.toUpperCase()]; };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  const Gl = require("../glidelanes-core.js"), gl = load("glidelanes");
  ok(!Gl.canLeave(gl, Gl.occupancy(gl, [true, true]), 0) && Gl.canLeave(gl, Gl.occupancy(gl, [true, true]), 1), "glidelanes: one arrow blocked, one free");
  {
    const one = { rows: gl.rows, cols: gl.cols, arrows: gl.arrows.slice(0, 1) };
    ok(Gl.canLeave(one, Gl.occupancy(one, [true]), 0), "glidelanes: free after the other left");
  }

  const Tg = require("../tangram-core.js"), tg = load("tangram");
  {
    const want = Tg.solve(Tg.parseFigure(Tg.FIGURES[0][2])).map((p) => Tg.polygon(Tg.KIND[p.piece], p.k, p.flip).map((q) => [q[0] + p.x, q[1] + p.y]));
    ok(tg.polys.length === 7 && same(tg.polys, want), "tangram: the house");
  }

  const Cp = require("../catplaces-core.js"), cp = load("catplaces");
  ok(Cp.isSolved(cp, cp.solution), "catplaces: solved");

  const Sj = require("../sternjagd-core.js"), sj = load("sternjagd");
  ok(sj.die >= 1 && Sj.STARS === 3 && Sj.reachable(0, sj.die).length > 0, "sternjagd: the move");

  const Kb = require("../kleeberg-core.js"), kb = load("kleeberg");
  {
    const play = (marks) => marks.reduce((st, m) => { ok(st.current + 1 === m[1], "kleeberg: whose turn"); const next = Kb.place(st, m[0]); ok(next !== st, "kleeberg: field " + m[0] + " is open"); return next; }, Kb.newGame({}));
    const start = play(kb.start);
    ok(kb.open.every((i) => Kb.open(start.board, i)) && Kb.openCells(start.board).length === kb.open.length, "kleeberg: open fields");
    const end = play(kb.line);
    ok(end.phase !== "play", "kleeberg: three in a line ends the game");
  }

  const Ts = require("../teufelsieben-core.js"), ts = load("teufelsieben");
  ok(Ts.handPoints({ status: "stopped", numbers: ts.run, bridges: 0, collectors: 0, courageUsed: 0 }) === 28, "teufelsieben: 28 points");

  load("advent");

  const Zb = require("../zahlenbild-core.js"), zb = load("zahlenbild");
  ok(same(zb.dots, Zb.MOTIFS.easy[0].dots()), "zahlenbild: the house");

  const Vz = require("../viererzug-core.js"), vz = load("viererzug");
  for (const k of ["line", "square"]) {
    const b = vz[k].map((row) => row.split("").map((ch) => (ch === "." ? null : ch)));
    const w = Vz.getWinner(b);
    ok(!!w && w.winner === "A", "viererzug: " + k);
  }
}

// ---- group 9: easy games ----
{
  const load = (g) => { require("../rule-pics/" + g + ".js"); return P[g.toUpperCase()]; };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const marks = (rows, map) => rows.map((r) => r.split("").map((ch) => (ch === "." ? null : map[ch])));

  const bi = load("bingo");
  ok(bi.drawn.every((n) => bi.card.indexOf(n) >= 0), "bingo: drawn numbers are on the card");

  const Fr = require("../fourinarow-core.js"), fr = load("fourinarow");
  const colors = (rows) => { const blank = Array.from({ length: Fr.ROWS - rows.length }, () => ".".repeat(Fr.COLS)); const b = Fr.createInitialBoard(); const A = "b", D = Fr.otherColor("b"); marks(blank.concat(rows), { A, D }).forEach((row, r) => row.forEach((v, c) => { b[r][c] = v || b[r][c]; })); return b; };
  ok(!Fr.getWinner(colors(fr.drop)) && !!Fr.getWinner(colors(fr.win)), "fourinarow: four in a diagonal");

  load("gomoku");
  ok(P.GOMOKU.board.some((r) => r.indexOf("AAAAA") >= 0), "gomoku: five");

  const tt = load("tictactoe");
  ok(tt.win[0] === "XXX" && !tt.turn.some((r) => r === "XXX"), "tictactoe: three");

  const Ya = require("../yatzy-core.js"), ya = load("yatzy");
  ok(Ya.potentialScore("fullHouse", ya.full) > 0 || Ya.potentialScore(ya.full, "fullHouse") > 0, "yatzy: full house");

  const Tw = require("../twenty48-core.js"), tw = load("twenty48");
  {
    const grid = [tw.before.slice(), [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    const out = Tw.slideGrid(grid, "left");
    ok(same((out.grid || out)[0], tw.after), "twenty48: the slide");
  }

  load("pairs");

  const wa = load("war");
  ok(wa.tie[0][0] === wa.tie[1][0] && wa.war[1][0] === "A", "war: tie then ace");

  load("oldmaid");

  const Sn = require("../snakesladders-core.js"), sn = load("snakesladders");
  ok(sn.ladder[1] > sn.ladder[0], "snakesladders: up");

  const Sl = require("../slidepuzzle-core.js"), sl = load("slidepuzzle");
  {
    const st = { size: 3, tiles: sl.before.slice(), moves: 0 };
    ok(Sl.isSolvable(st.tiles, 3) && Sl.canMove(st, 8), "slidepuzzle: the 8 can move");
  }

  const Ha = require("../hanoi-core.js"), ha = load("hanoi");
  {
    const st = { discs: 3, pegs: ha.start.map((p) => p.slice()), moves: 0, history: [] };
    ok(Ha.canMove(st, 0, 2).ok, "hanoi: the step");
    ok(same(ha.step, [[3, 2], [], [1]]), "hanoi: after the step");
  }
}

// ---- group 10: easy games ----
{
  const load = (g) => { require("../rule-pics/" + g + ".js"); return P[g.toUpperCase()]; };

  const Ni = require("../nim-core.js"), ni = load("nim");
  ok(ni.take <= ni.heaps[2] && Ni.nimSum(ni.heaps) !== undefined, "nim: take from a heap");

  const Ma = require("../maumau-core.js"), ma = load("maumau");
  {
    const card = (n) => ({ rank: n.slice(0, -1), suit: n.slice(-1) });
    const top = card(ma.top), same = (c) => c.rank === "J" || c.suit === top.suit || c.rank === top.rank;
    ok(ma.ok.map(card).every(same) && !ma.no.map(card).some(same) && Ma.JACK === 11, "maumau: what fits");
  }

  load("dotsandboxes");
  load("mahjong");

  const Mt = require("../matches-core.js"), mt = load("matches");
  {
    const value = (t) => { const [l, r] = t.split("="); return l.split("+").reduce((a, b) => a + Number(b), 0) === Number(r); };
    const diff = (a, b) => Mt.DIGITS[a].split("").filter((c) => Mt.DIGITS[b].indexOf(c) < 0).length;
    ok(!value(mt.wrong) && value(mt.right) && diff("3", "5") === 1 && diff("5", "3") === 1, "matches: one stick fixes the sum");
  }

  const Sh = require("../shapesort-core.js"), sh = load("shapesort");
  ok(sh.before[2].length === 0 && sh.after[2].join() === "c,c", "shapesort: two circles move");

  const Li = require("../linkpairs-core.js"), li = load("linkpairs");
  {
    const used = [].concat(...li.paths);
    ok(new Set(used).size === li.size * li.size && used.length === li.size * li.size, "linkpairs: every square used once");
    ok(li.paths.every((p, i) => p[0] === li.ends[i][0] && p[p.length - 1] === li.ends[i][1] && p.every((c, k) => !k || Math.abs((c % 3) - (p[k - 1] % 3)) + Math.abs(Math.floor(c / 3) - Math.floor(p[k - 1] / 3)) === 1)), "linkpairs: straight steps between the ends");
  }

  load("differences");
  const od = load("oddone");
  ok(od.cards.filter((c) => c === od.cards[od.odd]).length === 1, "oddone: one odd card");
  const sm = load("shadowmatch");
  ok(sm.shadows[sm.right] === sm.picture, "shadowmatch: same outline");
  const pr = load("patternrow");
  ok(pr.row[pr.row.length - 2] !== pr.next && pr.answers.indexOf(pr.next) >= 0, "patternrow: next sign");
}

// ---- group 11: easy games ----
{
  const load = (g) => { require("../rule-pics/" + g + ".js"); return P[g.toUpperCase()]; };
  const sb = load("suchbild");
  ok(sb.odd >= 0 && sb.odd < sb.size[0] * sb.size[1], "suchbild: one odd sign");
  const as = load("animalsudoku");
  {
    const four = (l) => new Set(l).size === 4, R = as.rows, I = [0, 1, 2, 3];
    ok(R.every(four) && I.every((c) => four(R.map((r) => r[c]))) && I.every((b) => four(I.map((i) => R[Math.floor(b / 2) * 2 + Math.floor(i / 2)][(b % 2) * 2 + (i % 2)]))) && R[as.gap[0]][as.gap[1]] === "cat", "animalsudoku: a full grid, the cat is missing");
  }
  const zw = load("zoowurf");
  ok(zw.card.length >= 3 && zw.dice.some((d) => zw.card.indexOf(d) >= 0) && zw.dice.indexOf("paw") >= 0, "zoowurf: cow and paw");
  const pf = load("pfotenwurf");
  ok(pf.dice.length === 5 && pf.dice.filter((d) => d === "cat" || d === "paw").length === pf.same, "pfotenwurf: three cats");
  const kk = load("klappenkasten");
  {
    const sum = (l) => l.reduce((a, b) => a + b, 0);
    ok(sum(kk.dice) === sum(kk.close) && kk.close.every((n) => kk.closed.indexOf(n) < 0), "klappenkasten: 1 + 7");
  }
  const sw = load("steckwuerfeln");
  ok(sw.dice[0] + sw.dice[1] === 6 && sw.dice[0] !== sw.dice[1], "steckwuerfeln: 6 or 2 and 4");
  const wf = load("weidefreunde");
  ok(wf.farm.indexOf(wf.die) >= 0 && wf.pasture.indexOf(wf.die) < 0, "weidefreunde: the pig is taken");
  const lu = load("ludo");
  ok(lu.die === 6 && lu.move > 0 && lu.move < 6, "ludo: a six starts");
  const ct = load("categories");
  ok(ct.rows.every((r) => (r[0] === r[1] ? r[2] === 5 && r[3] === 5 : r[1] ? r[2] === 10 && r[3] === 10 : r[2] === 20 && !r[3])), "categories: 5, 10, 20");
  const fc = load("freecell");
  {
    const red = (n) => n.slice(-1) === "\u2665" || n.slice(-1) === "\u2666";
    ok(Number(fc.onto[0].slice(0, -1)) === Number(fc.onto[1].slice(0, -1)) + 1 && red(fc.onto[0]) !== red(fc.onto[1]) && fc.base[0].slice(-1) === fc.base[1].slice(-1), "freecell: stack and base");
  }
  const ms = load("minesweeper");
  ok(ms.mines.length === 1 && ms.open.length === 8, "minesweeper: one mine");
}

console.log("rule-pictures: " + fails + " failures");
process.exit(fails ? 1 : 0);

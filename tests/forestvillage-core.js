// tests/forestvillage-core.js
// ForestVillageCore ("Forest Village", rules 4, task 246): data, rules and
// computer games.
//  1. 50 different cards (25 buildings, 25 animals) in five habitats with
//     5 buildings and 5 animals each; a 3 x 3 forest map; every card, field,
//     resource, habitat and task has its text in 12 languages; no seasons,
//     no village limit, no discount left in the core.
//  2. GAMES (default 500) computer games for each number of players (1 to
//     4), levels mixed and rotated over the seats: every game ends after
//     TURNS turns each, every move is legal, resources never go below 0.
//     Printed: wins per level, points, cards per village.
//  3. Seat advantage: GAMES games per number of players (2 to 4) with Hard
//     on every seat; every seat wins within 5 percentage points of the fair
//     share; with 2 players the starting player wins 45-55 %.
//  4. Levels: Hard beats Easy in at least 75 %, Hard beats Medium and
//     Medium beats Easy in more than 50 % of 2-player games (seats swapped).
//  5. Single rules: movement 1-2 steps without diagonals, no standing
//     still, shared fields give less, income on every second own turn (not
//     when built), home ranges, end bonuses by habitat, tasks, game end,
//     old saves (rules 3) are not current.
// No server or browser needed.

const path = require("path");
const F = require(path.join(__dirname, "..", "forestvillage-core.js"));
const STRINGS = require("./load-i18n").loadI18n().STRINGS;

const fails = [];
const check = (cond, msg) => { if (!cond) fails.push(msg); };
const N = parseInt(process.env.GAMES || "500", 10);
const LEVELS = ["easy", "medium", "hard"];

// --- 1. data -----------------------------------------------------------------
const ids = F.CARDS.map((c) => c.id);
check(new Set(ids).size === 50, "50 different cards expected, got " + new Set(ids).size);
check(F.CARDS.filter((c) => c.kind === "building").length === 25, "25 buildings expected");
F.HABITATS.forEach((h) => {
  const b = F.CARDS.filter((c) => c.habitat === h && c.kind === "building").length;
  const a = F.CARDS.filter((c) => c.habitat === h && c.kind === "animal").length;
  check(b === 5 && a === 5, h + ": 5 buildings and 5 animals expected, got " + b + "/" + a);
});
F.CARDS.forEach((c) => {
  check(F.HABITATS.indexOf(c.habitat) !== -1, c.id + ": unknown habitat " + c.habitat);
  check(!("partner" in c), c.id + ": cards have no fixed partner any more");
  check(Object.keys(c.cost).every((k) => F.RES.indexOf(k) !== -1 && c.cost[k] > 0), c.id + ": bad cost");
  ["prod", "gain"].forEach((x) => check(!c.fx[x] || Object.keys(c.fx[x]).every((k) => F.RES.indexOf(k) !== -1), c.id + ": " + x + " uses an unknown resource"));
});
// Own names only (task 159): none of the old card ids, no `meadow`.
["lookout", "inn", "school", "fairground", "resinkettle"].forEach((id) => check(ids.indexOf(id) === -1, "old card id " + id + " is still used"));
check(!("MEADOW" in F) && F.CLEARING === F.FIELDS.length, "one open card per forest field (CLEARING)");
// Rules 4: own core (task 246) - none of the old pieces are left.
check(!("SEASONS" in F) && !("MAX_VILLAGE" in F) && !("discountedAnimal" in F) && !("MAX_WORKERS" in F), "no seasons, village limit, discount or worker pool");
check(F.FIELDS.length === F.GRID * F.GRID && F.FIELDS[F.START_FIELD].id === "market", "3 x 3 forest with the Market in the middle");
check(F.TASKS.every((t) => ["producers", "animals", "buildings", "full", "allres"].indexOf(t.id) === -1), "no task about card kinds or production");
check(F.CARDS.every((c) => !c.fx.end || ["habitat", "kinds", "range"].indexOf(c.fx.end.per) !== -1), "end bonuses count habitats or ranges only");
const keys = ids.map((id) => "fv_card_" + id)
  .concat(F.FIELDS.map((f) => "fv_field_" + f.id), F.RES.map((r) => "fv_res_" + r),
    F.TASKS.map((t) => "fv_task_" + t.id), F.HABITATS.map((h) => "fv_habitat_" + h));
keys.forEach((k) => Object.keys(STRINGS).forEach((l) => check(!!STRINGS[l][k], l + ": no text " + k)));
const de = ids.map((id) => STRINGS.de["fv_card_" + id]);
check(new Set(de).size === de.length, "German card names repeat");

let maxHand = 0;
function play(n, levelOf, seed) {
  const rng = F.makeRng(seed);
  const s = F.createGame(n, rng);
  let steps = 0;
  while (!s.over && steps < 3000) {
    const a = F.chooseAction(s, levelOf(s.current), rng);
    if (!F.isLegal(s, a)) return { s, broken: "illegal move " + JSON.stringify(a) };
    F.apply(s, a, rng);
    const bad = s.players.find((p) => F.RES.some((k) => p.res[k] < 0) || p.turns > F.TURNS);
    if (bad) return { s, broken: "negative resources or too many turns" };
    s.players.forEach((p) => { maxHand = Math.max(maxHand, p.hand.length); });
    steps++;
  }
  if (!s.over) return { s, broken: "did not end" };
  if (s.players.some((p) => p.turns !== F.TURNS)) return { s, broken: "not everybody had " + F.TURNS + " turns" };
  return { s, steps };
}

// --- 2. mixed computer games ----------------------------------------------------
const t0 = Date.now();
const lvWins = { easy: 0, medium: 0, hard: 0 }, lvGames = { easy: 0, medium: 0, hard: 0 }, lvPts = { easy: 0, medium: 0, hard: 0 };
[1, 2, 3, 4].forEach((n) => {
  let games = 0, turns = 0, minS = Infinity, maxS = -Infinity, soloWins = 0, sum = 0, cards = 0, full = 0; // full: built on every turn
  for (let g = 0; g < N; g++) {
    const lv = Array.from({ length: n }, (_, i) => LEVELS[(g + i) % 3]);
    const r = play(n, (i) => (n === 1 ? "medium" : lv[i]), 707 * n + g);
    if (r.broken) { fails.push(n + " players, game " + g + ": " + r.broken); continue; }
    const s = r.s;
    games++;
    turns += s.players.reduce((a, p) => a + p.turns, 0) / n;
    const w = F.winners(s);
    s.players.forEach((p, i) => {
      const t = F.score(s, i).total;
      minS = Math.min(minS, t); maxS = Math.max(maxS, t); sum += t; cards += p.village.length; if (p.village.length >= F.TURNS) full++;
      if (n > 1) { lvGames[lv[i]]++; lvPts[lv[i]] += t; if (w.indexOf(i) !== -1) lvWins[lv[i]] += 1 / w.length; }
    });
    if (n === 1 && w.length) soloWins++;
  }
  const avg = (sum / games / n).toFixed(1), cpp = (cards / games / n).toFixed(1) + " (full " + (100 * full / games / n).toFixed(0) + " %)";
  if (n === 1) console.log("1 player, " + games + " games (Medium): target " + F.SOLO_TARGET + " reached in " + (100 * soloWins / games).toFixed(1) + " %; points " + minS + " to " + maxS + " (mean " + avg + "); " + cpp + " cards; " + (turns / games).toFixed(1) + " turns");
  else console.log(n + " players, " + games + " games (levels mixed): points " + minS + " to " + maxS + " (mean " + avg + "); " + cpp + " cards per village; " + (turns / games).toFixed(1) + " turns per player");
});
console.log("wins per level (share of player games, 2-4 players): " + LEVELS.map((l) => l + " " + (100 * lvWins[l] / lvGames[l]).toFixed(1) + " % (mean " + (lvPts[l] / lvGames[l]).toFixed(1) + " points)").join(", "));
console.log("largest hand: " + maxHand + " cards; hung games: " + fails.filter((f) => /did not end/.test(f)).length);
check(lvWins.hard / lvGames.hard > lvWins.medium / lvGames.medium && lvWins.medium / lvGames.medium > lvWins.easy / lvGames.easy, "wins per level should rise with the level");

// --- 3. seat advantage (Hard on every seat) ---------------------------------------
[2, 3, 4].forEach((n) => {
  const wins = Array(n).fill(0);
  let games = 0;
  for (let g = 0; g < N; g++) {
    const r = play(n, () => "hard", 31000 * n + g);
    if (r.broken) { fails.push("seat test " + n + " players, game " + g + ": " + r.broken); continue; }
    games++;
    const w = F.winners(r.s);
    w.forEach((i) => { wins[i] += 1 / w.length; });
  }
  const fair = 100 / n;
  const pct = wins.map((x) => 100 * x / games);
  pct.forEach((x, i) => check(Math.abs(x - fair) <= 5, n + " players: seat " + i + " wins " + x.toFixed(1) + " %, fair share " + fair.toFixed(1) + " %"));
  if (n === 2) check(pct[0] >= 45 && pct[0] <= 55, "2 players: the starting player wins " + pct[0].toFixed(1) + " %, expected 45-55 %");
  console.log("wins per seat (Hard, " + n + " players, " + games + " games): " + pct.map((x, i) => "seat " + i + " " + x.toFixed(1) + " %").join(" / ") + " (fair " + fair.toFixed(1) + " %)");
});

// --- 4. levels head to head ------------------------------------------------------
function duel(a, b, M, seed) {
  let wins = 0;
  for (let g = 0; g < M; g++) {
    const seatA = g % 2;
    const r = play(2, (i) => (i === seatA ? a : b), seed + g);
    if (r.broken) { fails.push(a + " vs " + b + ", game " + g + ": " + r.broken); continue; }
    const w = F.winners(r.s);
    if (w.indexOf(seatA) !== -1) wins += 1 / w.length;
  }
  return 100 * wins / M;
}
const M = Math.max(40, Math.round(N * 0.8));
const he = duel("hard", "easy", M, 99000), hm = duel("hard", "medium", M, 98000), me = duel("medium", "easy", M, 97000);
check(he >= 75, "Hard should beat Easy in at least 75 %, got " + he.toFixed(1) + " %");
check(hm > 50, "Hard should beat Medium in more than 50 %, got " + hm.toFixed(1) + " %");
check(me > 50, "Medium should beat Easy in more than 50 %, got " + me.toFixed(1) + " %");
console.log("2 players, " + M + " games each: Hard beats Easy " + he.toFixed(1) + " %, Hard beats Medium " + hm.toFixed(1) + " %, Medium beats Easy " + me.toFixed(1) + " %");
console.log("(" + Math.round((Date.now() - t0) / 1000) + " s)");

// --- 5. single rules ----------------------------------------------------------------
(function rules() {
  const rng = F.makeRng(3);
  let s = F.createGame(2, rng);
  check(s.rules === F.RULES && F.RULES === 4 && F.isCurrentState(s), "a new game is a current state of rules 4");
  check(s.players.every((p, i) => p.hand.length === F.HAND_START - (i === 0 ? 1 : 0) && p.pos === F.START_FIELD && p.turns === 0), "everyone starts on the Market with 4 cards (the starting player of 2 with 3)");
  check(s.phase === "move" && s.current === 0, "the game starts with a move of seat 0");

  // Movement: 1 or 2 steps along rows and columns, never standing still.
  check(JSON.stringify(F.reachable(s, 0)) === JSON.stringify([0, 1, 2, 3, 5, 6, 7, 8]), "from the middle every other field is in reach");
  s.players[0].pos = 0;
  check(JSON.stringify(F.reachable(s, 0)) === JSON.stringify([1, 2, 3, 4, 6]), "from a corner: 1-2 steps, no diagonal 2 steps away: " + JSON.stringify(F.reachable(s, 0)));
  check(!F.isLegal(s, { type: "move", field: 0 }) && !F.isLegal(s, { type: "move", field: 8 }), "no standing still, no long jump");

  // Shared fields give the smaller amount.
  s = F.createGame(2, rng);
  let p0 = s.players[0], p1 = s.players[1];
  p0.res = { c: 0, s: 0, f: 0 }; p1.res = { c: 0, s: 0, f: 0 };
  p0.hand = []; p1.hand = []; s.clearing = s.clearing.map(() => "bear");
  F.apply(s, { type: "move", field: 7 }, rng);
  check(p0.res.f === 2 && p0.pos === 7, "alone on the Feather Nest: 2 feathers " + JSON.stringify(p0.res));
  check(s.current === 1 && s.phase === "move", "nothing to build: the turn passes on at once");
  F.apply(s, { type: "move", field: 7 }, rng);
  check(p1.res.f === 1, "shared Feather Nest: 1 feather " + JSON.stringify(p1.res));
  check(s.log.some((e) => e.k === "move" && e.p === 1 && e.shared), "the log notes the shared field");

  // Build: after moving, one card or end; the card pays nothing when built.
  s = F.createGame(2, rng);
  p0 = s.players[0];
  p0.res = { c: 0, s: 2, f: 1 };
  p0.hand = ["bakery", "hedgehog"];
  F.apply(s, { type: "move", field: 8 }, rng);
  check(s.phase === "build" && s.current === 0, "with a card to pay for, the player may build");
  check(F.isLegal(s, { type: "build", from: "hand", index: 0 }) && F.isLegal(s, { type: "end" }), "build or end");
  check(!F.isLegal(s, { type: "move", field: 5 }), "only one move per turn");
  F.apply(s, { type: "build", from: "hand", index: 0 }, rng);
  check(p0.res.c === 1 && p0.res.s === 0 && p0.res.f === 0, "the bakery costs 2 seeds and 2 feathers and gives nothing when built: " + JSON.stringify(p0.res));
  check(s.current === 1, "after building the next player is on");

  // Income on every second own turn only.
  s = F.createGame(1, rng);
  const p = s.players[0];
  p.village = [{ id: "sawmill" }, { id: "pantry" }, { id: "hedgehog" }];
  p.res = { c: 0, s: 0, f: 0 };
  p.hand = []; s.clearing = s.clearing.map(() => "bear");
  check(!s.log.some((e) => e.k === "income"), "no income at the start of the first turn");
  F.apply(s, { type: "move", field: 0 }, rng);
  // Turn 1: 2 clay from the Clay Bank; turn 2 starts at once with income:
  // sawmill + pantry 2 clay, hedgehog 1 feather.
  check(JSON.stringify(F.incomeOf(p)) === JSON.stringify({ c: 2, s: 0, f: 1 }), "income of the village");
  check(p.res.c === 4 && p.res.f === 1 && s.phase === "move" && p.turns === 1, "field, then income at the start of turn 2 " + JSON.stringify(p.res));
  check(s.log.some((e) => e.k === "income"), "the income is in the log");
  p.res = { c: 0, s: 0, f: 0 };
  F.apply(s, { type: "move", field: 1 }, rng);
  check(p.res.c === 0 && p.res.s === 1 && p.res.f === 1, "no income at the start of turn 3 " + JSON.stringify(p.res));

  // Home ranges, end bonuses by habitat, tasks.
  p.village = [{ id: "bakery" }, { id: "rabbit" }, { id: "lark" }, { id: "otter" }, { id: "teahouse" }, { id: "snail" }];
  check(F.ranges(p) === 2 && F.score(s, 0).ranges === 2 * F.RANGE_PTS, "three hedge and three stream cards are two home ranges");
  check(F.score(s, 0).bonus === 3, "Tea House: +1 per stream card (3)");
  p.task = "ranges"; check(F.taskDone(s, p), "task: 2 home ranges");
  p.task = "pairs"; check(!F.taskDone(s, p), "task pairs needs 4 habitats with at least 2 cards each");
  p.village.push({ id: "tailor" }, { id: "spider" }, { id: "owl" });
  check(!F.taskDone(s, p), "3 habitats with 2 cards and one with 1 are not enough");
  p.village.push({ id: "hawk" });
  check(F.taskDone(s, p), "hedge, stream, rock and treetop with at least 2 cards each");
  p.task = "allhab"; check(!F.taskDone(s, p) && F.kinds(p) === 4, "only 4 habitats");
  // Costs follow the habitat, not the kind of card (task 246).
  F.HABITATS.forEach((h) => { const ks = new Set(); F.CARDS.filter((c) => c.habitat === h).forEach((c) => Object.keys(c.cost).forEach((k) => ks.add(k))); check(ks.size <= 2, h + ": costs use at most 2 resources"); });
  // With 2 players the starting player starts with one card less.
  const t2 = F.createGame(2, F.makeRng(5));
  check(t2.players[0].hand.length === F.HAND_START - 1 && t2.players[1].hand.length === F.HAND_START, "2 players: starting player 3 cards, the other 4");
  // Own task per player, different ones; only the card on the own field can be built.
  const t4 = F.createGame(4, F.makeRng(11));
  check(new Set(t4.players.map((q) => q.task)).size === 4 && !("task" in t4), "four players, four different own tasks, no shared task");
  check(t4.clearing.length === 9 && t4.clearing.every(Boolean), "one open card on each of the 9 fields");
  const q0 = t4.players[0];
  q0.res = { c: 20, s: 20, f: 20 }; q0.hand = [];
  F.apply(t4, { type: "move", field: 7 }, F.makeRng(1));
  const builds = F.legalActions(t4).filter((a) => a.type === "build");
  check(builds.length === 1 && builds[0].from === "clearing" && builds[0].index === 7, "only the card on the squirrel's field: " + JSON.stringify(builds));
  const before = t4.clearing[7];
  F.apply(t4, builds[0], F.makeRng(1));
  check(q0.village[0].id === before && t4.clearing[7] && t4.clearing.length === 9, "the field gets a new card");

  // The game ends after TURNS turns each.
  s = F.createGame(3, rng);
  let guard = 0;
  while (!s.over && guard++ < 500) F.apply(s, F.chooseAction(s, "medium", rng), rng);
  check(s.over && s.players.every((q) => q.turns === F.TURNS), "everybody has " + F.TURNS + " turns, then the game ends");

  // Old saves are not current.
  const old = F.createGame(2, F.makeRng(5));
  old.rules = 3; old.season = 0; old.fields = [[], [], [], [], [], [], [], []];
  check(!F.isCurrentState(old), "a save of rules 3 is not current");
  const noPos = F.createGame(2, F.makeRng(6));
  delete noPos.players[1].pos;
  check(!F.isCurrentState(noPos), "a save without squirrel positions is not current");
  const oldIds = F.createGame(2, F.makeRng(7));
  oldIds.players[0].hand.push("inn");
  check(!F.isCurrentState(oldIds), "a save with an old card id is not current");
  check(!F.isCurrentState(null), "no save is not current");
})();

if (fails.length) {
  fails.slice(0, 30).forEach((f) => console.log("FAIL: " + f));
  console.log("=== FOREST VILLAGE CORE: " + fails.length + " failure(s) ===");
  process.exit(1);
}
console.log("=== FOREST VILLAGE CORE: 0 failures ===");

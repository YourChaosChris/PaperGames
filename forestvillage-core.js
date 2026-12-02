// forestvillage-core.js
// "Forest Village" (Waldsiedlung) - a squirrel roams a small forest map for
// clay, seeds and feathers and builds a village of buildings and animals;
// 1 to 4 players (alone against a target score, or against the computer).
// Dependency-free, no DOM. Saves of older rules (no `rules: 4`) fail
// isCurrentState and are dropped.
//
// Rules (version 4, task 246 - own core, no seasons, no worker placement):
// - Resources: clay, seeds and feathers (c, s, f).
// - The forest is a 3 x 3 map of fields. Every player has ONE squirrel; all
//   start on the Market in the middle.
// - One open card lies on every field (`clearing[field]`, refilled when
//   taken).
// - A turn: (1) on every second own turn, income - every production card
//   in your village gives its goods (nothing when built); (2) move your
//   squirrel 1 or 2 steps along rows and columns (no diagonals) to another
//   field and take what it gives - if another player's squirrel is there,
//   you get the smaller "shared" amount; (3) build at most one card - from
//   your hand or the card on your squirrel's field - or end the turn.
// - Everybody has the same number of turns (TURNS); then the game ends.
// - Cards belong to one of five habitats. Every habitat with at least 3
//   cards in your village is a home range worth 3 points. No village limit,
//   no discounts.
// - Points: the cards, the home ranges, the end bonuses of some cards
//   (counted by habitat) and each player's own task card. Alone: reach the
//   target.

const ForestVillageCore = (function () {
  const RULES = 4;
  const RES = ["c", "s", "f"];
  const HABITATS = ["stream", "hedge", "rock", "treetop", "heath"];
  const GRID = 3;               // the forest is GRID x GRID fields
  const START_FIELD = 4;        // the Market in the middle
  const MAX_STEP = 2;           // a squirrel moves 1 or 2 steps
  const TURNS = 16;             // turns per player
  const INCOME_EVERY = 2;       // production pays on every second own turn
  const HAND_START = 4;
  const CLEARING = 9;           // one open card lies on every field of the forest
  const RANGE_MIN = 3;          // cards of one habitat for a home range
  const RANGE_PTS = 3;
  const SOLO_TARGET = 34;
  // Everybody has the same number of turns, so no seat needs a head start
  // (measured, see tests); kept as a table for later tuning.
  const SEAT_RES = [{}, {}, {}, {}];

  // The forest map in reading order. `gain`: what a squirrel gets alone;
  // `shared`: what it gets when another player's squirrel is already there.
  const FIELDS = [
    { id: "claybank", gain: { c: 2 }, shared: { c: 1 } },
    { id: "mossytrail", gain: { s: 1, f: 1 }, shared: { s: 1 } },
    { id: "seedpatch", gain: { s: 2 }, shared: { s: 1 } },
    { id: "oldoak", gain: { c: 1 }, draw: 1, shared: { c: 1 } },
    { id: "market", draw: 2, shared: { draw: 1 } },
    { id: "brook", gain: { s: 1 }, draw: 1, shared: { s: 1 } },
    { id: "sunnyhollow", gain: { c: 1, s: 1 }, shared: { c: 1 } },
    { id: "featherbed", gain: { f: 2 }, shared: { f: 1 } },
    { id: "fernpath", gain: { c: 1, f: 1 }, shared: { f: 1 } }
  ];

  // Cards: [id, kind, cost, points, effect, habitat, copies]
  //   effect: { prod: {res}, gain: {res}, draw: n, end: { per, n, h } }
  //   prod gives its goods at the start of every second own turn (not when
  //   built); gain/draw once when built; end scores at the end per "habitat"
  //   (cards of habitat h), "kinds" (different habitats), "range" (home
  //   ranges).
  const C = (id, kind, cost, pts, fx, habitat, copies) => ({ id, kind, cost, pts, fx: fx || {}, habitat, copies: copies || 2 });
  const CARDS = [
    C("bakery", "building", { s: 2, f: 2 }, 1, { prod: { f: 1 } }, "hedge", 3),
    C("sawmill", "building", { c: 1, s: 2 }, 1, { prod: { c: 1 } }, "stream", 3),
    C("seedloft", "building", { s: 2, f: 2 }, 1, { prod: { s: 1 } }, "treetop", 3),
    C("gravelpit", "building", { c: 2, f: 2 }, 1, { prod: { f: 1 } }, "rock", 3),
    C("pantry", "building", { s: 1, f: 2 }, 1, { prod: { c: 1 } }, "hedge", 3),
    C("watermill", "building", { c: 2, s: 3 }, 2, { prod: { s: 1, f: 1 } }, "stream"),
    C("beehive", "building", { c: 2, s: 1 }, 1, { prod: { f: 1 } }, "heath"),
    C("noticeboard", "building", { s: 2, f: 2 }, 2, { draw: 3 }, "treetop"),
    C("library", "building", { c: 2, f: 2 }, 3, { draw: 2, gain: { f: 1 } }, "rock"),
    C("orchard", "building", { c: 2, s: 2 }, 2, { gain: { f: 3 } }, "heath"),
    C("well", "building", { c: 1, s: 2 }, 1, { gain: { s: 1, f: 1 } }, "stream"),
    C("treehouse", "building", { s: 3, f: 3 }, 4, {}, "treetop"),
    C("workshop", "building", { c: 2, f: 2 }, 2, { gain: { c: 1, s: 1, f: 1 } }, "rock"),
    C("markethall", "building", { s: 3, f: 2 }, 3, { gain: { c: 1, s: 1, f: 2 } }, "treetop"),
    C("teahouse", "building", { c: 3, s: 3 }, 2, { end: { per: "habitat", h: "stream", n: 1 } }, "stream", 1),
    C("bandstand", "building", { c: 3, s: 3 }, 2, { end: { per: "habitat", h: "heath", n: 1 } }, "heath", 1),
    C("townhall", "building", { c: 4, s: 4 }, 2, { end: { per: "kinds", n: 1 } }, "heath", 1),
    C("herbgarden", "building", { s: 1, f: 2 }, 1, { prod: { f: 1 }, draw: 1 }, "hedge"),
    C("mushroomcellar", "building", { c: 2, f: 1 }, 1, { prod: { f: 1 } }, "rock"),
    C("pottery", "building", { s: 2, f: 2 }, 2, { end: { per: "habitat", h: "hedge", n: 1 } }, "hedge", 1),
    C("bridge", "building", { c: 1, s: 2 }, 2, { gain: { c: 3 } }, "stream"),
    C("lanternhouse", "building", { c: 2, s: 2 }, 2, { draw: 2 }, "heath"),
    C("observatory", "building", { s: 3, f: 3 }, 2, { end: { per: "range", n: 2 } }, "treetop", 1),
    C("tailor", "building", { c: 3, f: 2 }, 3, {}, "rock"),
    C("rosearbor", "building", { s: 3, f: 3 }, 3, {}, "hedge"),
    C("hedgehog", "animal", { s: 1, f: 2 }, 1, { prod: { f: 1 } }, "hedge", 3),
    C("beaver", "animal", { c: 1, s: 2 }, 1, { prod: { c: 1 } }, "stream", 3),
    C("woodpecker", "animal", { s: 2, f: 2 }, 1, { prod: { s: 1 } }, "treetop", 3),
    C("mole", "animal", { c: 2, f: 1 }, 1, { prod: { c: 1 } }, "rock", 3),
    C("hamster", "animal", { s: 1, f: 1 }, 1, { draw: 1 }, "hedge", 3),
    C("otter", "animal", { c: 1, s: 2 }, 2, { gain: { c: 2 } }, "stream"),
    C("bear", "animal", { c: 3, s: 2 }, 3, {}, "heath"),
    C("owl", "animal", { s: 2, f: 1 }, 2, { draw: 2 }, "treetop"),
    C("badger", "animal", { c: 2, f: 2 }, 2, { gain: { f: 1 } }, "rock"),
    C("fox", "animal", { c: 2, s: 2 }, 2, { gain: { s: 1, f: 1 } }, "heath"),
    C("frog", "animal", { c: 1, s: 2 }, 1, { gain: { f: 1 } }, "stream"),
    C("hawk", "animal", { s: 2, f: 2 }, 2, { draw: 1, gain: { s: 1 } }, "treetop"),
    C("raccoon", "animal", { c: 2, f: 2 }, 2, { gain: { c: 2, s: 1 } }, "rock"),
    C("magpie", "animal", { s: 2, f: 2 }, 2, { gain: { f: 1 } }, "treetop"),
    C("snail", "animal", { c: 1, s: 2 }, 2, {}, "stream"),
    C("cricket", "animal", { c: 2, s: 1 }, 1, { end: { per: "habitat", h: "heath", n: 1 } }, "heath", 1),
    C("stag", "animal", { c: 3, s: 2 }, 3, {}, "heath"),
    C("rabbit", "animal", { s: 1, f: 1 }, 1, { gain: { f: 1 }, draw: 1 }, "hedge"),
    C("boar", "animal", { c: 2, f: 2 }, 2, { gain: { c: 1, f: 1 } }, "rock"),
    C("blackbird", "animal", { s: 1, f: 2 }, 1, { gain: { s: 1 } }, "hedge"),
    C("duck", "animal", { c: 1, s: 1 }, 1, { gain: { f: 2 } }, "stream"),
    C("firefly", "animal", { c: 1, s: 1 }, 1, { draw: 1 }, "heath"),
    C("bat", "animal", { s: 2, f: 2 }, 1, { end: { per: "habitat", h: "treetop", n: 1 } }, "treetop", 1),
    C("spider", "animal", { c: 2, f: 2 }, 2, {}, "rock"),
    C("lark", "animal", { s: 1, f: 2 }, 2, {}, "hedge")
  ];
  const BY_ID = {};
  CARDS.forEach((c) => { BY_ID[c.id] = c; });
  function card(id) { return BY_ID[id]; }

  // Task cards: one lies open per game; everyone who fulfils it at the end
  // gets its points. All of them are about habitats.
  const TASKS = [
    { id: "allhab", n: 5, pts: 5 },        // cards of all 5 habitats
    { id: "ranges", n: 2, pts: 6 },        // at least 2 home ranges
    { id: "bigrange", n: 5, pts: 5 },      // 5 cards of one habitat
    { id: "pairs", n: 4, pts: 5 }          // 4 habitats with at least 2 cards each
  ];

  function shuffle(a, rnd) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function makeRng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function fullDeck() {
    const out = [];
    CARDS.forEach((c) => { for (let i = 0; i < c.copies; i++) out.push(c.id); });
    return out;
  }

  function addRes(p, gain) { RES.forEach((k) => { if (gain && gain[k]) p.res[k] += gain[k]; }); }
  function canAfford(p, cost) { return Object.keys(cost).every((k) => p.res[k] >= cost[k]); }

  // Steps between two fields (rows and columns, no diagonals).
  function dist(a, b) {
    return Math.abs(Math.floor(a / GRID) - Math.floor(b / GRID)) + Math.abs((a % GRID) - (b % GRID));
  }
  // Fields player i may move to this turn.
  function reachable(s, i) {
    const from = s.players[i].pos;
    const out = [];
    for (let f = 0; f < FIELDS.length; f++) { const d = dist(from, f); if (d >= 1 && d <= MAX_STEP) out.push(f); }
    return out;
  }
  // Is another player's squirrel on field f?
  function crowded(s, f, i) { return s.players.some((q, j) => j !== i && q.pos === f); }
  // What player i gets on field f now: { res, draw }.
  function gainOf(s, f, i) {
    const fd = FIELDS[f];
    const shared = crowded(s, f, i);
    const src = shared ? fd.shared : { c: (fd.gain || {}).c, s: (fd.gain || {}).s, f: (fd.gain || {}).f, draw: fd.draw };
    const res = {};
    RES.forEach((k) => { if (src[k]) res[k] = src[k]; });
    return { res, draw: src.draw || 0, shared };
  }

  function createGame(n, rng) {
    const rnd = rng || Math.random;
    const s = {
      rules: RULES,
      deck: shuffle(fullDeck(), rnd), discard: [], clearing: [],
      players: [], current: 0, phase: "move", turn: 0, over: false, log: []
    };
    // Every player gets an own task card (different ones while they last).
    const tasks = shuffle(TASKS.map((t) => t.id), rnd);
    for (let i = 0; i < n; i++) {
      const res = { c: 0, s: 0, f: 0 };
      if (n > 1) addRes({ res }, SEAT_RES[i]);
      s.players.push({ res, hand: [], village: [], pos: START_FIELD, turns: 0, task: tasks[i % tasks.length] });
    }
    for (let i = 0; i < CLEARING; i++) s.clearing.push(drawOne(s, rnd));
    // With 2 players the starting player gets one card less (measured, see tests).
    s.players.forEach((p, i) => { const h = n === 2 && i === 0 ? HAND_START - 1 : HAND_START; for (let k = 0; k < h; k++) giveCard(s, p, rnd); p.drawn = 0; });
    return s;
  }

  // Is this a game of the current rules? (Older saves are dropped.)
  function isCurrentState(s) {
    return !!s && s.rules === RULES && Array.isArray(s.players) && s.players.length >= 1 && s.players.length <= 4 &&
      Array.isArray(s.clearing) && s.clearing.length === FIELDS.length && (s.phase === "move" || s.phase === "build") &&
      s.players.every((p) => p && p.res && Array.isArray(p.hand) && Array.isArray(p.village) && TASKS.some((t) => t.id === p.task) &&
        typeof p.pos === "number" && p.pos >= 0 && p.pos < FIELDS.length &&
        p.village.every((v) => v && card(v.id)) && p.hand.every((id) => !!card(id)));
  }

  function drawOne(s, rnd) {
    if (!s.deck.length) {
      if (!s.discard.length) return null;
      s.deck = shuffle(s.discard, rnd);
      s.discard = [];
    }
    return s.deck.pop();
  }
  function giveCard(s, p, rnd) {
    const c = drawOne(s, rnd);
    if (c === null || c === undefined) return false;
    p.hand.push(c);
    // Cards drawn face down so far (task 235: the page marks the new ones).
    p.drawn = (p.drawn || 0) + 1;
    return true;
  }

  function log(s, e) {
    s.log.push(e);
    if (s.log.length > 60) s.log.splice(0, s.log.length - 60);
  }

  function habitatCount(p, habitat, kind) {
    return p.village.filter((v) => card(v.id).habitat === habitat && (!kind || card(v.id).kind === kind)).length;
  }

  function costFor(p, id) { return Object.assign({}, card(id).cost); }
  function canBuild(s, p, id) { return canAfford(p, card(id).cost); }

  // The goods of all production cards in p's village.
  function incomeOf(p) {
    const g = { c: 0, s: 0, f: 0 };
    p.village.forEach((v) => { const pr = card(v.id).fx.prod; if (pr) RES.forEach((k) => { g[k] += pr[k] || 0; }); });
    return g;
  }
  // Start of a turn: the production cards pay out.
  function startTurn(s) {
    const p = s.players[s.current];
    if (p.turns % INCOME_EVERY !== INCOME_EVERY - 1) return;
    const g = incomeOf(p);
    if (RES.some((k) => g[k])) { addRes(p, g); log(s, { k: "income", p: s.current, g }); }
  }

  function buildActions(s, p) {
    const out = [];
    p.hand.forEach((id, i) => { if (canBuild(s, p, id)) out.push({ type: "build", from: "hand", index: i }); });
    // Of the cards in the forest only the one on the squirrel's field.
    const id = s.clearing[p.pos];
    if (id && canBuild(s, p, id)) out.push({ type: "build", from: "clearing", index: p.pos });
    return out;
  }

  // Legal actions of the active player:
  //   move phase: { type: "move", field };
  //   build phase: { type: "build", from: "hand" | "clearing", index }, { type: "end" }.
  function legalActions(s) {
    if (s.over) return [];
    const p = s.players[s.current];
    if (s.phase === "move") return reachable(s, s.current).map((f) => ({ type: "move", field: f }));
    return buildActions(s, p).concat([{ type: "end" }]);
  }

  function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function isLegal(s, act) { return legalActions(s).some((a) => same(a, act)); }

  // Next player, or the end of the game after everybody's last turn.
  function nextTurn(s) {
    const n = s.players.length;
    s.current = (s.current + 1) % n;
    s.phase = "move";
    if (s.players[s.current].turns >= TURNS) { s.over = true; log(s, { k: "end" }); return; }
    startTurn(s);
  }

  // Carries out a legal action (false: illegal, nothing changed).
  function apply(s, act, rng) {
    if (!isLegal(s, act)) return false;
    const rnd = rng || Math.random;
    const me = s.current, p = s.players[me];
    if (act.type === "move") {
      const g = gainOf(s, act.field, me);
      p.pos = act.field;
      addRes(p, g.res);
      for (let i = 0; i < g.draw; i++) giveCard(s, p, rnd);
      log(s, { k: "move", p: me, field: act.field, shared: g.shared });
      p.turns++;
      s.turn++;
      if (buildActions(s, p).length) { s.phase = "build"; return true; }
      nextTurn(s);
      return true;
    }
    if (act.type === "build") {
      const id = act.from === "hand" ? p.hand[act.index] : s.clearing[act.index];
      const c = card(id);
      Object.keys(c.cost).forEach((k) => { p.res[k] -= c.cost[k]; });
      if (act.from === "hand") p.hand.splice(act.index, 1);
      else s.clearing[act.index] = drawOne(s, rnd);
      p.village.push({ id });
      addRes(p, c.fx.gain);
      for (let i = 0; i < (c.fx.draw || 0); i++) giveCard(s, p, rnd);
      log(s, { k: "build", p: me, c: id });
    }
    nextTurn(s);
    return true;
  }

  // --- scoring ---------------------------------------------------------------

  function countOf(p, pred) { return p.village.filter((v) => pred(card(v.id))).length; }
  // Home ranges: habitats with at least RANGE_MIN cards in the village.
  function ranges(p) { return HABITATS.filter((h) => habitatCount(p, h) >= RANGE_MIN).length; }
  function kinds(p) { return HABITATS.filter((h) => habitatCount(p, h) > 0).length; }
  function taskDone(s, p) {
    const t = TASKS.find((x) => x.id === p.task);
    switch (t.id) {
      case "allhab": return kinds(p) >= t.n;
      case "ranges": return ranges(p) >= t.n;
      case "bigrange": return HABITATS.some((h) => habitatCount(p, h) >= t.n);
      default: return HABITATS.filter((h) => habitatCount(p, h) >= 2).length >= t.n;
    }
  }

  function endBonus(p, e) {
    if (e.per === "habitat") return habitatCount(p, e.h) * e.n;
    if (e.per === "kinds") return kinds(p) * e.n;
    if (e.per === "range") return ranges(p) * e.n;
    return 0;
  }

  // Points of player i: { cards, ranges, bonus, task, total }.
  function score(s, i) {
    const p = s.players[i];
    const cards = p.village.reduce((a, v) => a + card(v.id).pts, 0);
    const rg = ranges(p) * RANGE_PTS;
    let bonus = 0;
    p.village.forEach((v) => { const e = card(v.id).fx.end; if (e) bonus += endBonus(p, e); });
    const task = taskDone(s, p) ? TASKS.find((x) => x.id === p.task).pts : 0;
    return { cards, ranges: rg, bonus, task, total: cards + rg + bonus + task };
  }

  function winners(s) {
    const totals = s.players.map((p, i) => score(s, i).total);
    if (s.players.length === 1) return totals[0] >= SOLO_TARGET ? [0] : [];
    const best = Math.max.apply(null, totals);
    return totals.map((t, i) => i).filter((i) => totals[i] === best);
  }

  // --- the computer -----------------------------------------------------------

  function clone(s) { return JSON.parse(JSON.stringify(s)); }
  function sumRes(r) { return RES.reduce((a, k) => a + ((r && r[k]) || 0), 0); }
  // Income turns a card built now still pays (it pays from the next turn on).
  function turnsLeft(p) { return Math.max(0, TURNS - p.turns); }

  // How much a card in reach is worth to player p now (points, income for
  // the rest of the game, home ranges, end bonuses, task), minus its cost.
  function cardValue(s, p, id, level) {
    const c = card(id);
    let v = c.pts;
    const left = turnsLeft(p);
    if (c.fx.prod) v += sumRes(c.fx.prod) * left * (level === "hard" ? 0.32 : 0.4);
    if (c.fx.gain) v += sumRes(c.fx.gain) * 0.6;
    if (c.fx.draw) v += c.fx.draw * (left <= 3 ? 0.1 : 0.4);
    if (level !== "easy") {
      const have = habitatCount(p, c.habitat);
      if (have === RANGE_MIN - 1) v += RANGE_PTS;
      else if (have === RANGE_MIN - 2 && level === "hard" && left > 4) v += 1;
      if (c.fx.end) {
        const e = c.fx.end;
        const guess = e.per === "habitat" ? habitatCount(p, e.h) + 1 + Math.min(3, left / 4)
          : e.per === "kinds" ? Math.min(5, kinds(p) + 1 + left / 6)
            : e.per === "range" ? ranges(p) + (left > 6 ? 1 : 0.3) : 2;
        v += guess * e.n;
      }
      // Task card: does this card bring it closer?
      const t = p.task, q = { task: t, village: p.village.concat([{ id }]) };
      if (level === "hard" && !taskDone(s, p) && taskDone(s, q)) v += TASKS.find((x) => x.id === t).pts * 0.8;
      else if (t === "allhab" && habitatCount(p, c.habitat) === 0) v += 0.8;
      else if (t === "bigrange" && habitatCount(p, c.habitat) >= 2) v += 0.6;
      else if (t === "pairs" && habitatCount(p, c.habitat) === 1) v += 0.8;
    }
    if (level === "hard" && left <= 2 && c.fx.prod) v -= 0.5;
    return v - sumRes(c.cost) * (level === "hard" ? 0.25 : 0.3);
  }

  // Best card p could build standing on field pos.
  function bestBuildValue(s, p, level, pos) {
    let best = 0;
    p.hand.concat([s.clearing[pos]]).forEach((id) => {
      if (!id || !canAfford(p, card(id).cost)) return;
      best = Math.max(best, cardValue(s, p, id, level));
    });
    return best;
  }

  // What moving to field f is worth to the player on turn.
  function fieldValue(s, f, level) {
    const i = s.current, p = s.players[i];
    const g = gainOf(s, f, i);
    const left = turnsLeft(p);
    let v = sumRes(g.res) * 0.7 + g.draw * (left <= 3 ? 0.1 : 0.45);
    if (level === "easy") return v;
    const want = { c: 0, s: 0, f: 0 };
    p.hand.concat([s.clearing[f]]).forEach((id) => {
      if (!id) return;
      const c = card(id);
      if (cardValue(s, p, id, level) < 2) return;
      Object.keys(c.cost).forEach((k) => { want[k] += Math.max(0, c.cost[k] - p.res[k]) * 0.15; });
    });
    const cap = level === "hard" ? 2 : 1.2;
    RES.forEach((k) => { if (g.res[k]) v += Math.min(want[k] * (level === "hard" ? 1.6 : 1), cap) * g.res[k]; });
    if (level === "hard") {
      // One step ahead: the best card this field lets me build now.
      const q = { res: Object.assign({}, p.res), hand: p.hand, village: p.village, turns: p.turns, task: p.task };
      addRes(q, g.res);
      v += Math.max(0, bestBuildValue(s, q, level, f) - bestBuildValue(s, p, level, p.pos)) * 0.8;
      // Room to move on: fields in reach from there that give goods alone.
      let next = 0;
      for (let k = 0; k < FIELDS.length; k++) { const d = dist(f, k); if (d >= 1 && d <= MAX_STEP && !crowded(s, k, i)) next++; }
      v += next * 0.05;
    }
    return v;
  }

  function chooseAction(s, level, rng) {
    const rnd = rng || Math.random;
    const p = s.players[s.current];
    const acts = legalActions(s);
    if (level === "easy" && rnd() < 0.5) {
      const pick = acts.filter((a) => a.type !== "end");
      if (pick.length) return pick[Math.floor(rnd() * pick.length)];
    }
    let best = null, bv = -Infinity;
    acts.forEach((a) => {
      let v;
      if (a.type === "build") {
        const id = a.from === "hand" ? p.hand[a.index] : s.clearing[a.index];
        v = cardValue(s, p, id, level) + 0.5;
      } else if (a.type === "move") v = fieldValue(s, a.field, level);
      else v = 0.6; // end the turn without building
      v += rnd() * (level === "hard" ? 0.05 : 0.3);
      if (v > bv) { bv = v; best = a; }
    });
    return best;
  }

  return { RULES, RES, HABITATS, FIELDS, CARDS, TASKS, GRID, START_FIELD, MAX_STEP, TURNS, HAND_START, CLEARING,
    RANGE_MIN, RANGE_PTS, SOLO_TARGET, SEAT_RES,
    card, makeRng, createGame, isCurrentState, legalActions, isLegal, apply, canBuild, costFor, reachable, crowded, dist,
    gainOf, incomeOf, score, winners, taskDone, ranges, kinds, turnsLeft, chooseAction, clone };
})();

if (typeof module !== "undefined" && module.exports) module.exports = ForestVillageCore;
if (typeof window !== "undefined") window.ForestVillageCore = ForestVillageCore;

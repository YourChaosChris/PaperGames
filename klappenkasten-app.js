// klappenkasten-app.js
// Wires KlappenkastenCore ("shut the box") to klappenkasten.html.
//
// One person plays against one to three computers, or 2 to 4 people pass
// the device around. Roll the dice (large pip-dot dice), tap the flaps that
// add up to the roll, tap "Close flaps". The computer's turns are then
// shown one roll at a time (task 283): dice, board, the flaps just closed
// and a sentence, "Continue" for the next roll or "Skip turn". The turns
// are already played when the first step shows and are saved with it, so a
// reload never rolls a die again. Nothing is animated; the flaps are black-and-white: open = white with a thick
// frame, selected = black, closed = dashed frame and crossed out.
//
// Undo takes back the last closing (the state before it, dice included),
// also in the computer mode: snapshots are only taken where a person
// decides, so going back never replays or re-rolls a die.

const KLAPPENKASTEN_SAVE_KEY = "einkchess_save_klappenkasten";

const AppStateKK = {
  state: null,
  undoStack: [],
  selected: [],
  log: [],      // the last turns that ended, newest first
  logged: 0,    // state.seq of the newest logged turn
  moves: [],    // what a computer closed so far in its running turn (not saved)
  replay: null  // the computers' turns being shown: { steps, at, lead }
};

function tKK(key, values) {
  return DiceCommon.fill(I18n.t(key), values);
}

function nameKK(i) {
  return DiceCommon.playerName(AppStateKK.state.computer, i);
}

function humansKK() {
  return AppStateKK.state.computer.filter((c) => !c).length;
}

function sumKK(list) {
  return list.reduce((a, b) => a + b, 0);
}

/*** Save and load ***/

function saveKK() {
  if (typeof GameStorage === "undefined" || !AppStateKK.state) return;
  if (AppStateKK.state.phase === "over" && !AppStateKK.replay) {
    GameStorage.clear(KLAPPENKASTEN_SAVE_KEY);
    return;
  }
  GameStorage.save(KLAPPENKASTEN_SAVE_KEY, {
    state: AppStateKK.state,
    undoStack: AppStateKK.undoStack.slice(-50),
    log: AppStateKK.log,
    replay: AppStateKK.replay
  });
}

// A finished game only comes back while the computer's turn is still shown.
function validStateKK(s, replay) {
  return !!s && s.game === "klappenkasten" && Array.isArray(s.open) && Array.isArray(s.scores) && Array.isArray(s.computer) && (s.phase !== "over" || !!replay);
}

function validReplayKK(r) {
  return r && Array.isArray(r.steps) && r.steps[r.at] ? r : null;
}

/*** Game flow ***/

// Computer strength from the setup choice (1 easy, 2 medium, 3 hard).
function levelOfKK() {
  const v = parseInt(document.getElementById("kk-level").value, 10);
  return v === 1 || v === 2 ? v : 3;
}

function startGameKK() {
  const mode = DiceCommon.activeMode();
  const n = parseInt(document.getElementById("kk-players").value, 10) || 2;
  const size = parseInt(document.getElementById("kk-size").value, 10) === 12 ? 12 : 9;
  const rounds = parseInt(document.getElementById("kk-rounds").value, 10) || 3;
  AppStateKK.state = KlappenkastenCore.newGame({ players: n, computer: DiceCommon.seats(mode, n), size: size, rounds: rounds, level: levelOfKK() });
  AppStateKK.undoStack = [];
  AppStateKK.selected = [];
  AppStateKK.log = [];
  AppStateKK.logged = 0;
  AppStateKK.moves = [];
  AppStateKK.replay = null;
  setResultKK("");
  DiceCommon.showBoard();
  afterActionKK();
}

// Remembers a turn that has just ended, to show what the computers did.
function noteKK() {
  const s = AppStateKK.state;
  if (!s.last || s.seq === AppStateKK.logged) return;
  AppStateKK.logged = s.seq;
  const entry = JSON.parse(JSON.stringify(s.last));
  entry.moves = AppStateKK.moves;
  AppStateKK.moves = [];
  AppStateKK.log.unshift(entry);
  AppStateKK.log = AppStateKK.log.slice(0, 3);
}

// The computers play until a person is to roll or the game is over; every
// roll is written down as one step to show.
function runComputersKK() {
  const steps = [];
  let guard = 0;
  while (AppStateKK.state.phase !== "over" && AppStateKK.state.computer[AppStateKK.state.current] && guard++ < 2000) {
    const before = AppStateKK.state;
    const next = KlappenkastenCore.aiStep(before);
    if (next === before) break;
    const ended = next.seq !== before.seq;
    const step = { player: before.current, round: before.round, scores: next.scores };
    if (before.phase === "close") {
      // The flaps this step closed (the turn may have ended with it).
      const closed = ended ? next.last.closed : next.turnClosed;
      const flaps = closed.slice(before.turnClosed.length);
      AppStateKK.moves.push({ dice: before.dice.slice(), flaps: flaps });
      steps.push(Object.assign(step, { dice: before.dice.slice(), hit: flaps, open: next.open.slice(), box: ended }));
    } else if (ended) {
      steps.push(Object.assign(step, { dice: next.last.dice.slice(), hit: [], open: before.open.slice(), points: next.last.points }));
    }
    AppStateKK.state = next;
    noteKK();
  }
  return steps;
}

function afterActionKK() {
  noteKK();
  if (!AppStateKK.replay) {
    // The turn of a person that has just handed over to the computer.
    const lead = AppStateKK.log[0] && !AppStateKK.state.computer[AppStateKK.log[0].player] ? AppStateKK.log[0] : null;
    const steps = runComputersKK();
    if (steps.length) AppStateKK.replay = { steps: steps, at: 0, lead: lead };
  }
  if (AppStateKK.state.phase === "over" && !AppStateKK.replay) finishKK();
  renderKK();
  saveKK();
  showStepKK();
}

// Brings dice, board and buttons of the shown step on screen.
function showStepKK() {
  if (AppStateKK.replay) document.getElementById("kk-step").scrollIntoView({ block: "start" });
}

function nextStepKK() {
  const r = AppStateKK.replay;
  if (!r) return;
  if (r.at < r.steps.length - 1) {
    r.at += 1;
    renderKK();
    saveKK();
    showStepKK();
    return;
  }
  skipKK();
}

function skipKK() {
  if (!AppStateKK.replay) return;
  AppStateKK.replay = null;
  afterActionKK();
}

function rollKK(count) {
  const s = AppStateKK.state;
  if (!s || AppStateKK.replay || s.phase !== "roll" || s.computer[s.current]) return;
  AppStateKK.selected = [];
  AppStateKK.state = KlappenkastenCore.roll(s, count);
  afterActionKK();
}

function toggleFlapKK(n) {
  const s = AppStateKK.state;
  if (!s || s.phase !== "close" || s.computer[s.current] || s.open.indexOf(n) < 0) return;
  const at = AppStateKK.selected.indexOf(n);
  if (at >= 0) AppStateKK.selected.splice(at, 1);
  else AppStateKK.selected.push(n);
  renderKK();
}

function closeFlapsKK() {
  const s = AppStateKK.state;
  if (!s || s.phase !== "close" || s.computer[s.current]) return;
  const picked = AppStateKK.selected.slice().sort((a, b) => a - b);
  const need = sumKK(s.dice);
  const next = KlappenkastenCore.close(s, picked);
  if (next === s) {
    renderKK();
    setStatusKK(tKK("kk_wrong_sum", { n: sumKK(picked), m: need }));
    return;
  }
  AppStateKK.undoStack.push(JSON.parse(JSON.stringify(s)));
  AppStateKK.undoStack = AppStateKK.undoStack.slice(-50);
  AppStateKK.selected = [];
  AppStateKK.state = next;
  afterActionKK();
}

function undoKK() {
  let prev = null;
  while (AppStateKK.undoStack.length) {
    const candidate = AppStateKK.undoStack.pop();
    // Snapshots are taken where a person decides; skip any other.
    if (!candidate.computer[candidate.current]) { prev = candidate; break; }
  }
  if (!prev) return;
  AppStateKK.state = prev;
  AppStateKK.selected = [];
  AppStateKK.log = [];
  AppStateKK.moves = [];
  AppStateKK.replay = null;
  AppStateKK.logged = prev.seq;
  setResultKK("");
  if (window.ResultModal) window.ResultModal.hide();
  afterActionKK();
}

/*** End of the game ***/

function finishKK() {
  const s = AppStateKK.state;
  const humans = humansKK();
  let title;
  let text;
  if (s.winner === -1) {
    title = "Draw";
    text = tKK("dg_draw");
  } else if (!s.computer[s.winner]) {
    title = humans === 1 ? "You win!" : "Player " + (s.computer.slice(0, s.winner + 1).filter((c) => !c).length) + " wins";
    text = humans === 1 ? I18n.t("ui_status_you_win") : tKK("dg_wins", { name: nameKK(s.winner) });
  } else {
    const nth = s.computer.slice(0, s.winner + 1).filter((c) => c).length;
    const several = s.computer.filter((c) => c).length > 1;
    title = humans === 1 ? "You lose" : (several ? "Computer " + nth : "Computer") + " wins";
    text = humans === 1 ? I18n.t("ui_status_computer_wins") : tKK("dg_wins", { name: nameKK(s.winner) });
  }
  setResultKK(text);
  const totals = KlappenkastenCore.totals(s);
  const message = s.boxShut
    ? tKK("kk_box_message")
    : s.computer.map((c, i) => nameKK(i) + ": " + totals[i]).join(" · ");
  DiceCommon.showResult(title, message);
  if (humans === 1 && s.computer.length > 1 && typeof GameStats !== "undefined") {
    GameStats.record("klappenkasten", KlappenkastenCore.outcomeFor(s, s.computer.indexOf(false)));
  }
}

/*** Display ***/

function setStatusKK(text) {
  DiceCommon.setText(document.getElementById("board-info"), text);
}

function setResultKK(text) {
  DiceCommon.setText(document.getElementById("game-result"), text);
}

function turnTextKK(l) {
  if (l.boxShut) return tKK("kk_last_box", { name: nameKK(l.player) });
  return tKK("kk_last_stuck", { name: nameKK(l.player), dice: l.dice.join(" + "), n: l.points });
}

// "4 + 5 > 2 + 7 · 3 + 1 > 4": the dice and the flaps closed with them.
function movesTextKK(l) {
  const list = (l.moves || []).map((m) => m.dice.join(" + ") + " \u2192 " + m.flaps.join(" + "));
  return "\u2066" + list.join(" \u00b7 ") + "\u2069";
}

function renderLogKK() {
  const wrap = document.getElementById("kk-last");
  wrap.innerHTML = "";
  AppStateKK.log.forEach((l) => {
    if (l.moves && l.moves.length) {
      const m = document.createElement("div");
      m.textContent = tKK("kk_last_closed", { name: nameKK(l.player), moves: movesTextKK(l) });
      wrap.appendChild(m);
    }
    const p = document.createElement("div");
    p.textContent = turnTextKK(l);
    wrap.appendChild(p);
  });
}

// Task 270: what the computers did since the last person played, for the status line.
function computersDidKK() {
  const s = AppStateKK.state;
  const recent = [];
  for (const l of AppStateKK.log) {
    if (!s.computer[l.player]) break;
    recent.unshift(l);
  }
  return recent.map((l) => (l.moves && l.moves.length ? tKK("kk_last_closed", { name: nameKK(l.player), moves: movesTextKK(l) }) + " " : "") + turnTextKK(l)).join(" ");
}

function turnStatusKK() {
  const s = AppStateKK.state;
  if (s.computer[s.current]) return I18n.t("ui_status_computer_turn");
  const who = humansKK() === 1 ? I18n.t("ui_status_your_turn") : tKK("dg_turn_of", { name: nameKK(s.current) });
  const hint = s.phase === "roll" ? tKK("kk_roll_hint") : tKK("kk_pick_hint", { n: sumKK(s.dice) });
  const did = s.phase === "roll" ? computersDidKK() : "";
  return (did ? did + " " : "") + who + " " + hint;
}

// What a shown step says: the roll and the flaps, or the roll that did not fit.
function stepTextKK(step) {
  if (!step.hit.length) return turnTextKK({ player: step.player, dice: step.dice, points: step.points });
  const ltr = (list) => "\u2066" + list.join(" + ") + "\u2069";
  const text = tKK("kk_step_close", { name: nameKK(step.player), dice: ltr(step.dice), flaps: ltr(step.hit) });
  return step.box ? text + " " + tKK("kk_last_box", { name: nameKK(step.player) }) : text;
}

function renderFlapsKK(step) {
  const s = AppStateKK.state;
  const wrap = document.getElementById("kk-flaps");
  const human = !step && !s.computer[s.current] && s.phase === "close";
  wrap.className = "kk-flaps kk-flaps-" + s.size;
  wrap.innerHTML = "";
  for (let n = 1; n <= s.size; n++) {
    const isOpen = (step || s).open.indexOf(n) >= 0;
    const isSel = !step && AppStateKK.selected.indexOf(n) >= 0;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "kk-flap" + (isOpen ? "" : " kk-flap-closed") + (isSel ? " kk-flap-selected" : "") + (step && step.hit.indexOf(n) >= 0 ? " kk-flap-last" : "");
    b.textContent = String(n);
    b.setAttribute("aria-label", tKK(!isOpen ? "kk_flap_closed_aria" : isSel ? "kk_flap_selected_aria" : "kk_flap_aria", { n: n }));
    if (!isOpen) b.disabled = true;
    else {
      b.setAttribute("aria-pressed", isSel ? "true" : "false");
      if (human) b.addEventListener("click", () => toggleFlapKK(n));
    }
    wrap.appendChild(b);
  }
}

function renderDiceKK(step) {
  const s = step || AppStateKK.state;
  const wrap = document.getElementById("kk-dice");
  let html = "";
  s.dice.forEach((d) => { html += DiceCommon.dieSvg(d); });
  if (!s.dice.length) html = DiceCommon.dieSvg(0) + DiceCommon.dieSvg(0);
  wrap.innerHTML = html;
  wrap.setAttribute("aria-label", s.dice.length ? tKK("dg_dice_aria", { dice: s.dice.join(", ") }) : tKK("dg_dice_none"));
  const total = document.getElementById("kk-total");
  total.textContent = s.dice.length ? "= " + sumKK(s.dice) : "";
}

function renderScoresKK(step) {
  const s = step ? Object.assign({}, AppStateKK.state, { scores: step.scores }) : AppStateKK.state;
  const totals = KlappenkastenCore.totals(s);
  let head = "<tr><th></th>";
  for (let r = 1; r <= s.rounds; r++) head += "<th>" + r + "</th>";
  head += "<th>" + I18n.t("dg_total") + "</th></tr>";
  let rows = "";
  s.computer.forEach((c, i) => {
    rows += "<tr><td>" + DiceCommon.markerSvg(i, "dg-marker dg-marker-small") + " " + nameKK(i) + "</td>";
    for (let r = 0; r < s.rounds; r++) rows += "<td>" + (s.scores[i][r] === undefined ? "–" : s.scores[i][r]) + "</td>";
    rows += "<td><b>" + totals[i] + "</b></td></tr>";
  });
  document.getElementById("kk-scores").innerHTML = "<thead>" + head + "</thead><tbody>" + rows + "</tbody>";
}

function renderKK() {
  const s = AppStateKK.state;
  if (!s) return;
  const r = AppStateKK.replay;
  const step = r ? r.steps[r.at] : null;
  const totals = KlappenkastenCore.totals(step ? Object.assign({}, s, { scores: step.scores }) : s);
  const over = s.phase === "over";
  document.getElementById("kk-players-list").innerHTML = DiceCommon.playersHtml(s.computer, step ? step.player : s.current, totals.map((t) => tKK("dg_points", { n: t })), over && !step);
  document.getElementById("kk-round").textContent = tKK("dg_round_of", { n: step ? step.round : s.round, m: s.rounds });
  renderDiceKK(step);
  renderFlapsKK(step);
  const humanTurn = !step && !over && !s.computer[s.current];
  const sel = sumKK(AppStateKK.selected);
  document.getElementById("kk-selected").textContent = humanTurn && s.phase === "close" ? tKK("kk_selected", { n: sel, m: sumKK(s.dice) }) : "";
  document.getElementById("kk-roll2").disabled = !(humanTurn && s.phase === "roll");
  document.getElementById("kk-roll2").classList.toggle("hidden", !!step);
  const one = document.getElementById("kk-roll1");
  one.classList.toggle("hidden", !(humanTurn && KlappenkastenCore.canOneDie(s)));
  one.disabled = !(humanTurn && s.phase === "roll");
  const close = document.getElementById("kk-close");
  close.disabled = !(humanTurn && s.phase === "close" && AppStateKK.selected.length > 0);
  close.classList.toggle("hidden", !!step);
  document.getElementById("kk-next").classList.toggle("hidden", !step);
  document.getElementById("kk-skip").classList.toggle("hidden", !step);
  document.getElementById("undo-btn").disabled = AppStateKK.undoStack.length === 0;
  renderScoresKK(step);
  const lead = step && r.at === 0 && r.lead ? turnTextKK(r.lead) + " " : "";
  DiceCommon.setText(document.getElementById("kk-step"), step ? lead + stepTextKK(step) : "");
  setStatusKK(step ? I18n.t("ui_status_computer_turn") : over ? "" : turnStatusKK());
  // The list of the last turns would give the shown turn away.
  if (step) document.getElementById("kk-last").innerHTML = "";
  else renderLogKK();
}

/*** Setup ***/

function initKlappenkastenApp() {
  DiceCommon.wireMenu();
  document.getElementById("mode-ai").addEventListener("click", () => DiceCommon.setMode("ai"));
  document.getElementById("mode-offline").addEventListener("click", () => DiceCommon.setMode("hotseat"));
  document.getElementById("start-kk-game").addEventListener("click", startGameKK);
  document.getElementById("kk-roll2").addEventListener("click", () => rollKK(2));
  document.getElementById("kk-roll1").addEventListener("click", () => rollKK(1));
  document.getElementById("kk-close").addEventListener("click", closeFlapsKK);
  document.getElementById("kk-next").addEventListener("click", nextStepKK);
  document.getElementById("kk-skip").addEventListener("click", skipKK);
  document.getElementById("undo-btn").addEventListener("click", undoKK);
  const D = (v) => Howto.die(v, 44), F = (n, st) => Howto.tile(n, st, 28);
  const flaps = () => { let h = ""; for (let i = 1; i <= 9; i++) h += F(i, i === 3 || i === 5 ? "shut" : ""); return h; };
  Howto.init({ slug: "klappenkasten", actions: ["kk-roll2", "kk-roll1"], steps: [
    { pics: D(5) + D(3), key: "kk_howto_1" },
    { pics: D(5) + D(3) + Howto.sign("=") + Howto.sign("8") + Howto.arrow() + F(3, "shut") + Howto.sign("+") + F(5, "shut"), key: "kk_howto_2" },
    { pics: flaps, key: "kk_howto_3" },
    { pics: F(1) + Howto.sign("+") + F(2) + Howto.sign("+") + F(4) + Howto.sign("=") + Howto.sign("7"), key: "kk_howto_4" }
  ] });
  if (window.I18n && typeof I18n.onChange === "function") {
    I18n.onChange(() => { if (AppStateKK.state) renderKK(); });
  }
  const saved = typeof GameStorage !== "undefined" ? GameStorage.load(KLAPPENKASTEN_SAVE_KEY) : null;
  if (saved && validStateKK(saved.state, validReplayKK(saved.replay))) {
    AppStateKK.state = saved.state;
    AppStateKK.undoStack = Array.isArray(saved.undoStack) ? saved.undoStack : [];
    AppStateKK.selected = [];
    AppStateKK.log = Array.isArray(saved.log) ? saved.log : [];
    AppStateKK.moves = [];
    AppStateKK.replay = validReplayKK(saved.replay);
    AppStateKK.logged = saved.state.seq || 0;
    DiceCommon.showBoard();
    afterActionKK();
  }
}

document.addEventListener("DOMContentLoaded", initKlappenkastenApp);

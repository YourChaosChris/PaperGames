// animalchess-app.js
// Wires AnimalChessCore/AnimalChessAi to animalchess.html: the board is a
// grid of 7 x 9 square buttons (row height set from the width in JS).
// White's pieces are white discs, Black's are black discs; every disc
// carries the animal and its rank. Water has wave lines, traps a crossed
// ring, dens a little house. Against the computer the person's side is at
// the bottom. Tap an animal, then the square to move to.

const AppStateAC = {
  mode: "offline",        // "offline" | "offline-ai"
  state: AnimalChessCore.createInitialState(),
  humanColor: "w",
  aiLevel: 2,
  selected: null,
  lastMove: null,         // { from, to, by, rank, captured }
  undoStack: [],
  hinted: false,
  note: "",               // key of a short answer to a tap
  resigned: null,
  get turn() { return this.state.turn; },
  get gameOver() { return this.state.over; }
};

const ANIMALCHESS_SAVE_KEY = "einkchess_save_animalchess";
let acTimer = null;

function tAC(key, vars) {
  let text = I18n.t(key);
  Object.keys(vars || {}).forEach((k) => { text = text.split("{" + k + "}").join(vars[k]); });
  return text;
}
const colorAC = (c) => tAC(c === "w" ? "ac_white" : "ac_black");
const animalAC = (rank) => tAC("ac_" + AnimalChessCore.NAMES[rank]);
const computerAC = () => AppStateAC.mode === "offline-ai" && !AppStateAC.state.over && AppStateAC.state.turn !== AppStateAC.humanColor;
const flippedAC = () => AppStateAC.mode === "offline-ai" && AppStateAC.humanColor === "b";

function setTextAC(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text || "";
}

function saveAnimalChessGame() {
  if (typeof GameStorage === "undefined") return;
  if (AppStateAC.state.over) { GameStorage.clear(ANIMALCHESS_SAVE_KEY); return; }
  GameStorage.save(ANIMALCHESS_SAVE_KEY, {
    mode: AppStateAC.mode,
    state: AppStateAC.state,
    humanColor: AppStateAC.humanColor,
    aiLevel: AppStateAC.aiLevel,
    lastMove: AppStateAC.lastMove,
    hinted: AppStateAC.hinted,
    undoStack: AppStateAC.undoStack.slice(-40)
  });
}

function validStateAC(s) {
  return !!(s && Array.isArray(s.board) && s.board.length === AnimalChessCore.CELLS &&
    s.board.every((v) => Number.isInteger(v) && v >= -8 && v <= 8) && (s.turn === "w" || s.turn === "b") &&
    s.seen && typeof s.seen === "object" && typeof s.over === "boolean");
}

function resultTextAC() {
  const r = AppStateAC.state.result;
  if (!r) return "";
  if (r.reason === "den") return tAC("ac_win_den", { c: colorAC(r.winner) });
  if (r.reason === "all-captured") return tAC("ac_win_all", { c: colorAC(r.winner) });
  if (r.reason === "resign") return tAC("ac_win_resign", { c: colorAC(r.winner) });
  if (r.reason === "repetition") return tAC("ac_draw_repetition");
  if (r.reason === "quiet") return tAC("ac_draw_quiet");
  return tAC("ac_draw_moves");
}

// What happened last, in one sentence.
function lastTextAC() {
  const m = AppStateAC.lastMove;
  if (!m) return "";
  const byComputer = AppStateAC.mode === "offline-ai" && m.by !== AppStateAC.humanColor;
  const who = byComputer ? tAC("ac_computer") : colorAC(m.by);
  return m.captured
    ? tAC("ac_captured", { who, a: animalAC(m.rank), b: animalAC(m.captured) })
    : tAC("ac_moved", { who, a: animalAC(m.rank) });
}

function statusAC() {
  const s = AppStateAC.state;
  if (s.over) return resultTextAC();
  if (AppStateAC.note) return tAC(AppStateAC.note);
  let turn;
  if (AppStateAC.mode !== "offline-ai") turn = tAC("ac_turn", { c: colorAC(s.turn) });
  else turn = tAC(computerAC() ? "ui_status_computer_turn" : "ui_status_your_turn");
  const last = lastTextAC();
  return turn + (last ? " " + last : "");
}

function renderAC() {
  const boardEl = document.getElementById("ac-board");
  if (!boardEl || !boardEl.children.length) return;
  const C = AnimalChessCore;
  const s = AppStateAC.state;
  const human = !s.over && !computerAC();
  const moves = human ? C.legalMoves(s) : [];
  const targets = new Set(), movable = new Set();
  if (AppStateAC.selected !== null) moves.forEach((m) => { if (m.from === AppStateAC.selected) targets.add(m.to); });
  else if (typeof MoveHints !== "undefined" && MoveHints.enabled()) moves.forEach((m) => movable.add(m.from));
  const lm = AppStateAC.lastMove;
  Array.from(boardEl.children).forEach((cell, pos) => {
    const i = flippedAC() ? C.CELLS - 1 - pos : pos;
    cell.dataset.cell = i;
    const v = s.board[i];
    const water = C.WATER[i];
    const den = i === C.DEN.w || i === C.DEN.b;
    const trap = C.TRAPS.w.indexOf(i) !== -1 || C.TRAPS.b.indexOf(i) !== -1;
    cell.classList.toggle("ac-water", water);
    cell.classList.toggle("ac-den", den);
    cell.classList.toggle("ac-trap", trap);
    cell.classList.toggle("ac-selected", AppStateAC.selected === i);
    cell.classList.toggle("ac-target", targets.has(i));
    cell.classList.toggle("ac-movable", movable.has(i));
    cell.classList.toggle("ac-last-from", !!lm && lm.from === i);
    cell.classList.toggle("ac-last-to", !!lm && lm.to === i);
    const html = v ? AnimalChessIcons.piece(C.NAMES[Math.abs(v)], Math.abs(v), v < 0) : "";
    if (cell.dataset.piece !== String(v)) {
      cell.dataset.piece = String(v);
      cell.innerHTML = html;
    }
    let label = tAC("ac_square", { r: C.H - C.rowOf(i), c: C.colOf(i) + 1 });
    if (water) label += " " + tAC("ac_sq_water");
    if (den) label += " " + tAC("ac_sq_den");
    if (trap) label += " " + tAC("ac_sq_trap");
    label += " " + (v ? colorAC(C.colorOf(v)) + ": " + animalAC(Math.abs(v)) + " " + Math.abs(v) : tAC("ac_empty"));
    cell.setAttribute("aria-label", label);
  });
  sizeAC();
  boardEl.setAttribute("aria-label", tAC("ac_board_label"));
  setTextAC("board-info", statusAC());
  setTextAC("game-result", resultTextAC());
  setTextAC("ac-ranks", C.NAMES.slice(1).map((_, k) => (k + 1) + " " + animalAC(k + 1)).join(" · "));
  const undoBtn = document.getElementById("undo-btn");
  if (undoBtn) undoBtn.disabled = !AppStateAC.undoStack.length;
  const hintBtn = document.getElementById("ac-hint");
  if (hintBtn) hintBtn.disabled = !human;
  const resignBtn = document.getElementById("resign-button");
  if (resignBtn) resignBtn.classList.toggle("hidden", s.over);
}

function sizeAC() {
  const boardEl = document.getElementById("ac-board");
  if (!boardEl || !boardEl.firstElementChild) return;
  const w = boardEl.firstElementChild.getBoundingClientRect().width;
  if (w) Array.from(boardEl.children).forEach((c) => { c.style.height = w + "px"; });
}

function endAC() {
  const s = AppStateAC.state;
  const w = s.result.winner;
  let title = "Draw";
  if (w !== null) {
    title = AppStateAC.mode === "offline-ai"
      ? (w === AppStateAC.humanColor ? "You win!" : "You lose")
      : (w === "w" ? "White wins" : "Black wins");
  }
  if (window.ResultModal) window.ResultModal.show(title, resultTextAC());
  if (typeof GameStats !== "undefined" && AppStateAC.mode === "offline-ai") {
    GameStats.record("animalchess", w === null ? "draw" : (w === AppStateAC.humanColor ? "win" : "loss"),
      { hinted: AppStateAC.hinted });
  }
}

// After every change of the game: redraw, store, hand over to the computer.
function afterAC() {
  clearTimeout(acTimer);
  renderAC();
  saveAnimalChessGame();
  if (computerAC()) acTimer = setTimeout(computerStepAC, AiPacing.delay(600));
}

function computerStepAC() {
  if (!computerAC()) return;
  const m = AnimalChessAi.chooseMove(AppStateAC.state, AppStateAC.aiLevel);
  if (m) playAC(m);
}

function playAC(m) {
  const before = AppStateAC.state;
  AppStateAC.undoStack.push({ state: before, lastMove: AppStateAC.lastMove });
  const rank = Math.abs(before.board[m.from]);
  const move = { from: m.from, to: m.to };
  AppStateAC.state = AnimalChessCore.applyMove(before, move);
  AppStateAC.lastMove = { from: m.from, to: m.to, by: before.turn, rank, captured: move.captured };
  AppStateAC.selected = null;
  AppStateAC.note = "";
  afterAC();
  if (AppStateAC.state.over) endAC();
}

function tapAC(i) {
  const s = AppStateAC.state;
  if (s.over || computerAC()) return;
  const moves = AnimalChessCore.legalMoves(s);
  AppStateAC.note = "";
  const sel = AppStateAC.selected;
  if (sel !== null) {
    const m = moves.find((x) => x.from === sel && x.to === i);
    if (m) { playAC(m); return; }
  }
  if (AnimalChessCore.colorOf(s.board[i]) === s.turn) {
    const can = moves.some((x) => x.from === i);
    AppStateAC.selected = sel === i || !can ? null : i;
    if (!can) AppStateAC.note = "ac_stuck";
    else if (AppStateAC.selected !== null) AppStateAC.note = "ac_choose";
  } else if (sel !== null) {
    AppStateAC.note = "ac_cannot";
  }
  renderAC();
}

function undoAC() {
  if (!AppStateAC.undoStack.length) return;
  let prev = AppStateAC.undoStack.pop();
  if (AppStateAC.mode === "offline-ai") {
    while (prev.state.turn !== AppStateAC.humanColor && AppStateAC.undoStack.length) prev = AppStateAC.undoStack.pop();
  }
  AppStateAC.state = prev.state;
  AppStateAC.lastMove = prev.lastMove;
  AppStateAC.selected = null;
  AppStateAC.note = "";
  if (window.ResultModal) window.ResultModal.hide();
  afterAC();
}

function resignAC() {
  const s = AppStateAC.state;
  if (s.over) return;
  const winner = AnimalChessCore.otherColor(UiStatus.resigner(AppStateAC));
  s.over = true;
  s.result = { winner, reason: "resign" };
  AppStateAC.selected = null;
  AppStateAC.note = "";
  afterAC();
  endAC();
}

function hintAC() {
  const s = AppStateAC.state;
  if (s.over || computerAC()) return;
  const m = AnimalChessAi.chooseMove(s, 3);
  if (!m) return;
  AppStateAC.hinted = true;
  AppStateAC.selected = m.from;
  AppStateAC.note = "ac_hint";
  renderAC();
  const cell = document.querySelector('#ac-board [data-cell="' + m.to + '"]');
  if (cell) cell.classList.add("ac-hint-target");
  saveAnimalChessGame();
}

function buildAC() {
  const boardEl = document.getElementById("ac-board");
  boardEl.innerHTML = "";
  for (let pos = 0; pos < AnimalChessCore.CELLS; pos++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "ac-cell";
    cell.addEventListener("click", () => {
      boardEl.querySelectorAll(".ac-hint-target").forEach((c) => c.classList.remove("ac-hint-target"));
      tapAC(parseInt(cell.dataset.cell, 10));
    });
    boardEl.appendChild(cell);
  }
}

function showBoardAC() {
  const show = (id, on) => { const el = document.getElementById(id); if (el) el.classList.toggle("hidden", !on); };
  show("board-section", true);
  show("board-placeholder", false);
  show("board-container", true);
  show("settings-panel", false);
  const toggle = document.getElementById("menu-toggle");
  if (toggle) I18n.setKey(toggle, "menu_toggle");
}

function startAC(mode, humanColor, level) {
  clearTimeout(acTimer);
  AppStateAC.mode = mode;
  AppStateAC.state = AnimalChessCore.createInitialState();
  AppStateAC.humanColor = humanColor;
  AppStateAC.aiLevel = level;
  AppStateAC.selected = null;
  AppStateAC.lastMove = null;
  AppStateAC.undoStack = [];
  AppStateAC.hinted = false;
  AppStateAC.note = "";
  if (window.ResultModal) window.ResultModal.hide();
  showBoardAC();
  buildAC();
  afterAC();
}

function howtoAC() {
  if (typeof Howto === "undefined") return;
  const piece = (rank, dark) => AnimalChessIcons.piece(AnimalChessCore.NAMES[rank], rank, dark, 44);
  const den = '<svg class="howto-svg" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" focusable="false"><path d="M5 37V17L20 4L35 17V37ZM16 37V26H24V37" fill="#fff" stroke="#141413" stroke-width="3" stroke-linejoin="round"/></svg>';
  const waves = '<svg class="howto-svg" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" focusable="false"><rect x="2" y="2" width="36" height="36" fill="#fff" stroke="#141413" stroke-width="2"/><path d="M5 12q4-4 8 0t8 0t8 0t6 0M5 21q4-4 8 0t8 0t8 0t6 0M5 30q4-4 8 0t8 0t8 0t6 0" fill="none" stroke="#141413" stroke-width="2"/></svg>';
  Howto.init({ slug: "animalchess", actions: ["ac-board"], steps: [
    { pics: piece(6, false) + Howto.arrow() + den, key: "ac_howto_1" },
    { pics: piece(7, false) + Howto.sign("&gt;") + piece(3, true), key: "ac_howto_2" },
    { pics: piece(1, false) + Howto.sign("&gt;") + piece(8, true), key: "ac_howto_3" },
    { pics: piece(1, false) + waves + piece(7, true), key: "ac_howto_4" }
  ] });
}

function initAnimalChessApp() {
  const el = (id) => document.getElementById(id);
  const settings = el("settings-panel");
  const toggle = el("menu-toggle");
  const controls = el("offline-ai-controls");
  const level = el("ac-level");

  function setMode(mode) {
    el("mode-offline").classList.toggle("active-mode", mode === "offline");
    el("mode-offline-ai").classList.toggle("active-mode", mode === "offline-ai");
    controls.classList.toggle("hidden", mode !== "offline-ai");
  }

  toggle.addEventListener("click", () => {
    const opening = settings.classList.contains("hidden");
    settings.classList.toggle("hidden", !opening);
    I18n.setKey(toggle, opening ? "menu_close" : "menu_toggle");
  });
  el("mode-offline").addEventListener("click", () => {
    setMode("offline");
    startAC("offline", "w", AppStateAC.aiLevel);
  });
  el("mode-offline-ai").addEventListener("click", () => setMode("offline-ai"));
  el("start-animalchess-game").addEventListener("click", () => {
    const n = parseInt(level.value, 10);
    const input = document.querySelector("input[name='ac-color']:checked");
    const color = RandomStart.choose(input && input.value === "black" ? "b" : "w", ["b", "w"]);
    setMode("offline-ai");
    startAC("offline-ai", color, n);
    const names = { 1: "Easy", 2: "Medium", 3: "Hard" };
    I18n.setMsg(el("animalchess-status"),
      RandomStart.label("You play " + (color === "b" ? "Black" : "White") + ", computer level: " + names[n] + "."));
  });
  el("undo-btn").addEventListener("click", undoAC);
  el("ac-hint").addEventListener("click", hintAC);
  el("resign-button").addEventListener("click", resignAC);

  if (typeof BoardA11y !== "undefined") BoardA11y.enableArrowNav("#board-container");
  if (typeof MoveHints !== "undefined") MoveHints.onChange(renderAC);
  window.addEventListener("resize", sizeAC);
  howtoAC();
  if (typeof I18n.onChange === "function") I18n.onChange(renderAC);

  const saved = typeof GameStorage !== "undefined" ? GameStorage.load(ANIMALCHESS_SAVE_KEY) : null;
  if (saved && validStateAC(saved.state) && !saved.state.over) {
    AppStateAC.mode = saved.mode === "offline-ai" ? "offline-ai" : "offline";
    AppStateAC.state = saved.state;
    AppStateAC.humanColor = saved.humanColor === "b" ? "b" : "w";
    AppStateAC.aiLevel = saved.aiLevel || 2;
    AppStateAC.lastMove = saved.lastMove || null;
    AppStateAC.hinted = !!saved.hinted;
    AppStateAC.undoStack = Array.isArray(saved.undoStack) ? saved.undoStack : [];
    level.value = String(AppStateAC.aiLevel);
    setMode(AppStateAC.mode);
    showBoardAC();
    buildAC();
    afterAC();
  }
}

document.addEventListener("DOMContentLoaded", initAnimalChessApp);

// zahlenfaden-app.js
// Wires ZahlenfadenCore ("Zahlenfaden", en "Number Thread") to
// zahlenfaden.html.
//
// The board is a square grid of buttons with one svg over it that draws the
// line and the numbers. A tap on a neighbour of the end draws the line on, a
// tap on a cell of the line cuts it back to there; a finger may draw too.
// Undo takes back the last tap (or the last drawn stroke), the hint names the
// next cell or where the line went wrong. No timer, nothing moves, no
// animation.

const ZAHLENFADEN_SAVE_KEY = "einkchess_save_zahlenfaden";

const AppStateZF = {
  state: null,
  undoStack: [], // earlier lines
  hint: null,    // { cell, keep } or null
  hints: 0,
  note: "",      // the last message, until the next tap
  drag: null     // { pushed } while a finger draws
};

function tZF(key, values) {
  let text = I18n.t(key);
  Object.keys(values || {}).forEach((k) => { text = text.split("{" + k + "}").join(String(values[k])); });
  return text;
}

function setTextZF(id, text) {
  const el = document.getElementById(id);
  if (!el) return;
  el.removeAttribute("data-i18n");
  if (el.textContent !== text) el.textContent = text || "";
}

/*** Save and load ***/

function saveZF() {
  if (typeof GameStorage === "undefined" || !AppStateZF.state) return;
  if (AppStateZF.state.solved) { GameStorage.clear(ZAHLENFADEN_SAVE_KEY); return; }
  GameStorage.save(ZAHLENFADEN_SAVE_KEY, { state: AppStateZF.state, undoStack: AppStateZF.undoStack.slice(-100), hints: AppStateZF.hints });
}

/*** Game flow ***/

function startZF() {
  const level = document.getElementById("zf-level").value;
  const seed = Math.floor(Math.random() * 4294967295) + 1;
  AppStateZF.state = ZahlenfadenCore.newGame(level, seed);
  AppStateZF.undoStack = [];
  AppStateZF.hint = null;
  AppStateZF.hints = 0;
  AppStateZF.note = "";
  setTextZF("game-result", "");
  if (window.ResultModal) window.ResultModal.hide();
  showBoardZF();
  buildZF();
  renderZF();
  saveZF();
}

function showBoardZF() {
  document.getElementById("board-placeholder").classList.add("hidden");
  document.getElementById("board-container").classList.remove("hidden");
  const panel = document.getElementById("settings-panel");
  const toggle = document.getElementById("menu-toggle");
  if (panel) panel.classList.add("hidden");
  if (toggle) I18n.setKey(toggle, "menu_toggle");
}

function pushUndoZF(path) {
  AppStateZF.undoStack.push(path.slice());
  AppStateZF.undoStack = AppStateZF.undoStack.slice(-100);
}

// One tap (or one step of a drawn stroke) on a cell.
function tapZF(cell) {
  const s = AppStateZF.state;
  if (!s || s.solved) return;
  const r = ZahlenfadenCore.tap(s, cell);
  if (!r.ok) {
    if (r.reason === "far") AppStateZF.note = I18n.t("zf_far");
    else if (r.reason === "order") AppStateZF.note = tZF("zf_order", { n: ZahlenfadenCore.nextNumber(s) });
    else if (r.reason === "end") AppStateZF.note = I18n.t("zf_end");
    else return;
    renderZF();
    return;
  }
  const drag = AppStateZF.drag;
  if (!drag || !drag.pushed) pushUndoZF(s.path);
  if (drag) drag.pushed = true;
  AppStateZF.state = r.state;
  AppStateZF.note = "";
  AppStateZF.hint = null;
  if (r.state.solved) finishZF();
  renderZF();
  saveZF();
}

function undoZF() {
  const s = AppStateZF.state;
  if (!s || !AppStateZF.undoStack.length) return;
  AppStateZF.state = Object.assign({}, s, { path: AppStateZF.undoStack.pop(), solved: false });
  AppStateZF.note = "";
  AppStateZF.hint = null;
  setTextZF("game-result", "");
  if (window.ResultModal) window.ResultModal.hide();
  renderZF();
  saveZF();
}

function hintZF() {
  const s = AppStateZF.state;
  if (!s || s.solved) return;
  const h = ZahlenfadenCore.hint(s);
  AppStateZF.hint = h;
  AppStateZF.hints++;
  AppStateZF.note = I18n.t(h.keep < s.path.length ? "zf_hint_back" : "zf_hint_next");
  renderZF();
  saveZF();
}

function finishZF() {
  const text = I18n.t("zf_done");
  setTextZF("game-result", text);
  if (window.ResultModal) window.ResultModal.show("You win!", text);
  if (typeof GameStats !== "undefined") GameStats.record("zahlenfaden", "win", { hinted: AppStateZF.hints > 0 });
}

/*** Display ***/

// The grid of buttons; built once per puzzle, so a tap only changes the svg.
function buildZF() {
  const s = AppStateZF.state;
  const grid = document.getElementById("zf-grid");
  grid.innerHTML = "";
  grid.style.setProperty("--zf-n", s.n);
  for (let i = 0; i < s.n * s.n; i++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "zf-cell";
    b.setAttribute("data-cell", i);
    grid.appendChild(b);
  }
}

// Board units: every cell is 10 x 10.
function drawZF() {
  const s = AppStateZF.state;
  const x = (c) => (c % s.n) * 10 + 5;
  const y = (c) => Math.floor(c / s.n) * 10 + 5;
  let html = "";
  const pts = s.path.map((c) => x(c) + "," + y(c)).join(" ");
  if (s.path.length > 1) html += '<polyline points="' + pts + '" fill="none" stroke="#141413" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>';
  const end = s.path[s.path.length - 1];
  if (!s.solved) html += '<circle cx="' + x(end) + '" cy="' + y(end) + '" r="' + (s.marks.indexOf(end) >= 0 ? 4.6 : 3.6) + '" fill="#fff" stroke="#141413" stroke-width="1.2"/>';
  s.marks.forEach((c, i) => {
    html += '<rect class="zf-mark" x="' + (x(c) - 3) + '" y="' + (y(c) - 3) + '" width="6" height="6" fill="#fff" stroke="#141413" stroke-width="0.8"/>' +
      '<text transform="scale(0.1)" x="' + x(c) * 10 + '" y="' + (y(c) + 1.5) * 10 + '" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="40" fill="#141413">' + (i + 1) + "</text>";
  });
  const h = AppStateZF.hint;
  if (h && !s.solved) html += '<rect class="zf-hint" x="' + (x(h.cell) - 4.2) + '" y="' + (y(h.cell) - 4.2) + '" width="8.4" height="8.4" fill="none" stroke="#141413" stroke-width="0.9" stroke-dasharray="2 1.2"/>';
  const svg = document.getElementById("zf-lines");
  svg.setAttribute("viewBox", "0 0 " + s.n * 10 + " " + s.n * 10);
  svg.innerHTML = html;
}

function renderZF() {
  const s = AppStateZF.state;
  if (!s) return;
  drawZF();
  const cells = document.querySelectorAll("#zf-grid .zf-cell");
  cells.forEach((b, i) => {
    const num = ZahlenfadenCore.numberAt(s, i);
    const on = s.path.indexOf(i) >= 0;
    const values = { r: Math.floor(i / s.n) + 1, c: (i % s.n) + 1, n: num };
    let label = tZF("zf_cell_aria", values);
    if (num) label += " " + tZF("zf_cell_number", values);
    if (on) label += " " + I18n.t("zf_cell_on");
    b.setAttribute("aria-label", label);
    b.classList.toggle("zf-on", on);
  });
  setTextZF("game-meta", tZF("zf_progress", { n: s.path.length, m: s.n * s.n }) + " · " + I18n.t("zf_level_" + s.level));
  document.getElementById("undo-btn").disabled = !AppStateZF.undoStack.length;
  document.getElementById("hint-btn").disabled = !!s.solved;
  const next = ZahlenfadenCore.nextNumber(s);
  const plain = next <= s.marks.length ? tZF("zf_next", { n: next }) : I18n.t("zf_fill");
  setTextZF("board-info", s.solved ? I18n.t("zf_done") : AppStateZF.note || plain);
}

/*** Drawing with a finger ***/

function cellAtZF(x, y) {
  const el = document.elementFromPoint(x, y);
  const b = el && el.closest ? el.closest("#zf-grid .zf-cell") : null;
  return b ? Number(b.getAttribute("data-cell")) : -1;
}

function dragStartZF(x, y) {
  const s = AppStateZF.state;
  const cell = cellAtZF(x, y);
  // A stroke starts at the end of the line; anything else is an ordinary tap.
  if (s && !s.solved && cell === s.path[s.path.length - 1]) AppStateZF.drag = { pushed: false, moved: false };
}

function dragMoveZF(x, y) {
  const d = AppStateZF.drag;
  const s = AppStateZF.state;
  if (!d || !s || s.solved) return;
  const cell = cellAtZF(x, y);
  if (cell < 0 || cell === s.path[s.path.length - 1]) return;
  // Back over the piece just drawn takes it away; else only draw on.
  const back = cell === s.path[s.path.length - 2];
  if (!back && s.path.indexOf(cell) >= 0) return;
  if (!back && ZahlenfadenCore.blocked(s, cell)) return;
  d.moved = true;
  tapZF(cell);
}

function dragEndZF() {
  const d = AppStateZF.drag;
  AppStateZF.drag = null;
  if (d && d.moved) AppStateZF.skipClick = Date.now();
}

function initZahlenfadenApp() {
  const toggle = document.getElementById("menu-toggle");
  const panel = document.getElementById("settings-panel");
  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      const hidden = panel.classList.toggle("hidden");
      I18n.setKey(toggle, hidden ? "menu_toggle" : "menu_close");
    });
  }
  document.getElementById("start-zf-game").addEventListener("click", startZF);
  document.getElementById("undo-btn").addEventListener("click", undoZF);
  document.getElementById("hint-btn").addEventListener("click", hintZF);
  const grid = document.getElementById("zf-grid");
  grid.addEventListener("click", (e) => {
    if (AppStateZF.skipClick && Date.now() - AppStateZF.skipClick < 600) { AppStateZF.skipClick = 0; return; }
    const b = e.target.closest ? e.target.closest(".zf-cell") : null;
    if (b) tapZF(Number(b.getAttribute("data-cell")));
  });
  if (window.PointerEvent) {
    grid.addEventListener("pointerdown", (e) => {
      if (e.button > 0) return;
      dragStartZF(e.clientX, e.clientY);
      // Without this a touch keeps sending its moves to the first button.
      if (e.target.releasePointerCapture && e.target.hasPointerCapture && e.target.hasPointerCapture(e.pointerId)) e.target.releasePointerCapture(e.pointerId);
    });
    grid.addEventListener("pointermove", (e) => { if (AppStateZF.drag) { e.preventDefault(); dragMoveZF(e.clientX, e.clientY); } });
    window.addEventListener("pointerup", dragEndZF);
    window.addEventListener("pointercancel", dragEndZF);
  } else {
    const at = (e) => (e.touches && e.touches[0]) || null;
    grid.addEventListener("touchstart", (e) => { const t = at(e); if (t) dragStartZF(t.clientX, t.clientY); }, { passive: true });
    grid.addEventListener("touchmove", (e) => { const t = at(e); if (t && AppStateZF.drag) { e.preventDefault(); dragMoveZF(t.clientX, t.clientY); } }, { passive: false });
    grid.addEventListener("touchend", dragEndZF);
    grid.addEventListener("touchcancel", dragEndZF);
  }
  const box = (x, y, on) => '<rect x="' + x + '" y="' + y + '" width="18" height="18" fill="' + (on ? "#141413" : "#fff") + '" stroke="#141413" stroke-width="2"/>';
  const dot = (x, y, n) => '<rect x="' + (x - 6.5) + '" y="' + (y - 6.5) + '" width="13" height="13" fill="#fff" stroke="#141413" stroke-width="2"/><text x="' + x + '" y="' + (y + 3.5) + '" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#141413">' + n + "</text>";
  const grid4 = box(10, 10) + box(30, 10) + box(10, 30) + box(30, 30);
  const svg = '<svg class="howto-svg" viewBox="0 0 60 60" width="60" height="60" aria-hidden="true" focusable="false">';
  const line = (pts) => '<polyline points="' + pts + '" fill="none" stroke="#141413" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
  Howto.init({ slug: "zahlenfaden", actions: ["zf-grid"], steps: [
    { pics: svg + grid4 + dot(19, 19, 1) + dot(19, 39, 2) + "</svg>", key: "zf_howto_1" },
    { pics: svg + grid4 + line("19,19 39,19 39,39") + dot(19, 19, 1) + dot(19, 39, 2) + "</svg>", key: "zf_howto_2" },
    { pics: svg + grid4 + line("19,19 39,19 39,39 19,39") + dot(19, 19, 1) + dot(19, 39, 2) + "</svg>", key: "zf_howto_3" },
    { pics: svg + grid4 + line("19,19 39,19") + dot(19, 19, 1) + dot(19, 39, 2) + '<path d="M36 30L46 40M46 30L36 40" stroke="#141413" stroke-width="3" stroke-linecap="round"/></svg>', key: "zf_howto_4" }
  ] });
  if (window.I18n && typeof I18n.onChange === "function") I18n.onChange(() => { if (AppStateZF.state) renderZF(); });
  const saved = typeof GameStorage !== "undefined" ? GameStorage.load(ZAHLENFADEN_SAVE_KEY) : null;
  if (saved && ZahlenfadenCore.valid(saved.state) && !saved.state.solved) {
    AppStateZF.state = saved.state;
    AppStateZF.undoStack = Array.isArray(saved.undoStack) ? saved.undoStack : [];
    AppStateZF.hints = saved.hints || 0;
    document.getElementById("zf-level").value = saved.state.level;
    showBoardZF();
    buildZF();
    renderZF();
  }
}

document.addEventListener("DOMContentLoaded", initZahlenfadenApp);

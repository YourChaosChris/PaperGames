// wuerfelspur-app.js
// Wires WuerfelspurCore to wuerfelspur.html (Dice Drift).
// The dot grid and both paths are drawn as one SVG (solid line = player 0,
// dashed line = player 1). Tap "Roll the die"; the die decides the step.
// Against the computer the person is the solid line and the computer rolls
// for the dashed line by itself.

const AppStateWuerfelspur = {
  mode: "offline",        // "offline" | "offline-ai"
  state: WuerfelspurCore.createInitialState(),
  turn: 0,                // mirrors state.turn
  humanColor: 0,          // the person's seat against the computer: the solid line
  gameOver: false,
  pendingRoll: null       // a rolled number that still waits for the choice between two steps
};

const WUERFELSPUR_SAVE_KEY = "einkchess_save_wuerfelspur";
const WUERFELSPUR_SETUP_KEY = "einkchess_wuerfelspur_setup";
const WS_NS = "http://www.w3.org/2000/svg";
const WS_U = 10;          // distance between two dots in SVG units
const WS_PAD = 6;
const WS_ARROW = { "-1,0": "←", "1,0": "→", "0,1": "↓", "-1,1": "↙", "1,1": "↘", "0,-1": "↑", "-1,-1": "↖", "1,-1": "↗" };
const WS_DIR_KEY = { "-1,1": "ws_dir_dl", "1,1": "ws_dir_dr", "-1,-1": "ws_dir_ul", "1,-1": "ws_dir_ur" };

// The settings under the board (task 260): remembered on this device, they
// take effect with "New game".
const WsSetup = Object.assign({}, WuerfelspurCore.DEFAULTS);
try {
  const saved = JSON.parse(window.localStorage.getItem(WUERFELSPUR_SETUP_KEY) || "null");
  if (saved) Object.assign(WsSetup, WuerfelspurCore.normOpts(saved));
} catch (e) { /* defaults */ }
function saveWsSetup() {
  try { window.localStorage.setItem(WUERFELSPUR_SETUP_KEY, JSON.stringify(WsSetup)); } catch (e) { /* not remembered then */ }
}

// The arrows a number shows in the table of the running game, e.g. "↙↘".
const wsArrows = (n) => WuerfelspurCore.stepsFor(AppStateWuerfelspur.state, n).map((st) => WS_ARROW[st.join()]).join("");
const wsArrow = wsArrows;
const wsSideName = (p) => (p === 0 ? "Solid line" : "Dashed line");

function setStateWuerfelspur(state) {
  AppStateWuerfelspur.state = state;
  AppStateWuerfelspur.turn = state.turn;
  AppStateWuerfelspur.gameOver = !!state.result;
  AppStateWuerfelspur.pendingRoll = null;
}

function saveWuerfelspurGame() {
  if (typeof GameStorage === "undefined") return;
  GameStorage.save(WUERFELSPUR_SAVE_KEY, { mode: AppStateWuerfelspur.mode, state: AppStateWuerfelspur.state, pendingRoll: AppStateWuerfelspur.pendingRoll });
}

function clearSavedWuerfelspurGame() {
  if (typeof GameStorage === "undefined") return;
  GameStorage.clear(WUERFELSPUR_SAVE_KEY);
}

function isWuerfelspurState(s) {
  const dot = (q) => q && Number.isInteger(q.x) && Number.isInteger(q.y) && q.x >= 0 && q.x < s.cols && q.y >= 0 && q.y < s.rows;
  // A game saved before the settings existed is the 7 x 9 board without opts and starts.
  const size = !!s && Object.keys(WuerfelspurCore.SIZES).some((k) => WuerfelspurCore.SIZES[k].cols === s.cols && WuerfelspurCore.SIZES[k].rows === s.rows);
  const startsOk = !s || !s.starts || (Array.isArray(s.starts) && s.starts.length === 2 && s.starts.every(dot));
  return !!s && size && startsOk && Array.isArray(s.pos) && s.pos.length === 2 &&
    dot(s.pos[0]) && dot(s.pos[1]) && Array.isArray(s.lines) && s.lines.every((l) => l && dot({ x: l.x1, y: l.y1 }) && dot({ x: l.x2, y: l.y2 }) && (l.p === 0 || l.p === 1)) &&
    (s.turn === 0 || s.turn === 1) && Number.isInteger(s.turns);
}

function recordWuerfelspurStatsIfVsAi(outcome) {
  if (typeof GameStats === "undefined") return;
  if (AppStateWuerfelspur.mode !== "offline-ai") return;
  GameStats.record("wuerfelspur", outcome);
}

function setStatusWuerfelspur(elementId, text) {
  if (AppStateWuerfelspur.mode === "offline-ai" && text && /status|info/i.test(String(elementId))) {
    text = UiStatus.rewrite(text, AppStateWuerfelspur);
  }
  const el = document.getElementById(elementId);
  if (el) I18n.setMsg(el, text || "");
}

function setGameResultWuerfelspur(text) {
  const el = document.getElementById("game-result");
  if (el) I18n.setMsg(el, text || "");
  if (!text && window.ResultModal) window.ResultModal.hide();
}

function resultTextWuerfelspur(result) {
  if (result.reason === "draw") return "Draw: both reached the bottom row in the same round.";
  const w = result.winner === 0 ? "solid" : "dashed";
  if (result.reason === "resign") return result.winner === 0 ? "The solid line wins by resignation." : "The dashed line wins by resignation.";
  if (result.reason === "stuck") return result.winner === 0 ? "The solid line wins: the dashed line cannot move." : "The dashed line wins: the solid line cannot move.";
  return w === "solid" ? "The solid line wins: it reached the bottom row." : "The dashed line wins: it reached the bottom row.";
}

function resultTitleWuerfelspur(result) {
  if (result.winner === null) return "Draw";
  if (AppStateWuerfelspur.mode === "offline-ai") return result.winner === AppStateWuerfelspur.humanColor ? "You win!" : "You lose";
  return result.winner === 0 ? "The solid line wins" : "The dashed line wins";
}

function announceResultWuerfelspur(result) {
  const message = resultTextWuerfelspur(result);
  setGameResultWuerfelspur(message);
  setStatusWuerfelspur("board-info", message);
  if (window.ResultModal) window.ResultModal.show(resultTitleWuerfelspur(result), message);
  recordWuerfelspurStatsIfVsAi(result.winner === null ? "draw" : (result.winner === AppStateWuerfelspur.humanColor ? "win" : "loss"));
}

function humanCanActWuerfelspur() {
  const A = AppStateWuerfelspur;
  if (A.gameOver || A.pendingRoll !== null) return false;
  return !(A.mode === "offline-ai" && A.turn !== A.humanColor);
}

function showPromptWuerfelspur() {
  const A = AppStateWuerfelspur;
  const computer = A.mode === "offline-ai" && A.turn !== A.humanColor;
  if (A.pendingRoll !== null) { setStatusWuerfelspur("board-info", "Choose a step for this number."); return; }
  setStatusWuerfelspur("board-info", computer ? "Computer thinking…" : (A.turn === 0 ? "Solid line to roll." : "Dashed line to roll."));
}

/*** Settings under the board (task 260) ***/

function renderWuerfelspurSetup() {
  const A = AppStateWuerfelspur;
  document.querySelectorAll("#ws-setup .ws-pick").forEach((b) => {
    const on = String(WsSetup[b.dataset.opt]) === b.dataset.val;
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const sideRow = document.getElementById("ws-side-row");
  // The side is only a choice against the computer (the next game's mode).
  const vsAi = (A.pendingMode || A.mode) === "offline-ai";
  if (sideRow) sideRow.classList.toggle("hidden", !vsAi);
  // With fixed steps the computer has nothing to decide.
  const levelWrap = document.getElementById("ws-level-wrap");
  if (levelWrap) levelWrap.classList.toggle("hidden", !(vsAi && WsSetup.moves === "choice"));
  const you = document.getElementById("ws-you");
  if (you) {
    const running = A.mode === "offline-ai" && !!A.state && !document.getElementById("board-container").classList.contains("hidden");
    you.classList.toggle("hidden", !running);
    if (running) I18n.setKey(you, A.state.pos[0] && A.state.starts && A.state.starts[0].x > A.state.starts[1].x ? "ws_you_right" : "ws_you_left");
  }
}

// The two steps of a rolled number as buttons (the person picks).
function showWuerfelspurChoice(n) {
  const A = AppStateWuerfelspur;
  const box = document.getElementById("ws-choice");
  if (!box) return;
  box.innerHTML = "";
  WuerfelspurCore.choices(A.state, A.state.turn, n).forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "secondary ws-choice-btn";
    b.dataset.pick = String(c.i);
    b.textContent = WS_DIR_KEY[c.step.join()] ? I18n.t(WS_DIR_KEY[c.step.join()]) : WS_ARROW[c.step.join()];
    b.addEventListener("click", () => { if (A.pendingRoll === n) finishRollWuerfelspur(n, c.i); });
    box.appendChild(b);
  });
  box.classList.remove("hidden");
}

function hideWuerfelspurChoice() {
  const box = document.getElementById("ws-choice");
  if (box) { box.classList.add("hidden"); box.innerHTML = ""; }
}

function initWuerfelspurApp() {
  const menuToggle = document.getElementById("menu-toggle");
  const settingsPanel = document.getElementById("settings-panel");
  const modeOffline = document.getElementById("mode-offline");
  const modeOfflineAi = document.getElementById("mode-offline-ai");
  const startGameBtn = document.getElementById("start-wuerfelspur-game");
  const rollBtn = document.getElementById("wuerfelspur-roll");
  const resignBtn = document.getElementById("resign-button");

  function setActiveModeButton(mode) {
    if (!modeOffline || !modeOfflineAi) return;
    modeOffline.classList.toggle("active-mode", mode === "offline");
    modeOfflineAi.classList.toggle("active-mode", mode === "offline-ai");
  }

  function closeSettingsPanel() {
    if (!settingsPanel) return;
    settingsPanel.classList.add("hidden");
    if (menuToggle) I18n.setKey(menuToggle, "menu_toggle");
  }

  function openSettingsPanel() {
    if (!settingsPanel) return;
    settingsPanel.classList.remove("hidden");
    if (menuToggle) I18n.setKey(menuToggle, "menu_close");
  }

  if (menuToggle && settingsPanel) {
    menuToggle.addEventListener("click", () => {
      if (settingsPanel.classList.contains("hidden")) openSettingsPanel();
      else closeSettingsPanel();
    });
  }

  function startNewGameWuerfelspur(mode) {
    const A = AppStateWuerfelspur;
    A.mode = mode;
    A.pendingMode = mode;
    // Two players: the solid line takes the left start point; the side is a choice against the computer only.
    setStateWuerfelspur(WuerfelspurCore.createInitialState(Object.assign({}, WsSetup, { side: mode === "offline-ai" ? WsSetup.side : "left" })));
    hideWuerfelspurChoice();
    setGameResultWuerfelspur("");
    showBoardSectionWuerfelspur();
    buildWuerfelspurTable();
    updateWuerfelspurBoard();
    updateGameLabelsWuerfelspur();
    showPromptWuerfelspur();
    renderWuerfelspurSetup();
  }

  // The mode the next "New game" uses; picking "Against the computer" only
  // shows "New game", like the other games here.
  let pendingMode = "offline";
  AppStateWuerfelspur.pendingMode = pendingMode;

  modeOffline.addEventListener("click", () => {
    pendingMode = "offline";
    setActiveModeButton("offline");
    startNewGameWuerfelspur("offline");
  });

  modeOfflineAi.addEventListener("click", () => {
    pendingMode = "offline-ai";
    AppStateWuerfelspur.pendingMode = pendingMode;
    setActiveModeButton("offline-ai");
    setStatusWuerfelspur("board-info", "");
    renderWuerfelspurSetup();
  });

  document.querySelectorAll("#ws-setup .ws-pick").forEach((b) => {
    b.addEventListener("click", () => {
      const v = b.dataset.val;
      WsSetup[b.dataset.opt] = b.dataset.opt === "cross" ? v === "true" : v;
      saveWsSetup();
      renderWuerfelspurSetup();
    });
  });

  startGameBtn.addEventListener("click", () => {
    setActiveModeButton(pendingMode);
    startNewGameWuerfelspur(pendingMode);
  });

  rollBtn.addEventListener("click", () => {
    if (humanCanActWuerfelspur()) rollWuerfelspur();
  });

  if (resignBtn) {
    resignBtn.addEventListener("click", () => {
      const A = AppStateWuerfelspur;
      if (A.gameOver) return;
      const next = WuerfelspurCore.resign(A.state, UiStatus.resigner(A));
      setStateWuerfelspur(next);
      hideWuerfelspurChoice();
      announceResultWuerfelspur(next.result);
      updateWuerfelspurBoard();
      updateGameLabelsWuerfelspur();
    });
  }

  const saved = typeof GameStorage !== "undefined" ? GameStorage.load(WUERFELSPUR_SAVE_KEY) : null;
  if (saved && isWuerfelspurState(saved.state) && !saved.state.result) {
    const A = AppStateWuerfelspur;
    A.mode = saved.mode === "offline-ai" ? "offline-ai" : "offline";
    pendingMode = A.mode;
    A.pendingMode = A.mode;
    setStateWuerfelspur(saved.state);
    // A roll that was waiting for its choice comes back as it was.
    if (Number.isInteger(saved.pendingRoll) && WuerfelspurCore.choices(A.state, A.state.turn, saved.pendingRoll).length > 1 && (A.mode === "offline" || A.turn === A.humanColor)) {
      A.pendingRoll = saved.pendingRoll;
    }
    setActiveModeButton(A.mode);
    setGameResultWuerfelspur("");
    showBoardSectionWuerfelspur();
    buildWuerfelspurTable();
    updateWuerfelspurBoard();
    updateGameLabelsWuerfelspur();
    if (A.pendingRoll !== null) showWuerfelspurChoice(A.pendingRoll);
    showPromptWuerfelspur();
    maybeTriggerAiTurnWuerfelspur();
  }
  renderWuerfelspurSetup();
  // Otherwise no game starts by itself: the placeholder shows until the
  // player picks a mode, like the other games here.
}

function rollWuerfelspur() {
  const A = AppStateWuerfelspur;
  const n = 1 + Math.floor(Math.random() * 6);
  // With "choice" moves the person picks between two free steps; the computer's rule picks for the computer.
  const person = A.mode === "offline" || A.turn === A.humanColor;
  if (person && WuerfelspurCore.choices(A.state, A.state.turn, n).length > 1) {
    A.pendingRoll = n;
    showWuerfelspurChoice(n);
    updateWuerfelspurBoard();
    updateGameLabelsWuerfelspur();
    showPromptWuerfelspur();
    return;
  }
  const level = document.getElementById("ws-level");
  finishRollWuerfelspur(n, person ? undefined : WuerfelspurCore.computerPick(A.state, n, level && level.value));
}

function finishRollWuerfelspur(n, pick) {
  const A = AppStateWuerfelspur;
  hideWuerfelspurChoice();
  const next = WuerfelspurCore.applyRoll(A.state, n, pick);
  setStateWuerfelspur(next);
  updateWuerfelspurBoard();
  updateGameLabelsWuerfelspur();
  if (next.result) {
    announceResultWuerfelspur(next.result);
    return;
  }
  showPromptWuerfelspur();
  maybeTriggerAiTurnWuerfelspur();
}

function maybeTriggerAiTurnWuerfelspur() {
  const A = AppStateWuerfelspur;
  if (A.gameOver || A.mode !== "offline-ai" || A.turn === A.humanColor) return;
  // The position this roll is for: if it has changed by the time the pause is
  // over (new game), the computer must not roll.
  const scheduledFor = A.state;
  setTimeout(() => {
    if (A.gameOver || A.state !== scheduledFor || A.mode !== "offline-ai" || A.turn === A.humanColor) return;
    rollWuerfelspur();
  }, AiPacing.delay(600));
}

function showBoardSectionWuerfelspur() {
  const section = document.getElementById("board-section");
  if (section) section.classList.remove("hidden");
  const placeholder = document.getElementById("board-placeholder");
  const boardContainer = document.getElementById("board-container");
  if (placeholder) placeholder.classList.add("hidden");
  if (boardContainer) boardContainer.classList.remove("hidden");

  const settingsPanel = document.getElementById("settings-panel");
  const menuToggle = document.getElementById("menu-toggle");
  if (settingsPanel) settingsPanel.classList.add("hidden");
  if (menuToggle) I18n.setKey(menuToggle, "menu_toggle");
}

/*** Board rendering ***/

function wsEl(name, attrs) {
  const el = document.createElementNS(WS_NS, name);
  Object.keys(attrs).forEach((k) => el.setAttribute(k, attrs[k]));
  return el;
}

const wsX = (x) => WS_PAD + x * WS_U;
const wsY = (y) => WS_PAD + y * WS_U;

// The table under the board: number and arrow, six cells.
function buildWuerfelspurTable() {
  const table = document.getElementById("wuerfelspur-table");
  if (!table) return;
  table.innerHTML = "";
  for (let n = 1; n <= 6; n++) {
    const cell = document.createElement("div");
    cell.className = "ws-cell";
    cell.dataset.face = String(n);
    const num = document.createElement("b");
    num.textContent = String(n);
    cell.appendChild(num);
    cell.appendChild(document.createTextNode(wsArrow(n)));
    table.appendChild(cell);
  }
}

function updateWuerfelspurBoard() {
  const boardEl = document.getElementById("wuerfelspur-board");
  if (!boardEl) return;
  const st = AppStateWuerfelspur.state;
  const W = (st.cols - 1) * WS_U + 2 * WS_PAD;
  const H = (st.rows - 1) * WS_U + 2 * WS_PAD + 4;
  const svg = wsEl("svg", { viewBox: "0 0 " + W + " " + H, "aria-hidden": "true", focusable: "false" });
  // The finish: a double line under the bottom row.
  const fy = wsY(st.rows - 1) + 4.5;
  [0, 1.4].forEach((d) => svg.appendChild(wsEl("line", { x1: WS_PAD - 3, y1: fy + d, x2: W - WS_PAD + 3, y2: fy + d, stroke: "#141413", "stroke-width": 0.7 })));
  // Paths first, so the dots lie on top.
  st.lines.forEach((l, i) => {
    const last = i === st.lines.length - 1;
    const attrs = { x1: wsX(l.x1), y1: wsY(l.y1), x2: wsX(l.x2), y2: wsY(l.y2), stroke: "#141413", "stroke-width": last ? 2 : 1.2, "stroke-linecap": "round" };
    if (l.p === 1) attrs["stroke-dasharray"] = "2.6 1.6";
    svg.appendChild(wsEl("line", attrs));
  });
  for (let y = 0; y < st.rows; y++) {
    for (let x = 0; x < st.cols; x++) svg.appendChild(wsEl("circle", { cx: wsX(x), cy: wsY(y), r: 0.8, fill: "#141413" }));
  }
  // The start dots: a ring; the players now: a big dot (solid) / a ring dot (dashed).
  (st.starts || WuerfelspurCore.STARTS).forEach((s) => svg.appendChild(wsEl("circle", { cx: wsX(s.x), cy: wsY(s.y), r: 3.2, fill: "none", stroke: "#141413", "stroke-width": 0.6 })));
  st.pos.forEach((q, p) => {
    svg.appendChild(wsEl("circle", { cx: wsX(q.x), cy: wsY(q.y), r: 2.3, fill: p === 0 ? "#141413" : "#fff", stroke: "#141413", "stroke-width": 1 }));
    if (p === 1) svg.appendChild(wsEl("circle", { cx: wsX(q.x), cy: wsY(q.y), r: 0.9, fill: "#141413" }));
  });
  boardEl.innerHTML = "";
  boardEl.appendChild(svg);

  const hitFace = AppStateWuerfelspur.pendingRoll !== null ? String(AppStateWuerfelspur.pendingRoll) : (st.last ? String(st.last.roll) : "");
  document.querySelectorAll("#wuerfelspur-table .ws-cell").forEach((c) => c.classList.toggle("ws-hit", hitFace === c.dataset.face));
  if (typeof BoardSummary !== "undefined") {
    BoardSummary.set(boardEl, (tr) => {
      const p = { x1: st.pos[0].x + 1, y1: st.pos[0].y + 1, x2: st.pos[1].x + 1, y2: st.pos[1].y + 1 };
      const s = tr("ws_a11y_t_positions", p);
      return s === "ws_a11y_t_positions" ? "Solid line at column " + p.x1 + ", row " + p.y1 + ". Dashed line at column " + p.x2 + ", row " + p.y2 + "." : s;
    });
  }
}

function updateGameLabelsWuerfelspur() {
  const A = AppStateWuerfelspur;
  const last = A.state.last;
  const meta = document.getElementById("game-meta");
  if (meta) {
    I18n.setMsg(meta, !last ? "" :
      (last.blocked ? "Rolled " + last.roll + ": no free step, the line stays." : "Rolled " + last.roll + ": " + (last.step ? WS_ARROW[last.step.join()] : wsArrow(last.roll))));
  }
  const roll = document.getElementById("wuerfelspur-roll");
  if (roll) roll.disabled = !humanCanActWuerfelspur();
  const resign = document.getElementById("resign-button");
  if (resign) resign.classList.toggle("hidden", A.gameOver);
  if (A.gameOver) clearSavedWuerfelspurGame();
  else saveWuerfelspurGame();
  renderWuerfelspurSetup();
}

document.addEventListener("DOMContentLoaded", initWuerfelspurApp);

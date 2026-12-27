// hex-app.js
// Wires HexCore/HexAi to the hex.html UI. Hex's board is a rhombus of
// hexagonal cells, each row shifted right relative to the one above -
// nothing like a square float-grid - so it uses percentage-based
// absolute positioning (the same technique already proven for Go's
// board), with each cell clipped into an actual hexagon shape and a
// JS-enforced aspect ratio (the rhombus is noticeably wider than it
// is tall, unlike every other board in this app, so the ratio itself
// is computed from the geometry below rather than assumed to be 1:1).
//
// Stones are told apart structurally, not by color alone (a filled
// hexagon for Black, an outlined one for White), and each player's two
// target edges get a distinct thicker border so it's clear which
// side is trying to connect where without relying on color for that
// either.
//
// Names (task 120): the sides are called Black and White, as the stones
// look - printed Hex sets often use red and blue, and the game used those
// names before. Inside the state they stay "r" (Black, moves first, top to
// bottom) and "b" (White, left to right), so saved games load unchanged.
// The colour choice is labelled ("I play Black ..."), the chosen one gets a
// thick frame, and a fixed line above the board names your colour and
// edges (against the computer) or the colour to move (two players).
//
// Swap rule (box #hex-swap-rule, on by default; quick-rules.js remembers
// it with the other settings at game start): after Black's first stone,
// White may tap Swap instead of moving; then the two players change
// colours (see hex-core.js). Against the computer humanColor changes;
// the computer swaps when the first stone lies in the middle half.

const AppStateHex = {
  mode: "offline",        // "offline" | "offline-ai"
  state: HexCore.createInitialState(),
  turn: "r",              // "r" (Black) | "b" (White) - Black moves first
  lastMove: null,         // [r,c] | null
  humanColor: "r",
  aiLevel: 2,             // 1 = easy, 2 = medium, 3 = hard
  gameOver: false,
  moveCount: 0,
  undoStack: []
};

const HEX_SAVE_KEY = "einkchess_save_hex";

function saveHexGame() {
  if (typeof GameStorage === "undefined") return;
  GameStorage.save(HEX_SAVE_KEY, {
    mode: AppStateHex.mode,
    state: AppStateHex.state,
    turn: AppStateHex.turn,
    lastMove: AppStateHex.lastMove,
    humanColor: AppStateHex.humanColor,
    aiLevel: AppStateHex.aiLevel,
    moveCount: AppStateHex.moveCount,
    undoStack: AppStateHex.undoStack.slice(-50),
  });
}

function clearSavedHexGame() {
  if (typeof GameStorage === "undefined") return;
  GameStorage.clear(HEX_SAVE_KEY);
}

function recordHexStatsIfVsAi(outcome) {
  if (typeof GameStats === "undefined") return;
  if (AppStateHex.mode !== "offline-ai") return;
  GameStats.record("hex", outcome);
}

function colorNameHex(color) {
  return color === "r" ? "Black" : "White";
}

// The fixed line above the board: your colour and edges against the
// computer, the colour to move and its edges with two players.
function updateSideLineHex() {
  const el = document.getElementById("hex-side-line");
  if (!el) return;
  const color = AppStateHex.mode === "offline-ai" ? AppStateHex.humanColor : AppStateHex.turn;
  const key = AppStateHex.mode === "offline-ai"
    ? (color === "r" ? "hex_you_black" : "hex_you_white")
    : (color === "r" ? "hex_turn_black" : "hex_turn_white");
  if (AppStateHex.mode !== "offline-ai" && AppStateHex.gameOver) { el.removeAttribute("data-i18n"); el.textContent = ""; return; }
  I18n.setKey(el, key);
}

function setStatusHex(elementId, text) {
  if (((AppStateHex.mode === "offline-ai")) && text && /status|info/i.test(String(elementId))) {
    text = UiStatus.rewrite(text, AppStateHex);
  }
  const el = document.getElementById(elementId);
  if (el) I18n.setMsg(el, text || "");
}

function setGameResultHex(text) {
  const el = document.getElementById("game-result");
  if (el) I18n.setMsg(el, text || "");
  if (!text && window.ResultModal) {
    window.ResultModal.hide();
  }
}

function resultTitleHex(winner) {
  if (AppStateHex.mode === "offline-ai") {
    return winner === AppStateHex.humanColor ? "You win!" : "You lose";
  }
  return colorNameHex(winner) + " wins";
}

// Against the computer the result is one line: "Black wins by connecting
// both sides! You win." (task 120) - not the colour in one line and "You
// win." in another.
function announceGameResultHex(resultCode, message) {
  let full = message;
  if (AppStateHex.mode === "offline-ai" && typeof UiStatus !== "undefined") {
    const short = UiStatus.rewrite(message, AppStateHex);
    if (short && short !== message) full = message + " " + short;
  }
  setGameResultHex(full);
  const info = document.getElementById("board-info");
  if (info) I18n.setMsg(info, AppStateHex.mode === "offline-ai" ? "" : full);
  if (window.ResultModal) {
    window.ResultModal.show(resultCode, full);
  }
}

function resetUndoStackHex() {
  AppStateHex.undoStack = [];
}

function pushUndoSnapshotHex() {
  AppStateHex.undoStack.push({
    state: HexCore.cloneState(AppStateHex.state),
    turn: AppStateHex.turn,
    gameOver: AppStateHex.gameOver,
    moveCount: AppStateHex.moveCount,
    lastMove: AppStateHex.lastMove,
    humanColor: AppStateHex.humanColor
  });
}

// The status line when White may swap (only ever right after the first
// stone), else null.
function swapOfferTextHex() {
  if (!HexCore.canSwap(AppStateHex.state) || !isHumanTurnHex()) return null;
  return AppStateHex.mode === "offline-ai"
    ? "Your turn: place a stone, or tap Swap to take over the black stone."
    : "White to move: place a stone, or tap Swap to take over the black stone.";
}

function onSwapHex() {
  if (!isHumanTurnHex() || !HexCore.canSwap(AppStateHex.state)) return;
  applySwapHex();
}

function applySwapHex() {
  pushUndoSnapshotHex();
  AppStateHex.state = HexCore.applySwap(AppStateHex.state);
  AppStateHex.moveCount++;
  const vsAi = AppStateHex.mode === "offline-ai";
  const humanSwaps = vsAi && AppStateHex.turn === AppStateHex.humanColor;
  if (vsAi) AppStateHex.humanColor = HexCore.otherPlayer(AppStateHex.humanColor);
  updateHexBoard();
  updateGameLabelsHex();
  if (!vsAi) {
    setStatusHex("board-info", "Sides swapped: the player who was White now plays Black and owns the first stone. White to move.");
    return;
  }
  const text = humanSwaps
    ? "You swap: you now play Black and own the first stone."
    : "The computer swaps: it now plays Black and owns the first stone. You play White.";
  setStatusHex("offline-hex-status", text);
  setStatusHex("board-info", text);
  if (AppStateHex.turn !== AppStateHex.humanColor) setTimeout(aiTurnHex, AiPacing.delay(350));
}

function initHexApp() {
  if (typeof BoardA11y !== "undefined") BoardA11y.enableArrowNav("#board-container");
  const menuToggle = document.getElementById("menu-toggle");
  const settingsPanel = document.getElementById("settings-panel");
  const modeOffline = document.getElementById("mode-offline");
  const modeOfflineAi = document.getElementById("mode-offline-ai");
  const offlineAiControls = document.getElementById("offline-ai-controls");
  const colorChoice = document.getElementById("hex-color-choice");
  const levelInline = document.getElementById("hex-level-inline");
  const startGameBtn = document.getElementById("start-hex-game");
  const resignBtn = document.getElementById("resign-button");

  function updateColorChoiceVisibility() {
    if (!colorChoice || !levelInline) return;
    colorChoice.classList.toggle("hidden", levelInline.value === "0");
    markColorChoice();
  }

  // The chosen colour gets a thick frame (not only the radio button).
  function markColorChoice() {
    document.querySelectorAll(".hex-color-label").forEach((label) => {
      const input = label.querySelector("input");
      label.classList.toggle("hex-color-label-on", !!(input && input.checked));
    });
  }
  document.querySelectorAll("input[name='hex-color']").forEach((input) => input.addEventListener("change", markColorChoice));
  // Remembered settings are written back without change events.
  window.addEventListener("load", markColorChoice);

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

  const swapRuleEl = document.getElementById("hex-swap-rule");
  const swapBtn = document.getElementById("hex-swap-btn");
  if (swapBtn) swapBtn.addEventListener("click", onSwapHex);

  function chosenSizeHex() {
    const el = document.getElementById("hex-size");
    return el ? parseInt(el.value, 10) : HexCore.SIZE;
  }

  function startNewGame(mode, humanColor, level) {
    AppStateHex.mode = mode;
    AppStateHex.state = HexCore.createInitialState({ swapRule: swapRuleEl ? swapRuleEl.checked : true, size: chosenSizeHex() });
    AppStateHex.turn = "r";
    AppStateHex.lastMove = null;
    AppStateHex.humanColor = humanColor;
    AppStateHex.aiLevel = level;
    AppStateHex.gameOver = false;
    AppStateHex.moveCount = 0;
    resetUndoStackHex();
    setGameResultHex("");
    showBoardSectionHex();
    buildHexBoardDOM();
    updateHexBoard();
    updateGameLabelsHex();

    if (mode === "offline-ai" && humanColor !== "r") {
      setStatusHex("board-info", "Computer thinking…");
      setTimeout(aiTurnHex, AiPacing.delay(300));
    } else {
      setStatusHex("board-info", colorNameHex(AppStateHex.turn) + " to move.");
    }
  }

  modeOffline.addEventListener("click", () => {
    setActiveModeButton("offline");
    offlineAiControls.classList.add("hidden");
    startNewGame("offline", "r", 0);
  });

  modeOfflineAi.addEventListener("click", () => {
    setActiveModeButton("offline-ai");
    offlineAiControls.classList.remove("hidden");
    if (levelInline) levelInline.value = String(AppStateHex.aiLevel || 2);
    updateColorChoiceVisibility();
    setStatusHex("board-info", "");
  });

  if (levelInline) {
    levelInline.addEventListener("change", updateColorChoiceVisibility);
  }

  startGameBtn.addEventListener("click", () => {
    const level = levelInline ? parseInt(levelInline.value, 10) : 2;
    const colorInput = document.querySelector("input[name='hex-color']:checked");
    const humanColor = RandomStart.choose(colorInput && colorInput.value === "b" ? "b" : "r", ["b", "r"]);

    if (level === 0) {
      setActiveModeButton("offline-ai");
      startNewGame("offline", "r", 0);
      setStatusHex("offline-hex-status", "Local 2-player game (no computer).");
      return;
    }

    setActiveModeButton("offline-ai");
    startNewGame("offline-ai", humanColor, level);
    const levelNames = { 1: "Easy", 2: "Medium", 3: "Hard" };
    setStatusHex("offline-hex-status",
      RandomStart.label("You play " + colorNameHex(humanColor) + ", computer level: " + (levelNames[level] || level) + "."));
  });

  if (resignBtn) {
    resignBtn.addEventListener("click", () => {
      if (AppStateHex.gameOver) return;
      const loser = UiStatus.resigner(AppStateHex);
      const winner = HexCore.otherPlayer(loser);
      AppStateHex.gameOver = true;
      announceGameResultHex(resultTitleHex(winner), colorNameHex(winner) + " wins by resignation.");
      recordHexStatsIfVsAi("loss");
      updateGameLabelsHex();
    });
  }

  updateColorChoiceVisibility();

  const savedGame = typeof GameStorage !== "undefined" ? GameStorage.load(HEX_SAVE_KEY) : null;
  if (savedGame && savedGame.state) {
    AppStateHex.mode = savedGame.mode;
    AppStateHex.state = savedGame.state;
    const sizeEl = document.getElementById("hex-size");
    if (sizeEl) sizeEl.value = String(savedGame.state.board.length);
    AppStateHex.turn = savedGame.turn;
    AppStateHex.lastMove = savedGame.lastMove;
    AppStateHex.humanColor = savedGame.humanColor;
    AppStateHex.aiLevel = savedGame.aiLevel;
    AppStateHex.moveCount = savedGame.moveCount;
    AppStateHex.gameOver = false;
    AppStateHex.undoStack = Array.isArray(savedGame.undoStack) ? savedGame.undoStack : [];
    setActiveModeButton(AppStateHex.mode);
    setGameResultHex("");
    showBoardSectionHex();
    buildHexBoardDOM();
    updateHexBoard();
    updateGameLabelsHex();
    if (AppStateHex.mode === "offline-ai" && AppStateHex.turn !== AppStateHex.humanColor) {
      setStatusHex("board-info", "Computer thinking…");
      setTimeout(aiTurnHex, AiPacing.delay(300));
    } else {
      setStatusHex("board-info", swapOfferTextHex() || colorNameHex(AppStateHex.turn) + " to move.");
    }
  }
  // Otherwise no mode is pre-selected and no game auto-starts: the
  // placeholder shows until the player picks 2-player or configures
  // vs-computer and presses New game, matching chess.html's behavior.
}

function isHumanTurnHex() {
  if (AppStateHex.gameOver) return false;
  if (AppStateHex.mode === "offline-ai" && AppStateHex.turn !== AppStateHex.humanColor) return false;
  return true;
}

function onHexCellClick(r, c) {
  if (!isHumanTurnHex()) {
    setStatusHex("board-info", "Computer to move.");
    return;
  }
  if (AppStateHex.state.board[r][c]) return;
  applyHexMove([r, c]);
}

function applyHexMove(move) {
  pushUndoSnapshotHex();
  const mover = AppStateHex.turn;
  AppStateHex.state = HexCore.applyMove(AppStateHex.state, mover, move);
  AppStateHex.lastMove = move;
  AppStateHex.moveCount++;
  AppStateHex.turn = HexCore.otherPlayer(mover);
  updateHexBoard();
  updateGameLabelsHex();

  if (AppStateHex.state.gameOver) {
    AppStateHex.gameOver = true;
    const winnerName = colorNameHex(AppStateHex.state.winner);
    announceGameResultHex(resultTitleHex(AppStateHex.state.winner), winnerName + " wins by connecting both sides!");
    recordHexStatsIfVsAi(AppStateHex.state.winner === AppStateHex.humanColor ? "win" : "loss");
    updateGameLabelsHex();
    return;
  }

  setStatusHex("board-info", swapOfferTextHex() || colorNameHex(mover) + " played. " + colorNameHex(AppStateHex.turn) + " to move.");

  if (AppStateHex.mode === "offline-ai" && AppStateHex.turn !== AppStateHex.humanColor) {
    setStatusHex("board-info", "Computer thinking…");
    setTimeout(aiTurnHex, AiPacing.delay(350));
  }
}

function aiTurnHex() {
  if (AppStateHex.mode !== "offline-ai" || AppStateHex.gameOver) return;
  const aiColor = HexCore.otherPlayer(AppStateHex.humanColor);
  if (AppStateHex.turn !== aiColor) return;

  if (HexCore.canSwap(AppStateHex.state) && HexCore.firstStoneCentral(AppStateHex.state)) {
    applySwapHex();
    return;
  }
  const move = HexAi.chooseMove(AppStateHex.state, aiColor, AppStateHex.aiLevel);
  if (!move) return;
  applyHexMove(move);
}

function undoLastMove() {
  if (!AppStateHex.undoStack || !AppStateHex.undoStack.length) return;
  let prev = AppStateHex.undoStack.pop();
  // A swap changes humanColor, so each snapshot is compared with the
  // human's colour at that time (older snapshots have none: today's).
  const humanAt = (snap) => snap.humanColor || AppStateHex.humanColor;
  if (AppStateHex.mode === "offline-ai") {
    while (prev.turn !== humanAt(prev) && AppStateHex.undoStack.length) {
      prev = AppStateHex.undoStack.pop();
    }
    AppStateHex.humanColor = humanAt(prev);
  }
  AppStateHex.state = prev.state;
  AppStateHex.turn = prev.turn;
  AppStateHex.gameOver = prev.gameOver;
  AppStateHex.moveCount = prev.moveCount;
  AppStateHex.lastMove = prev.lastMove;
  setGameResultHex("");
  updateHexBoard();
  updateGameLabelsHex();
  setStatusHex("board-info", swapOfferTextHex() || "Move undone. " + colorNameHex(AppStateHex.turn) + " to move.");
  // Back at the start where the computer opens: it moves again.
  if (UiStatus.computerToMove(AppStateHex)) {
    setStatusHex("board-info", "Computer thinking…");
    setTimeout(aiTurnHex, AiPacing.delay(350));
  }
}

function showBoardSectionHex() {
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

/*** Board rendering: a rhombus of hexagons via percentage-based
     absolute positioning (the same technique as Go's board), with a
     JS-enforced non-square aspect ratio computed from the geometry
     below. ***/

const HEX_UNIT = 100;      // one hex's nominal width/height, in arbitrary units
const HEX_ROW_STEP = HEX_UNIT * 0.75;
const HEX_COL_SHIFT = HEX_UNIT * 0.5;

// The board is 9 x 9 or 11 x 11 (task 282).
function hexGeometry() {
  const n = AppStateHex.state.board.length;
  const w = n * HEX_UNIT + (n - 1) * HEX_COL_SHIFT;
  const h = HEX_UNIT + (n - 1) * HEX_ROW_STEP;
  return { n: n, w: w, h: h };
}

function buildHexBoardDOM() {
  const boardEl = document.getElementById("hex-board");
  if (!boardEl) return;
  boardEl.innerHTML = "";

  const g = hexGeometry();
  boardEl.dataset.size = g.n;
  if (boardEl.parentElement) boardEl.parentElement.dataset.size = g.n;
  for (let r = 0; r < g.n; r++) {
    for (let c = 0; c < g.n; c++) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "hex-cell";
      const leftUnits = c * HEX_UNIT + r * HEX_COL_SHIFT;
      const topUnits = r * HEX_ROW_STEP;
      cell.style.left = (leftUnits / g.w * 100) + "%";
      cell.style.top = (topUnits / g.h * 100) + "%";
      cell.style.width = (HEX_UNIT / g.w * 100) + "%";
      cell.style.height = (HEX_UNIT / g.h * 100) + "%";
      cell.dataset.row = r;
      cell.dataset.col = c;

      const border = document.createElement("span");
      border.className = "hex-cell-border";
      cell.appendChild(border);
      const fill = document.createElement("span");
      fill.className = "hex-cell-fill";
      cell.appendChild(fill);

      const stone = document.createElement("span");
      stone.className = "hex-stone";
      cell.appendChild(stone);

      cell.addEventListener("click", () => onHexCellClick(r, c));
      boardEl.appendChild(cell);
    }
  }

  ensureHexBoardAspectRatio();
  if (window.requestAnimationFrame) {
    window.requestAnimationFrame(ensureHexBoardAspectRatio);
  } else {
    setTimeout(ensureHexBoardAspectRatio, 0);
  }
  ensureHexResizeHandler();
}

let einkHexResizeHandlerAttached = false;
let einkHexResizeTimeoutId = null;

function ensureHexBoardAspectRatio() {
  const boardEl = document.getElementById("hex-board");
  if (!boardEl) return;
  const rect = boardEl.getBoundingClientRect();
  if (!rect || !rect.width) return;
  boardEl.style.height = (rect.width * (hexGeometry().h / hexGeometry().w)) + "px";
}

function ensureHexResizeHandler() {
  if (einkHexResizeHandlerAttached) return;
  einkHexResizeHandlerAttached = true;
  window.addEventListener("resize", () => {
    if (einkHexResizeTimeoutId !== null) clearTimeout(einkHexResizeTimeoutId);
    einkHexResizeTimeoutId = setTimeout(() => {
      einkHexResizeTimeoutId = null;
      ensureHexBoardAspectRatio();
    }, 150);
  });
}

function updateHexBoard() {
  const boardEl = document.getElementById("hex-board");
  if (!boardEl) return;

  boardEl.querySelectorAll(".hex-cell").forEach((cell) => {
    const r = parseInt(cell.dataset.row, 10);
    const c = parseInt(cell.dataset.col, 10);
    const piece = AppStateHex.state.board[r][c];
    const stoneEl = cell.querySelector(".hex-stone");
    if (stoneEl) {
      stoneEl.classList.remove("hex-stone-r", "hex-stone-b");
      if (piece) stoneEl.classList.add(piece === "r" ? "hex-stone-r" : "hex-stone-b");
    }
    cell.classList.toggle("last-move", !!(AppStateHex.lastMove && AppStateHex.lastMove[0] === r && AppStateHex.lastMove[1] === c));

    let label = "Row " + (r + 1) + ", column " + (c + 1);
    label += piece ? ", " + colorNameHex(piece) : ", empty";
    I18n.setAria(cell, label);
  });
}

function updateGameLabelsHex() {
  updateSideLineHex();
  const meta = document.getElementById("game-meta");
  if (meta) I18n.setMsg(meta, AppStateHex.moveCount ? "Move " + AppStateHex.moveCount : "");
  updateUndoButtonVisibilityHex();
  updateResignVisibilityHex();
  const swapBtn = document.getElementById("hex-swap-btn");
  if (swapBtn) swapBtn.classList.toggle("hidden", !(HexCore.canSwap(AppStateHex.state) && isHumanTurnHex()));

  if (AppStateHex.gameOver) clearSavedHexGame();
  else saveHexGame();
}

function updateUndoButtonVisibilityHex() {
  const btn = document.getElementById("undo-btn");
  if (!btn) return;
  const hasUndo = (AppStateHex.undoStack || []).length > 0;
  btn.disabled = !(hasUndo);
}

function updateResignVisibilityHex() {
  const resignBtn = document.getElementById("resign-button");
  if (resignBtn) resignBtn.classList.toggle("hidden", AppStateHex.gameOver);
}

document.addEventListener("DOMContentLoaded", initHexApp);

// Task 197: Hint button - marks the move the hard computer would make.
document.addEventListener("DOMContentLoaded", () => {
  const rc = (r, c) => `[data-row="${r}"][data-col="${c}"]`;
  const pt = (i) => `[data-point="${i}"]`;
  MoveHint.init({
    button: "hex-hint", board: "hex-board", app: AppStateHex,
    move: () => HexAi.chooseMove(AppStateHex.state, AppStateHex.turn, 3),
    marks: (m) => [rc(m[0], m[1])]
  });
});

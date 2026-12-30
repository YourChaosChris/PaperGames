// checkers-app.js
// Wires CheckersCore/CheckersAi to the checkers.html UI. Board rendering
// reuses chess's proven per-square-button/float-grid approach (app.js's
// buildBoardDOM/ensureSquareAspectRatio) rather than Go's line-based
// board, since checkers is a square-occupying game like chess. That
// approach is already confirmed working on a real E-Ink browser that
// silently ignores both `aspect-ratio` and the `inset` shorthand.

const AppStateCheckers = {
  mode: "offline",        // "offline" | "offline-ai"
  board: CheckersCore.createInitialBoard(),
  turn: "b",              // "b" | "w" - Black always moves first
  selected: null,         // [r, c] | null
  lastMove: null,         // { from: [r,c], to: [r,c], captured?: [[r,c]] } | null
  humanColor: "b",
  aiLevel: 2,             // 1 = easy, 2 = medium, 3 = hard
  rules: "en",            // "en" | "de" | "it" | "br" | "ru" | "es" - rule set of the running game (task 179)
  gameOver: false,
  moveCount: 0,
  pendingChains: null,   // { board, turn, chains } while the player picks between jump chains
  hint: null,             // { from, to } shown by the Hint button until the next move (task 180)
  movesSinceCapture: 0,   // draw-by-inactivity counter, mirrors chess's 50-move rule
  undoStack: [],
  captures: { b: 0, w: 0 } // pieces captured BY black / BY white
};

let einkCheckersResizeHandlerAttached = false;
let einkCheckersResizeTimeoutId = null;

const CHECKERS_SAVE_KEY = "einkchess_save_checkers";
const CHECKERS_RULES_KEY = "papergames_checkers_rules";
// Wait before the computer moves: AiPacing makes this about a second at
// the normal speed, so the player's own move is on the E-Ink screen
// before the answer comes (task 180, it used to answer at once).
const CHECKERS_AI_WAIT = 400;

// The rule set chosen in the settings, used for the next new game.
function loadRulesCheckers() {
  try { return CheckersCore.normalizeRules(window.localStorage.getItem(CHECKERS_RULES_KEY)); } catch (e) { return "en"; }
}

function saveRulesCheckers(rules) {
  try { window.localStorage.setItem(CHECKERS_RULES_KEY, CheckersCore.normalizeRules(rules)); } catch (e) { /* the choice just isn't remembered */ }
}

function saveCheckersGame() {
  if (typeof GameStorage === "undefined") return;
  GameStorage.save(CHECKERS_SAVE_KEY, {
    mode: AppStateCheckers.mode,
    rules: AppStateCheckers.rules,
    board: AppStateCheckers.board,
    turn: AppStateCheckers.turn,
    lastMove: AppStateCheckers.lastMove,
    humanColor: AppStateCheckers.humanColor,
    aiLevel: AppStateCheckers.aiLevel,
    moveCount: AppStateCheckers.moveCount,
    movesSinceCapture: AppStateCheckers.movesSinceCapture,
    captures: AppStateCheckers.captures,
    undoStack: AppStateCheckers.undoStack.slice(-50),
  });
}

function clearSavedCheckersGame() {
  if (typeof GameStorage === "undefined") return;
  GameStorage.clear(CHECKERS_SAVE_KEY);
}

function recordCheckersStatsIfVsAi(outcome) {
  if (typeof GameStats === "undefined") return;
  if (AppStateCheckers.mode !== "offline-ai") return;
  GameStats.record("checkers", outcome);
}

function colorNameCheckers(color) {
  return color === "b" ? "Black" : "White";
}

function setStatusCheckers(elementId, text) {
  if (((AppStateCheckers.mode === "offline-ai")) && text && /status|info/i.test(String(elementId))) {
    text = UiStatus.rewrite(text, AppStateCheckers);
  }
  const el = document.getElementById(elementId);
  if (el) I18n.setMsg(el, text || "");
}

function setGameResultCheckers(text) {
  const el = document.getElementById("game-result");
  if (el) I18n.setMsg(el, text || "");
  if (!text && window.ResultModal) {
    window.ResultModal.hide();
  }
}

// Builds a short, prominent modal title. In local 2-player games there's no
// single "you", so it's color-based; against the built-in AI it's framed
// from the human's perspective, which is more immediately meaningful.
function resultTitleCheckers(winner) {
  if (AppStateCheckers.mode === "offline-ai") {
    return winner === AppStateCheckers.humanColor ? "You win!" : "You lose";
  }
  return colorNameCheckers(winner) + " wins";
}

function announceGameResultCheckers(resultCode, message) {
  setGameResultCheckers(message);
  setStatusCheckers("board-info", message);
  if (window.ResultModal) {
    window.ResultModal.show(resultCode, message);
  }
}

function resetUndoStackCheckers() {
  AppStateCheckers.undoStack = [];
}

function pushUndoSnapshotCheckers() {
  AppStateCheckers.undoStack.push({
    board: CheckersCore.cloneBoard(AppStateCheckers.board),
    turn: AppStateCheckers.turn,
    gameOver: AppStateCheckers.gameOver,
    moveCount: AppStateCheckers.moveCount,
    movesSinceCapture: AppStateCheckers.movesSinceCapture,
    captures: { b: AppStateCheckers.captures.b, w: AppStateCheckers.captures.w },
    lastMove: AppStateCheckers.lastMove
  });
}

function initCheckersApp() {
  if (typeof BoardA11y !== "undefined") BoardA11y.enableArrowNav("#board-container");
  const menuToggle = document.getElementById("menu-toggle");
  const settingsPanel = document.getElementById("settings-panel");
  const modeOffline = document.getElementById("mode-offline");
  const modeOfflineAi = document.getElementById("mode-offline-ai");
  const offlineAiControls = document.getElementById("offline-ai-controls");
  const colorChoice = document.getElementById("checkers-color-choice");
  const levelInline = document.getElementById("checkers-level-inline");
  const startGameBtn = document.getElementById("start-checkers-game");
  const resignBtn = document.getElementById("resign-button");
  const rulesSelect = document.getElementById("checkers-rules");
  if (rulesSelect) rulesSelect.value = loadRulesCheckers();

  function chosenRules() {
    return CheckersCore.normalizeRules(rulesSelect ? rulesSelect.value : loadRulesCheckers());
  }

  function updateColorChoiceVisibility() {
    if (!colorChoice || !levelInline) return;
    colorChoice.classList.toggle("hidden", levelInline.value === "0");
  }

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

  function startNewGame(mode, humanColor, level) {
    AppStateCheckers.mode = mode;
    AppStateCheckers.rules = chosenRules();
    AppStateCheckers.pendingChains = null;
    AppStateCheckers.hint = null;
    AppStateCheckers.board = CheckersCore.createInitialBoard(AppStateCheckers.rules);
    AppStateCheckers.turn = "b";
    AppStateCheckers.selected = null;
    AppStateCheckers.lastMove = null;
    AppStateCheckers.humanColor = humanColor;
    AppStateCheckers.aiLevel = level;
    AppStateCheckers.gameOver = false;
    AppStateCheckers.moveCount = 0;
    AppStateCheckers.movesSinceCapture = 0;
    AppStateCheckers.captures = { b: 0, w: 0 };
    resetUndoStackCheckers();
    setGameResultCheckers("");
    showBoardSectionCheckers();
    buildCheckersBoardDOM();
    updateCheckersBoard();
    updateGameLabelsCheckers();

    if (mode === "offline-ai" && humanColor !== "b") {
      setStatusCheckers("board-info", "Computer thinking…");
      setTimeout(aiMoveOfflineCheckers, AiPacing.delay(CHECKERS_AI_WAIT));
    } else {
      setStatusCheckers("board-info", colorNameCheckers(AppStateCheckers.turn) + " to move.");
    }
  }

  modeOffline.addEventListener("click", () => {
    setActiveModeButton("offline");
    offlineAiControls.classList.add("hidden");
    startNewGame("offline", "b", 0);
  });

  modeOfflineAi.addEventListener("click", () => {
    setActiveModeButton("offline-ai");
    offlineAiControls.classList.remove("hidden");
    if (levelInline) levelInline.value = String(AppStateCheckers.aiLevel || 2);
    updateColorChoiceVisibility();
    setStatusCheckers("board-info", "");
  });

  if (levelInline) {
    levelInline.addEventListener("change", updateColorChoiceVisibility);
  }

  // A running game never goes on under other rules: changing them asks
  // first and then starts a new game (same mode, colour and level);
  // saying no puts the choice back.
  if (rulesSelect) {
    rulesSelect.addEventListener("change", () => {
      const rules = chosenRules();
      const running = !AppStateCheckers.gameOver && AppStateCheckers.moveCount > 0;
      if (running && rules !== AppStateCheckers.rules) {
        window.safeConfirm(I18n.t("checkers_ruleset_change_confirm"), (yes) => {
          if (!yes) {
            rulesSelect.value = AppStateCheckers.rules;
            return;
          }
          saveRulesCheckers(rules);
          startNewGame(AppStateCheckers.mode, AppStateCheckers.humanColor, AppStateCheckers.aiLevel);
        });
        return;
      }
      saveRulesCheckers(rules);
      // A game without any move yet simply switches to the new rules.
      if (!AppStateCheckers.gameOver && AppStateCheckers.moveCount === 0 &&
          !document.getElementById("board-container").classList.contains("hidden")) {
        startNewGame(AppStateCheckers.mode, AppStateCheckers.humanColor, AppStateCheckers.aiLevel);
      }
    });
  }

  startGameBtn.addEventListener("click", () => {
    const level = levelInline ? parseInt(levelInline.value, 10) : 2;
    const colorInput = document.querySelector("input[name='checkers-color']:checked");
    const humanColor = RandomStart.choose(colorInput && colorInput.value === "white" ? "w" : "b", ["w", "b"]);

    if (level === 0) {
      setActiveModeButton("offline-ai");
      startNewGame("offline", "b", 0);
      setStatusCheckers("offline-checkers-status", "Local 2-player game (no computer).");
      return;
    }

    setActiveModeButton("offline-ai");
    startNewGame("offline-ai", humanColor, level);
    const levelNames = { 1: "Easy", 2: "Medium", 3: "Hard" };
    setStatusCheckers("offline-checkers-status",
      RandomStart.label("You play " + colorNameCheckers(humanColor) + ", computer level: " + (levelNames[level] || level) + "."));
  });

  if (resignBtn) {
    resignBtn.addEventListener("click", () => {
      if (AppStateCheckers.gameOver) return;
      const loser = UiStatus.resigner(AppStateCheckers);
      const winner = CheckersCore.otherColor(loser);
      AppStateCheckers.gameOver = true;
      announceGameResultCheckers(resultTitleCheckers(winner), colorNameCheckers(winner) + " wins by resignation.");
      recordCheckersStatsIfVsAi("loss");
      updateGameLabelsCheckers();
    });
  }

  const hintBtn = document.getElementById("checkers-hint");
  if (hintBtn) hintBtn.addEventListener("click", showHintCheckers);

  updateColorChoiceVisibility();

  const savedGame = typeof GameStorage !== "undefined" ? GameStorage.load(CHECKERS_SAVE_KEY) : null;
  if (savedGame && savedGame.board) {
    AppStateCheckers.mode = savedGame.mode;
    // Saves from before the rule choice have no rules field: English.
    AppStateCheckers.rules = CheckersCore.normalizeRules(savedGame.rules);
    if (rulesSelect) rulesSelect.value = AppStateCheckers.rules;
    AppStateCheckers.board = savedGame.board;
    AppStateCheckers.turn = savedGame.turn;
    AppStateCheckers.selected = null;
    AppStateCheckers.lastMove = savedGame.lastMove;
    AppStateCheckers.humanColor = savedGame.humanColor;
    AppStateCheckers.aiLevel = savedGame.aiLevel;
    AppStateCheckers.moveCount = savedGame.moveCount;
    AppStateCheckers.movesSinceCapture = savedGame.movesSinceCapture;
    AppStateCheckers.captures = savedGame.captures;
    AppStateCheckers.gameOver = false;
    AppStateCheckers.undoStack = Array.isArray(savedGame.undoStack) ? savedGame.undoStack : [];
    setActiveModeButton(AppStateCheckers.mode);
    setGameResultCheckers("");
    showBoardSectionCheckers();
    buildCheckersBoardDOM();
    updateCheckersBoard();
    updateGameLabelsCheckers();
    if (AppStateCheckers.mode === "offline-ai" && AppStateCheckers.turn !== AppStateCheckers.humanColor) {
      setStatusCheckers("board-info", "Computer thinking…");
      setTimeout(aiMoveOfflineCheckers, AiPacing.delay(CHECKERS_AI_WAIT));
    } else {
      setStatusCheckers("board-info", colorNameCheckers(AppStateCheckers.turn) + " to move.");
    }
  }
  // Otherwise no mode is pre-selected and no game auto-starts: the
  // placeholder shows until the player picks 2-player or configures
  // vs-computer and presses New game, matching chess.html's behavior.
}

function isPieceOfTurn(piece, turn) {
  return !!piece && CheckersCore.colorOf(piece) === turn;
}

function onCheckersSquareClick(e) {
  if (AppStateCheckers.gameOver) {
    setStatusCheckers("board-info", "Game is over. Start a new game to play again.");
    return;
  }
  if (AppStateCheckers.mode === "offline-ai" && AppStateCheckers.turn !== AppStateCheckers.humanColor) {
    setStatusCheckers("board-info", "Computer to move.");
    return;
  }

  const r = parseInt(e.currentTarget.dataset.row, 10);
  const c = parseInt(e.currentTarget.dataset.col, 10);
  const board = AppStateCheckers.board;
  const turn = AppStateCheckers.turn;

  const pending = AppStateCheckers.pendingChains;
  AppStateCheckers.pendingChains = null;
  if (pending && pending.board === board && pending.turn === turn) {
    const left = pending.chains.filter((m) => m.captured.some(([cr, cc]) => cr === r && cc === c));
    const before = pending.picked || [];
    const picked = before.some(([pr, pc]) => pr === r && pc === c) ? before : before.concat([[r, c]]);
    // One path may take exactly the tapped pieces while a longer one takes
    // those and more (a flying king can choose): tapping all pieces of the
    // shorter path picks it.
    const exact = left.filter((m) => m.captured.length === picked.length);
    if (left.length === 1 || (left.length > 1 && exact.length === 1 &&
        picked.every(([pr, pc]) => exact[0].captured.some(([cr, cc]) => cr === pr && cc === pc)))) {
      applyCheckersMoveFromClick(left.length === 1 ? left[0] : exact[0]);
      return;
    }
    if (left.length > 1) {
      AppStateCheckers.pendingChains = { board, turn, chains: left, picked };
      setStatusCheckers("board-info", "Several capture paths lead there. Tap a piece you want to jump over.");
      return;
    }
    // Tapped elsewhere: the choice is dropped and the tap counts as usual.
  }

  if (!AppStateCheckers.selected) {
    const piece = board[r][c];
    if (!isPieceOfTurn(piece, turn)) return;
    AppStateCheckers.selected = [r, c];
    updateCheckersBoard();
    return;
  }

  const [sr, sc] = AppStateCheckers.selected;
  if (sr === r && sc === c) {
    // A king's capture chain can lead round back to its own square: then
    // tapping it again is that move, not a deselect.
    const loops = distinctChainsCheckers(CheckersCore.getLegalMoves(board, turn, AppStateCheckers.rules)
      .filter((m) => m.captured.length && m.from[0] === r && m.from[1] === c && m.to[0] === r && m.to[1] === c));
    if (loops.length === 1) {
      applyCheckersMoveFromClick(loops[0]);
      return;
    }
    if (loops.length > 1) {
      AppStateCheckers.pendingChains = { board, turn, chains: loops };
      setStatusCheckers("board-info", "Several capture paths lead there. Tap a piece you want to jump over.");
      return;
    }
    AppStateCheckers.selected = null;
    updateCheckersBoard();
    return;
  }

  // Clicking another one of your own pieces re-selects instead of moving.
  const clickedPiece = board[r][c];
  if (isPieceOfTurn(clickedPiece, turn)) {
    AppStateCheckers.selected = [r, c];
    updateCheckersBoard();
    return;
  }

  const legalMoves = CheckersCore.getLegalMoves(board, turn, AppStateCheckers.rules);
  const matches = legalMoves.filter((m) => m.from[0] === sr && m.from[1] === sc && m.to[0] === r && m.to[1] === c);
  const match = matches[0];
  if (distinctChainsCheckers(matches).length > 1) {
    // Two jump chains end on the same square but take different pieces:
    // the player picks by tapping a piece to jump over.
    AppStateCheckers.pendingChains = { board, turn, chains: distinctChainsCheckers(matches) };
    setStatusCheckers("board-info", "Several capture paths lead there. Tap a piece you want to jump over.");
    return;
  }
  if (!match) {
    const hadCaptures = legalMoves.some((m) => m.captured.length > 0);
    // Tapping a square on the way of a multiple capture (a player, task
    // 180): the move stays invalid, the message says the end square is
    // meant. Which pieces must capture is only shown by the Hint button.
    const ownChain = legalMoves.some((m) => m.from[0] === sr && m.from[1] === sc && m.captured.length > 1);
    setStatusCheckers("board-info", !hadCaptures
      ? "Invalid move."
      : ownChain
        ? "Invalid move: this capture goes on. Tap the square where it ends, not a square on the way."
        : "Invalid move: you must capture and play the move through to the end.");
    AppStateCheckers.selected = null;
    updateCheckersBoard();
    return;
  }

  applyCheckersMoveFromClick(match);
}

// Jump chains that differ in which pieces they take (two chains taking
// the same pieces end in the same position, so one of them is enough).
function distinctChainsCheckers(moves) {
  const seen = new Set();
  return moves.filter((m) => {
    const key = m.captured.map(([cr, cc]) => cr + "," + cc).sort().join(";");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function applyCheckersMoveFromClick(move) {
  applyCheckersMove(move);

  if (AppStateCheckers.mode === "offline-ai" && !AppStateCheckers.gameOver && AppStateCheckers.turn !== AppStateCheckers.humanColor) {
    setStatusCheckers("board-info", "Computer thinking…");
    setTimeout(aiMoveOfflineCheckers, AiPacing.delay(CHECKERS_AI_WAIT));
  }
}

function applyCheckersMove(move) {
  pushUndoSnapshotCheckers();
  const mover = AppStateCheckers.turn;
  AppStateCheckers.board = CheckersCore.applyMove(AppStateCheckers.board, move);
  if (move.captured.length) {
    AppStateCheckers.captures[mover] += move.captured.length;
    AppStateCheckers.movesSinceCapture = 0;
  } else {
    AppStateCheckers.movesSinceCapture++;
  }
  AppStateCheckers.lastMove = { from: move.from, to: move.to, captured: (move.captured || []).slice() };
  AppStateCheckers.selected = null;
  AppStateCheckers.hint = null;
  AppStateCheckers.moveCount++;
  AppStateCheckers.turn = CheckersCore.otherColor(mover);
  updateCheckersBoard();
  updateGameLabelsCheckers();

  if (AppStateCheckers.movesSinceCapture >= 80) {
    AppStateCheckers.gameOver = true;
    announceGameResultCheckers("Draw", "Draw (no capture in the last 40 moves).");
    recordCheckersStatsIfVsAi("draw");
    updateGameLabelsCheckers();
    return;
  }

  const end = CheckersCore.detectGameEnd(AppStateCheckers.board, AppStateCheckers.turn, AppStateCheckers.rules);
  if (end.status !== "normal") {
    const winnerName = colorNameCheckers(end.winner);
    const reason = end.status === "no-pieces" ? "no pieces left" : "no legal moves";
    AppStateCheckers.gameOver = true;
    announceGameResultCheckers(resultTitleCheckers(end.winner), winnerName + " wins (" + reason + ").");
    recordCheckersStatsIfVsAi(end.winner === AppStateCheckers.humanColor ? "win" : "loss");
    updateGameLabelsCheckers();
    return;
  }

  setStatusCheckers("board-info", colorNameCheckers(mover) + " played. " + colorNameCheckers(AppStateCheckers.turn) + " to move.");
}

function aiMoveOfflineCheckers() {
  if (AppStateCheckers.mode !== "offline-ai" || AppStateCheckers.gameOver) return;
  const aiColor = CheckersCore.otherColor(AppStateCheckers.humanColor);
  if (AppStateCheckers.turn !== aiColor) return;

  const move = CheckersAi.chooseMove(AppStateCheckers.board, aiColor, AppStateCheckers.aiLevel, AppStateCheckers.rules);
  if (!move) return; // detectGameEnd after the human's move already caught a no-moves loss

  pushUndoSnapshotCheckers();
  AppStateCheckers.board = CheckersCore.applyMove(AppStateCheckers.board, move);
  if (move.captured.length) {
    AppStateCheckers.captures[aiColor] += move.captured.length;
    AppStateCheckers.movesSinceCapture = 0;
  } else {
    AppStateCheckers.movesSinceCapture++;
  }
  AppStateCheckers.lastMove = { from: move.from, to: move.to, captured: (move.captured || []).slice() };
  AppStateCheckers.hint = null;
  AppStateCheckers.moveCount++;
  AppStateCheckers.turn = CheckersCore.otherColor(aiColor);
  updateCheckersBoard();
  updateGameLabelsCheckers();

  if (AppStateCheckers.movesSinceCapture >= 80) {
    AppStateCheckers.gameOver = true;
    announceGameResultCheckers("Draw", "Draw (no capture in the last 40 moves).");
    recordCheckersStatsIfVsAi("draw");
    updateGameLabelsCheckers();
    return;
  }

  const end = CheckersCore.detectGameEnd(AppStateCheckers.board, AppStateCheckers.turn, AppStateCheckers.rules);
  if (end.status !== "normal") {
    const winnerName = colorNameCheckers(end.winner);
    const reason = end.status === "no-pieces" ? "no pieces left" : "no legal moves";
    AppStateCheckers.gameOver = true;
    announceGameResultCheckers(resultTitleCheckers(end.winner), winnerName + " wins (" + reason + ").");
    recordCheckersStatsIfVsAi(end.winner === AppStateCheckers.humanColor ? "win" : "loss");
    updateGameLabelsCheckers();
    return;
  }

  // Its start and end square carry the last-move frame; the line says
  // what it did (task 180). The turn sentence comes first: UiStatus.rewrite
  // turns it into "Your turn." and keeps the sentences after it.
  setStatusCheckers("board-info", "Your move. " + (move.captured.length
    ? "Computer moved the marked piece. Pieces captured: " + move.captured.length + "."
    : "Computer moved the marked piece."));
}

// The Hint button (task 180): marks a legal move of the side to move,
// a capture when capturing is mandatory, with the piece and the square
// where the whole move ends (both texts say "tap", so UiStatus.rewrite
// keeps them). Nothing is marked before it is pressed, so
// the player can think for themselves first. The move is the one the
// evaluation likes best, so pressing again shows the same hint.
function hintMoveCheckers() {
  const board = AppStateCheckers.board;
  const turn = AppStateCheckers.turn;
  const moves = CheckersCore.getLegalMoves(board, turn, AppStateCheckers.rules);
  let best = null;
  let bestScore = -Infinity;
  moves.forEach((m) => {
    const score = CheckersAi.evaluateFor(turn, CheckersCore.applyMove(board, m), AppStateCheckers.rules);
    if (score > bestScore) { bestScore = score; best = m; }
  });
  return best;
}

function showHintCheckers() {
  if (AppStateCheckers.gameOver || UiStatus.computerToMove(AppStateCheckers)) return;
  const move = hintMoveCheckers();
  if (!move) return;
  AppStateCheckers.hint = { from: move.from, to: move.to };
  updateCheckersBoard();
  setStatusCheckers("board-info", move.captured.length
    ? "Hint: the marked piece must capture. Tap it, then the marked square where the capture ends."
    : "Hint: tap the marked piece, then the marked square.");
}

function undoLastMove() {
  if (!AppStateCheckers.undoStack || !AppStateCheckers.undoStack.length) return;
  let prev = AppStateCheckers.undoStack.pop();
  if (AppStateCheckers.mode === "offline-ai") {
    while (prev.turn !== AppStateCheckers.humanColor && AppStateCheckers.undoStack.length) {
      prev = AppStateCheckers.undoStack.pop();
    }
  }
  AppStateCheckers.board = prev.board;
  AppStateCheckers.turn = prev.turn;
  AppStateCheckers.gameOver = prev.gameOver;
  AppStateCheckers.moveCount = prev.moveCount;
  AppStateCheckers.movesSinceCapture = prev.movesSinceCapture;
  AppStateCheckers.captures = prev.captures;
  AppStateCheckers.lastMove = prev.lastMove;
  AppStateCheckers.selected = null;
  AppStateCheckers.hint = null;
  setGameResultCheckers("");
  updateCheckersBoard();
  updateGameLabelsCheckers();
  setStatusCheckers("board-info", "Move undone.");

  if (UiStatus.computerToMove(AppStateCheckers)) {
    setStatusCheckers("board-info", "Computer thinking…");
    setTimeout(aiMoveOfflineCheckers, AiPacing.delay(CHECKERS_AI_WAIT));
  }
}

function showBoardSectionCheckers() {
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

/*** Board rendering (mirrors app.js's per-square float-grid approach) ***/

function buildCheckersBoardDOM() {
  const boardEl = document.getElementById("checkers-board");
  if (!boardEl) return;
  boardEl.innerHTML = "";

  // Columns are drawn mirrored (c 7 on the left) so a dark, playable
  // square sits in each player's bottom-left corner as on a real board.
  // Only the display is mirrored - core coordinates and saves are unchanged.
  const n = AppStateCheckers.board.length;
  boardEl.dataset.size = n;
  for (let r = n - 1; r >= 0; r--) {
    for (let c = n - 1; c >= 0; c--) {
      const square = document.createElement("button");
      square.className = "square checkers-square";
      const isDark = (r + c) % 2 === 1;
      square.classList.add(isDark ? "dark" : "light");
      square.dataset.row = r;
      square.dataset.col = c;
      if (isDark) {
        const piece = document.createElement("span");
        piece.className = "checkers-piece";
        square.appendChild(piece);
        square.addEventListener("click", onCheckersSquareClick);
      } else {
        // Light squares are never played on - keep them out of the tab
        // order and hidden from screen readers instead of leaving 32
        // unlabeled, unusable buttons in the way.
        square.tabIndex = -1;
        square.setAttribute("aria-hidden", "true");
      }
      boardEl.appendChild(square);
    }
  }

  ensureCheckersSquareAspectRatio();
  if (window.requestAnimationFrame) {
    window.requestAnimationFrame(ensureCheckersSquareAspectRatio);
  } else {
    setTimeout(ensureCheckersSquareAspectRatio, 0);
  }
  ensureCheckersResizeHandler();
}

function ensureCheckersSquareAspectRatio() {
  const boardEl = document.getElementById("checkers-board");
  if (!boardEl) return;
  const rect = boardEl.getBoundingClientRect();
  if (!rect || !rect.width) return;
  const squareSize = boardEl.clientWidth / AppStateCheckers.board.length;
  boardEl.querySelectorAll(".checkers-square").forEach((sq) => {
    sq.style.height = squareSize + "px";
  });
}

function ensureCheckersResizeHandler() {
  if (einkCheckersResizeHandlerAttached) return;
  einkCheckersResizeHandlerAttached = true;
  window.addEventListener("resize", () => {
    if (einkCheckersResizeTimeoutId !== null) clearTimeout(einkCheckersResizeTimeoutId);
    einkCheckersResizeTimeoutId = setTimeout(() => {
      einkCheckersResizeTimeoutId = null;
      ensureCheckersSquareAspectRatio();
    }, 150);
  });
}

function updateCheckersBoard() {
  const boardEl = document.getElementById("checkers-board");
  if (!boardEl) return;
  const squares = boardEl.querySelectorAll(".checkers-square");
  squares.forEach((sq) => {
    const r = parseInt(sq.dataset.row, 10);
    const c = parseInt(sq.dataset.col, 10);
    const piece = AppStateCheckers.board[r][c];
    const pieceEl = sq.querySelector(".checkers-piece");
    if (pieceEl) {
      pieceEl.classList.remove("checkers-piece-black", "checkers-piece-white", "checkers-piece-king");
      // The king badge (see .checkers-king-mark in style.css) is a nested
      // element rather than a CSS-only pseudo-element, since .checkers-piece
      // already uses its own ::before for the piece's depth rim - so it's
      // added/removed here alongside the checkers-piece-king class instead.
      const existingMark = pieceEl.querySelector(".checkers-king-mark");
      if (existingMark) existingMark.remove();
      if (piece) {
        pieceEl.classList.add(CheckersCore.colorOf(piece) === "b" ? "checkers-piece-black" : "checkers-piece-white");
        if (CheckersCore.isKing(piece)) {
          pieceEl.classList.add("checkers-piece-king");
          const mark = document.createElement("span");
          mark.className = "checkers-king-mark";
          pieceEl.appendChild(mark);
        }
      }
    }

    const isSelected = !!(AppStateCheckers.selected && AppStateCheckers.selected[0] === r && AppStateCheckers.selected[1] === c);
    sq.classList.toggle("selected", isSelected);
    const hint = AppStateCheckers.hint;
    sq.classList.toggle("hint-cell", !!(hint &&
      ((hint.from[0] === r && hint.from[1] === c) || (hint.to[0] === r && hint.to[1] === c))));
    // Squares where the last move took pieces off the board (task 181): a
    // chain of jumps shows where every piece stood.
    sq.classList.toggle("captured-cell", !!(AppStateCheckers.lastMove && AppStateCheckers.lastMove.captured &&
      AppStateCheckers.lastMove.captured.some((p) => p[0] === r && p[1] === c)));
    sq.classList.toggle("last-move", !!(AppStateCheckers.lastMove &&
      ((AppStateCheckers.lastMove.from[0] === r && AppStateCheckers.lastMove.from[1] === c) ||
       (AppStateCheckers.lastMove.to[0] === r && AppStateCheckers.lastMove.to[1] === c))));

    if (sq.classList.contains("dark")) {
      let label = "Row " + (r + 1) + ", column " + (c + 1);
      if (piece) {
        label += ", " + (CheckersCore.colorOf(piece) === "b" ? "Black" : "White") +
          (CheckersCore.isKing(piece) ? " king" : " piece");
      } else {
        label += ", empty";
      }
      if (isSelected) label += ", selected";
      I18n.setAria(sq, label);
    }
  });
  ensureCheckersSquareAspectRatio();
  updateScoreLineCheckers();
  updateCheckersBoardSummary();
}

// Task 207: how many pieces and kings each side has, for screen readers.
function updateCheckersBoardSummary() {
  if (typeof BoardSummary === "undefined") return;
  const count = { b: [0, 0], w: [0, 0] };
  AppStateCheckers.board.forEach((row) => row.forEach((piece) => {
    if (!piece) return;
    const c = count[CheckersCore.colorOf(piece)];
    if (!c) return;
    c[0]++;
    if (CheckersCore.isKing(piece)) c[1]++;
  }));
  BoardSummary.set(document.getElementById("checkers-board"), (tr) =>
    [["w", "a11y_white"], ["b", "a11y_black"]].map(([side, key]) =>
      tr("a11y_t_checkers_side", { side: tr(key), n: count[side][0], m: count[side][1] })).join(" "));
}

function updateScoreLineCheckers() {
  const container = document.getElementById("score-line");
  const capturesEl = document.getElementById("score-captures");
  if (!container || !capturesEl) return;
  const active = AppStateCheckers.moveCount > 0 || AppStateCheckers.captures.b > 0 || AppStateCheckers.captures.w > 0;
  if (!active) {
    container.classList.add("hidden");
    capturesEl.textContent = "";
    return;
  }
  container.classList.remove("hidden");
  I18n.setMsg(capturesEl, "Captured – Black: " + AppStateCheckers.captures.b + " · White: " + AppStateCheckers.captures.w);
}

function updateGameLabelsCheckers() {
  const meta = document.getElementById("game-meta");
  if (meta) I18n.setMsg(meta, AppStateCheckers.moveCount ? "Move " + AppStateCheckers.moveCount : "");
  const label = document.getElementById("game-label");
  if (label) I18n.setKey(label, "checkers_ruleset_" + CheckersCore.normalizeRules(AppStateCheckers.rules));
  updateUndoButtonVisibilityCheckers();
  updateResignVisibilityCheckers();

  if (AppStateCheckers.gameOver) clearSavedCheckersGame();
  else saveCheckersGame();
}

function updateUndoButtonVisibilityCheckers() {
  const btn = document.getElementById("undo-btn");
  if (!btn) return;
  const hasUndo = (AppStateCheckers.undoStack || []).length > 0;
  btn.disabled = !(hasUndo);
  const hintBtn = document.getElementById("checkers-hint");
  if (hintBtn) hintBtn.disabled = AppStateCheckers.gameOver || UiStatus.computerToMove(AppStateCheckers);
}

function updateResignVisibilityCheckers() {
  const resignBtn = document.getElementById("resign-button");
  if (resignBtn) resignBtn.classList.toggle("hidden", AppStateCheckers.gameOver);
}

document.addEventListener("DOMContentLoaded", initCheckersApp);

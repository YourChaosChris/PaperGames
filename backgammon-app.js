// backgammon-app.js
// Wires BackgammonCore/BackgammonAi to the backgammon.html UI. The board
// is a 13-column x 2-row CSS grid (point lanes 1-24 plus a middle bar
// column spanning both rows) - explicit grid-column/grid-row placement
// throughout rather than relying on auto-flow, so nothing depends on
// `aspect-ratio` or the `inset` shorthand (both silently ignored on some
// E-Ink browsers - explicit top/left/width/height and a JS-enforced
// height are used instead, the same approach as the other boards here).
// The bar and each color's borne-off checkers have no point of their
// own, so - like Ur's off-board pieces - they're simple clickable
// counters above/below the board rather than board squares.
//
// The doubling cube is a stakes multiplier only - this app has no
// match/score play across games, so accepting/declining just changes
// how many points the announced winner is credited with for this one
// game. The rule that as many dice as possible (and otherwise the larger
// one) must be played is enforced in backgammon-core.js.

const TOP_ROW = [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
const BOTTOM_ROW = [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];

const AppStateBackgammon = {
  mode: "offline",        // "offline" | "offline-ai"
  state: BackgammonCore.createInitialState(),
  turn: "b",              // "b" | "w" - Black always moves first
  dice: [],               // remaining unplayed die values this turn
  selected: null,         // 'bar' | point number | null
  hint: null,             // { from, to } shown by the Hint button (task 196)
  humanColor: "b",
  aiLevel: 2,             // 1 = easy, 2 = medium, 3 = hard
  gameOver: false,
  moveCount: 0,
  lastMove: null,         // {color, moves: [{from, to, hit}]} of the latest turn, for the board marker
  undoStack: [],
  cubeValue: 1,           // 1, 2, 4, 8, ...
  cubeOwner: null,        // null (centered - either side may double) | "b" | "w"
  pendingDouble: null,    // { accept, decline } while a 2-player double waits for its answer
  moveHistory: [],
  match: null,            // variants (tasks 267/268): { b, w, rounds, over } points of the set; null = standard game
  roundOver: false        // variants: the round is decided, "Next round" waits
};

function bgPointLabel(ref) {
  return ref === "bar" || ref === "off" ? ref : String(ref);
}

function recordMoveBg(color, move) {
  AppStateBackgammon.moveHistory.push({ color: color, from: move.from, to: move.to });
  renderMoveListBg();
}

function resetMoveHistoryBg() {
  AppStateBackgammon.moveHistory = [];
  renderMoveListBg();
}

function renderMoveListBg() {
  const el = document.getElementById("moves-list");
  if (!el) return;
  const moves = AppStateBackgammon.moveHistory || [];
  if (!moves.length) {
    el.textContent = "";
    return;
  }
  el.textContent = moves.map((m) => (m.color === "b" ? "B" : "W") + " " + bgPointLabel(m.from) + "/" + bgPointLabel(m.to)).join("; ");
  el.scrollLeft = el.scrollWidth;
}

const BACKGAMMON_SAVE_KEY = "einkchess_save_backgammon";

function saveBackgammonGame() {
  if (typeof GameStorage === "undefined") return;
  GameStorage.save(BACKGAMMON_SAVE_KEY, {
    mode: AppStateBackgammon.mode,
    state: AppStateBackgammon.state,
    turn: AppStateBackgammon.turn,
    dice: AppStateBackgammon.dice,
    humanColor: AppStateBackgammon.humanColor,
    aiLevel: AppStateBackgammon.aiLevel,
    moveCount: AppStateBackgammon.moveCount,
    cubeValue: AppStateBackgammon.cubeValue,
    cubeOwner: AppStateBackgammon.cubeOwner,
    moveHistory: AppStateBackgammon.moveHistory,
    undoStack: AppStateBackgammon.undoStack.slice(-50),
    match: AppStateBackgammon.match,
    roundOver: AppStateBackgammon.roundOver
  });
}

function clearSavedBackgammonGame() {
  if (typeof GameStorage === "undefined") return;
  GameStorage.clear(BACKGAMMON_SAVE_KEY);
}

function recordBackgammonStatsIfVsAi(outcome) {
  if (typeof GameStats === "undefined") return;
  if (AppStateBackgammon.mode !== "offline-ai") return;
  GameStats.record("backgammon", outcome);
}

function colorNameBg(color) {
  return color === "b" ? "Black" : "White";
}

function setStatusBg(elementId, text) {
  if (((AppStateBackgammon.mode === "offline-ai")) && text && /status|info/i.test(String(elementId))) {
    text = UiStatus.rewrite(text, AppStateBackgammon);
  }
  const el = document.getElementById(elementId);
  if (el) I18n.setMsg(el, text || "");
}

function setGameResultBg(text) {
  const el = document.getElementById("game-result");
  if (el) I18n.setMsg(el, text || "");
  if (!text && window.ResultModal) {
    window.ResultModal.hide();
  }
}

function resultTitleBg(winner) {
  if (AppStateBackgammon.mode === "offline-ai") {
    return winner === AppStateBackgammon.humanColor ? "You win!" : "You lose";
  }
  return colorNameBg(winner) + " wins";
}

function announceGameResultBg(resultCode, message) {
  setGameResultBg(message);
  setStatusBg("board-info", message);
  if (window.ResultModal) {
    window.ResultModal.show(resultCode, message);
  }
}

function resetUndoStackBg() {
  AppStateBackgammon.undoStack = [];
}

function pushUndoSnapshotBg() {
  AppStateBackgammon.undoStack.push({
    state: BackgammonCore.cloneState(AppStateBackgammon.state),
    turn: AppStateBackgammon.turn,
    dice: AppStateBackgammon.dice.slice(),
    gameOver: AppStateBackgammon.gameOver,
    moveCount: AppStateBackgammon.moveCount,
    lastMove: AppStateBackgammon.lastMove,
    cubeValue: AppStateBackgammon.cubeValue,
    cubeOwner: AppStateBackgammon.cubeOwner
  });
}

function pointGridColumn(pointNum, row) {
  const order = row === "top" ? TOP_ROW : BOTTOM_ROW;
  const i = order.indexOf(pointNum);
  return i < 6 ? i + 1 : i + 2; // column 7 is reserved for the bar
}

function initBackgammonApp() {
  if (typeof BoardA11y !== "undefined") BoardA11y.enableArrowNav("#board-container");
  const menuToggle = document.getElementById("menu-toggle");
  const settingsPanel = document.getElementById("settings-panel");
  const modeOffline = document.getElementById("mode-offline");
  const modeOfflineAi = document.getElementById("mode-offline-ai");
  const offlineAiControls = document.getElementById("offline-ai-controls");
  const colorChoice = document.getElementById("backgammon-color-choice");
  const levelInline = document.getElementById("backgammon-level-inline");
  const startGameBtn = document.getElementById("start-backgammon-game");
  const resignBtn = document.getElementById("resign-button");
  const rollBtn = document.getElementById("backgammon-roll-button");
  const doubleBtn = document.getElementById("backgammon-double-button");
  const barTop = document.getElementById("backgammon-bar-top");
  const barBottom = document.getElementById("backgammon-bar-bottom");
  const offTop = document.getElementById("backgammon-off-top");
  const offBottom = document.getElementById("backgammon-off-bottom");

  function updateColorChoiceVisibilityBg() {
    if (!colorChoice || !levelInline) return;
    colorChoice.classList.toggle("hidden", levelInline.value === "0");
  }

  function setActiveModeButtonBg(mode) {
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

  function startNewGameBg(mode, humanColor, level) {
    hideSavedNoticeBg();
    AppStateBackgammon.mode = mode;
    const variantSel = document.getElementById("backgammon-variant");
    const variant = variantSel && BackgammonCore.VARIANTS.indexOf(variantSel.value) !== -1 ? variantSel.value : "";
    AppStateBackgammon.state = BackgammonCore.createInitialState(variant || undefined);
    AppStateBackgammon.match = variant ? { b: 0, w: 0, rounds: 0, over: false } : null;
    AppStateBackgammon.roundOver = false;
    AppStateBackgammon.turn = "b";
    AppStateBackgammon.dice = [];
    AppStateBackgammon.selected = null;
    AppStateBackgammon.humanColor = humanColor;
    AppStateBackgammon.aiLevel = level;
    AppStateBackgammon.gameOver = false;
    AppStateBackgammon.moveCount = 0;
    AppStateBackgammon.lastMove = null;
    AppStateBackgammon.cubeValue = 1;
    AppStateBackgammon.cubeOwner = null;
    AppStateBackgammon.pendingDouble = null;
    resetUndoStackBg();
    resetMoveHistoryBg();
    setGameResultBg("");
    showBoardSectionBg();
    buildBackgammonBoardDOM();
    updateBackgammonBoard();
    updateGameLabelsBg();

    if (mode === "offline-ai" && humanColor !== "b") {
      setStatusBg("board-info", "Computer thinking…");
      setTimeout(aiTurnBg, AiPacing.delay(300));
    } else {
      setStatusBg("board-info", colorNameBg(AppStateBackgammon.turn) + " to move. Roll the dice.");
    }
  }

  modeOffline.addEventListener("click", () => {
    setActiveModeButtonBg("offline");
    offlineAiControls.classList.add("hidden");
    startNewGameBg("offline", "b", 0);
  });

  modeOfflineAi.addEventListener("click", () => {
    setActiveModeButtonBg("offline-ai");
    offlineAiControls.classList.remove("hidden");
    if (levelInline) levelInline.value = String(AppStateBackgammon.aiLevel || 2);
    updateColorChoiceVisibilityBg();
    setStatusBg("board-info", "");
  });

  if (levelInline) {
    levelInline.addEventListener("change", updateColorChoiceVisibilityBg);
  }

  startGameBtn.addEventListener("click", () => {
    const level = levelInline ? parseInt(levelInline.value, 10) : 2;
    const colorInput = document.querySelector("input[name='backgammon-color']:checked");
    const humanColor = RandomStart.choose(colorInput && colorInput.value === "white" ? "w" : "b", ["w", "b"]);

    if (level === 0) {
      setActiveModeButtonBg("offline-ai");
      startNewGameBg("offline", "b", 0);
      setStatusBg("offline-backgammon-status", "Local 2-player game (no computer).");
      return;
    }

    setActiveModeButtonBg("offline-ai");
    startNewGameBg("offline-ai", humanColor, level);
    const levelNames = { 1: "Easy", 2: "Medium", 3: "Hard" };
    setStatusBg("offline-backgammon-status",
      RandomStart.label("You play " + colorNameBg(humanColor) + ", computer level: " + (levelNames[level] || level) + "."));
  });

  if (resignBtn) {
    resignBtn.addEventListener("click", () => {
      if (AppStateBackgammon.gameOver) return;
      const loser = UiStatus.resigner(AppStateBackgammon);
      const winner = BackgammonCore.otherColor(loser);
      if (AppStateBackgammon.state.variant) { finishVariantRoundBg(winner, false); return; }
      AppStateBackgammon.gameOver = true;
      const points = AppStateBackgammon.cubeValue;
      announceGameResultBg(resultTitleBg(winner),
        colorNameBg(winner) + " wins by resignation - " + points + " point" + (points === 1 ? "" : "s") + ".");
      recordBackgammonStatsIfVsAi("loss");
      updateGameLabelsBg();
    });
  }

  const toggleMovesBtn = document.getElementById("toggle-moves");
  if (toggleMovesBtn) {
    toggleMovesBtn.addEventListener("click", () => {
      const list = document.getElementById("moves-list");
      if (!list) return;
      const isHidden = list.classList.contains("hidden");
      if (isHidden) {
        list.classList.remove("hidden");
        renderMoveListBg();
      } else {
        list.classList.add("hidden");
      }
    });
  }

  const savedContinueBtn = document.getElementById("backgammon-saved-continue");
  const savedNewBtn = document.getElementById("backgammon-saved-new");
  if (savedContinueBtn) {
    savedContinueBtn.addEventListener("click", () => {
      hideSavedNoticeBg();
      if (!AppStateBackgammon.gameOver && AppStateBackgammon.mode === "offline-ai" && AppStateBackgammon.turn !== AppStateBackgammon.humanColor) {
        setStatusBg("board-info", "Computer thinking…");
        setTimeout(aiTurnBg, AiPacing.delay(300));
      }
    });
  }
  if (savedNewBtn) savedNewBtn.addEventListener("click", () => { hideSavedNoticeBg(); startGameBtn.click(); });

  if (rollBtn) rollBtn.addEventListener("click", () => { hideSavedNoticeBg(); rollDiceBg(); });
  const nextRoundBtn = document.getElementById("backgammon-next-round");
  if (nextRoundBtn) nextRoundBtn.addEventListener("click", startNextRoundBg);
  if (doubleBtn) doubleBtn.addEventListener("click", offerDoubleBg);
  const acceptDoubleBtn = document.getElementById("backgammon-double-accept");
  const declineDoubleBtn = document.getElementById("backgammon-double-decline");
  if (acceptDoubleBtn) acceptDoubleBtn.addEventListener("click", () => answerDoubleBg(true));
  if (declineDoubleBtn) declineDoubleBtn.addEventListener("click", () => answerDoubleBg(false));
  if (barTop) barTop.addEventListener("click", () => onBackgammonSourceClick("bar", "b"));
  if (barBottom) barBottom.addEventListener("click", () => onBackgammonSourceClick("bar", "w"));
  if (offTop) offTop.addEventListener("click", () => onBackgammonDestClick("off", "b"));
  if (offBottom) offBottom.addEventListener("click", () => onBackgammonDestClick("off", "w"));

  updateColorChoiceVisibilityBg();

  const savedGame = typeof GameStorage !== "undefined" ? GameStorage.load(BACKGAMMON_SAVE_KEY) : null;
  if (savedGame && savedGame.state) {
    AppStateBackgammon.mode = savedGame.mode;
    AppStateBackgammon.state = savedGame.state;
    AppStateBackgammon.turn = savedGame.turn;
    AppStateBackgammon.dice = savedGame.dice || [];
    AppStateBackgammon.selected = null;
    AppStateBackgammon.humanColor = savedGame.humanColor;
    AppStateBackgammon.aiLevel = savedGame.aiLevel;
    AppStateBackgammon.moveCount = savedGame.moveCount;
    AppStateBackgammon.lastMove = null;
    AppStateBackgammon.cubeValue = savedGame.cubeValue || 1;
    AppStateBackgammon.cubeOwner = savedGame.cubeOwner || null;
    AppStateBackgammon.moveHistory = savedGame.moveHistory || [];
    AppStateBackgammon.match = savedGame.match || null;
    AppStateBackgammon.roundOver = !!savedGame.roundOver && !!savedGame.match;
    AppStateBackgammon.gameOver = AppStateBackgammon.roundOver;
    AppStateBackgammon.undoStack = Array.isArray(savedGame.undoStack) ? savedGame.undoStack : [];
    renderMoveListBg();
    setActiveModeButtonBg(AppStateBackgammon.mode);
    setGameResultBg("");
    showBoardSectionBg();
    buildBackgammonBoardDOM();
    updateBackgammonBoard();
    updateGameLabelsBg();
    // Task 191: a saved game says that it is one, and the computer waits
    // until "Continue playing" - before, a game on the computer's turn
    // seemed to run on by itself as soon as the page opened.
    const notice = document.getElementById("backgammon-saved-notice");
    if (notice) notice.classList.remove("hidden");
    if (AppStateBackgammon.mode === "offline-ai" && AppStateBackgammon.turn !== AppStateBackgammon.humanColor) {
      setStatusBg("board-info", "Computer to move.");
    } else if (AppStateBackgammon.dice.length) {
      setStatusBg("board-info", colorNameBg(AppStateBackgammon.turn) + " to move. " + AppStateBackgammon.dice.length + " di" + (AppStateBackgammon.dice.length === 1 ? "e" : "ce") + " left to play.");
    } else {
      setStatusBg("board-info", colorNameBg(AppStateBackgammon.turn) + " to move. Roll the dice.");
    }
  }
  // Otherwise no mode is pre-selected and no game auto-starts: the
  // placeholder shows until the player picks 2-player or configures
  // vs-computer and presses New game, matching chess.html's behavior.
}

// The doubling cube may only be offered by whoever currently owns it (or
// either side while it's centered), at the start of a turn before rolling.
function canOfferDoubleBg() {
  if (AppStateBackgammon.state.variant) return false; // no cube in the variants
  if (AppStateBackgammon.gameOver || AppStateBackgammon.dice.length) return false;
  return AppStateBackgammon.cubeOwner === null || AppStateBackgammon.cubeOwner === AppStateBackgammon.turn;
}

function offerDoubleBg() {
  if (AppStateBackgammon.mode === "offline-ai" && AppStateBackgammon.turn !== AppStateBackgammon.humanColor) return;
  if (!canOfferDoubleBg()) return;

  const offerer = AppStateBackgammon.turn;
  const opponent = BackgammonCore.otherColor(offerer);
  const newValue = AppStateBackgammon.cubeValue * 2;

  function accept() {
    pushUndoSnapshotBg();
    AppStateBackgammon.cubeValue = newValue;
    AppStateBackgammon.cubeOwner = opponent;
    updateBackgammonBoard();
    updateGameLabelsBg();
    setStatusBg("board-info", colorNameBg(opponent) + " accepts. Cube is now " + newValue + ". " + colorNameBg(offerer) + " to roll.");
  }

  function decline() {
    AppStateBackgammon.gameOver = true;
    const points = AppStateBackgammon.cubeValue;
    announceGameResultBg(resultTitleBg(offerer),
      colorNameBg(opponent) + " declines the double. " + colorNameBg(offerer) + " wins " + points + " point" + (points === 1 ? "" : "s") + ".");
    recordBackgammonStatsIfVsAi(offerer === AppStateBackgammon.humanColor ? "win" : "loss");
    updateGameLabelsBg();
  }

  if (AppStateBackgammon.mode === "offline-ai" && opponent !== AppStateBackgammon.humanColor) {
    const willAccept = BackgammonAi.shouldAcceptDouble(AppStateBackgammon.state, opponent);
    setStatusBg("board-info", colorNameBg(offerer) + " doubles to " + newValue + ". Computer is thinking…");
    laterIfUnchangedBg(() => { if (willAccept) accept(); else decline(); }, AiPacing.delay(400));
  } else {
    // Two players: the opponent answers with two buttons on the page (no
    // browser dialog, which was English and ended the game on "Cancel").
    AppStateBackgammon.pendingDouble = { accept, decline };
    const question = document.getElementById("backgammon-double-question");
    if (question) {
      question.textContent = I18n.t("backgammon_double_ask")
        .split("{color}").join(I18n.t(opponent === "b" ? "msg_name_black" : "msg_name_white"))
        .split("{n}").join(String(newValue));
    }
    updateBackgammonBoard();
    updateGameLabelsBg();
  }
}

function answerDoubleBg(accepted) {
  const pending = AppStateBackgammon.pendingDouble;
  if (!pending) return;
  AppStateBackgammon.pendingDouble = null;
  if (accepted) pending.accept(); else pending.decline();
  updateGameLabelsBg();
}

function updateDoubleOfferBg() {
  const offer = document.getElementById("backgammon-double-offer");
  if (offer) offer.classList.toggle("hidden", !AppStateBackgammon.pendingDouble || AppStateBackgammon.gameOver);
}

function rollDiceBg() {
  if (AppStateBackgammon.gameOver) return;
  if (AppStateBackgammon.mode === "offline-ai" && AppStateBackgammon.turn !== AppStateBackgammon.humanColor) return;
  if (AppStateBackgammon.dice.length) return; // already rolled, must finish this turn first
  if (AppStateBackgammon.pendingDouble) return; // the double is answered first

  const dice = BackgammonCore.rollDice();
  AppStateBackgammon.dice = dice;
  AppStateBackgammon.selected = null;
  updateBackgammonBoard();
  updateGameLabelsBg();

  if (!BackgammonCore.hasAnyLegalMove(AppStateBackgammon.state, AppStateBackgammon.turn, dice)) {
    setStatusBg("board-info", colorNameBg(AppStateBackgammon.turn) + " rolled " + dice.join("-") + ". No legal move - turn passes.");
    laterIfUnchangedBg(endTurnBg, AiPacing.delay(900));
    return;
  }
  setStatusBg("board-info", colorNameBg(AppStateBackgammon.turn) + " rolled " + dice.join("-") + ". Choose a piece to move.");
}

// Runs fn after ms, but only if the game is still where it was when this
// was scheduled - an undo, a new game or a finished game in between
// cancels it. Without this, a pending "turn passes" or computer decision
// from an old position would act on the new one.
function laterIfUnchangedBg(fn, ms) {
  const st = AppStateBackgammon.state;
  const dice = AppStateBackgammon.dice.join(",");
  const turn = AppStateBackgammon.turn;
  setTimeout(() => {
    if (AppStateBackgammon.gameOver || AppStateBackgammon.state !== st ||
        AppStateBackgammon.dice.join(",") !== dice || AppStateBackgammon.turn !== turn) return;
    fn();
  }, ms);
}

// Variants (tasks 267/268): a round is worth points; the set ends at the target.
function finishVariantRoundBg(winner, blocked) {
  const A = AppStateBackgammon;
  const st = A.state;
  A.gameOver = true;
  A.roundOver = true;
  A.dice = [];
  A.selected = null;
  const m = A.match;
  m.rounds++;
  const pts = winner ? BackgammonCore.variantScore(st, winner) : 0;
  if (winner) m[winner] += pts;
  const target = BackgammonCore.VARIANT_TARGET[st.variant];
  const setWon = !!winner && m[winner] >= target;
  m.over = setWon;
  const pre = blocked ? "Nobody can move any more. " : "";
  const name = winner ? colorNameBg(winner) : "";
  const tail = pts + ""; // points of this round
  let msg;
  if (!winner) msg = "Level: nobody wins the round. Set: Black " + m.b + " · White " + m.w + ".";
  else msg = name + (setWon ? " wins the set (points: " : " wins the round (points: ") + tail + "). Set: Black " + m.b + " · White " + m.w + ".";
  updateBackgammonBoard();
  if (setWon) {
    announceGameResultBg(resultTitleBg(winner), pre + msg);
    recordBackgammonStatsIfVsAi(winner === A.humanColor ? "win" : "loss");
  } else {
    setGameResultBg("");
    setStatusBg("board-info", pre + msg);
  }
  updateGameLabelsBg();
}

function startNextRoundBg() {
  const A = AppStateBackgammon;
  if (!A.match || !A.roundOver || A.match.over) return;
  A.state = BackgammonCore.createInitialState(A.state.variant);
  A.roundOver = false;
  A.gameOver = false;
  A.turn = A.match.rounds % 2 ? "w" : "b";
  A.dice = [];
  A.selected = null;
  A.hint = null;
  A.moveCount = 0;
  A.lastMove = null;
  A.pendingDouble = null;
  resetUndoStackBg();
  resetMoveHistoryBg();
  updateBackgammonBoard();
  updateGameLabelsBg();
  if (A.mode === "offline-ai" && A.turn !== A.humanColor) {
    setStatusBg("board-info", "Computer thinking…");
    setTimeout(aiTurnBg, AiPacing.delay(300));
  } else {
    setStatusBg("board-info", colorNameBg(A.turn) + " to move. Roll the dice.");
  }
}

function endTurnBg() {
  if (AppStateBackgammon.state.variant && BackgammonCore.isDeadlocked(AppStateBackgammon.state)) {
    finishVariantRoundBg(BackgammonCore.deadlockWinner(AppStateBackgammon.state), true);
    return;
  }
  AppStateBackgammon.dice = [];
  AppStateBackgammon.selected = null;
  AppStateBackgammon.turn = BackgammonCore.otherColor(AppStateBackgammon.turn);
  updateBackgammonBoard();
  updateGameLabelsBg();
  maybeTriggerAiTurnBg();
  if (!(AppStateBackgammon.mode === "offline-ai" && AppStateBackgammon.turn !== AppStateBackgammon.humanColor)) {
    setStatusBg("board-info", colorNameBg(AppStateBackgammon.turn) + " to move. Roll the dice.");
  }
}

function maybeTriggerAiTurnBg() {
  if (AppStateBackgammon.gameOver) return;
  if (AppStateBackgammon.mode === "offline-ai" && AppStateBackgammon.turn !== AppStateBackgammon.humanColor) {
    setTimeout(aiTurnBg, AiPacing.delay(400));
  }
}

// Every move the rules allow right now (see getPlayableMovesForDie),
// each tagged with the die value it uses. Worked out once per position
// and roll: the board render asks for it for every point.
let bgPlayableCache = { state: null, dice: "", turn: null, moves: [] };

function playableMovesBg() {
  const s = AppStateBackgammon;
  const diceKey = s.dice.join(",");
  if (bgPlayableCache.state !== s.state || bgPlayableCache.dice !== diceKey || bgPlayableCache.turn !== s.turn) {
    const moves = [];
    const seenDieValues = new Set();
    s.dice.forEach((die) => {
      if (seenDieValues.has(die)) return;
      seenDieValues.add(die);
      BackgammonCore.getPlayableMovesForDie(s.state, s.turn, s.dice, die).forEach((m) => {
        moves.push({ from: m.from, to: m.to, die });
      });
    });
    bgPlayableCache = { state: s.state, dice: diceKey, turn: s.turn, moves };
  }
  return bgPlayableCache.moves;
}

// Every currently-reachable destination from `src` (either 'bar' or a
// point number) given the remaining dice, each tagged with which die
// value would be used.
function legalDestinationsFrom(src) {
  return playableMovesBg().filter((m) => m.from === src).map((m) => ({ to: m.to, die: m.die }));
}

function onBackgammonSourceClick(pointRef, ownerColor) {
  if (AppStateBackgammon.gameOver) {
    setStatusBg("board-info", "Game is over. Start a new game to play again.");
    return;
  }
  if (AppStateBackgammon.mode === "offline-ai" && AppStateBackgammon.turn !== AppStateBackgammon.humanColor) {
    setStatusBg("board-info", "Computer to move.");
    return;
  }
  if (!AppStateBackgammon.dice.length) {
    setStatusBg("board-info", "Roll the dice first.");
    return;
  }
  if (ownerColor !== AppStateBackgammon.turn) return;

  if (AppStateBackgammon.selected === pointRef) {
    AppStateBackgammon.selected = null;
    updateBackgammonBoard();
    return;
  }
  if (!legalDestinationsFrom(pointRef).length) return; // no legal move from here right now
  AppStateBackgammon.selected = pointRef;
  updateBackgammonBoard();
}

function onBackgammonDestClick(pointRef, trayColor) {
  if (AppStateBackgammon.selected === null) return;
  if (AppStateBackgammon.gameOver) return;
  if (pointRef === "off" && trayColor !== AppStateBackgammon.turn) return;

  const dests = legalDestinationsFrom(AppStateBackgammon.selected);
  const match = dests.find((d) => d.to === pointRef);
  if (!match) {
    setStatusBg("board-info", "Invalid move.");
    return;
  }
  applyBackgammonMove({ from: AppStateBackgammon.selected, to: pointRef }, match.die);
}

function applyBackgammonMove(move, die) {
  AppStateBackgammon.hint = null;
  pushUndoSnapshotBg();
  const mover = AppStateBackgammon.turn;
  const target = move.to === "off" ? null : AppStateBackgammon.state.points[move.to];
  const hit = !!target && target.color !== null && target.color !== mover;
  AppStateBackgammon.state = BackgammonCore.applyMove(AppStateBackgammon.state, mover, move);
  // The marker keeps every checker moved in the current turn; the list
  // starts over once the other side moves.
  const prevLast = AppStateBackgammon.lastMove;
  const turnMoves = prevLast && prevLast.color === mover ? prevLast.moves.slice() : [];
  turnMoves.push({ from: move.from, to: move.to, hit });
  AppStateBackgammon.lastMove = { color: mover, moves: turnMoves };
  AppStateBackgammon.moveCount++;
  recordMoveBg(mover, move);
  AppStateBackgammon.selected = null;
  const dieIdx = AppStateBackgammon.dice.indexOf(die);
  if (dieIdx !== -1) AppStateBackgammon.dice.splice(dieIdx, 1);
  updateBackgammonBoard();
  updateGameLabelsBg();

  if (BackgammonCore.hasWon(AppStateBackgammon.state, mover) && AppStateBackgammon.state.variant) {
    finishVariantRoundBg(mover, false);
    return;
  }
  if (BackgammonCore.hasWon(AppStateBackgammon.state, mover)) {
    AppStateBackgammon.gameOver = true;
    const mult = BackgammonCore.scoreMultiplier(AppStateBackgammon.state, mover);
    const kind = mult === 3 ? "backgammon" : mult === 2 ? "gammon" : "single game";
    const points = mult * AppStateBackgammon.cubeValue;
    const cubeNote = AppStateBackgammon.cubeValue > 1 ? ", cube x" + AppStateBackgammon.cubeValue : "";
    announceGameResultBg(resultTitleBg(mover), colorNameBg(mover) + " wins (" + kind + cubeNote + ") - " + points + " point" + (points === 1 ? "" : "s") + "!");
    recordBackgammonStatsIfVsAi(mover === AppStateBackgammon.humanColor ? "win" : "loss");
    updateGameLabelsBg();
    return;
  }

  // This is the single place that decides what happens next after a
  // move - both the human click handlers and aiTurnBg funnel through
  // here, so there's never more than one pending endTurnBg/aiTurnBg
  // callback racing to flip the turn twice.
  const diceExhausted = !AppStateBackgammon.dice.length;
  const stuck = !diceExhausted && !BackgammonCore.hasAnyLegalMove(AppStateBackgammon.state, mover, AppStateBackgammon.dice);

  if (diceExhausted || stuck) {
    if (stuck) setStatusBg("board-info", colorNameBg(mover) + " played. No further legal move this turn.");
    laterIfUnchangedBg(endTurnBg, stuck ? AiPacing.delay(500) : 0);
    return;
  }

  setStatusBg("board-info", colorNameBg(mover) + " played. " + AppStateBackgammon.dice.length + " di" + (AppStateBackgammon.dice.length === 1 ? "e" : "ce") + " left to play.");

  if (AppStateBackgammon.mode === "offline-ai" && mover === BackgammonCore.otherColor(AppStateBackgammon.humanColor)) {
    setTimeout(aiTurnBg, AiPacing.delay(350));
  }
}

function aiTurnBg() {
  if (AppStateBackgammon.mode !== "offline-ai" || AppStateBackgammon.gameOver) return;
  const aiColor = BackgammonCore.otherColor(AppStateBackgammon.humanColor);
  if (AppStateBackgammon.turn !== aiColor) return;

  if (!AppStateBackgammon.dice.length) {
    const dice = BackgammonCore.rollDice();
    AppStateBackgammon.dice = dice;
    setStatusBg("board-info", "Computer rolled " + dice.join("-") + ".");
    updateGameLabelsBg();
    if (!BackgammonCore.hasAnyLegalMove(AppStateBackgammon.state, aiColor, dice)) {
      laterIfUnchangedBg(endTurnBg, AiPacing.delay(700));
      return;
    }
  }

  laterIfUnchangedBg(() => {
    if (AppStateBackgammon.gameOver || AppStateBackgammon.turn !== aiColor) return;
    // Play exactly one die here; applyBackgammonMove is the single
    // authority that decides whether to end the turn or schedule the
    // next aiTurnBg step for the remaining dice.
    for (let i = 0; i < AppStateBackgammon.dice.length; i++) {
      const die = AppStateBackgammon.dice[i];
      const move = BackgammonAi.chooseMove(AppStateBackgammon.state, aiColor, die, AppStateBackgammon.aiLevel, AppStateBackgammon.dice);
      if (move) {
        applyBackgammonMove(move, die);
        return;
      }
    }
    endTurnBg(); // shouldn't normally happen given the hasAnyLegalMove guard above, but a safe fallback
  }, AiPacing.delay(350));
}

function undoLastMove() {
  if (!AppStateBackgammon.undoStack || !AppStateBackgammon.undoStack.length) return;
  AppStateBackgammon.pendingDouble = null;
  let prev = AppStateBackgammon.undoStack.pop();
  if (AppStateBackgammon.mode === "offline-ai") {
    while (prev.turn !== AppStateBackgammon.humanColor && AppStateBackgammon.undoStack.length) {
      prev = AppStateBackgammon.undoStack.pop();
    }
  }
  AppStateBackgammon.state = prev.state;
  AppStateBackgammon.turn = prev.turn;
  AppStateBackgammon.dice = prev.dice;
  AppStateBackgammon.gameOver = prev.gameOver;
  AppStateBackgammon.moveCount = prev.moveCount;
  AppStateBackgammon.lastMove = prev.lastMove || null;
  AppStateBackgammon.cubeValue = prev.cubeValue || 1;
  AppStateBackgammon.cubeOwner = prev.cubeOwner || null;
  AppStateBackgammon.selected = null;
  AppStateBackgammon.moveHistory.length = AppStateBackgammon.moveCount;
  renderMoveListBg();
  setGameResultBg("");
  updateBackgammonBoard();
  updateGameLabelsBg();
  setStatusBg("board-info", "Move undone.");

  maybeTriggerAiTurnBg();
}

function showBoardSectionBg() {
  const section = document.getElementById("board-section");
  if (section) section.classList.remove("hidden");
  const placeholder = document.getElementById("board-placeholder");
  const boardContainer = document.getElementById("board-container");
  const movesList = document.getElementById("moves-list");
  if (placeholder) placeholder.classList.add("hidden");
  if (boardContainer) boardContainer.classList.remove("hidden");
  if (movesList) movesList.classList.remove("hidden");

  const settingsPanel = document.getElementById("settings-panel");
  const menuToggle = document.getElementById("menu-toggle");
  if (settingsPanel) settingsPanel.classList.add("hidden");
  if (menuToggle) I18n.setKey(menuToggle, "menu_toggle");
}

/*** Board rendering ***/

function buildBackgammonBoardDOM() {
  const boardEl = document.getElementById("backgammon-board");
  if (!boardEl) return;
  boardEl.innerHTML = "";

  const bar = document.createElement("div");
  bar.className = "bg-bar";
  bar.style.gridColumn = "7";
  bar.style.gridRow = "1 / 3";
  boardEl.appendChild(bar);

  [["top", TOP_ROW], ["bottom", BOTTOM_ROW]].forEach(([rowName, order]) => {
    order.forEach((pointNum) => {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "bg-point bg-point-" + rowName + (pointNum % 2 === 0 ? " bg-point-alt" : "");
      cell.style.gridColumn = String(pointGridColumn(pointNum, rowName));
      cell.style.gridRow = rowName === "top" ? "1" : "2";
      cell.dataset.point = pointNum;

      const label = document.createElement("span");
      label.className = "bg-point-label";
      label.textContent = pointNum;
      cell.appendChild(label);

      const stack = document.createElement("div");
      stack.className = "bg-point-stack";
      cell.appendChild(stack);

      cell.addEventListener("click", () => {
        const owner = AppStateBackgammon.state.points[pointNum].color;
        const sel = AppStateBackgammon.selected;

        if (sel === null) {
          if (owner) onBackgammonSourceClick(pointNum, owner);
          return;
        }
        if (sel === pointNum) {
          onBackgammonSourceClick(pointNum, owner); // toggles the selection off
          return;
        }

        // A selected checker takes priority. Unlike checkers or morris,
        // moving onto a point you already occupy is the normal case in
        // backgammon, not the exception, so a click on a legal
        // destination must always make the move.
        const isLegalDest = legalDestinationsFrom(sel).some((d) => d.to === pointNum);
        if (isLegalDest) {
          onBackgammonDestClick(pointNum, null);
          return;
        }

        // Not a legal destination: clicking another of your own points
        // picks that checker up instead.
        if (owner === AppStateBackgammon.turn) {
          onBackgammonSourceClick(pointNum, owner);
          return;
        }

        onBackgammonDestClick(pointNum, null); // reports "Invalid move."
      });
      boardEl.appendChild(cell);
    });
  });

  ensureBackgammonBoardSquare();
  if (window.requestAnimationFrame) {
    window.requestAnimationFrame(ensureBackgammonBoardSquare);
  } else {
    setTimeout(ensureBackgammonBoardSquare, 0);
  }
  ensureBackgammonResizeHandler();
}

let einkBgResizeHandlerAttached = false;
let einkBgResizeTimeoutId = null;

function ensureBackgammonBoardSquare() {
  const boardEl = document.getElementById("backgammon-board");
  if (!boardEl) return;
  const rect = boardEl.getBoundingClientRect();
  if (!rect || !rect.width) return;
  boardEl.style.height = (rect.width * 0.62) + "px";
  // The points just got their height: fit the stacks again.
  boardEl.querySelectorAll(".bg-point").forEach(fitCheckerStackBg);
}

function ensureBackgammonResizeHandler() {
  if (einkBgResizeHandlerAttached) return;
  einkBgResizeHandlerAttached = true;
  window.addEventListener("resize", () => {
    if (einkBgResizeTimeoutId !== null) clearTimeout(einkBgResizeTimeoutId);
    einkBgResizeTimeoutId = setTimeout(() => {
      einkBgResizeTimeoutId = null;
      ensureBackgammonBoardSquare();
    }, 150);
  });
}

function hideSavedNoticeBg() {
  const notice = document.getElementById("backgammon-saved-notice");
  if (notice) notice.classList.add("hidden");
}

const MAX_STACK_SHOWN = 5;

function renderCheckerStack(container, color, count, held) {
  container.innerHTML = "";
  if (!color || count === 0) return;
  if (held) {
    // Mahbousa: the pinned checker of the other side sits under the stack, drawn dashed.
    const pinned = document.createElement("span");
    pinned.className = "bg-checker bg-checker-pinned " + (color === "b" ? "bg-checker-white" : "bg-checker-black");
    container.appendChild(pinned);
  }
  // Task 191: from 5 checkers on, the outermost checker carries the
  // number of the whole stack (as on printed boards), and fitCheckerStackBg
  // lets the checkers overlap when the point is too short - on a 384 px
  // phone the 5th checker of the starting position was cut off.
  const shown = Math.min(count, MAX_STACK_SHOWN);
  for (let i = 0; i < shown; i++) {
    const checker = document.createElement("span");
    checker.className = "bg-checker " + (color === "b" ? "bg-checker-black" : "bg-checker-white");
    if (count >= MAX_STACK_SHOWN && i === shown - 1) {
      checker.classList.add("bg-checker-count");
      checker.textContent = String(count);
    }
    container.appendChild(checker);
  }
}

// Overlaps the checkers of a stack just enough that all of them fit into
// the point (no animation, measured once per drawing).
function fitCheckerStackBg(cell) {
  const stack = cell.querySelector(".bg-point-stack");
  if (!stack) return;
  const checkers = stack.querySelectorAll(".bg-checker");
  checkers.forEach((c) => { c.style.marginBottom = ""; });
  if (checkers.length < 2) return;
  // The height of the point less its padding and the point number.
  const label = cell.querySelector(".bg-point-label");
  const room = cell.clientHeight - 6 - (label ? label.offsetHeight : 0);
  const size = checkers[0].offsetHeight;
  if (!size || room <= 0 || checkers.length * (size + 2) <= room) return;
  // Every checker but the outermost one is partly covered by the next.
  const step = Math.max(size * 0.35, (room - size) / (checkers.length - 1));
  checkers.forEach((c, i) => { if (i < checkers.length - 1) c.style.marginBottom = (step - size).toFixed(1) + "px"; });
}

function updateBackgammonBoard() {
  const boardEl = document.getElementById("backgammon-board");
  if (!boardEl) return;

  const dests = AppStateBackgammon.selected !== null ? legalDestinationsFrom(AppStateBackgammon.selected) : [];
  const destSet = new Set(dests.map((d) => d.to));
  const hintOn = AppStateBackgammon.hint && AppStateBackgammon.hint.from === AppStateBackgammon.selected ? AppStateBackgammon.hint : null;
  const hintOff = !!(hintOn && hintOn.to === "off");

  // Latest turn: dashed where a checker left, solid where it landed; a
  // point passed through on the way ends up with its last role.
  const last = AppStateBackgammon.lastMove;
  const lastRole = {};
  if (last) {
    last.moves.forEach((m) => {
      lastRole[m.from === "bar" ? "bar-" + last.color : m.from] = "lm-from";
      lastRole[m.to === "off" ? "off-" + last.color : m.to] = "lm-to";
      if (m.hit) lastRole["bar-" + (last.color === "b" ? "w" : "b")] = "lm-changed";
    });
  }
  const markLast = (el, key) => {
    ["lm-from", "lm-to", "lm-changed"].forEach((cls) => el.classList.toggle(cls, lastRole[key] === cls));
  };

  boardEl.querySelectorAll(".bg-point").forEach((cell) => {
    const p = parseInt(cell.dataset.point, 10);
    const pt = AppStateBackgammon.state.points[p];
    renderCheckerStack(cell.querySelector(".bg-point-stack"), pt.color, pt.count, pt.held);
    fitCheckerStackBg(cell);
    const isSelected = AppStateBackgammon.selected === p;
    const isMovable = destSet.has(p);
    cell.classList.toggle("bg-point-selected", isSelected);
    cell.classList.toggle("bg-point-movable", isMovable);
    cell.classList.toggle("bg-hint", !!(hintOn && hintOn.to === p));
    markLast(cell, p);

    let label = "Point " + p;
    label += pt.color ? ", " + pt.count + " " + (pt.color === "b" ? "Black" : "White") + " checker" + (pt.count === 1 ? "" : "s") : ", empty";
    if (pt.held) label += ", " + (pt.color === "b" ? "White" : "Black") + " checker pinned";
    if (isSelected) label += ", selected";
    else if (isMovable) label += ", movable";
    I18n.setAria(cell, label);
  });

  const barTop = document.getElementById("backgammon-bar-top");
  const barBottom = document.getElementById("backgammon-bar-bottom");
  const offTop = document.getElementById("backgammon-off-top");
  const offBottom = document.getElementById("backgammon-off-bottom");
  if (barTop) markLast(barTop, "bar-b");
  if (barBottom) markLast(barBottom, "bar-w");
  if (offTop) markLast(offTop, "off-b");
  if (offBottom) markLast(offBottom, "off-w");
  if (barTop) {
    setStatusBg("backgammon-bar-top-count", String(AppStateBackgammon.state.bar.b));
    barTop.classList.toggle("bg-tray-movable", AppStateBackgammon.turn === "b" && AppStateBackgammon.state.bar.b > 0 && legalDestinationsFrom("bar").length > 0 && AppStateBackgammon.selected === null);
    I18n.setAria(barTop, "Bar, " + AppStateBackgammon.state.bar.b + " Black checker" + (AppStateBackgammon.state.bar.b === 1 ? "" : "s"));
  }
  if (barBottom) {
    setStatusBg("backgammon-bar-bottom-count", String(AppStateBackgammon.state.bar.w));
    barBottom.classList.toggle("bg-tray-movable", AppStateBackgammon.turn === "w" && AppStateBackgammon.state.bar.w > 0 && legalDestinationsFrom("bar").length > 0 && AppStateBackgammon.selected === null);
    I18n.setAria(barBottom, "Bar, " + AppStateBackgammon.state.bar.w + " White checker" + (AppStateBackgammon.state.bar.w === 1 ? "" : "s"));
  }
  if (offTop) {
    setStatusBg("backgammon-off-top-count", String(AppStateBackgammon.state.off.b));
    offTop.classList.toggle("bg-tray-movable", destSet.has("off") && AppStateBackgammon.turn === "b");
    offTop.classList.toggle("bg-hint", hintOff && AppStateBackgammon.turn === "b");
    I18n.setAria(offTop, "Borne off, " + AppStateBackgammon.state.off.b + " Black checker" + (AppStateBackgammon.state.off.b === 1 ? "" : "s"));
  }
  if (offBottom) {
    setStatusBg("backgammon-off-bottom-count", String(AppStateBackgammon.state.off.w));
    offBottom.classList.toggle("bg-tray-movable", destSet.has("off") && AppStateBackgammon.turn === "w");
    offBottom.classList.toggle("bg-hint", hintOff && AppStateBackgammon.turn === "w");
    I18n.setAria(offBottom, "Borne off, " + AppStateBackgammon.state.off.w + " White checker" + (AppStateBackgammon.state.off.w === 1 ? "" : "s"));
  }

  updateDiceDisplayBg();
  updateCubeDisplayBg();
  updatePipCountDisplayBg();
  const hb = document.getElementById("backgammon-hint");
  if (hb) hb.disabled = AppStateBackgammon.gameOver || !AppStateBackgammon.dice.length || !!AppStateBackgammon.pendingDouble ||
    (AppStateBackgammon.mode === "offline-ai" && AppStateBackgammon.turn !== AppStateBackgammon.humanColor);
}

// Task 196: the Hint button selects the checker the hard computer would move
// and frames the point it would move to.
function showHintBg() {
  const s = AppStateBackgammon;
  const hb = document.getElementById("backgammon-hint");
  if (!hb || hb.disabled) return;
  for (let i = 0; i < s.dice.length; i++) {
    const move = BackgammonAi.chooseMove(s.state, s.turn, s.dice[i], 3, s.dice);
    if (move) {
      s.selected = move.from;
      s.hint = { from: move.from, to: move.to };
      updateBackgammonBoard();
      return;
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const hb = document.getElementById("backgammon-hint");
  if (hb) hb.addEventListener("click", showHintBg);
});

function updateDiceDisplayBg() {
  const el = document.getElementById("backgammon-dice-display");
  if (!el) return;
  el.innerHTML = "";
  AppStateBackgammon.dice.forEach((d) => {
    const die = document.createElement("span");
    die.className = "bg-die";
    die.textContent = String(d);
    el.appendChild(die);
  });
}

function updateCubeDisplayBg() {
  const el = document.getElementById("backgammon-cube-display");
  if (!el) return;
  el.classList.toggle("hidden", !!AppStateBackgammon.state.variant);
  const owner = AppStateBackgammon.cubeOwner;
  I18n.setMsg(el, "Cube: " + AppStateBackgammon.cubeValue +
    (owner ? " (" + colorNameBg(owner) + ")" : ""));
}

function updatePipCountDisplayBg() {
  const el = document.getElementById("backgammon-pip-count");
  if (!el || typeof BackgammonAi === "undefined") return;
  const blackPips = BackgammonAi.pipCountFor(AppStateBackgammon.state, "b");
  const whitePips = BackgammonAi.pipCountFor(AppStateBackgammon.state, "w");
  I18n.setMsg(el, "Pips - Black: " + blackPips + " · White: " + whitePips);
}

function updateGameLabelsBg() {
  const meta = document.getElementById("game-meta");
  if (meta) I18n.setMsg(meta, AppStateBackgammon.moveCount ? "Move " + AppStateBackgammon.moveCount : "");
  updateUndoButtonVisibilityBg();
  updateResignVisibilityBg();
  updateRollButtonVisibilityBg();
  updateDoubleButtonVisibilityBg();

  // Variants: between two rounds the set is kept; a won set is cleared.
  const A = AppStateBackgammon;
  const nextBtn = document.getElementById("backgammon-next-round");
  if (nextBtn) nextBtn.classList.toggle("hidden", !(A.match && A.roundOver && !A.match.over));
  const scoreEl = document.getElementById("backgammon-match-score");
  if (scoreEl) {
    scoreEl.classList.toggle("hidden", !A.match);
    if (A.match) I18n.setMsg(scoreEl, "Set to " + BackgammonCore.VARIANT_TARGET[A.state.variant] + " points – Black: " + A.match.b + " · White: " + A.match.w);
  }
  const keep = A.gameOver && A.match && A.roundOver && !A.match.over;
  if (A.gameOver && !keep) clearSavedBackgammonGame();
  else saveBackgammonGame();
}

function updateUndoButtonVisibilityBg() {
  const btn = document.getElementById("undo-btn");
  if (!btn) return;
  const hasUndo = (AppStateBackgammon.undoStack || []).length > 0;
  btn.disabled = !(hasUndo) || AppStateBackgammon.roundOver;
}

function updateResignVisibilityBg() {
  const resignBtn = document.getElementById("resign-button");
  if (resignBtn) resignBtn.classList.toggle("hidden", AppStateBackgammon.gameOver);
}

function updateRollButtonVisibilityBg() {
  const rollBtn = document.getElementById("backgammon-roll-button");
  if (!rollBtn) return;
  const isHumanTurn = !(AppStateBackgammon.mode === "offline-ai" && AppStateBackgammon.turn !== AppStateBackgammon.humanColor);
  rollBtn.disabled = AppStateBackgammon.gameOver || !isHumanTurn || AppStateBackgammon.dice.length > 0 || !!AppStateBackgammon.pendingDouble;
}

function updateDoubleButtonVisibilityBg() {
  updateDoubleOfferBg();
  const doubleBtn = document.getElementById("backgammon-double-button");
  if (!doubleBtn) return;
  const isHumanTurn = !(AppStateBackgammon.mode === "offline-ai" && AppStateBackgammon.turn !== AppStateBackgammon.humanColor);
  doubleBtn.classList.toggle("hidden", !isHumanTurn || !canOfferDoubleBg() || !!AppStateBackgammon.pendingDouble);
}

document.addEventListener("DOMContentLoaded", initBackgammonApp);

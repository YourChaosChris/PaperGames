// daily-challenge.js
// Shared "puzzle of the day" helper for the generated puzzle games
// (Sudoku, Kakuro, Slitherlink, 2048, Nonogram, Killer Sudoku, Calcudoku,
// No Neighbors, Hashi, Skyscrapers, Minesweeper, Lights Out, Crate
// Pusher, Bulls and Cows, and the card, tile, and other logic games). No server involved: a
// small seeded PRNG (mulberry32 - deterministic, tiny, public domain)
// takes the place of Math.random() in each game's own generator, seeded
// from today's UTC date plus the game's own slug, so every player sees
// the exact same puzzle on a given day and a different one tomorrow,
// with nothing to fetch or store server-side.
//
// Each of Sudoku/Kakuro/Slitherlink/2048's core generation functions
// already accepts an optional `rng` parameter (defaulting to
// Math.random when omitted - built that way for this project's own
// deterministic tests), so plugging in makeTodaysRng(slug) instead is a
// one-line change at each game's "start a new game" call site. Nonogram
// is different - it picks a random puzzle from a fixed pool rather than
// generating one - so nonogramIndexForToday() is used there instead of
// makeTodaysRng().

const DailyChallenge = (function () {
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Simple djb2-style string hash - just needs to spread different
  // (slug, date) pairs across the 32-bit seed space, not cryptographic.
  function hashString(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    }
    return h >>> 0;
  }

  // UTC, not local time, so every player worldwide gets the same puzzle
  // at the same moment rather than it changing at each player's own
  // midnight.
  function todayKey() {
    const now = new Date();
    const y = now.getUTCFullYear();
    const m = String(now.getUTCMonth() + 1).padStart(2, "0");
    const d = String(now.getUTCDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function seedForToday(slug) {
    return hashString(slug + ":" + todayKey());
  }

  function markActive(slug, active) {
    try {
      const key = "einkchess_daily_active_" + slug;
      if (active) localStorage.setItem(key, todayKey());
      else localStorage.removeItem(key);
    } catch (e) { /* storage may be unavailable */ }
  }

  function isActive(slug) {
    try { return localStorage.getItem("einkchess_daily_active_" + slug) === todayKey(); }
    catch (e) { return false; }
  }

  function makeTodaysRng(slug) {
    return mulberry32(seedForToday(slug));
  }

  // For Nonogram's fixed puzzle pool: a deterministic index in
  // [0, poolLength) for today, instead of a seeded RNG.
  function nonogramIndexForToday(slug, poolLength) {
    if (!poolLength) return 0;
    const rng = mulberry32(seedForToday(slug));
    return Math.floor(rng() * poolLength);
  }

  return { todayKey, seedForToday, makeTodaysRng, nonogramIndexForToday, markActive, isActive, mulberry32 };
})();

// Has the player done anything in this saved game? Every page saves a game
// as soon as it is visited, so a save alone says nothing. One rule per game,
// read from what that game stores; a finished game counts as not begun.
const DailyStarted = (function () {
  const some = (list) => Array.isArray(list) && list.length > 0;
  const flat = (v) => (Array.isArray(v) ? [].concat.apply([], v.map(flat)) : [v]);
  const any = (grid) => flat(grid || []).some((v) => v && v !== "empty");
  const differs = (a, b) => JSON.stringify(a) !== JSON.stringify(b);
  const moved = (s) => s.moveCount > 0 || !!s.hinted;
  const counted = (s) => s.moves > 0 || some(s.history) || !!s.hinted;
  const region = (s) => moved(s) || differs(s.grid, s.puzzle && s.puzzle.givens);
  const cards = (s) => s.moveCount > 0;
  const rules = {
    sudoku: (s) => moved(s) || differs(s.grid, s.puzzle),
    kakuro: (s) => moved(s) || any(s.playerGrid),
    slitherlink: (s) => moved(s) || any(s.edges && [s.edges.H, s.edges.V]),
    twenty48: (s) => moved(s) && !(s.state && s.state.over),
    nonogram: (s) => moved(s) || any(s.playerGrid),
    killersudoku: region, calcudoku: region, noneighbors: region, linienwaechter: region, futoshiki: region,
    hashi: (s) => moved(s) || any(s.bridgeCounts),
    skyscrapers: (s) => moved(s) || any(s.grid),
    minesweeper: (s) => flat(s.state.cells).some((c) => c.revealed || c.flagged),
    lightswitch: (s) => s.moveCount > 0 || s.hintCount > 0,
    cratepusher: (s) => s.steps > 0 || s.pushes > 0 || some(s.undo),
    bullsandcows: (s) => !s.state.gameOver && (some(s.state.guesses) || (s.currentGuess || []).some((v) => v !== s.currentGuess[0])),
    freecell: cards, klondike: cards, spidersolitaire: cards, pyramidsolitaire: cards, mahjong: cards,
    cake: (s) => !!s.hinted || (s.placed || []).some((v) => v >= 0) || some(s.crosses) || any(s.cluesDone),
    animalsudoku: (s) => !!s.hinted || differs(s.grid, s.puzzle),
    shapesort: (s) => !!s.hasMoved || counted(s),
    linkpairs: (s) => !!s.hinted || some(s.history) || (s.lines || []).some(some),
    tenpairs: (s) => !!s.hinted || some(s.history) || s.state.adds > 0,
    rechengitter: (s) => !!s.hinted || any(s.entries),
    pentomino: (s) => !!s.hinted || some(s.placements),
    glidelanes: (s) => counted(s) || s.misses > 0,
    rings: counted,
    loosen: counted,
    slidepuzzle: (s) => !s.state.solved && (s.state.moves > 0 || s.hints > 0),
    zahlenschritt: (s) => s.state.phase !== "over" && (s.state.phase !== "setup" || some(s.state.mids.b) || some(s.state.mids.w))
  };
  // An unknown game or an unreadable save counts as begun: ask, do not replace.
  return function (slug, saved) {
    if (!saved) return false;
    try { return rules[slug] ? !!rules[slug](saved) : true; } catch (e) { return true; }
  };
})();

if (typeof window !== "undefined") {
  window.DailyChallenge = DailyChallenge;
  // Home links opt in through ?daily=1. A game the player has begun is never
  // replaced unasked; today's puzzle, once begun, simply goes on.
  document.addEventListener("DOMContentLoaded", function () {
    if (!/[?&]daily=1(?:&|$)/.test(window.location.search)) return;
    const slug = window.location.pathname.split("/").pop().replace(/\.html$/, "");
    const saveSlug = slug === "twenty48" ? "2048" : slug;
    const button = document.querySelector('[id^="daily-"][id$="-button"]');
    if (!button || typeof GameStorage === "undefined") return;
    const saved = GameStorage.load("einkchess_save_" + saveSlug);
    if (!DailyStarted(slug, saved)) {
      window.setTimeout(() => button.click(), 0);
      return;
    }
    // Sudoku has always noted the day in the save itself.
    if (DailyChallenge.isActive(slug) || saved.daily === DailyChallenge.todayKey()) return;
    window.setTimeout(() => askDaily(button), 0);
  });

  // The question, inside the page (no browser dialog). The saved game is
  // already on the board behind it, so "go on" only has to close it.
  function askDaily(button) {
    const box = document.createElement("div");
    box.id = "daily-ask";
    box.className = "result-modal-overlay";
    box.innerHTML = '<div class="result-modal daily-ask" role="dialog" aria-modal="true" aria-labelledby="daily-ask-title">' +
      '<div class="result-modal-title" id="daily-ask-title"></div><p class="result-modal-message"></p>' +
      '<div class="result-modal-actions"><button type="button" class="primary" id="daily-ask-continue"></button>' +
      '<button type="button" class="secondary" id="daily-ask-start"></button></div></div>';
    const text = (selector, key, fallback) => {
      const el = box.querySelector(selector);
      el.textContent = fallback;
      if (window.I18n && I18n.setKey) I18n.setKey(el, key);
    };
    text("#daily-ask-title", "daily_ask_title", "Puzzle of the day");
    text("p", "daily_ask_text", "You have begun a game here. If you start the puzzle of the day, that game is gone.");
    text("#daily-ask-continue", "daily_ask_continue", "Continue my game");
    text("#daily-ask-start", "daily_ask_start", "Start puzzle of the day");
    const close = () => {
      box.parentNode.removeChild(box);
      // A reload must not ask again.
      if (window.history && history.replaceState) {
        history.replaceState(null, "", window.location.pathname + window.location.search.replace(/([?&])daily=1(&|$)/, "$1").replace(/[?&]$/, "") + window.location.hash);
      }
    };
    box.querySelector("#daily-ask-continue").addEventListener("click", close);
    box.querySelector("#daily-ask-start").addEventListener("click", () => { close(); button.click(); });
    box.addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Escape") close(); });
    document.body.appendChild(box);
    box.querySelector("#daily-ask-continue").focus();
  }
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = DailyChallenge;
}

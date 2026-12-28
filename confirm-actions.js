// confirm-actions.js
// Shared, zero-per-game-wiring confirmation guard for the two actions
// that can silently throw away a game in progress: resigning, and
// starting a new game over one that's still running. This works from a
// single document-level, capture-phase click listener instead of
// touching every game's own click handler, so a 47th game needs no
// changes here - just the same <script> include every other game
// already has.
//
// "Is a game currently in progress" is read off #resign-button's own
// visibility: every two-player/vs-AI game already shows that button
// only while a game is live and hides it once it's over (see e.g.
// marblepush-app.js's `resignBtn.classList.toggle("hidden", ...gameOver)`),
// so it's already exactly the signal this needs - no new per-game state
// to track. Games without a #resign-button (the solitaire/puzzle games)
// are unaffected: isGameInProgress() then always reads false, so their
// "New game" button behaves exactly as before.
//
// A capture-phase listener on `document` always runs before any
// listener bound directly to the button (registration order only
// decides ordering among listeners on the very same element - it does
// not let a bubble-phase target listener run before a capturing
// ancestor listener), so calling stopPropagation() here reliably stops
// the game's own click handler from running at all when the player
// cancels.
(function () {
  function label(key, fallback) {
    return (window.I18n && typeof I18n.t === "function") ? I18n.t(key) : fallback;
  }

  // A Kindle answers later (browser-compat.js): the click is stopped now
  // and sent again after a yes, this time let through.
  let released = null;

  function guard(e, target, message) {
    if (released === target) return;
    const yes = window.safeConfirm(message, function (answer) {
      if (!answer || !window.safeConfirm.inline) return;
      released = target;
      target.click();
      released = null;
    });
    if (!yes) {
      e.stopPropagation();
      e.preventDefault();
    }
  }

  function isGameInProgress() {
    const btn = document.getElementById("resign-button");
    if (!btn) return false;
    // The button may sit behind "More": judge its row, not the button itself.
    return !btn.classList.contains("hidden") && !!btn.parentElement && btn.parentElement.offsetParent !== null;
  }

  document.addEventListener("click", function (e) {
    const target = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!target) return;
    if (!target.id && !target.hasAttribute("data-confirm")) return;

    // Any other button can ask first by carrying data-confirm="<i18n key>"
    // (Crate Pusher's "Restart level"); the attribute is only present
    // while the question makes sense.
    const confirmKey = target.getAttribute("data-confirm");
    if (confirmKey) {
      guard(e, target, label(confirmKey, "Are you sure?"));
      return;
    }

    if (target.id === "resign-button") {
      guard(e, target, label("resign_confirm_dialog", "Resign this game?"));
      return;
    }

    // Two ways a click can silently start a fresh game over a running one:
    // the configured vs-AI/vs-human "New game" buttons (id^="start-"), and
    // "Offline" mode's button, which - unlike "Offline (vs Computer)" -
    // starts a 2-player game immediately on click rather than revealing a
    // setup form first (see e.g. marblepush-app.js's modeOffline handler).
    //
    // Unlike resigning, starting fresh never gets recorded as a loss -
    // every <game>-app.js's own recordXStatsIfVsAi() is only ever called
    // from win/loss/draw detection and the Resign handler, never from a
    // "start-*" click - so the confirmation says so explicitly, since a
    // player might otherwise avoid restarting a bad game out of a
    // reasonable but mistaken fear that it would count against them.
    const startsGameNow = (target.id.indexOf("start-") === 0 && target.id !== "start-seek-button") || target.id === "mode-offline";
    if (startsGameNow && isGameInProgress()) {
      guard(e, target, label("new_game_confirm_dialog", "Start a new game? Your current game will be lost, but it won't count as a loss in your stats."));
    }
  }, true);
})();

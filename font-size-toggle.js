// font-size-toggle.js
// Self-injecting text-size control, added next to the language picker in
// every page's header - same technique as i18n.js's lang-select and
// game-switcher.js's game picker (injected at runtime rather than
// hand-written into ~150 static pages, so a page added later needs no
// changes here). Tolino's own system-wide font size setting only
// affects its e-book reader, not this app's own web pages, so this is
// this app's own, independent control, remembered per device.

const FontSizeToggle = (function () {
  const KEY = "einkchess_text_size";
  const LEVELS = ["normal", "large", "xlarge"];
  // Task 207: "large" is 125 %, "xlarge" 150 % (base.css).
  const LABELS = { normal: "A 100 %", large: "A+ 125 %", xlarge: "A++ 150 %" };

  function getLevel() {
    try {
      const saved = window.localStorage ? window.localStorage.getItem(KEY) : null;
      if (LEVELS.indexOf(saved) !== -1) return saved;
    } catch (e) { /* storage blocked */ }
    // The apps may set the start value from the device's text size (task 279).
    const start = window.PAPERGAMES_DEFAULT_TEXTSIZE;
    return LEVELS.indexOf(start) !== -1 ? start : "normal";
  }

  // The button that used to live here now lives in the unified Settings
  // menu (settings-menu.js), which calls setLevel() directly - this
  // module keeps only the state and the class application, since that
  // still has to run unconditionally on every page load regardless of
  // whether the user ever opens Settings.
  function apply(level) {
    LEVELS.forEach((l) => document.documentElement.classList.remove("text-size-" + l));
    if (level !== "normal") document.documentElement.classList.add("text-size-" + level);
  }

  function setLevel(level) {
    if (LEVELS.indexOf(level) === -1) return;
    apply(level);
    try {
      if (window.localStorage) window.localStorage.setItem(KEY, level);
    } catch (e) { /* storage unavailable - just don't persist */ }
  }

  function init() {
    apply(getLevel());
  }

  document.addEventListener("DOMContentLoaded", init);

  return { getLevel, setLevel, LEVELS, LABELS };
})();

if (typeof window !== "undefined") {
  window.FontSizeToggle = FontSizeToggle;
}

// high-contrast.js
// Self-injecting high-contrast toggle for low-light e-ink reading
// conditions - same technique as font-size-toggle.js's control (an
// independent, on-device setting, injected at runtime rather than
// hand-written into every page). Bumps a handful of the page's own CSS
// custom properties (background, muted-text color, border thickness,
// board square shades) rather than touching any per-game or
// per-component CSS, since virtually every card, button and board grid
// line in this app already draws from those same shared tokens.

const HighContrast = (function () {
  const KEY = "einkchess_high_contrast";

  function isEnabled() {
    try {
      return !!(window.localStorage && window.localStorage.getItem(KEY) === "1");
    } catch (e) {
      return false;
    }
  }

  // The button that used to live here now lives in the unified Settings
  // menu (settings-menu.js), which calls setEnabled() directly - this
  // module keeps only the state and the class application, since that
  // still has to run unconditionally on every page load regardless of
  // whether the user ever opens Settings.
  function apply(enabled) {
    document.documentElement.classList.toggle("high-contrast", enabled);
    // High contrast wins over the colour look (task 278).
    if (window.Theme) window.Theme.apply();
  }

  function setEnabled(enabled) {
    apply(enabled);
    try {
      if (window.localStorage) window.localStorage.setItem(KEY, enabled ? "1" : "0");
    } catch (e) { /* storage unavailable - just don't persist */ }
  }

  function toggle() {
    setEnabled(!isEnabled());
  }

  function init() {
    apply(isEnabled());
  }

  document.addEventListener("DOMContentLoaded", init);

  return { isEnabled, setEnabled, toggle };
})();

if (typeof window !== "undefined") {
  window.HighContrast = HighContrast;
}

// App mode and colour theme (task 186). The app wrappers set
// window.PAPERGAMES_APP = "ios" or "android" before the page loads; "?app=ios" does the
// same for tests (remembered for the browser tab only). In app mode the
// donation link is hidden (class app-ios, see base.css .web-only) and the
// cream theme is the default. On the website white stays the default.
const Theme = (function () {
  const KEY = "papergames_theme";
  const APP_KEY = "papergames_app_mode";

  function isApp() {
    try {
      if (window.PAPERGAMES_APP === "ios" || window.PAPERGAMES_APP === "android") return true;
      if (/[?&]app=ios(?:&|$)/.test(window.location.search)) {
        try { window.sessionStorage.setItem(APP_KEY, "ios"); } catch (e) { /* ignore */ }
        return true;
      }
      return window.sessionStorage.getItem(APP_KEY) === "ios";
    } catch (e) {
      return false;
    }
  }

  function get() {
    try {
      const v = window.localStorage.getItem(KEY);
      if (v === "cream" || v === "white") return v;
    } catch (e) { /* ignore */ }
    return isApp() ? "cream" : "white";
  }

  // Look (task 278): "paper" (black and white, the default) or "color".
  // Light or dark in colour follows the device. High contrast wins, and the
  // cream background belongs to paper.
  const LOOK_KEY = "papergames_look";
  const dark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function getLook() {
    let v = null;
    try { v = window.localStorage.getItem(LOOK_KEY); } catch (e) { /* blocked */ }
    if (v === "color" || v === "paper") return v;
    // The apps may set the start value (task 279); the website stays on paper.
    return window.PAPERGAMES_DEFAULT_LOOK === "color" ? "color" : "paper";
  }

  function apply() {
    const root = document.documentElement;
    if (!root) return;
    let contrast = false;
    try { contrast = window.localStorage.getItem("einkchess_high_contrast") === "1"; } catch (e) { /* ignore */ }
    const color = getLook() === "color" && !contrast;
    root.classList.toggle("app-ios", isApp());
    root.classList.toggle("theme-color", color);
    root.classList.toggle("theme-dark", color && !!dark && dark.matches);
    root.classList.toggle("theme-cream", !color && get() === "cream");
  }

  function setLook(v) {
    if (v !== "paper" && v !== "color") return;
    try { window.localStorage.setItem(LOOK_KEY, v); } catch (e) { /* not remembered */ }
    apply();
  }

  if (dark && dark.addEventListener) dark.addEventListener("change", apply);

  function set(v) {
    if (v !== "cream" && v !== "white") return;
    try { window.localStorage.setItem(KEY, v); } catch (e) { /* not remembered */ }
    apply();
  }

  apply();
  return { isApp: isApp, get: get, set: set, getLook: getLook, setLook: setLook, apply: apply };
})();

if (typeof window !== "undefined") window.Theme = Theme;

// Card backs, free for everyone; chosen in the settings menu. The storage key
// keeps its old name so a choice made earlier stays.
const CardBacks = (function () {
  const KEY = "papergames_store_card_back";
  const LIST = ["lines", "dots", "check", "waves"];

  function get() {
    let v = null;
    try { v = window.localStorage.getItem(KEY); } catch (e) { /* blocked */ }
    return LIST.indexOf(v) !== -1 ? v : "lines";
  }

  function apply() {
    const root = typeof document !== "undefined" && document.documentElement;
    if (!root) return;
    const v = get();
    if (v === "lines") root.removeAttribute("data-pg-back");
    else root.setAttribute("data-pg-back", v);
  }

  function set(v) {
    if (LIST.indexOf(v) === -1) return;
    try { window.localStorage.setItem(KEY, v); } catch (e) { /* blocked */ }
    apply();
  }

  apply();
  return { LIST: LIST, get: get, set: set };
})();

if (typeof window !== "undefined") window.CardBacks = CardBacks;

// Store apps (task 241): the app build sets window.PAPERGAMES_STORE = 1
// before the page loads; only then is the purchase code loaded (store.js
// with its placeholder connection store-bridge.js). The website never sets
// it, loads nothing more and shows no purchase button.
if (typeof window !== "undefined" && window.PAPERGAMES_STORE === 1 && !window.PGStore &&
    typeof document !== "undefined" && document.readyState === "loading") {
  document.write('<script src="store-bridge.js"><\/script><script src="store.js"><\/script>');
}

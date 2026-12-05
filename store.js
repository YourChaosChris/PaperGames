// store.js (task 241)
// The one place for tips and the supporter pack of the store apps. Every
// purchase goes through PGStore.buy(); no other file may sell anything.
//
// Web and apps are kept apart by one switch: the app build sets
// window.PAPERGAMES_STORE = 1 before a page loads (like window.PAPERGAMES_APP
// in the iOS wrapper). Only then does high-contrast.js load this file and
// store-bridge.js. The website on GitHub Pages never sets it, so it shows no
// purchase button and no hint and stays exactly as before.
//
// The products: three tips (they only say thank you) and the supporter pack
// (bought once). The pack holds extras nobody needs to play: more card
// backs, a letters motif for Pairs and a badge on the stats page. No game,
// level, hint or feature is ever locked.
//
// At most one calm hint, on the home page only (never during a game): after
// 20 finished games, then at the earliest 30 days and another 20 games
// later; it can be closed and supporters never see it.

const PGStore = (function () {
  const PRODUCTS = [
    { id: "tip_small", kind: "tip", price: 1.99, key: "support_tip_small" },
    { id: "tip_medium", kind: "tip", price: 4.99, key: "support_tip_medium" },
    { id: "tip_large", kind: "tip", price: 9.99, key: "support_tip_large" },
    // Placeholder price; the real one comes from the store.
    { id: "supporter", kind: "pack", price: 4.99, key: "support_pack_buy" }
  ];
  const KEY_SUPPORTER = "papergames_store_supporter";
  const KEY_FINISHED = "papergames_store_finished";
  const KEY_HINT = "papergames_store_hint_at";
  const KEY_BACK = "papergames_store_card_back";
  const HINT_AFTER = 20;
  const HINT_PAUSE_MS = 30 * 24 * 60 * 60 * 1000;
  const BACKS = ["lines", "dots", "check", "waves"];
  // Games that are not in the store apps yet (task 248): their distance to
  // a commercial game is not `ok` yet (RECHTSCHECK point 11, task 247). The
  // one list for the apps: home page, game menu, links and direct calls.
  // When a game is cleared, its entry goes - nothing else changes.
  // teufelsieben is in the apps as "Number Dare" (key game_teufelsieben_store,
  // task 247); only the name was close to a commercial game.
  // cake is in the apps since rules 4 (crumb trail, task 247, check ok).
  // cardduel is in the apps since 05.12.2026 (rules 4, check "knapp",
  // risk accepted by Christopher).
  const HIDDEN_GAMES = [];

  // The apps are called CalmGames, the website stays PaperGames (task 250).
  // Always the full name, never "Calm" alone.
  const APP_NAME = "CalmGames";
  // Website-only pages: calm.html sells "calm play" - not in the apps (it
  // would sound like relaxation, task 250 rule 2).
  const HIDDEN_PAGES = ["calm"];

  function enabled() {
    return typeof window !== "undefined" && window.PAPERGAMES_STORE === 1;
  }

  function get(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }

  function set(key, value) {
    try {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, String(value));
    } catch (e) { /* storage full or blocked: nothing to do */ }
  }

  function bridge() {
    return (typeof window !== "undefined" && window.PGStoreBridge) || null;
  }

  function product(id) {
    return PRODUCTS.filter((p) => p.id === id)[0] || null;
  }

  function isSupporter() {
    return enabled() && get(KEY_SUPPORTER) === "1";
  }

  function lang() {
    return (window.I18n && typeof I18n.getLang === "function") ? I18n.getLang() : "en";
  }

  function placeholderPrices() {
    const out = {};
    PRODUCTS.forEach((p) => {
      let text;
      try {
        text = new Intl.NumberFormat(lang(), { style: "currency", currency: "EUR" }).format(p.price);
      } catch (e) {
        text = p.price.toFixed(2) + " EUR";
      }
      out[p.id] = text;
    });
    return out;
  }

  // Prices as text, from the store when connected, else the placeholders.
  function prices() {
    const b = bridge();
    const fallback = placeholderPrices();
    if (!enabled() || !b) return Promise.resolve(fallback);
    return Promise.resolve(b.prices()).then((p) => Object.assign({}, fallback, p || {})).catch(() => fallback);
  }

  function buy(id) {
    const b = bridge();
    if (!enabled() || !b || !product(id)) return Promise.resolve({ ok: false, reason: "unavailable" });
    return Promise.resolve(b.buy(id)).then((r) => {
      if (!r || !r.ok) return { ok: false, reason: (r && r.reason) || "failed" };
      if (id === "supporter") set(KEY_SUPPORTER, "1");
      return { ok: true };
    }).catch(() => ({ ok: false, reason: "failed" }));
  }

  // Asks the store for earlier purchases. A missing supporter pack in the
  // answer never takes the extras away again.
  function restore() {
    const b = bridge();
    if (!enabled() || !b) return Promise.resolve([]);
    return Promise.resolve(b.restore()).then((list) => {
      const owned = Array.isArray(list) ? list.filter((id) => product(id)) : [];
      if (owned.indexOf("supporter") !== -1) set(KEY_SUPPORTER, "1");
      return owned;
    }).catch(() => []);
  }

  // The hint rule as a pure function (tested in tests/store-core.js).
  function hintDue(finished, lastShown, now, supporter) {
    if (supporter) return false;
    if (!(finished >= HINT_AFTER)) return false;
    if (lastShown && now - lastShown < HINT_PAUSE_MS) return false;
    return true;
  }

  function noteFinished() {
    if (!enabled()) return;
    set(KEY_FINISHED, (parseInt(get(KEY_FINISHED), 10) || 0) + 1);
  }

  function cardBack() {
    const v = get(KEY_BACK);
    return isSupporter() && BACKS.indexOf(v) !== -1 ? v : "lines";
  }

  function setCardBack(v) {
    if (!isSupporter() || BACKS.indexOf(v) === -1) return;
    set(KEY_BACK, v === "lines" ? null : v);
    applyCardBack();
  }

  function applyCardBack() {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    if (!root) return;
    const v = cardBack();
    if (v === "lines") root.removeAttribute("data-pg-back");
    else root.setAttribute("data-pg-back", v);
  }

  // ---- Pairs: the letters motif (18 capital letters) ----
  const LETTERS = "ABCDEFGHJKLMNPRSTU".split("");
  const PairsLetters = {
    NAMES: LETTERS.map((c) => c.toLowerCase()),
    LABELS: LETTERS.reduce((o, c) => { o[c.toLowerCase()] = c; return o; }, {}),
    svg(n) {
      const c = LETTERS[n % LETTERS.length];
      return '<svg class="pairs-symbol" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
        '<text x="20" y="31" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-size="30" font-weight="bold" fill="#141413">' + c + "</text></svg>";
    }
  };

  function addPairsMotif() {
    if (typeof PAIRS_MOTIFS === "undefined" || !isSupporter()) return;
    window.PairsLetters = PairsLetters;
    PAIRS_MOTIFS.letters = { lib: "PairsLetters", labels: null };
    const select = document.getElementById("pairs-motif");
    if (select && !select.querySelector('option[value="letters"]')) {
      const opt = document.createElement("option");
      opt.value = "letters";
      if (window.I18n) I18n.setKey(opt, "pairs_motif_letters");
      else opt.textContent = "Letters";
      select.appendChild(opt);
    }
  }

  // ---- small DOM helpers ----
  function el(tag, attrs, key) {
    const node = document.createElement(tag);
    Object.keys(attrs || {}).forEach((a) => node.setAttribute(a, attrs[a]));
    if (key) {
      if (window.I18n && typeof I18n.setKey === "function") I18n.setKey(node, key);
      else node.setAttribute("data-i18n", key);
    }
    return node;
  }

  function supportLink(id) {
    const a = el("a", { href: "support.html", id: id, "class": "store-support-link" }, "footer_support");
    return a;
  }

  // ---- links: footer, about page, settings ----
  function decorateLinks() {
    document.querySelectorAll('a[data-i18n="footer_support"]').forEach((a) => { a.href = "support.html"; });
    const footer = document.querySelector(".site-footer");
    if (footer && !footer.querySelector('a[href="support.html"]')) footer.appendChild(supportLink("store-footer-link"));
    // The about page's outside donation link is for the website only.
    document.querySelectorAll(".about-donate").forEach((d) => {
      d.classList.add("hidden");
      if (!document.getElementById("store-about-link")) {
        const p = el("p", {});
        p.appendChild(supportLink("store-about-link"));
        d.parentNode.insertBefore(p, d);
      }
    });
  }

  function decorateSettings(overlay) {
    if (!enabled() || !overlay || overlay.querySelector("#store-settings-link")) return;
    const modal = overlay.querySelector(".settings-modal") || overlay;
    const section = el("section", { "class": "settings-section" });
    const p = el("p", {});
    p.appendChild(supportLink("store-settings-link"));
    section.appendChild(p);
    modal.appendChild(section);
  }

  // ---- home page hint ----
  function isHome() {
    return !!document.getElementById("home-surprise-button");
  }

  function showHint() {
    const now = Date.now();
    const finished = parseInt(get(KEY_FINISHED), 10) || 0;
    const last = parseInt(get(KEY_HINT), 10) || 0;
    if (!hintDue(finished, last, now, isSupporter())) return;
    const main = document.querySelector("main");
    if (!main || document.getElementById("store-hint")) return;
    set(KEY_HINT, now);
    set(KEY_FINISHED, 0);
    const box = el("aside", { id: "store-hint", "class": "store-hint", role: "note" });
    box.appendChild(el("p", {}, "support_hint_text"));
    const row = el("p", { "class": "store-hint-actions" });
    row.appendChild(el("a", { href: "support.html", "class": "store-hint-more" }, "support_hint_more"));
    const close = el("button", { type: "button", "class": "secondary small store-hint-close" }, "support_hint_close");
    close.addEventListener("click", () => box.remove());
    row.appendChild(close);
    box.appendChild(row);
    main.insertBefore(box, main.firstChild);
  }

  // ---- stats page badge ----
  function showBadge() {
    if (!isSupporter() || document.getElementById("store-badge")) return;
    const page = document.querySelector(".content-page") || document.querySelector("main");
    if (!page) return;
    const badge = el("p", { id: "store-badge", "class": "store-badge" }, "stats_supporter_badge");
    const h1 = page.querySelector("h1");
    if (h1 && h1.parentNode === page) page.insertBefore(badge, h1.nextSibling);
    else page.insertBefore(badge, page.firstChild);
  }

  // ---- support page ----
  function renderSupport(root, statusKey) {
    const webNote = document.getElementById("support-web-note");
    if (webNote) webNote.classList.add("hidden");
    root.classList.remove("hidden");
    root.innerHTML = "";
    const status = el("p", { id: "support-status", "class": "status-text", "aria-live": "polite" });

    function say(key) {
      if (window.I18n) I18n.setKey(status, key);
      else status.textContent = key;
    }

    function buyButton(p, priceText) {
      const b = el("button", { type: "button", "class": "store-buy", "data-product": p.id });
      b.appendChild(el("span", {}, p.key));
      const pr = el("span", { "class": "store-price" });
      pr.textContent = " " + priceText;
      b.appendChild(pr);
      b.addEventListener("click", () => {
        b.disabled = true;
        buy(p.id).then((r) => {
          b.disabled = false;
          if (r.ok) {
            say("support_thanks");
            if (p.id === "supporter") renderSupport(root, "support_thanks");
          } else if (r.reason !== "cancelled") {
            say(r.reason === "unavailable" ? "support_unavailable" : "support_failed");
          }
        });
      });
      return b;
    }

    prices().then((pr) => {
      root.appendChild(el("h2", {}, "support_tips_title"));
      const tips = el("div", { "class": "store-buttons" });
      PRODUCTS.filter((p) => p.kind === "tip").forEach((p) => tips.appendChild(buyButton(p, pr[p.id])));
      root.appendChild(tips);

      root.appendChild(el("h2", {}, "support_pack_title"));
      root.appendChild(el("p", {}, "support_pack_desc"));
      const list = el("ul", { "class": "store-extras" });
      ["support_extra_backs", "support_extra_pairs", "support_extra_badge"].forEach((k) => list.appendChild(el("li", {}, k)));
      root.appendChild(list);
      if (isSupporter()) {
        root.appendChild(el("p", { id: "support-owned", "class": "store-owned" }, "support_owned"));
        root.appendChild(renderExtras());
      } else {
        const packRow = el("div", { "class": "store-buttons" });
        packRow.appendChild(buyButton(product("supporter"), pr.supporter));
        root.appendChild(packRow);
      }
      const restoreRow = el("p", {});
      const rb = el("button", { type: "button", "class": "secondary store-restore" }, "support_restore");
      rb.addEventListener("click", () => {
        rb.disabled = true;
        const before = isSupporter();
        restore().then((owned) => {
          rb.disabled = false;
          say(owned.length ? "support_restored" : "support_restore_none");
          if (!before && isSupporter()) renderSupport(root, "support_restored");
        });
      });
      restoreRow.appendChild(rb);
      root.appendChild(restoreRow);
      root.appendChild(status);
      if (statusKey) say(statusKey);
      root.appendChild(el("p", { "class": "store-quillwild" }, "support_quillwild"));
    });
  }

  function renderExtras() {
    const box = el("div", { id: "store-extras-settings", "class": "store-extras-settings" });
    box.appendChild(el("h3", {}, "support_extras_title"));
    const label = el("label", { "for": "store-card-back" }, "support_card_back_label");
    const select = el("select", { id: "store-card-back" });
    BACKS.forEach((v) => {
      const o = el("option", { value: v }, "support_back_" + v);
      select.appendChild(o);
    });
    select.value = cardBack();
    select.addEventListener("change", () => setCardBack(select.value));
    const sample = el("div", { "class": "store-back-sample pc-card pc-card-back", "aria-hidden": "true" });
    box.appendChild(label);
    box.appendChild(select);
    box.appendChild(sample);
    return box;
  }

  function loadCss() {
    if (document.querySelector('link[href="store.css"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "store.css";
    (document.head || document.documentElement).appendChild(link);
  }

  function wrapStats() {
    if (typeof GameStats === "undefined" || GameStats.__store) return;
    const original = GameStats.record;
    GameStats.record = function (game, outcome, opts) {
      original.call(GameStats, game, outcome, opts);
      if (GameStats.GAMES.indexOf(game) !== -1 && /^(win|loss|draw)$/.test(outcome)) noteFinished();
    };
    GameStats.__store = true;
  }

  // Is `slug` (or a page name like "cake-rules.html") hidden in the apps?
  function isHidden(slug) {
    const m = /^([a-z0-9]+)/.exec(String(slug || "").replace(/^.*\//, ""));
    return enabled() && !!m && (HIDDEN_GAMES.indexOf(m[1]) !== -1 || HIDDEN_PAGES.indexOf(m[1]) !== -1);
  }

  // PaperGames -> CalmGames in everything the page shows (text, title,
  // description, alt/aria texts), also for texts drawn later. The about-page
  // note names both on purpose and is left alone.
  function rename() {
    const re = /PaperGames/g;
    const skip = (n) => n.parentElement && n.parentElement.closest("[data-i18n='store_about_note']");
    document.title = document.title.replace(re, APP_NAME);
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (n.nodeValue.indexOf("PaperGames") !== -1 && !skip(n)) n.nodeValue = n.nodeValue.replace(re, APP_NAME);
    }
    document.querySelectorAll("[alt],[aria-label],[title]").forEach((el) => {
      ["alt", "aria-label", "title"].forEach((a) => {
        const v = el.getAttribute(a);
        if (v && v.indexOf("PaperGames") !== -1) el.setAttribute(a, v.replace(re, APP_NAME));
      });
    });
  }

  function aboutNote() {
    const intro = document.querySelector("[data-i18n='about_intro']");
    if (!intro || document.querySelector("[data-i18n='store_about_note']")) return;
    const p = document.createElement("p");
    p.setAttribute("data-i18n", "store_about_note");
    p.textContent = "CalmGames is the app version of the PaperGames website.";
    intro.insertAdjacentElement("afterend", p);
    if (window.I18n) I18n.setKey(p, "store_about_note");
  }

  function watchNames() {
    let busy = false;
    const run = () => {
      if (busy) return;
      busy = true;
      aboutNote();
      rename();
      busy = false;
    };
    run();
    new MutationObserver(run).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // "cake-rules.html" -> "cake".
  function pageSlug() {
    return (location.pathname.split("/").pop() || "").replace(/\.html$/, "").replace(/-(rules|history)$/, "");
  }

  // Pages of a hidden game are not reachable in the apps: back to the home
  // page; links to them disappear (timeline, related games, footers).
  function hideGames() {
    if (isHidden(pageSlug())) { location.replace("index.html"); return; }
    document.querySelectorAll("a[href]").forEach((a) => {
      const href = (a.getAttribute("href") || "").split(/[?#]/)[0];
      if (!/\.html$/.test(href) || /^[a-z]+:/i.test(href) || !isHidden(href.replace(/\.html$/, "").replace(/-(rules|history)$/, ""))) return;
      const item = a.closest("li") || a;
      item.classList.add("hidden");
      item.setAttribute("hidden", "");
    });
  }

  function init() {
    if (!enabled()) return;
    hideGames();
    watchNames();
    wrapStats();
    addPairsMotif();
    decorateLinks();
    const support = document.getElementById("support-store");
    if (support) renderSupport(support);
    if (document.getElementById("stats-body")) showBadge();
    if (isHome()) showHint();
  }

  if (enabled() && typeof document !== "undefined") {
    loadCss();
    document.documentElement.classList.add("pg-store");
    // A hidden game's page leaves before anything is drawn.
    if (isHidden(pageSlug())) location.replace("index.html");
    applyCardBack();
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }

  return {
    PRODUCTS, HINT_AFTER, HINT_PAUSE_MS, BACKS, HIDDEN_GAMES, HIDDEN_PAGES, APP_NAME, isHidden,
    enabled, isSupporter, prices, buy, restore, hintDue, noteFinished,
    cardBack, setCardBack, decorateSettings, PairsLetters
  };
})();

if (typeof window !== "undefined") window.PGStore = PGStore;
if (typeof module !== "undefined" && module.exports) module.exports = PGStore;

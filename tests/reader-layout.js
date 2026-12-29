// Phones, tablets and 7 inch e-readers: no text under 14 px, no tap area under
// 44 px, rows on the start page aligned, no sideways scroll, no animation.
// REPORT=1 lists every finding per page instead of the first few.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:8010/";
const SIZES = [
  { n: "360", width: 360, height: 740, look: "color" },
  { n: "412", width: 412, height: 915, look: "color" },
  { n: "768", width: 768, height: 1024, look: "color" },
  { n: "7inch", width: 632, height: 840, look: "paper" },
  { n: "360 high contrast", width: 360, height: 740, look: "color", contrast: true },
  { n: "360 high contrast paper", width: 360, height: 740, look: "paper", contrast: true },
  { n: "1280 high contrast", width: 1280, height: 800, look: "color", contrast: true }
];
const PAGES = ["index", "games", "games-cards", "games-favorites", "history", "stats", "guide", "romme", "sudoku", "skat", "chess", "seega"];
const SETTINGS_ON = ["index", "romme"];

function measure() {
  const out = [];
  const seen = (el) => {
    const r = el.getBoundingClientRect(), s = getComputedStyle(el);
    return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && s.opacity !== "0" && !el.closest("[aria-hidden='true'], .sr-only, .visually-hidden");
  };
  const name = (el) => el.tagName.toLowerCase() + (el.id ? "#" + el.id : el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/)[0] : "");
  // The board and the cards draw their own marks; their size follows the board.
  const drawn = "#board-container, #board-section svg, .pc-card, .playing-card, .game-select-icon-svg, .category-tile-icon, svg";
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t; (t = walk.nextNode());) {
    const el = t.parentElement;
    if (!t.textContent.trim() || !el || el.closest(drawn) || el.closest("script, style, noscript") || !seen(el)) continue;
    const size = parseFloat(getComputedStyle(el).fontSize);
    if (size < 13.9) out.push("small text " + size.toFixed(1) + " px " + name(el) + " \"" + t.textContent.trim().slice(0, 30) + "\"");
  }
  for (const el of document.querySelectorAll("a[href], button, select, input:not([type=hidden]), summary")) {
    if (!seen(el) || el.closest("#board-container, .pc-card")) continue;
    // Links inside a running sentence are part of the text, not buttons.
    if (el.tagName === "A" && el.parentElement.matches("p, li, td") && el.parentElement.textContent.trim().length > el.textContent.trim().length + 3) continue;
    const box = (el.matches("input[type=checkbox], input[type=radio]") && el.closest("label")) || el;
    const r = box.getBoundingClientRect();
    if (r.height < 43.5 || r.width < 43.5) out.push("small target " + Math.round(r.width) + "x" + Math.round(r.height) + " " + name(el) + " \"" + (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30) + "\"");
  }
  // A visible frame keeps 12 px between itself and the words.
  for (const el of document.querySelectorAll("button, select, a.primary, a.secondary")) {
    if (!seen(el) || el.closest("#board-container, .pc-card, .square, .number-pad, [id$='-board'], [id$='-pad']")) continue;
    const s = getComputedStyle(el);
    const framed = s.borderLeftStyle !== "none" && parseFloat(s.borderLeftWidth) > 0 && !/^rgba\(.*, 0\)$|^transparent$/.test(s.borderLeftColor);
    if (!framed || !el.textContent.trim() || el.textContent.trim().length < 3) continue;
    const box = el.getBoundingClientRect();
    let gap;
    if (el.tagName === "SELECT") gap = parseFloat(s.paddingLeft);
    else {
      const range = document.createRange();
      range.selectNodeContents(el);
      gap = 999;
      for (const t of range.getClientRects()) if (t.width > 1) gap = Math.min(gap, t.left - box.left - parseFloat(s.borderLeftWidth), box.right - parseFloat(s.borderRightWidth) - t.right);
    }
    if (gap < 11.5) out.push("text " + Math.round(gap) + " px from the frame " + name(el) + " \"" + el.textContent.trim().slice(0, 30) + "\"");
  }
  // "Show all" stands among the daily puzzles like one of them.
  const daily = [...document.querySelectorAll("#daily-game-links a:not([hidden]), #daily-more")].map((e) => {
    const range = document.createRange(); range.selectNodeContents(e); return range.getBoundingClientRect();
  });
  if (daily.length > 1) {
    const gaps = [], lefts = [];
    daily.forEach((r, i) => {
      if (i && Math.abs(r.top - daily[i - 1].top) < 8) gaps.push(Math.round(r.left - daily[i - 1].right));
      else lefts.push(Math.round(r.left));
    });
    if (Math.max(...gaps) - Math.min(...gaps) > 2) out.push("daily links spaced " + gaps.join("/"));
    if (Math.max(...lefts) - Math.min(...lefts) > 1) out.push("daily links left edges " + lefts.join("/"));
  }
  // No name of a collection breaks inside a word.
  for (const el of document.querySelectorAll(".category-tile-name")) {
    for (const m of el.textContent.matchAll(/[^\s-]+/g)) {
      const range = document.createRange(); range.setStart(el.firstChild, m.index); range.setEnd(el.firstChild, m.index + m[0].length);
      if ([...range.getClientRects()].filter((r) => r.width > 1).length > 1) out.push("word broken " + m[0]);
    }
  }
  // The header is one line: the settings button stays beside the name.
  const title = document.querySelector(".app-title-link"), menu = document.getElementById("settings-menu-button");
  if (title && menu && seen(title) && seen(menu)) {
    const a = title.getBoundingClientRect(), b = menu.getBoundingClientRect();
    if (b.top >= a.bottom) out.push("header wraps onto two lines");
  }
  // A frame at the very top is not cut off.
  for (const el of document.querySelectorAll(".app-header button, .app-header select")) {
    if (seen(el) && el.getBoundingClientRect().top < 6) out.push("frame " + Math.round(el.getBoundingClientRect().top) + " px from the top " + name(el));
  }
  for (const row of document.querySelectorAll("#continue-grid .game-select-item, #favorites-grid .game-select-item")) {
    if (!row.offsetHeight) continue;
    const mid = (e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2; };
    const title = row.querySelector(".game-select-title"), star = row.querySelector(".favorite-toggle"), link = row.querySelector("a");
    if (Math.abs(mid(title) - mid(star)) > 4) out.push("row not aligned " + row.dataset.slug);
    if (row.offsetHeight > 72) out.push("row " + row.offsetHeight + " px high " + row.dataset.slug);
    if (!link || !link.contains(title) || link.getBoundingClientRect().height < 43.5) out.push("row does not open its game " + row.dataset.slug);
  }
  const hero = [...document.querySelectorAll(".home-hero-short > *, .home-hero-actions")].filter((e) => e.offsetHeight);
  const status = document.getElementById("offline-status"), actions = document.querySelector(".home-hero-actions");
  if (hero.length && status && status.offsetHeight && actions && actions.getBoundingClientRect().top - status.getBoundingClientRect().bottom < 8) out.push("offline line sticks to the button");
  if (document.documentElement.scrollWidth > window.innerWidth) out.push("scrolls sideways " + document.documentElement.scrollWidth);
  if (document.getAnimations().length) out.push("animation running");
  return out;
}

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  let fails = 0, checked = 0;
  for (const s of SIZES) {
    const context = await browser.newContext({ viewport: { width: s.width, height: s.height }, hasTouch: true, serviceWorkers: "block" });
    await context.addInitScript(([look, contrast]) => {
      if (contrast) localStorage.setItem("einkchess_high_contrast", "1");
      localStorage.setItem("einkchess_lang", "de");
      localStorage.setItem("papergames_look", look);
      localStorage.setItem("einkchess_favorites", JSON.stringify(["chess", "hex"]));
      for (const g of ["skat", "sudoku", "romme"]) if (!localStorage.getItem("einkchess_save_" + g)) localStorage.setItem("einkchess_save_" + g, "{}");
    }, [s.look, !!s.contrast]);
    const page = await context.newPage();
    page.on("pageerror", (e) => { fails++; console.log("FAIL " + s.n + " page error: " + e.message); });
    for (const name of PAGES) {
      for (const open of SETTINGS_ON.includes(name) ? [false, true] : [false]) {
        await page.goto(BASE + name + ".html", { waitUntil: "load" });
        await page.waitForTimeout(500);
        if (open) {
          const toggle = page.locator("#settings-toggle, #menu-toggle, .settings-toggle").first();
          if (!(await toggle.count()) || !(await toggle.isVisible())) continue;
          await toggle.click();
          await page.waitForTimeout(300);
        }
        const found = [...new Set(await page.evaluate(measure))];
        checked++;
        if (found.length) {
          fails += found.length;
          console.log("FAIL " + s.n + " " + name + (open ? " (settings)" : "") + ": " + found.length);
          for (const f of process.env.REPORT ? found : found.slice(0, 4)) console.log("  " + f);
        }
      }
    }
    await context.close();
  }
  await browser.close();
  console.log("=== READER LAYOUT: " + checked + " pages, " + fails + " finding(s) ===");
  process.exit(fails ? 1 : 0);
})();

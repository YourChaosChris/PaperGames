#!/usr/bin/env node
// Smoke every catalog game page: new game, board interaction, persistence,
// responsive width, and English/German translated text.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const ROOT = path.join(__dirname, "..");
const requested = process.env.GAMES ? new Set(process.env.GAMES.split(",").map((s) => s.trim()).filter(Boolean)) : null;
const source = fs.readFileSync(path.join(ROOT, "games-catalog.js"), "utf8");
const slugs = [...source.matchAll(/\bslug:\s*["']([^"']+)["']/g)].map((m) => m[1])
  .filter((slug, i, all) => all.indexOf(slug) === i && fs.existsSync(path.join(ROOT, slug + ".html")))
  .filter((slug) => !requested || requested.has(slug));

// A few pages use their established short prefix instead of the full slug in
// the start button ID. Keep these exceptions explicit as page flows evolve.
const START_BUTTONS = {
  chess: "#start-ai-game",
  differences: "#start-df-game", hanoi: "#start-hanoi-game", tangram: "#start-tg-game",
  matches: "#start-mt-game", poker: "#start-pk-game", gipfelwurf: "#start-gw-game",
  tenpairs: "#start-tp-game", pentomino: "#start-pt-game", irrgarten: "#start-ig-game",
  sternjagd: "#start-sj-game", wuerfelspur: "#start-wuerfelspur-game"
};

const failures = [];
function fail(slug, check, detail) {
  const line = `${slug} | ${check}${detail ? ` | ${String(detail).replace(/[\r\n]+/g, " ").slice(0, 180)}` : ""}`;
  failures.push(line);
  console.log("FAIL " + line);
}
(async () => {
  if (!slugs.length) {
    console.log("all-games-smoke: no matching catalog game pages");
    process.exit(1);
  }
  const browser = await chromium.launch();
  for (const slug of slugs) {
    const context = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: "block" });
    const page = await context.newPage();
    let errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("dialog", (dialog) => dialog.accept());
    const checkErrors = (label) => {
      if (errors.length) fail(slug, label + " page errors", errors.join(" | "));
      errors = [];
    };
    try {
      await page.goto(`${BASE}${slug}.html?lang=en`, { waitUntil: "load" });
      await page.waitForTimeout(500);
      checkErrors("load");

      // Start through the page's actual control. Controls are sometimes in
      // the collapsed menu on narrow screens; direct-start pages expose a
      // New game control beside/above the already playable board.
      let startSelector = START_BUTTONS[slug];
      if (!startSelector) {
        startSelector = await page.evaluate(() => {
          const candidates = Array.from(document.querySelectorAll("button, input[type=button], [role=button]"));
          const matches = candidates.filter((e) => /start|new[-_ ]?game|direct-new-game/i.test((e.id || "") + " " + (e.getAttribute("aria-label") || "") + " " + (e.textContent || "")));
          return matches[0] ? (matches[0].id ? `#${CSS.escape(matches[0].id)}` : null) : null;
        });
      }
      if (startSelector) {
        if (!(await page.locator(startSelector).isVisible().catch(() => false))) {
          const menu = page.locator("#menu-toggle");
          if (await menu.count() && await menu.isVisible().catch(() => false)) await menu.click();
        }
        try { await page.locator(startSelector).click({ timeout: 5000 }); }
        catch (e) { fail(slug, "start new game", e.message); }
      } else {
        fail(slug, "start new game", "no visible start/new-game control found");
      }
      await page.waitForTimeout(300);
      checkErrors("start");

      const board = page.locator("#board-container, #game-board, #board, [data-game-board]").first();
      const boardInfo = await page.evaluate(() => {
        const shown = (el) => { if (!el) return false; const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.display !== "none" && s.visibility !== "hidden"; };
        const selectors = ["#board-container", "#game-board", "#board", "[data-game-board]"];
        const b = selectors.map((s) => document.querySelector(s)).find(Boolean);
        return { exists: !!b && shown(b), content: !!b && Array.from(b.querySelectorAll("*")).some(shown), overflow: document.documentElement.scrollWidth - innerWidth };
      });
      if (!boardInfo.exists || !boardInfo.content) fail(slug, "board visible and non-empty", JSON.stringify(boardInfo));
      if (boardInfo.overflow > 0) fail(slug, "no sideways scroll at 360", boardInfo.overflow);

      // Tap the game itself: a control on the board or, for games that play
      // on a table or with a roll button, elsewhere in the game area. Never
      // "How does this work?" or the new game / undo / hint row. The control
      // has to be reachable at its centre.
      const findTap = () => page.waitForFunction(() => {
        const controls = "button,input,select,[role=button],[tabindex]:not([tabindex='-1']),[onclick]";
        const skip = ".howto,.howto-bar,#direct-new-game-button,.direct-new-game-button,#undo-btn,.hint-btn,.more-actions,.rare-action";
        const usable = (e) => {
          const s = getComputedStyle(e);
          if (e.closest(skip) || e.disabled || e.getAttribute("aria-disabled") === "true") return false;
          if (!e.matches(controls) && !(s.cursor === "pointer" && getComputedStyle(e.parentElement).cursor !== "pointer")) return false;
          if (s.visibility === "hidden" || !e.getBoundingClientRect().width) return false;
          e.scrollIntoView({ block: "center" });
          const r = e.getBoundingClientRect(), top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
          return !!top && (e === top || e.contains(top));
        };
        for (const sel of ["#board-container, #game-board, #board, [data-game-board]", "#board-section"]) {
          const root = document.querySelector(sel);
          const el = root && Array.from(root.querySelectorAll("*")).find(usable);
          if (el) { el.setAttribute("data-smoke-tap", ""); return true; }
        }
        return false;
      }, null, { timeout: 15000 }).then(() => true, () => false);
      let found = await findTap();
      // Skat: with certain deals everybody passes before you act; then only
      // "New game" is left. Deal again, as a player would.
      for (let deal = 0; !found && slug === "skat" && deal < 3; deal++) {
        await page.locator("#sk-next, #direct-new-game-button").first().click();
        await page.waitForTimeout(2000);
        found = await findTap();
      }
      if (!found) fail(slug, "tap enabled board element", "no clickable board element found");
      else {
        // A real tap at the centre: a horizontal SVG line has no height, so
        // locator.click() would call it invisible although a finger hits it.
        try {
          const p = await page.locator("[data-smoke-tap]").evaluate((e) => { e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
          await page.mouse.click(p.x, p.y);
        }
        catch (e) { fail(slug, "tap enabled board element", e.message); }
      }
      checkErrors("tap");

      const saveKey = `einkchess_save_${slug}`;
      const beforeReload = await page.evaluate((key) => ({ raw: localStorage.getItem(key) }), saveKey);
      await page.reload({ waitUntil: "load" });
      await page.waitForTimeout(300);
      checkErrors("reload");
      const reloadInfo = await page.evaluate((key) => {
        const shown = (el) => { if (!el) return false; const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.display !== "none" && s.visibility !== "hidden"; };
        const raw = localStorage.getItem(key);
        let valid = true;
        if (raw !== null) { try { JSON.parse(raw); } catch (_) { valid = false; } }
        const b = document.querySelector("#board-container, #game-board, #board, [data-game-board]");
        return { hasSave: raw !== null, valid, board: !!b && shown(b) && Array.from(b.querySelectorAll("*")).some(shown) };
      }, saveKey);
      if (reloadInfo.hasSave && !reloadInfo.valid) fail(slug, "saved JSON parses after reload");
      if (beforeReload.raw !== null && !reloadInfo.board) fail(slug, "saved board shown after reload");

      await page.setViewportSize({ width: 600, height: 740 });
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (wide > 0) fail(slug, "no sideways scroll at 600", wide);

      // Check rendered visible text, not markup or hidden translation data.
      for (const lang of ["en", "de"]) {
        await page.goto(`${BASE}${slug}.html?lang=${lang}`, { waitUntil: "load" });
        await page.waitForTimeout(150);
        const rawKeys = await page.evaluate(() => {
          const shown = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden"; };
          const text = Array.from(document.querySelectorAll("body *")).filter(shown).map((e) => e.childElementCount ? "" : e.textContent || "").join(" ");
          return text.match(/\b[a-z][a-z0-9]*(?:_[a-z0-9]+){2,}\b/g) || [];
        });
        if (rawKeys.length) fail(slug, `raw i18n keys visible (${lang})`, [...new Set(rawKeys)].slice(0, 5).join(", "));
        checkErrors(`lang=${lang}`);
      }
    } catch (e) {
      fail(slug, "unexpected smoke error", e.message);
      checkErrors("unexpected error");
    }
    await context.close();
  }
  await browser.close();
  console.log(`all-games-smoke: ${slugs.length} game(s), ${failures.length} failure(s)`);
  process.exit(failures.length ? 1 : 0);
})();

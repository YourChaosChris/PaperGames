#!/usr/bin/env node
// Colour look (task 278): Settings > Display "Paper / Colour".
//   - Paper is the default and unchanged; no theme class without the choice.
//   - Colour adds theme-color; a dark system adds theme-dark; high contrast wins.
//   - The choice is made in the settings menu and remembered.
//   - No sideways scrolling at 360 and 600 px, buttons of the frame >= 44 px.
//   - Reduced motion: no transitions. The "Rules" label sits in the middle.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) fails.push(name); };
const PAGES = ["checkers", "chess", "sudoku", "klondike", "pegsolitaire", "reversi", "gomoku", "domino", "mahjong", "kakuro"];

(async () => {
  const browser = await chromium.launch();
  async function open(file, width, store, scheme, motion) {
    const context = await browser.newContext({ viewport: { width: width, height: 800 }, colorScheme: scheme || "light",
      reducedMotion: motion || "no-preference", serviceWorkers: "block" });
    await context.addInitScript((s) => { if (!sessionStorage.getItem("seeded")) { for (const k in s) localStorage.setItem(k, s[k]); sessionStorage.setItem("seeded", "1"); } }, store || {});
    const page = await context.newPage();
    page.on("pageerror", (e) => fails.push(file + ": " + e.message));
    await page.goto(BASE + file + ".html?lang=de", { waitUntil: "load" });
    return page;
  }
  const info = (page) => page.evaluate(() => ({ cls: document.documentElement.className,
    bg: getComputedStyle(document.body).backgroundColor, over: document.documentElement.scrollWidth - innerWidth }));

  let p = await open("checkers", 360);
  let i = await info(p);
  check("default is paper", !/theme-(color|dark)/.test(i.cls));
  check("paper background unchanged", i.bg === "rgb(245, 245, 245)");
  if (!(await p.isVisible("#settings-menu-button"))) await p.click("#menu-toggle");
  await p.click("#settings-menu-button");
  check("menu offers colour", await p.isVisible('[data-look="color"]'));
  await p.click('[data-look="color"]').catch(() => {});
  i = await info(p);
  check("choosing colour applies at once", /theme-color/.test(i.cls));
  check("cream choice hidden in colour", !(await p.isVisible('[data-theme="cream"]')));
  await p.reload();
  check("colour is remembered", /theme-color/.test((await info(p)).cls));
  await p.context().close();

  p = await open("checkers", 360, { papergames_look: "color" }, "dark");
  i = await info(p);
  check("dark follows the system", /theme-dark/.test(i.cls) && i.bg === "rgb(25, 26, 23)");
  check("dark: picker arrow is light", await p.evaluate(() => getComputedStyle(document.querySelector(".game-select")).backgroundImage.indexOf("eeeee6") !== -1));
  await p.emulateMedia({ colorScheme: "light" });
  await p.waitForTimeout(100);
  check("back to light without reload", !/theme-dark/.test((await info(p)).cls));
  await p.context().close();

  p = await open("checkers", 360, { papergames_look: "color", einkchess_high_contrast: "1" }, "dark");
  check("high contrast wins", !/theme-(color|dark)/.test((await info(p)).cls));
  await p.context().close();

  p = await open("checkers", 360, { papergames_look: "color", papergames_theme: "cream" });
  i = await info(p);
  check("cream belongs to paper", !/theme-cream/.test(i.cls));
  await p.context().close();

  p = await open("checkers", 360, { papergames_look: "color" }, "light", "reduce");
  check("reduced motion: no transitions", await p.evaluate(() => getComputedStyle(document.querySelector("button")).transitionDuration.split(",").every((d) => parseFloat(d) === 0)));
  await p.context().close();

  // The app can set the start value; a saved choice always wins (task 279).
  for (const [saved, want] of [[null, true], ["paper", false]]) {
    const c = await browser.newContext({ serviceWorkers: "block" });
    await c.addInitScript((v) => { window.PAPERGAMES_DEFAULT_LOOK = "color"; if (v) localStorage.setItem("papergames_look", v); }, saved);
    const page = await c.newPage();
    await page.goto(BASE + "checkers.html", { waitUntil: "load" });
    check("app start value, saved " + saved, /theme-color/.test((await info(page)).cls) === want);
    await c.close();
  }

  // Text size: the app can give the start value from the device setting; a saved choice wins.
  for (const [saved, want] of [[null, "text-size-large"], ["normal", ""]]) {
    const c = await browser.newContext({ serviceWorkers: "block" });
    await c.addInitScript((v) => { window.PAPERGAMES_DEFAULT_TEXTSIZE = "large"; if (v) localStorage.setItem("einkchess_text_size", v); }, saved);
    const page = await c.newPage();
    await page.goto(BASE + "checkers.html", { waitUntil: "load" });
    const cls = (await info(page)).cls;
    check("app text size, saved " + saved, want ? cls.indexOf(want) !== -1 : !/text-size-/.test(cls));
    await c.close();
  }

  // Zahlenfaden: numbers are black on white squares with a frame, no black discs.
  p = await open("zahlenfaden", 360);
  await p.waitForTimeout(300);
  const marks = await p.evaluate(() => ({ discs: document.querySelectorAll('#zf-lines circle[fill="#141413"]').length,
    boxes: document.querySelectorAll('#zf-lines rect.zf-mark[fill="#fff"]').length,
    ink: [...document.querySelectorAll("#zf-lines text")].every((t) => t.getAttribute("fill") === "#141413"),
    howto: document.querySelectorAll('.howto circle[fill="#141413"]').length }));
  check("zahlenfaden: white squares " + JSON.stringify(marks), marks.boxes > 1 && marks.discs === 0 && marks.ink && marks.howto === 0);
  await p.context().close();

  // Dark: the symbols (drawn near-black) and the backgammon trays stay readable.
  for (const [file, sel] of [["index", ".category-tile svg"], ["games", ".game-select-icon-svg svg"]]) {
    const pg = await open(file, 360, { papergames_look: "color" }, "dark");
    await pg.waitForTimeout(300);
    const f = await pg.evaluate((s) => { const e = document.querySelector(s); return e ? getComputedStyle(e).filter : "missing"; }, sel);
    check("dark: symbols light on " + file + " " + f, /invert/.test(f));
    await pg.context().close();
  }
  p = await open("backgammon", 360, { papergames_look: "color" }, "dark");
  const tray = await p.evaluate(() => getComputedStyle(document.querySelector(".bg-tray-slot")).backgroundColor);
  check("dark: backgammon tray is dark " + tray, tray !== "rgb(255, 255, 255)");
  await p.context().close();

  for (const file of PAGES) {
    for (const width of [360, 600]) {
      for (const scheme of ["light", "dark"]) {
        const page = await open(file, width, { papergames_look: "color" }, scheme);
        const at = file + " " + width + " " + scheme;
        check(at + ": colour on", /theme-color/.test((await info(page)).cls));
        check(at + ": no sideways scroll", (await info(page)).over <= 0);
        const small = await page.evaluate(() => [...document.querySelectorAll("button.primary, button.secondary, a.game-home-link")]
          .filter((e) => e.offsetParent).map((e) => e.getBoundingClientRect()).filter((r) => r.height < 43.5).length);
        check(at + ": frame buttons 44 px", small === 0);
        const off = await page.evaluate(() => [...document.querySelectorAll("#rules-link-button")].filter((e) => e.offsetParent).map((e) => {
          const r = document.createRange(); r.selectNodeContents(e); const t = r.getBoundingClientRect(), b = e.getBoundingClientRect();
          return Math.abs((t.top + t.bottom) / 2 - (b.top + b.bottom) / 2); }));
        check(at + ": rules label centred " + off.join(), off.every((d) => d <= 2));
        await page.context().close();
      }
    }
  }
  await browser.close();
  if (fails.length) { console.log("FAIL\n" + fails.join("\n")); process.exit(1); }
  console.log("ALL COLOR LOOK CHECKS PASS");
})();

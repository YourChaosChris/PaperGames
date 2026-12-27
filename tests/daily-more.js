#!/usr/bin/env node
// Task 20: seeded starting positions for the newly added daily games.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const DAILY = ["freecell", "klondike", "spidersolitaire", "pyramidsolitaire", "mahjong", "cake", "animalsudoku", "shapesort", "linkpairs", "tenpairs", "rechengitter", "pentomino", "glidelanes", "rings", "loosen", "slidepuzzle", "zahlenschritt"];
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

(async () => {
  const browser = await chromium.launch();
  for (const slug of DAILY) {
    const starts = [];
    for (let run = 0; run < 2; run++) {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: "block" });
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(BASE + slug + ".html?lang=en&daily=1", { waitUntil: "load" });
      await page.waitForFunction(() => /Daily Challenge \(\d{4}-\d{2}-\d{2}\)/.test(document.getElementById("board-info")?.textContent || ""), { timeout: 30000 });
      starts.push(await page.evaluate(() => ({
        board: document.getElementById("board-container")?.innerHTML || document.getElementById("board-section")?.innerHTML || "",
        info: document.getElementById("board-info")?.textContent || ""
      })));
      check(slug + " run " + (run + 1) + " no horizontal overflow", await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      check(slug + " run " + (run + 1) + " no page errors " + errors.join(" | "), errors.length === 0);
      await ctx.close();
    }
    const de = await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: "block" });
    const dp = await de.newPage();
    await dp.goto(BASE + slug + ".html?lang=de&daily=1", { waitUntil: "load" });
    await dp.waitForTimeout(800);
    check(slug + " German status line", /^Tägliche Herausforderung \(/.test((await dp.textContent("#board-info")) || ""));
    await de.close();
    check(slug + " identical starting position", starts[0].board === starts[1].board && starts[0].info === starts[1].info);
  }
  await browser.close();
  console.log("daily-more: " + fails.length + " failure(s)");
  process.exit(fails.length ? 1 : 0);
})();

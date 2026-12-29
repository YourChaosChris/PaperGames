#!/usr/bin/env node
// Matchsticks in the browser: where two sticks cross (the plus sign) both
// can be tapped, also on the smallest screen. A tap takes the stick whose
// centre line is nearest; a second tap on the crossing takes the other one,
// a third puts it back. BASE_URL from the environment or as --base URL.
const { chromium } = require("playwright");
const argBase = process.argv.indexOf("--base");
const BASE = (argBase > 0 && process.argv[argBase + 1]) || process.env.BASE_URL || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) fails.push(name); };

(async () => {
  const browser = await chromium.launch();
  for (const width of [320, 360, 600]) {
    const context = await browser.newContext({ viewport: { width, height: 640 }, serviceWorkers: "block" });
    const page = await context.newPage();
    await page.goto(BASE + "matches.html?lang=en");
    // The first puzzle with two sticks crossing.
    const found = await page.evaluate(() => {
      for (const level of Object.keys(MatchesCore.PUZZLES)) {
        for (let i = 0; i < MatchesCore.PUZZLES[level].length; i++) {
          startMtGame(level, i);
          const g = MatchesCore.geometry(AppStateMt.puzzle);
          const mid = (l) => (l.x1 + l.x2) / 2 + "," + (l.y1 + l.y2) / 2;
          const on = g.lines.filter((l) => AppStateMt.set.includes(l.id));
          for (const h of on.filter((l) => l.y1 === l.y2)) {
            const v = on.find((l) => l.x1 === l.x2 && mid(l) === mid(h));
            if (v) return { h: h.id, v: v.id };
          }
        }
      }
      return null;
    });
    check(width + ": a puzzle with crossing sticks", !!found);
    if (found) {
      const at = async (dx, dy) => {
        const p = await page.evaluate((id) => {
          const b = document.querySelector('.mt-slot[data-id="' + id + '"]');
          b.scrollIntoView({ block: "center" });
          const r = b.getBoundingClientRect();
          return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
        }, found.h);
        await page.mouse.click(p.x + dx, p.y + dy);
        return page.evaluate(() => AppStateMt.held);
      };
      const back = async () => { await page.click("#mt-undo"); };
      check(width + ": centre takes the upright stick", (await at(0, 0)) === found.v);
      check(width + ": centre again takes the flat stick", (await at(0, 0)) === found.h);
      check(width + ": centre a third time puts it back", (await at(0, 0)) === null);
      for (const dx of [-8, 8]) {
        check(width + ": beside the centre takes the flat stick " + dx, (await at(dx, 0)) === found.h);
        await back();
      }
      for (const dy of [-8, 8]) {
        check(width + ": above or below takes the upright stick " + dy, (await at(0, dy)) === found.v);
        await back();
      }
      // Both are on the board again and one undo restores the start.
      check(width + ": both sticks back", await page.evaluate((f) => AppStateMt.set.includes(f.h) && AppStateMt.set.includes(f.v), found));
    }
    await context.close();
  }
  await browser.close();
  fails.forEach((f) => console.log("FAIL " + f));
  console.log("=== MATCHES UI: crossing sticks, " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})();

#!/usr/bin/env node
// Turn the Rings in the browser: every field shows a shape with an area (the
// crescent moon once had none), a tap on the left or right half of a ring and
// the buttons turn exactly that ring by one field.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, hasTouch: true, serviceWorkers: "block" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE + "rings.html?lang=de", { waitUntil: "load" });
  await page.waitForTimeout(400);
  // Count the painted pixels of every shape, not its bounding box: the moon
  // without an area still had a box.
  const painted = await page.evaluate(async () => {
    const out = {};
    for (const id of RingsCore.SHAPES) {
      const img = new Image();
      img.src = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40">' + shapeSvgRg(id, 20, 20, 24) + "</svg>");
      await img.decode();
      const c = document.createElement("canvas"); c.width = c.height = 40;
      const g = c.getContext("2d"); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, 40, 40).data;
      out[id] = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128 && d[i] < 128) out[id]++;
    }
    return out;
  });
  Object.keys(painted).forEach((id) => check("shape drawn: " + id + " " + painted[id], painted[id] > 40));
  for (const level of ["easy", "medium", "hard"]) {
    if (!(await page.isVisible("#start-rg-game"))) await page.click("#menu-toggle");
    await page.selectOption("#rg-level", level);
    await page.click("#start-rg-game");
    await page.waitForTimeout(150);
    const n = await page.evaluate(() => AppStateRg.puzzle.rings.length);
    for (let k = 0; k < n; k++) {
      for (const dir of [-1, 1]) {
        for (const way of ["tap", "button"]) {
          const before = await page.evaluate(() => AppStateRg.offsets.slice());
          const want = await page.evaluate(([o, r, d]) => RingsCore.turn(AppStateRg.puzzle, o, r, d), [before, k, dir]);
          if (await page.evaluate((o) => RingsCore.isSolved(AppStateRg.puzzle, o), want)) continue; // would end the game
          if (way === "tap") {
            const at = await page.evaluate(([r, d, all]) => {
              const s = document.querySelector("#rg-board svg"); s.scrollIntoView({ block: "center" });
              const b = s.getBoundingClientRect(), u = b.width / (2 * (44 + all * 40));
              return [b.left + b.width / 2 + d * (60 + r * 40) * u, b.top + b.height / 2];
            }, [k, dir, n]);
            await page.touchscreen.tap(at[0], at[1]);
          } else {
            await page.click(".rg-turn-row:nth-child(" + (n - k) + ") button:nth-of-type(" + (dir < 0 ? 1 : 2) + ")");
          }
          await page.waitForTimeout(20);
          const after = await page.evaluate(() => AppStateRg.offsets.slice());
          check([level, "ring", k + 1, dir, way, before, after].join(" "), JSON.stringify(after) === JSON.stringify(want));
        }
      }
    }
  }
  check("page errors: " + errors.join("; "), !errors.length);
  if (process.env.SHOTS) {
    await page.evaluate(() => { const b = document.querySelector("#rg-board"); b.scrollIntoView({ block: "start" }); });
    await page.screenshot({ path: process.env.SHOTS });
  }
  await browser.close();
  if (fails.length) { console.log(fails.length + " failed"); process.exit(1); }
  console.log("rings-ui: all checks pass");
})();

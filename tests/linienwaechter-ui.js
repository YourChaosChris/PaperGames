#!/usr/bin/env node
// Line Guards in the browser, English page at 360 x 640 and 600 wide.
// New puzzle makes an 8 x 8 board with thick area borders; a tap sets and
// clears a guard; two guards on one line are marked; the hint marks a wrong
// guard first, then places the next one; tapping the whole solution wins and
// writes one stats entry; the save survives a reload; cells are at least 36 px
// wide at 360, no sideways scroll at 360 and 600, no page error.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, serviceWorkers: "block" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE + "linienwaechter.html?lang=en", { waitUntil: "load" });
  await page.waitForTimeout(400);
  if (!(await page.locator("#start-linienwaechter-game").isVisible())) await page.click("#menu-toggle");
  await page.selectOption("#linienwaechter-level-inline", "medium");
  await page.click("#start-linienwaechter-game");
  await page.waitForSelector(".rp-cell", { timeout: 20000 });
  const puzzle = () => page.evaluate(() => RegionPuzzle.state.puzzle);
  const p = await puzzle();
  check("8 x 8 board " + p.rows + "x" + p.cols + " cells " + (await page.locator(".rp-cell").count()), p.rows === 8 && (await page.locator(".rp-cell").count()) === 64);
  check("area borders drawn", (await page.locator(".rp-thick-l, .rp-thick-t").count()) > 8);
  check("no number pad", (await page.locator("#rp-numpad button").count()) === 0);
  check("no sideways scroll at 360", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));
  check("cells wide enough", await page.evaluate(() => document.querySelector(".rp-cell").getBoundingClientRect().width >= 36));

  const sol = p.solution.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
  const cell = (i) => page.locator('.rp-cell[data-index="' + i + '"]');
  // Tap sets and clears.
  await cell(sol[0]).click();
  check("tap sets a guard", (await cell(sol[0]).textContent()).trim() === "●");
  await cell(sol[0]).click();
  check("second tap clears it", (await cell(sol[0]).textContent()).trim() === "");
  // Two guards in one row are marked.
  const a = sol[0], b = Math.floor(a / 8) * 8 + ((a % 8) + 1) % 8;
  await cell(a).click(); await cell(b).click();
  check("conflict marked", (await page.locator(".rp-conflict").count()) === 2);
  // Hint: the wrong guard (b) is marked first.
  await cell(a).click();
  await page.click("#hint-btn");
  check("hint marks the wrong guard", (await cell(b).getAttribute("class")).indexOf("hint-cell") !== -1);
  await cell(b).click();
  await page.click("#hint-btn");
  check("hint places a guard", (await page.locator(".rp-cell", { hasText: "●" }).count()) === 1);
  // Reload keeps the position.
  await page.reload({ waitUntil: "load" });
  await page.waitForSelector(".rp-cell");
  check("save survives a reload", (await page.locator(".rp-cell", { hasText: "●" }).count()) === 1);
  // Finish by tapping the rest of the solution.
  const q = await puzzle();
  for (let i = 0; i < 64; i++) {
    if (q.solution[i]) { const has = (await cell(i).textContent()).trim() === "●"; if (!has) await cell(i).click(); }
  }
  await page.waitForTimeout(300);
  check("solved: result shown", /solved/i.test(await page.evaluate(() => document.getElementById("game-result").textContent)));
  check("one stats entry", await page.evaluate(() => { const s = JSON.parse(localStorage.getItem("einkchess_stats") || localStorage.getItem("papergames_stats") || "{}"); return JSON.stringify(s).indexOf("linienwaechter") !== -1; }));
  await page.setViewportSize({ width: 600, height: 800 });
  check("no sideways scroll at 600", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0));
  check("no page error " + errors.join("; "), errors.length === 0);
  await browser.close();
  if (fails.length) { console.log(fails.length + " failed"); process.exit(1); }
  console.log("linienwaechter-ui: ok");
})();

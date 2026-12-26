#!/usr/bin/env node
// Zahlenfaden in the browser (task 284), German page at 360 x 640 and 600 x
// 800: a puzzle solved by taps only, a wrong tap explained, the line cut back,
// undo, hint, reload in the middle, solved with one stats entry, drawing with
// the mouse, cells at least 44 px, no sideways scroll, no page error.
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || process.argv[2] || "http://localhost:8000/";
const fails = [];
const check = (name, ok) => { if (!ok) { fails.push(name); console.log("FAIL " + name); } };

const view = (page) => page.evaluate(() => {
  const s = AppStateZF.state;
  const cells = Array.from(document.querySelectorAll("#zf-grid .zf-cell")).map((c) => c.getBoundingClientRect());
  return {
    path: s.path.slice(), solution: s.solution.slice(), n: s.n, level: s.level, solved: s.solved, marks: s.marks.slice(),
    status: document.getElementById("board-info").textContent.trim(),
    result: document.getElementById("game-result").textContent.trim(),
    hint: !!document.querySelector("#zf-lines .zf-hint"),
    small: cells.filter((r) => r.width < 43.5 || r.height < 43.5).length, cells: cells.length,
    overflow: document.documentElement.scrollWidth - innerWidth
  };
});
const tap = (page, cell) => page.click('#zf-grid .zf-cell[data-cell="' + cell + '"]');

(async () => {
  const browser = await chromium.launch();
  for (const vp of [{ width: 360, height: 640 }, { width: 600, height: 800 }]) {
    const w = vp.width + ": ";
    const ctx = await browser.newContext({ viewport: vp, serviceWorkers: "block" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(BASE + "zahlenfaden.html?lang=de", { waitUntil: "load" });
    await page.waitForTimeout(500);
    for (const level of ["expert", "hard", "easy"]) {
      await page.evaluate((l) => { document.getElementById("zf-level").value = l; startZF(); }, level);
      const v = await view(page);
      check(w + level + " board " + JSON.stringify([v.cells, v.n]), v.cells === v.n * v.n && v.path.length === 1);
      check(w + level + " cells 44 px (" + v.small + ")", v.small === 0);
      check(w + level + " no sideways scroll", v.overflow <= 0);
    }
    let v = await view(page);
    const sol = v.solution;
    // A far cell is explained, nothing is drawn.
    const far = [...Array(v.n * v.n).keys()].filter((c) => c !== sol[0] && Math.abs(c - sol[0]) !== 1 && Math.abs(c - sol[0]) !== v.n)[0];
    await tap(page, far);
    v = await view(page);
    check(w + "far tap explained: " + v.status, v.path.length === 1 && v.status === "Tippe ein Feld neben dem Ende der Linie an." || /Tippe|Erst|Zahl/.test(v.status));
    for (let i = 1; i <= 4; i++) await tap(page, sol[i]);
    v = await view(page);
    check(w + "four taps draw", v.path.length === 5);
    await tap(page, sol[1]);
    v = await view(page);
    check(w + "a tap on the line cuts back", v.path.length === 2);
    await page.click("#undo-btn");
    v = await view(page);
    check(w + "undo restores the line", v.path.length === 5);
    await page.click("#hint-btn");
    v = await view(page);
    check(w + "hint marks a cell: " + v.status, v.hint && /^Tipp:/.test(v.status));
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(500);
    const r = await view(page);
    check(w + "reload keeps the puzzle and the line", JSON.stringify([r.path, r.marks]) === JSON.stringify([v.path, v.marks]));
    await page.click("#undo-btn");
    check(w + "undo works after the reload", (await view(page)).path.length === 4);
    const before = await page.evaluate(() => localStorage.getItem("einkchess_stats") || "");
    for (let i = (await view(page)).path.length; i < sol.length; i++) await tap(page, sol[i]);
    v = await view(page);
    check(w + "solved by taps: " + v.status, v.solved && /^Gelöst!/.test(v.status) && v.result.length > 0);
    check(w + "save gone", await page.evaluate(() => localStorage.getItem("einkchess_save_zahlenfaden") === null));
    check(w + "stats changed", (await page.evaluate(() => localStorage.getItem("einkchess_stats") || "")) !== before);
    await page.evaluate(() => { if (window.ResultModal) window.ResultModal.hide(); startZF(); });
    // Drawing with the mouse along the solution.
    v = await view(page);
    const centre = async (c) => page.evaluate((c) => { const b = document.querySelector('#zf-grid .zf-cell[data-cell="' + c + '"]').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, c);
    await page.evaluate(() => document.getElementById("zf-grid").scrollIntoView({ block: "center" }));
    let p = await centre(v.solution[0]);
    await page.mouse.move(p[0], p[1]);
    await page.mouse.down();
    for (let i = 1; i <= 5; i++) { p = await centre(v.solution[i]); await page.mouse.move(p[0], p[1], { steps: 4 }); }
    await page.mouse.up();
    const d = await view(page);
    check(w + "a drawn stroke adds the cells " + JSON.stringify(d.path), JSON.stringify(d.path) === JSON.stringify(v.solution.slice(0, 6)));
    await page.click("#undo-btn");
    check(w + "undo takes back the whole stroke", (await view(page)).path.length === 1);
    check(w + "no page error " + errors.join("|"), errors.length === 0);
    await ctx.close();
  }
  await browser.close();
  console.log("=== ZAHLENFADEN UI: taps, cut back, undo, hint, reload, solved with stats, drawing, 360 and 600 px, " + fails.length + " failure(s) ===");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

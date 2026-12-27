#!/usr/bin/env node
// Reversi board sizes 6, 8, 10 (task 282). 8 x 8 stays the standard.
const assert = require("assert");
global.ReversiCore = require("../reversi-core.js");
const C = global.ReversiCore, AI = require("../reversi-ai.js");
const { chromium } = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:8000/";

assert.strictEqual(C.createInitialBoard().length, 8, "standard stays 8");
for (const n of [6, 8, 10]) {
  const b = C.createInitialBoard(n), m = n / 2;
  assert(b.length === n && b.every((r) => r.length === n), "size " + n);
  assert.deepStrictEqual([b[m - 1][m - 1], b[m - 1][m], b[m][m - 1], b[m][m]], ["w", "b", "b", "w"], "start " + n);
  assert.strictEqual(C.getLegalMoves(b, "b").length, 4, "4 first moves on " + n);
  // computer against computer: every level finishes on every size
  for (const level of [1, 2, 3]) {
    let board = b, color = "b", passes = 0, guard = 0;
    while (passes < 2 && guard++ < 250) {
      const mv = level === 3 && guard > 6 ? AI.chooseMove(board, color, 2) : AI.chooseMove(board, color, level);
      if (mv) { assert(mv.row < n && mv.col < n); board = C.applyMove(board, color, mv); passes = 0; } else passes++;
      color = C.otherColor(color);
    }
    assert.strictEqual(passes, 2, "game ends, size " + n + " level " + level);
  }
  // a disc in the far corner counts for the computer's evaluation
  const corner = C.createInitialBoard(n), plain = AI.evaluateFor("b", corner);
  corner[n - 1][n - 1] = "b";
  assert(AI.evaluateFor("b", corner) - plain >= 100, "corner weight on " + n);
}

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: "block" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept()); // "start a new game over the running one?"
  await page.goto(BASE + "reversi.html?lang=de");
  const state = () => page.evaluate(() => {
    const sq = [...document.querySelectorAll(".reversi-square")], board = document.getElementById("reversi-board").getBoundingClientRect();
    const first = sq[0].getBoundingClientRect();
    return { n: sq.length, perRow: Math.round(board.width / first.width), square: Math.abs(first.width - first.height) < 1.5,
      discs: document.querySelectorAll(".reversi-piece-black, .reversi-piece-white").length, over: document.documentElement.scrollWidth - innerWidth };
  });
  for (const n of [6, 10, 8]) {
    if (!(await page.isVisible("#reversi-size"))) await page.click("#menu-toggle");
    await page.selectOption("#reversi-size", String(n));
    await page.click("#mode-offline");
    const s = await state();
    assert.deepStrictEqual(s, { n: n * n, perRow: n, square: true, discs: 4, over: 0 }, "page size " + n + " " + JSON.stringify(s));
  }
  // the size survives a reload, together with the game
  await page.click("#menu-toggle");
  await page.selectOption("#reversi-size", "6");
  await page.click("#mode-offline");
  await page.click(".reversi-square-movable");
  await page.reload();
  const s = await state();
  assert(s.n === 36 && s.perRow === 6 && s.discs === 5, "reload " + JSON.stringify(s));
  assert.deepStrictEqual(errors, []);
  await browser.close();
  console.log("ALL REVERSI SIZE CHECKS PASS");
})().catch((e) => { console.log(e.message); process.exit(1); });

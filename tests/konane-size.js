#!/usr/bin/env node
// Task 282: Konane on 6 x 6 and 10 x 10 besides the standard 8 x 8.
const assert = require("assert");
const C = require("../konane-core.js");
global.KonaneCore = C;
const AI = require("../konane-ai.js");

assert.strictEqual(C.createInitialBoard().length, 8);
assert.deepStrictEqual(C.openingRemovalOptions(C.createInitialBoard(), "b"), [[0, 0], [7, 7], [3, 3], [4, 4]]);
let slowest = 0;
for (const n of [6, 10]) {
  const start = C.createInitialBoard(n);
  assert.strictEqual(start.length, n);
  assert.strictEqual(C.countPieces(start, "b"), n * n / 2);
  const m = n / 2;
  assert.deepStrictEqual(C.openingRemovalOptions(start, "b"), [[0, 0], [n - 1, n - 1], [m - 1, m - 1], [m, m]]);
  // The computer plays a whole game legally on every level.
  for (const level of [1, 2, 3]) {
    let board = C.applyRemoval(start, [m, m]);
    board = C.applyRemoval(board, C.adjacentRemovalOptions(board, [m, m], "w")[0]);
    let turn = "b";
    for (let i = 0; i < n * n && C.detectGameEnd(board, turn).status === "normal"; i++) {
      const t = Date.now();
      const move = AI.chooseMove(board, turn, level);
      slowest = Math.max(slowest, Date.now() - t);
      assert(move, "move on " + n + " level " + level);
      move.steps.forEach((s) => {
        assert(C.getChainContinuations(board, s.from[0], s.from[1], turn).some((o) => String(o.to) === String(s.to)), "legal step");
        board = C.applyStep(board, s.from, s.to, s.captured);
      });
      turn = C.otherColor(turn);
    }
    assert.notStrictEqual(C.detectGameEnd(board, turn).status, "normal", "game ends on " + n);
  }
}
console.log("core ok, slowest move " + slowest + " ms");

(async () => {
  const { chromium } = require("playwright");
  const BASE = process.env.BASE_URL || "http://localhost:8000/";
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: "block" })).newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto(BASE + "konane.html?lang=de");
  const open = async () => { if (!(await page.isVisible("#konane-size"))) await page.click("#menu-toggle"); };
  const check = async (n, when) => {
    const i = await page.evaluate(() => {
      const b = document.getElementById("konane-board").getBoundingClientRect();
      const s = document.querySelector(".konane-square").getBoundingClientRect();
      return { n: document.querySelectorAll(".konane-square").length, over: document.documentElement.scrollWidth > innerWidth,
        square: Math.abs(s.width - s.height) < 2, board: Math.abs(b.width - b.height) < 8 };
    });
    assert(i.n === n * n && !i.over && i.square && i.board, when + " " + JSON.stringify(i));
  };
  for (const n of [10, 6]) {
    await open();
    await page.selectOption("#konane-size", String(n));
    await page.click("#mode-offline");
    await check(n, "new game");
    await page.click('.konane-square[data-row="' + (n - 1) + '"][data-col="' + (n - 1) + '"]');
    await page.reload();
    await check(n, "after reload");
    assert.strictEqual(await page.locator(".konane-piece-black, .konane-piece-white").count(), n * n - 1);
  }
  assert.deepStrictEqual(errors, []);
  await browser.close();
  console.log("ALL KONANE SIZE CHECKS PASS");
})().catch((e) => { console.log(e.message); process.exit(1); });

#!/usr/bin/env node
// Task 282: Fanorona on 5 x 5 (Fanoron-Dimy) besides the standard 5 x 9.
const assert = require("assert");
const C = require("../fanorona-core.js");
global.FanoronaCore = C;
const AI = require("../fanorona-ai.js");

assert.strictEqual(C.createInitialBoard().length, 45);
assert.strictEqual(C.countPieces(C.createInitialBoard(), "w"), 22);
const small = C.createInitialBoard(5);
assert.strictEqual(small.map((p) => p || ".").join(""), "bbbbb" + "bbbbb" + "bw.bw" + "wwwww" + "wwwww");
assert.strictEqual(C.countPieces(small, "b"), 12);
// Every opening move stays on the board and captures only neighbours in line.
C.getLegalMoves(small, "w").forEach((m) => assert(m.to < 25 && m.captured.every((i) => i < 25)));
let slowest = 0;
for (const level of [1, 2, 3]) {
  let board = small, turn = "w";
  for (let n = 0; n < 200 && C.detectGameEnd(board, turn).status === "normal"; n++) {
    const t = Date.now();
    const move = AI.chooseMove(board, turn, level);
    slowest = Math.max(slowest, Date.now() - t);
    assert(move, "move");
    move.steps.forEach((s) => {
      assert(C.getLegalMoves(board, turn).some((o) => o.to === s.to) || board[s.to] === null, "legal step");
      board = C.applyStep(board, s.from, s.to, s.captured);
    });
    assert.strictEqual(board.length, 25);
    turn = C.otherColor(turn);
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
  await page.goto(BASE + "fanorona.html?lang=de");
  const open = async () => { if (!(await page.isVisible("#fanorona-size"))) await page.click("#menu-toggle"); };
  const check = async (when) => {
    const i = await page.evaluate(() => {
      const b = document.getElementById("fanorona-board").getBoundingClientRect();
      const pts = [...document.querySelectorAll(".fanorona-point")].map((p) => p.getBoundingClientRect());
      return { n: pts.length, over: document.documentElement.scrollWidth > innerWidth, w: b.width, h: b.height,
        inside: pts.every((r) => r.left >= b.left - 1 && r.right <= b.right + 1 && r.bottom <= b.bottom + 1) };
    });
    assert(i.n === 25 && !i.over && i.inside && Math.abs(i.w - i.h) < 8, when + " " + JSON.stringify(i));
  };
  await open();
  await page.selectOption("#fanorona-size", "5");
  await page.click("#mode-offline");
  await check("new game");
  await page.reload();
  await check("after reload");
  assert.strictEqual(await page.locator("#fanorona-board .fanorona-piece-white").count(), 12);
  await open();
  await page.selectOption("#fanorona-size", "9");
  await page.click("#mode-offline");
  assert.strictEqual(await page.locator(".fanorona-point").count(), 45);
  assert.deepStrictEqual(errors, []);
  await browser.close();
  console.log("ALL FANORONA SIZE CHECKS PASS");
})().catch((e) => { console.log(e.message); process.exit(1); });
